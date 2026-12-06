"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { usePrefersReducedMotion } from "@/lib/reduced-motion";
import { SPECTROGRAM_BOX_CLASS, SPECTROGRAM_CAPTION } from "./spectrogram-copy";

/**
 * The signature figure: a scrolling spectrogram, drawn live on a canvas.
 *
 * Nothing here is a recording. Each column is a synthesised frame: a pitch
 * harmonic stack filtered by three gliding formants, which is how a vowel
 * actually looks on a spectrogram. Every few seconds the energy is instead
 * taken from text rendered offscreen, so a word surfaces in the bands and then
 * dissolves back into speech.
 *
 * Costs one 2D canvas and about 60 short columns a second, so it stays smooth
 * on a laptop. It stops when scrolled out of view, when the tab is hidden, and
 * when the visitor asks for reduced motion.
 */

const BINS = 72; // frequency bands, low to high
const COL_W = 3; // device-independent pixels per frame
/** A long word needs columns to stay legible, so a narrow strip gets short ones. */
const WORDS_WIDE = ["GAURANG", "KUMBHAR", "AI · ML", "SPEECH"];
const WORDS_NARROW = ["GK", "AI", "ASR", "NLP"];

/** Inferno-style ramp: black, violet, magenta, amber, near-white. */
function ramp(v: number, out: [number, number, number]) {
  const t = v <= 0 ? 0 : v >= 1 ? 1 : v;
  const stops: [number, number, number, number][] = [
    [0.0, 4, 2, 18],
    [0.25, 86, 16, 128],
    [0.5, 219, 42, 128],
    [0.75, 252, 150, 44],
    [1.0, 252, 246, 212],
  ];
  let i = 0;
  while (i < stops.length - 2 && t > stops[i + 1][0]) i++;
  const [p0, r0, g0, b0] = stops[i];
  const [p1, r1, g1, b1] = stops[i + 1];
  const k = (t - p0) / (p1 - p0);
  out[0] = r0 + (r1 - r0) * k;
  out[1] = g0 + (g1 - g0) * k;
  out[2] = b0 + (b1 - b0) * k;
}

/** Smooth pseudo-noise in roughly [0,1], so formants glide instead of jumping. */
function wobble(t: number, seed: number) {
  return 0.5 + 0.28 * Math.sin(t * 0.9 + seed * 2.1) + 0.18 * Math.sin(t * 2.3 + seed * 5.7);
}

