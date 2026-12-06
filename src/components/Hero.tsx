import { existsSync } from "node:fs";
import path from "node:path";
import { HashLink } from "./HashLink";
import { ArrowDown, ArrowUpRight, Download, Mail } from "lucide-react";
import { Container } from "./Container";
import { ResultsPanel } from "./ResultsPanel";
import { LazySpectrogram } from "./LazySpectrogram";
import { TypedRoles } from "./TypedRoles";
import { SITE } from "@/lib/site";

const ROLES = [
  "AI Engineer",
  "Machine Learning Engineer",
  "NLP & Speech Engineer",
  "Applied AI Engineer",
];

const LEAD = ["I", "build", "ML", "systems,", "then", "report"];
const MARKED = ["what", "actually", "held", "up."];

/**
 * Each word rises out of its own mask. The mask needs overflow:hidden, which
 * breaks background-clip:text on an ancestor, so the spectral fill has to be
 * applied to the inner span of each word rather than to the phrase.
 */
function Words({ words, from, fill }: { words: string[]; from: number; fill?: boolean }) {
  return words.map((w, i) => (
    <span key={`${w}-${i}`}>
      <span className="word">
        <span
          className={fill ? "marker" : undefined}
          style={{ "--i": from + i } as React.CSSProperties}
        >
          {w}
        </span>
      </span>{" "}
    </span>
  ));
}

export function Hero() {
  // The CV button only appears once the PDF has been added to /public.
  const hasCv = existsSync(path.join(process.cwd(), "public", SITE.cvPath));

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div aria-hidden className="hero-glow absolute inset-0" />
      <div aria-hidden className="hero-grid absolute inset-0" />
      <Container className="relative grid gap-12 py-12 sm:py-16 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-12 lg:py-12">
        <div>
          <p
            className="fade-up inline-flex items-center gap-3 rounded-full border border-rule bg-paper/80 px-4 py-1.5 font-mono text-xs text-muted"
            style={{ "--d": "0ms" } as React.CSSProperties}
          >
            <span className="pulse-dot h-2 w-2 rounded-full bg-accent" aria-hidden />
            Open to AI / ML roles · Ireland, Europe, Middle East, India
          </p>

          <h1
            id="hero-title"
            className="mt-6 font-serif text-[2.6rem] leading-[1.06] tracking-tight sm:text-6xl lg:text-[3.5rem]"
          >
            <Words words={LEAD} from={0} />
            <Words words={MARKED} from={LEAD.length} fill />
            <span aria-hidden className="marker-rule mt-3" />
          </h1>

          <p
            className="fade-up mt-7 font-mono text-sm tracking-wide text-muted"
            style={{ "--d": "900ms" } as React.CSSProperties}
          >
            {SITE.name} · {SITE.location}
          </p>
          <p
            className="fade-up mt-1 font-mono text-base tracking-wide text-ink sm:text-lg"
            style={{ "--d": "950ms" } as React.CSSProperties}
          >
            <TypedRoles roles={ROLES} />
          </p>

          <p
            className="fade-up mt-5 max-w-xl text-base text-muted sm:text-lg"
            style={{ "--d": "1000ms" } as React.CSSProperties}
          >
            MSc Computing (Artificial Intelligence), Dublin City University. I build
            tested ML pipelines in forecasting, NLP, computer vision and speech, and I
            write down what each result does and does not show. My MSc research was on
            few-shot speech recognition for Marathi.
          </p>

          <div
            className="fade-up mt-9 flex flex-wrap items-center gap-3"
            style={{ "--d": "1150ms" } as React.CSSProperties}
          >
            <HashLink href="/#work" className="btn btn-primary">
              Explore my work <ArrowDown size={17} aria-hidden className="nudge-down" />
            </HashLink>
            {hasCv ? (
              <a href={SITE.cvPath} download className="btn">
                Download CV <Download size={17} aria-hidden className="nudge-down" />
              </a>
            ) : null}
            <HashLink href="/#contact" className="btn">
              Contact me <Mail size={17} aria-hidden className="nudge" />
            </HashLink>
          </div>

          <div
            className="fade-up mt-4 flex flex-wrap items-center gap-3"
            style={{ "--d": "1250ms" } as React.CSSProperties}
          >
            <a href={SITE.github} target="_blank" rel="noopener noreferrer" className="btn">
              GitHub <ArrowUpRight size={17} aria-hidden className="nudge-up" />
            </a>
            <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="btn">
              LinkedIn <ArrowUpRight size={17} aria-hidden className="nudge-up" />
            </a>
          </div>
        </div>

        <div className="fade-up" style={{ "--d": "700ms" } as React.CSSProperties}>
          <ResultsPanel />
        </div>
      </Container>

      <Container className="relative pb-14 sm:pb-16">
        <div className="fade-up" style={{ "--d": "1350ms" } as React.CSSProperties}>
          <LazySpectrogram />
        </div>
      </Container>
    </section>
  );
}
