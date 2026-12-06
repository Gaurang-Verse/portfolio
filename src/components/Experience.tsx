import { Section } from "./Section";
import { Reveal } from "./Reveal";

const ROLES = [
  {
    title: "Data Science Intern",
    org: "ETLHive (Itelligence Infotech Pvt. Ltd.)",
    place: "Pune, India",
    dates: "Aug 2024 to Mar 2025",
    points: [
      "Built a retrieval-augmented generation pipeline with LangChain and a vector database, so answers over unstructured content used retrieved context to reduce hallucination.",
      "Designed scikit-learn and pandas pipelines for feature selection, scaling and encoding. Trained Random Forest, XGBoost and K-Means models and tuned them with cross-validation and GridSearchCV.",
      "Served models as REST APIs with Flask and FastAPI for personal use and testing, and wrote SQL (joins, window functions, views) to prepare data.",
      "Worked in an Agile setting on requirements, user stories and acceptance testing, and explained precision, recall and F1 to non-technical stakeholders.",
    ],
  },
  {
    title: "AI and Machine Learning Intern",
    org: "Cloudcredits Technologies Pvt. Ltd. (45-day virtual internship)",
    place: "Remote",
    dates: "Feb 2025 to Mar 2025",
    points: [
      "Built a hybrid movie recommender that handles cold start by combining SVD collaborative filtering with TF-IDF and cosine-similarity content filtering.",
      "Reported lower MAE than a popularity baseline, evaluated top-5 relevance with Precision@K and NDCG, and delivered a Streamlit interface for real-time queries.",
    ],
  },
  {
    title: "Product Development and Training Intern",
    org: "Black Orange Talent Pvt. Ltd.",
    place: "Pune, India",
    dates: "Jan 2024 to Sep 2024",
    points: [
      "Designed and built more than 15 embedded and robotics projects on Arduino and Raspberry Pi, and prototyped a custom mini-drone shown at an inter-college exhibition.",
      "Planned and delivered a STEM curriculum and technical demonstrations at educational institutions.",
    ],
  },
];

export function Experience() {
  return (
    <Section id="experience" eyebrow="§ 06 · Experience" title="Internships, in the order they taught me things">
      <p className="max-w-2xl text-muted">
        All three roles were internships. The Cloudcredits dates follow the offer letter
        (4 February to 20 March 2025).
      </p>
      <ol className="mt-10 border-l border-rule">
        {ROLES.map((r, i) => (
          <li key={r.title} className="relative pl-7 pb-12 last:pb-0 sm:pl-10">
            <span
              aria-hidden
              className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-accent"
            />
            <Reveal delay={i * 80}>
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-muted">
                {r.dates} · {r.place}
              </p>
              <h3 className="mt-2 font-serif text-2xl tracking-tight">{r.title}</h3>
              <p className="mt-1 text-muted">{r.org}</p>
              <ul className="mt-4 max-w-2xl list-disc space-y-2 pl-5 text-[0.97rem] leading-relaxed marker:text-accent">
                {r.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