export function Spectrogram() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(false);
  const [word, setWord] = useState<string | null>(null);
  const reduced = usePrefersReducedMotion();
  const running = !reduced && !paused;
  const runningRef = useRef(running);

  useEffect(() => {
    runningRef.current = running;
  }, [running]);

  useEffect(() => {
    const canvasEl = canvasRef.current;
    const wrapEl = wrapRef.current;
    if (!canvasEl || !wrapEl) return;
    const ctx = canvasEl.getContext("2d", { alpha: false });
    if (!ctx) return;
    const canvas: HTMLCanvasElement = canvasEl;
    const wrap: HTMLDivElement = wrapEl;

    // Offscreen strip used to turn a word into per-column band energy.
    const mask = document.createElement("canvas");
    mask.width = 320;
    mask.height = BINS;
    // How many columns the word should span. Set from the strip width so the
    // whole word fits on a phone instead of scrolling past in pieces.
    let wordCols = 320;
    const mctx = mask.getContext("2d", { willReadFrequently: true });
    let maskData: Uint8ClampedArray | null = null;
    let maskCol = 0;
    let maskWord = 0;

    function paintWord(text: string) {
      if (!mctx) return;
      mask.width = wordCols;
      mctx.clearRect(0, 0, mask.width, mask.height);
      mctx.fillStyle = "#000";
      mctx.fillRect(0, 0, mask.width, mask.height);
      mctx.fillStyle = "#fff";
      mctx.textAlign = "center";
      mctx.textBaseline = "middle";
      let size = Math.round(BINS * 0.62);
      do {
        mctx.font = `700 ${size}px ui-sans-serif, system-ui, sans-serif`;
        size -= 2;
      } while (mctx.measureText(text).width > mask.width - 14 && size > 18);
      mctx.fillText(text, mask.width / 2, mask.height / 2 + 1);
      maskData = mctx.getImageData(0, 0, mask.width, mask.height).data;
    }

    // The picture is kept in a tiny buffer, one pixel per column and band,
    // and scaled up once per frame. That is a few hundred pixels of work per
    // frame instead of thousands of rectangles, which keeps phones smooth.
    const lo = document.createElement("canvas");
    const lctx = lo.getContext("2d", { alpha: false });
    if (!lctx) return;
    let cols = 0;
    let w = 0;
    let h = 0;
    let colImg = lctx.createImageData(1, BINS);

    function resize() {
      if (!ctx || !lctx) return;
      const r = wrap.getBoundingClientRect();
      w = Math.max(1, Math.round(r.width));
      h = Math.max(1, Math.round(r.height));
      canvas.width = w;
      canvas.height = h;
      cols = Math.ceil(w / COL_W) + 1;
      lo.width = cols;
      lo.height = BINS;
      colImg = lctx.createImageData(1, BINS);
      wordCols = Math.max(80, Math.min(330, Math.round((w / COL_W) * 0.78)));
      ctx.imageSmoothingEnabled = false;
      prefill();
    }

    // Pointer shifts the formant centre, so the shape answers to the visitor.
    let bias = 0.5;
    let targetBias = 0.5;
    function onMove(e: PointerEvent) {
      const r = wrap.getBoundingClientRect();
      targetBias = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    }
    function onLeave() {
      targetBias = 0.5;
    }

    const rgb: [number, number, number] = [0, 0, 0];
    const col = new Float32Array(BINS);
    let t = 0;
    let frame = 0;
    let raf = 0;
    let visible = true;

    /** Energy for one frame, written into `col`. */
    function buildColumn() {
      // Voicing opens and closes smoothly, so the strip has no hard seams
      // where a pause begins.
      const g = (Math.sin(t * 0.55) + 0.45) / 0.45;
      const voiced = g <= 0 ? 0 : g >= 1 ? 1 : g * g * (3 - 2 * g);
      const f1 = 7 + 9 * wobble(t, 1) + bias * 5;
      const f2 = 24 + 13 * wobble(t * 0.8, 2) + bias * 9;
      const f3 = 46 + 10 * wobble(t * 0.6, 3);
      const pitch = 4.2 + 1.5 * wobble(t * 0.5, 4);

      for (let i = 0; i < BINS; i++) {
        let v = 0.95 * Math.exp(-((i - f1) ** 2) / 10);
        v += 0.72 * Math.exp(-((i - f2) ** 2) / 26);
        v += 0.42 * Math.exp(-((i - f3) ** 2) / 44);
        // Harmonic comb, the horizontal striping of voiced speech.
        v *= 0.62 + 0.38 * Math.abs(Math.cos((i / pitch) * Math.PI));
        v *= 1 - i / (BINS * 2.4); // high bands roll off
        const breath = 0.06 * Math.exp(-((i - 52) ** 2) / 300);
        col[i] = 0.04 + 0.05 * Math.random() + v * voiced + breath * (1 - voiced);
      }

      // Crossfade the word in over the speech, then let it dissolve.
      if (maskData) {
        const x = Math.min(mask.width - 1, maskCol);
        const edge = Math.min(maskCol, mask.width - maskCol) / 26;
        const fade = Math.min(1, Math.max(0, edge));
        for (let i = 0; i < BINS; i++) {
          const a = maskData[((BINS - 1 - i) * mask.width + x) * 4] / 255;
          // Take the louder of speech and letter, so the word lights up over
          // the signal instead of stamping a dark box around itself.
          col[i] = Math.max(col[i], a * (0.34 + 0.62 * Math.random()) * fade);
        }
        maskCol += 1;
        if (maskCol > mask.width) {
          maskData = null;
          maskCol = 0;
          setWord(null);
        }
      }
    }

    /** Writes `col` into one pixel column of `img`, low bands at the bottom. */
    function colorize(img: ImageData) {
      for (let i = 0; i < BINS; i++) {
        ramp(Math.min(1, col[i]), rgb);
        const o = (BINS - 1 - i) * 4;
        img.data[o] = rgb[0];
        img.data[o + 1] = rgb[1];
        img.data[o + 2] = rgb[2];
        img.data[o + 3] = 255;
      }
    }

    function blit() {
      ctx!.drawImage(lo, 0, 0, cols, BINS, 0, 0, w, h);
    }

    function drawColumn() {
      if (!lctx) return;
      // Scroll the buffer one column left, then add the new column on the right.
      lctx.drawImage(lo, 1, 0, cols - 1, BINS, 0, 0, cols - 1, BINS);
      colorize(colImg);
      lctx.putImageData(colImg, cols - 1, 0);
      blit();
    }

    /** Fill the whole strip at once, so it is never blank on arrival. */
    function prefill() {
      if (!lctx) return;
      const full = lctx.createImageData(cols, BINS);
      const tmp = lctx.createImageData(1, BINS);
      for (let c = 0; c < cols; c++) {
        t += 0.055;
        buildColumn();
        colorize(tmp);
        for (let i = 0; i < BINS; i++) {
          const o = (i * cols + c) * 4;
          full.data[o] = tmp.data[i * 4];
          full.data[o + 1] = tmp.data[i * 4 + 1];
          full.data[o + 2] = tmp.data[i * 4 + 2];
          full.data[o + 3] = 255;
        }
      }
      lctx.putImageData(full, 0, 0);
      blit();
    }

    function tick() {
      raf = requestAnimationFrame(tick);
      if (!runningRef.current || !visible) return;
      frame++;
      // Half the frame rate on a narrow screen. The strip still reads as smooth.
      if (w < 640 && frame % 2 === 1) return;
      bias += (targetBias - bias) * 0.06;
      t += 0.055;
      // Every ~9 seconds, surface the next word.
      if (!maskData && frame % 520 === 0) {
        const list = wordCols >= 150 ? WORDS_WIDE : WORDS_NARROW;
        const next = list[maskWord % list.length];
        maskWord++;
        paintWord(next);
        maskCol = 0;
        setWord(next);
      }
      buildColumn();
      drawColumn();
    }

    resize();
    // Wait for the page to finish loading before animating, so the strip never
    // competes with the first paint. With reduced motion it stays one still frame.
    let start: ReturnType<typeof setTimeout> | undefined;
    if (!reduced) start = setTimeout(() => (raf = requestAnimationFrame(tick)), 900);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    io.observe(wrap);

    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    wrap.addEventListener("pointermove", onMove);
    wrap.addEventListener("pointerleave", onLeave);

    return () => {
      if (start) clearTimeout(start);
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerleave", onLeave);
    };
  }, [reduced]);

  return (
    <figure className="relative">
      <div
        ref={wrapRef}
        className={SPECTROGRAM_BOX_CLASS}
      >
        <canvas ref={canvasRef} className="block h-full w-full" aria-hidden />

        {/* Frequency axis, so it reads as an instrument and not decoration. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 flex w-14 flex-col justify-between border-r border-rule/60 bg-gradient-to-r from-[#04020f] via-[#04020f]/80 to-transparent px-2 pb-7 pt-2 font-mono text-[10px] text-muted"
        >
          <span>8k</span>
          <span>4k</span>
          <span>1k</span>
          <span>0 Hz</span>
        </div>

        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#04020f] via-[#04020f]/70 to-transparent"
        />

        <div className="absolute bottom-3 left-16 right-3 flex items-end justify-between gap-3">
          <p className="font-mono text-[11px] leading-snug text-muted">
            {word ? (
              <span className="text-accent">reading: {word}</span>
            ) : (
              <span>
                synthetic voiced speech
                <span className="hidden sm:inline"> · 3 formants + harmonic comb</span>
              </span>
            )}
          </p>
          {reduced ? null : (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="glass inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full px-3 font-mono text-[11px] text-ink transition hover:border-accent"
            >
              {paused ? <Play size={12} aria-hidden /> : <Pause size={12} aria-hidden />}
              {paused ? "Play" : "Pause"}
            </button>
          )}
        </div>
      </div>

      <figcaption className="mt-3 font-mono text-xs text-muted">{SPECTROGRAM_CAPTION}</figcaption>
    </figure>
  );
}
