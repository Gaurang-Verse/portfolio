"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { SPECTROGRAM_BOX_CLASS, SPECTROGRAM_CAPTION } from "./spectrogram-copy";

const Spectrogram = dynamic(() => import("./Spectrogram").then((m) => m.Spectrogram), {
  ssr: false,
});

/**
 * The spectrogram is decoration for the first impression, not content, so it
 * loads once the page has finished its own work. Until then a dark box of the
 * same size holds its place, which keeps the layout from moving.
 */
export function LazySpectrogram() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let id: number | ReturnType<typeof setTimeout>;
    const go = () => setReady(true);
    const schedule = () => {
      id =
        "requestIdleCallback" in window
          ? window.requestIdleCallback(go, { timeout: 2500 })
          : setTimeout(go, 1200);
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => {
      window.removeEventListener("load", schedule);
      if (typeof id === "number" && "cancelIdleCallback" in window) window.cancelIdleCallback(id);
      else clearTimeout(id as ReturnType<typeof setTimeout>);
    };
  }, []);

  if (ready) return <Spectrogram />;

  return (
    <figure className="relative">
      <div className={`${SPECTROGRAM_BOX_CLASS} bg-[#04020f]`} aria-hidden />
      <figcaption className="mt-3 font-mono text-xs text-muted">{SPECTROGRAM_CAPTION}</figcaption>
    </figure>
  );
}
