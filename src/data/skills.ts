/**
 * Skills are tagged by the evidence behind them, not by a self-rated score.
 *  - "public": used in a project whose code is public on GitHub
 *  - "applied": used in MSc research or an internship (code not public)
 *  - "working": working knowledge or coursework
 * Sources: master resume, project portfolio PDF and the public repositories.
 */
export type Evidence = "public" | "applied" | "working";

export type SkillGroup = {
  title: string;
  skills: { name: string; evidence: Evidence }[];
  note?: string;
};

const s = (evidence: Evidence, ...names: string[]) =>
  names.map((name) => ({ name, evidence }));

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Programming",
    skills: [
      ...s("public", "Python", "SQL"),
      ...s("working", "C++", "Java", "JavaScript", "Bash", "R"),
    ],
  },
  {
    title: "Machine learning",
    skills: [
      ...s("public", "scikit-learn", "pandas", "NumPy", "LightGBM", "XGBoost", "imbalanced-learn", "statsmodels"),
      ...s("public", "Walk-forward validation", "Threshold tuning", "Leakage testing"),
    ],
  },
  {
    title: "Deep learning",
    skills: [
      ...s("public", "PyTorch", "Hugging Face Transformers", "timm", "Vision Transformers (EVA-02)", "Focal loss"),
      ...s("applied", "TensorFlow / Keras", "LSTM / GRU"),
    ],
  },
  {
    title: "NLP",
    skills: s("public", "DistilBERT fine-tuning", "Multi-label classification", "TF-IDF + logistic regression"),
  },
  {
    title: "Speech AI and ASR",
    skills: s("applied", "MMS-1B encoder", "CTC decoding", "torchaudio", "CER / WER (jiwer)", "Prototypical Networks"),
    note: "From my MSc research. The code is not public yet.",
  },
  {
    title: "Generative AI and LLMs",
    skills: [
      ...s("public", "Gemini API", "Groq API", "Prompt design", "Streaming", "Retries and model fallback"),
      ...s("applied", "LangChain RAG", "LangGraph", "GraphRAG", "Claude API"),
    ],
  },
  {
    title: "Backend and APIs",
    skills: [
      ...s("public", "FastAPI", "Pydantic", "Streamlit", "REST design"),
      ...s("applied", "Flask"),
    ],
  },
  {
    title: "MLOps and engineering",
    skills: s(
      "public",
      "MLflow",
      "Docker and Compose",
      "GitHub Actions CI",
      "pytest",
      "Ruff",
      "Prometheus metrics",
      "Drift monitoring (PSI)",
      "Structured logging",
    ),
  },
  {
    title: "Cloud and deployment",
    skills: [
      ...s("public", "Google Colab GPUs (training)"),
      ...s("working", "Cloud computing (coursework)"),
    ],
    note: "No production cloud deployment yet. Putting my APIs online is the next step.",
  },
  {
    title: "Data and databases",
    skills: [
      ...s("public", "Matplotlib", "Seaborn", "Plotly", "MySQL"),
      ...s("applied", "Neo4j"),
      ...s("working", "Power BI", "Tableau", "Excel"),
    ],
  },
  {
    title: "Developer tools",
    skills: [
      ...s("public", "Git and GitHub", "Jupyter"),
      ...s("working", "Linux"),
    ],
  },
];
