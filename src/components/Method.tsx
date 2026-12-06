import Link from "next/link";
import { Section } from "./Section";
import { Reveal } from "./Reveal";

const STAGES = [
  {
    title: "Validate the data",
    proof: "arXiv: a streaming check of the 2.9M-row file found 26 duplicate IDs.",
  },
  {
    title: "Split without leakage",
    proof: "Electricity: a test fails if any feature changes when values from time T onward are replaced.",
  },
  {
    title: "Beat a baseline first",
    proof: "Seasonal-naive at 0.819 kW RMSE. TF-IDF at 0.471 validation micro-F1.",
  },
  {
    title: "Train the model",
    proof: "LightGBM, DistilBERT and an EVA-02 Vision Transformer, depending on the problem.",
  },
  {
    title: "Choose on validation",
    proof: "arXiv: the 0.20 decision threshold was fixed on validation data.",
  },
  {
    title: "Score the test set once",
    proof: "Electricity: 0.655 kW on an untouched 90-day holdout. arXiv: 0.596 test micro-F1.",
  },
  {
    title: "Serve and test",
    proof: "FastAPI, Docker and GitHub Actions, with 74 and 28 pytest tests.",
  },
  {
    title: "Monitor and state the limits",
    proof: "Drift monitors checked with a null test and a positive control. Limits go in every README.",
  },
];

const HABITS = [
  {
    title: "Baseline first",
    body: "A model is only an improvement over something. Each forecasting and classification project starts with a simple baseline, so the gain has a size.",
    seen: [
      ["electricity-demand-forecasting", "Electricity forecasting"],
      ["arxiv-paper-classifier", "arXiv classifier"],
    ],
  },
  {
    title: "Touch the test set once",
    body: "Choices such as thresholds are made on validation data. The test set is scored a single time, so the reported number is not tuned.",
    seen: [
      ["arxiv-paper-classifier", "arXiv classifier"],
      ["electricity-demand-forecasting", "Electricity forecasting"],
    ],
  },
  {
    title: "Test the checks",
    body: "A leakage check or a drift monitor can itself be wrong. Mine are validated with a null test and a positive control, and one earlier leakage check was replaced after it proved faulty.",
    seen: [["electricity-demand-forecasting", "Electricity forecasting"]],
  },
  {
    title: "Keep the failures",
    body: "A false drift alarm (PSI 1.31 on clean data) and three of nine empty benchmark runs are kept in the write-ups with their cause, not removed.",
    seen: [
      ["arxiv-paper-classifier", "arXiv classifier"],
      ["groq-llm-chatbot", "Groq chatbot"],
    ],
  },
] as const;

export function Method() {
  return (
    <Section id="method" eyebrow="§ 05 · Method" title="How I build, from raw data to a number I can defend">
      <p className="max-w-2xl text-muted">
        The same eight steps run through my larger projects. Each step below names one real place
        in my repositories where it mattered.
      </p>

      <Reveal className="mt-10">
        <ol aria-label="Evaluation pipeline in eight stages" className="pipe-grid">
          {STAGES.map((s, i) => (
            <li
              key={s.title}
              className="pipe-node"
              data-i={i}
              style={{ "--i": i } as React.CSSProperties}
            >
              <span aria-hidden className="pipe-ring" />
              <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
              <p className="mt-1 font-medium leading-snug">{s.title}</p>
              <p className="mt-2 text-[0.82rem] leading-snug text-muted">{s.proof}</p>
            </li>
          ))}
        </ol>
      </Reveal>

      <div className="mt-20 grid gap-5 md:grid-cols-2">
        {HABITS.map((h, i) => (
          <Reveal key={h.title} delay={i * 90} className="h-full">
            <div className="h-full rounded-2xl border border-rule p-6">
              <h3 className="font-serif text-xl tracking-tight">{h.title}</h3>
              <p className="mt-3 text-[0.97rem] leading-relaxed text-muted">{h.body}</p>
              <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted">
                <span className="uppercase tracking-[0.12em]">Seen in</span>
                {h.seen.map(([slug, label]) => (
                  <Link key={slug} href={`/projects/${slug}`} className="link-draw text-accent">
                    {label}
                  </Link>
                ))}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
