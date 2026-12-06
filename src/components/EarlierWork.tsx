import { ArrowUpRight } from "lucide-react";
import { Section } from "./Section";
import { Reveal } from "./Reveal";

const ITEMS = [
  {
    name: "Credit card fraud detection",
    year: "2025",
    repo: "https://github.com/Gaurang-Verse/Credit-Card-Fraud-Detection-Using-ML",
    body:
      "Notebooks that apply four classical classifiers (logistic regression, k-nearest neighbours, decision tree and SVM) to the public credit card transaction data, in which 492 of 284,807 transactions are fraud, plus a small Streamlit app.",
    note:
      "Scores come from different evaluation setups and are not comparable. The SVM scored precision 0.98 and recall 0.87 on a small rebalanced set, while the decision tree scored 0.77 and 0.74 on the full 85,443-row test split. A perfect KNN score was excluded as probable leakage.",
  },
  {
    name: "Machine Learning Verse",
    year: "2025",
    repo: "https://github.com/Gaurang-Verse/Machine-Learning-Verse",
    body:
      "A learning log of 15 topic folders, from simple linear regression and preprocessing pipelines through regularisation, decision trees, ensembles, KNN, SVM and XGBoost to algorithm evaluation and a classification project.",
    note: "Practice material from when I was learning the fundamentals. No results are claimed.",
  },
];

export function EarlierWork() {
  return (
    <Section id="earlier" eyebrow="§ 02 · Earlier work" title="Where I started">
      <p className="max-w-2xl text-muted">
        Earlier repositories from 2025. They show the fundamentals
        I built on, and they are labelled as practice work, not as evidence of results.
      </p>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {ITEMS.map((it, i) => (
          <Reveal key={it.name} delay={i * 100} className="h-full">
            <a
              href={it.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="card-link group flex h-full flex-col rounded-2xl border border-rule bg-paper-2 p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-muted">
                  Practice project · {it.year}
                </p>
                <ArrowUpRight
                  size={20}
                  aria-hidden
                  className="shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                />
              </div>
              <h3 className="mt-4 font-serif text-xl leading-tight tracking-tight">
                {it.name}
                <span className="sr-only"> (opens GitHub in a new tab)</span>
              </h3>
              <p className="mt-3 text-[0.98rem] leading-relaxed text-muted">{it.body}</p>
              <p className="mt-4 border-t border-rule pt-4 text-sm leading-relaxed text-warn">
                {it.note}
              </p>
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
