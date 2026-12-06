import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Section } from "./Section";
import { Reveal } from "./Reveal";
import { Ledger, LedgerRow } from "./LedgerRow";

const PAPERS = [
  {
    title: "Synaptic AI: Bridging Neural Dynamics and Deep Learning for Next-Generation Computation",
    venue: "International Scientific Journal of Engineering and Management (ISJEM), Vol. 4, Issue 4, Apr 2025",
    role: "First author. A review of neuromorphic computing, which I researched and wrote.",
    doi: "10.55041/ISJEM02829",
  },
  {
    title: "Implementation and Deployment of a Machine Learning-Based Credit Card Fraud Detection System",
    venue: "ISJEM, Vol. 4, Issue 6, Jun 2025",
    role: "Co-author. I implemented the project code behind the paper. Co-authors wrote the manuscript.",
    doi: "10.55041/ISJEM04276",
  },
  {
    title: "The Power of Personalization: Enhancing User Experience in E-commerce",
    venue: "International Journal for Multidisciplinary Research (IJFMR), Vol. 5, Issue 6, Nov to Dec 2023",
    role: "Co-author. A literature review of collaborative filtering, personalised search and ethics.",
  },
] as const;

export function Research() {
  return (
    <Section id="research" eyebrow="§ 08 · Research" title="Research projects and publications">
      <div className="grid gap-6 lg:grid-cols-2">
        <Reveal className="h-full">
          <article className="h-full rounded-2xl border border-rule bg-paper-2 p-6 sm:p-7">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-muted">
              MSc capstone · Speech recognition · Co-developed
            </p>
            <h3 className="mt-3 font-serif text-2xl leading-tight tracking-tight">
              Few-shot Marathi speech recognition
            </h3>
            <p className="mt-3 text-[0.97rem] leading-relaxed text-muted">
              Adapting a billion-parameter multilingual speech model to Marathi is costly, and
              labelled speech is scarce. We froze the MMS-1B encoder and trained only a small
              adapter with a character-level CTC head.
            </p>
            <div className="mt-5">
              <Ledger stacked>
                <LedgerRow kind="result">
                  7.33% character error rate and 35.66% word error rate on all 1,199 test
                  utterances, against 7.74% and 36.65% for the pretrained MMS-Marathi reference.
                  Error falls from 30.33% to 8.66% CER between 5 and 100 labelled utterances.
                </LedgerRow>
                <LedgerRow kind="evaluation">
                  Mozilla Common Voice Marathi, with 1,308 training, 972 development and 1,199
                  test utterances from speakers that do not overlap across splits.
                </LedgerRow>
                <LedgerRow kind="limits">
                  A single full-data run on six training speakers. Written with a teammate, Asif Ur
                  Rehman Shaik, with equal contribution to the code and the paper. The code is not
                  public yet.
                </LedgerRow>
              </Ledger>
              <Link
                href="/projects/marathi-few-shot-asr"
                className="link-draw mt-5 inline-flex items-center gap-1 font-mono text-xs text-accent"
              >
                Read the full case study
                <ArrowUpRight size={14} aria-hidden />
              </Link>
            </div>
          </article>
        </Reveal>

        <Reveal delay={100} className="h-full">
          <article className="h-full rounded-2xl border border-rule bg-paper-2 p-6 sm:p-7">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-muted">
              MSc research · Time series · Co-authored
            </p>
            <h3 className="mt-3 font-serif text-2xl leading-tight tracking-tight">
              Solar stock forecasting with LSTM-GARCH
            </h3>
            <p className="mt-3 text-[0.97rem] leading-relaxed text-muted">
              Do NASA solar irradiance, weather and policy-sentiment features improve next-day
              direction forecasts for US solar stocks? The hybrid feeds GARCH conditional variance
              into an LSTM.
            </p>
            <div className="mt-5">
              <Ledger stacked>
                <LedgerRow kind="result">
                  The hybrid LSTM-GARCH was best at 52.45% accuracy and 0.442 F1. That is a modest
                  result on a noisy target. Removing policy sentiment lowered accuracy by about 4%.
                </LedgerRow>
                <LedgerRow kind="evaluation">
                  28 US solar tickers, 83,327 rows from 2010 to 2024, weather from 14 US locations,
                  more than 120 features and 30-day windows, following CRISP-DM.
                </LedgerRow>
                <LedgerRow kind="limits">
                  My part was integrating the data pipeline and running the ablations. The code is
                  not public.
                </LedgerRow>
              </Ledger>
            </div>
          </article>
        </Reveal>
      </div>

      <h3 className="mt-16 font-mono text-xs uppercase tracking-[0.14em] text-muted">
        Journal papers
      </h3>
      <ol className="mt-5 divide-y divide-rule border-y border-rule">
        {PAPERS.map((p, i) => (
          <li key={p.title}>
            <Reveal delay={i * 80}>
              <div className="grid gap-2 py-6 md:grid-cols-[1fr_auto] md:items-start md:gap-8">
                <div>
                  <h4 className="font-serif text-xl leading-snug tracking-tight">{p.title}</h4>
                  <p className="mt-1 text-sm text-muted">{p.venue}</p>
                  <p className="mt-2 text-[0.95rem] leading-relaxed">{p.role}</p>
                </div>
                {"doi" in p ? (
                  <a
                    href={`https://doi.org/${p.doi}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-draw inline-flex items-center gap-1 font-mono text-xs text-accent"
                  >
                    DOI {p.doi}
                    <ArrowUpRight size={14} aria-hidden />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : null}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
