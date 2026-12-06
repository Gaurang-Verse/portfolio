import { Section } from "./Section";

const FACTS: [string, string][] = [
  ["Based in", "Dublin, Ireland"],
  ["MSc", "Computing (Artificial Intelligence), Dublin City University, Second Class Honours Grade 1, 2026"],
  ["BE", "Artificial Intelligence and Data Science, Savitribai Phule Pune University, First Class"],
  ["Right to work", "Ireland, no sponsorship required"],
  ["Open to", "Ireland first, then Europe, the Middle East (including the UAE) and India. Outside Ireland I would need a work permit or sponsorship."],
  ["Looking for", "Graduate and junior roles in applied ML, NLP, speech and generative AI"],
];

export function About() {
  return (
    <Section id="about" eyebrow="§ 03 · About" title="An engineer who checks his own results">
      <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
        <div className="max-w-xl space-y-5 text-lg">
          <p>
            I am an AI and machine learning engineer with an MSc in Computing
            (Artificial Intelligence) from Dublin City University. My projects
            cover time-series forecasting, text classification, computer vision
            and low-resource speech recognition.
          </p>
          <p>
            What I care about most is whether a number can be trusted. That
            means splits that cannot leak, a baseline to beat, test sets
            scored once, and a README that states the limits. Where something
            failed, I keep the failure in the repository.
          </p>
          <p className="text-muted">
            I want to work on applied ML problems where evaluation matters:
            language and speech systems, and LLM applications that have to be
            measured rather than just demoed.
          </p>
        </div>

        <dl className="self-start rounded-2xl border border-rule bg-paper-2 p-6">
          {FACTS.map(([k, v], i) => (
            <div
              key={k}
              className={`grid gap-1 py-3 sm:grid-cols-[6.5rem_1fr] sm:gap-4 ${i ? "border-t border-rule" : ""}`}
            >
              <dt className="font-mono text-xs uppercase tracking-[0.12em] text-accent">{k}</dt>
              <dd className="text-[0.95rem] leading-snug">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
