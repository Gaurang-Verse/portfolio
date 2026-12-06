import { Section } from "./Section";
import { Reveal } from "./Reveal";

const SCHOOLS = [
  {
    degree: "MSc in Computing (Artificial Intelligence)",
    school: "Dublin City University, Ireland",
    dates: "Sep 2025 to Sep 2026",
    result: "Second Class Honours, Grade 1",
    lines: [
      ["Modules", "Advanced Machine Learning, Neural Language Modelling, Foundations of Statistical Analysis and Machine Learning, Data Analytics and Data Mining, AI, Information and Information Seeking, Data Management and Visualisation, Foundations of Artificial Intelligence, Professional and Research Practice, Practicum (AI, 30 ECTS)"],
      ["Research", "Few-shot Marathi speech recognition (capstone, co-developed), hybrid LSTM-GARCH solar stock forecasting, and the DCU 2026 ML Challenge (Etsy track)"],
    ],
  },
  {
    degree: "B.E. in Artificial Intelligence and Data Science",
    school: "Savitribai Phule Pune University, India",
    dates: "Jun 2021 to Jun 2025",
    result: "First Class (2:1)",
    lines: [
      ["Coursework", "Machine Learning, Artificial Neural Networks, Data Science, Pattern Recognition, Computational Intelligence, Big Data Analytics, Cloud Computing, Distributed Computing, DBMS, Statistics, Software Engineering"],
      ["Final-year project", "Credit card fraud detection, published as a journal paper"],
    ],
  },
];

export function Education() {
  return (
    <Section id="education" eyebrow="§ 07 · Education" title="Two degrees in artificial intelligence">
      <div className="grid gap-6 lg:grid-cols-2">
        {SCHOOLS.map((s, i) => (
          <Reveal key={s.degree} delay={i * 100} className="h-full">
            <article className="h-full rounded-2xl border border-rule bg-paper-2 p-6 sm:p-7">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-muted">{s.dates}</p>
              <h3 className="mt-3 font-serif text-2xl leading-tight tracking-tight">{s.degree}</h3>
              <p className="mt-1 text-muted">{s.school}</p>
              <p className="mt-3 inline-block rounded-full bg-hi px-3 py-0.5 text-sm font-medium text-[#0d0f2e]">
                {s.result}
              </p>
              <dl className="mt-5 space-y-4 border-t border-rule pt-5">
                {s.lines.map(([k, v]) => (
                  <div key={k}>
                    <dt className="font-mono text-xs uppercase tracking-[0.12em] text-accent">{k}</dt>
                    <dd className="mt-1 text-[0.95rem] leading-relaxed">{v}</dd>
                  </div>
                ))}
              </dl>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
