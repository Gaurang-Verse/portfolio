/**
 * Project content. Every number here must trace to the project's own README or
 * docs (checked in Milestone 4 for the first two; the rest are added and
 * checked in Milestone 5). Do not add a figure that is not in the repository.
 */
export type ResultsTable = {
  caption: string;
  columns: string[];
  rows: string[][];
  /** Index of the row to emphasise. */
  highlight?: number;
  /** Text-heavy table: left-aligned, no monospace. */
  textual?: boolean;
};

export type Project = {
  slug: string;
  /** flagship = full-width pair at the top; more = smaller cards below. */
  group: "flagship" | "more";
  name: string;
  tagline: string;
  summary: string;
  year: string;
  kind: string;
  stack: string[];
  /** Omit when the code is not public. */
  repo?: string;
  demo?: string;
  metrics: { value: string; label: string }[];
  ledger: { result: string; evaluation: string; limits: string };
  problem: string;
  why: string;
  contribution: string;
  data: { source: string; detail: string; license: string };
  architecture: { label: string; detail?: string }[];
  methodology: { title: string; body: string }[];
  results: { table: ResultsTable; notes: string[]; extraTables?: ResultsTable[] };
  /** Optional. The section is hidden when empty. */
  lessons: { title: string; body: string }[];
  limitations: string[];
  future: string[];
};

export const PROJECTS: Project[] = [
  {
    slug: "electricity-demand-forecasting",
    group: "flagship",
    name: "Household Electricity Demand Forecasting",
    tagline: "Leakage-safe 24-hour forecasting, served as a tested FastAPI service.",
    summary:
      "Forecasts the next 24 hours of household power use from smart-meter history. Built so that no reported number can be inflated by future data.",
    year: "2026",
    kind: "Time-series forecasting · MLOps",
    stack: ["Python", "LightGBM", "scikit-learn", "FastAPI", "MLflow", "Docker", "Prometheus", "pytest", "GitHub Actions", "Ruff"],
    repo: "https://github.com/Gaurang-Verse/electricity-demand-forecasting",
    metrics: [
      { value: "0.655 kW", label: "Holdout RMSE, scored once" },
      { value: "25%", label: "Lower backtest RMSE than seasonal-naive" },
      { value: "74", label: "Automated tests" },
    ],
    ledger: {
      result:
        "Holdout RMSE 0.655 kW on a 90-day window no modelling decision touched. In backtesting, LightGBM reached 0.616 kW against 0.819 kW for a seasonal-naive baseline and 0.638 kW for linear regression.",
      evaluation:
        "12 back-to-back 30-day walk-forward folds with expanding training windows, then one 90-day holdout, scored once. No random splits anywhere.",
      limits:
        "No weather data, a single holdout window and untuned hyperparameters. The holdout was 6.4% worse than the backtest average. The service runs locally and is not deployed.",
    },
    problem:
      "At a forecast origin T, use only data observed before T to predict the hourly average power for the next 24 hours, T to T+23.",
    why:
      "Short-term household load forecasts feed smart meters, demand response and home energy management. They are also easy to get wrong in a flattering way, because a feature that quietly uses future values makes the model look far better than it is.",
    contribution:
      "Solo project. I designed and built the whole pipeline: data validation, preprocessing, feature engineering, backtesting, the inference layer, the API, Docker, CI and the monitors.",
    data: {
      source: "UCI Individual Household Electric Power Consumption (Hebrail and Berard)",
      detail:
        "2,075,259 one-minute readings from one home in Sceaux, France, December 2006 to November 2010. 1.25% of values are missing, always as whole rows. Resampled to 34,589 hourly rows, with forward-fill only.",
      license:
        "CC BY 4.0. I switched to this dataset because the originally planned PJM grid data had no clearly confirmed open licence.",
    },
    architecture: [
      { label: "UCI download", detail: "Direct from the primary host" },
      { label: "Validation", detail: "Gaps, duplicates, ranges" },
      { label: "Hourly resample", detail: "Forward-fill only" },
      { label: "Horizon-safe features", detail: "Lags, rolling, calendar" },
      { label: "Walk-forward backtest", detail: "12 folds, MLflow runs" },
      { label: "One-time holdout", detail: "90 days, scored once" },
      { label: "Versioned model", detail: "Stores its feature list" },
      { label: "FastAPI", detail: "/forecast /health /metrics" },
      { label: "Docker and CI", detail: "Ruff, tests, gated build" },
      { label: "Monitors", detail: "Drift and rolling error" },
    ],
    methodology: [
      {
        title: "Validate and preprocess",
        body: "Measured 0 missing timestamps and 0 duplicates, confirmed that missing values occur as whole rows, and filled 181,853 missing cells with forward-fill only. Backward-fill and interpolation were avoided because they leak future values.",
      },
      {
        title: "Build horizon-safe features",
        body: "Nothing uses data newer than 24 hours before its own row: lags at 24 hours, 48 hours and one week, rolling mean and standard deviation over 24 and 168 hours ending at t minus 24, plus calendar features. The builder refuses to run if any hour is missing or duplicated.",
      },
      {
        title: "Split chronologically",
        body: "A 90-day holdout at the end, and 12 consecutive 30-day folds before it, each with at least one year of training history.",
      },
      {
        title: "Compare against baselines",
        body: "Seasonal-naive, linear regression and LightGBM (500 trees, learning rate 0.05, 31 leaves, common defaults and not tuned). Every model is scored on all 12 folds for RMSE, MAE, MAPE and bias, with one MLflow run per model.",
      },
      {
        title: "Serve and monitor",
        body: "A Predictor class refuses to load a model whose metadata no longer matches the feature code. FastAPI returns 400 for invalid history and 503 when the model is missing while the app stays up. Feature drift and rolling 7-day error monitors were each checked with a null test and a positive control.",
      },
    ],
    results: {
      table: {
        caption: "Forecast error in kW (RMSE, MAE) and percent (MAPE). Lower is better.",
        columns: ["Model", "Evaluation", "RMSE", "MAE", "MAPE"],
        rows: [
          ["Seasonal naive", "Backtest, 12 folds pooled", "0.819", "0.562", "69.3"],
          ["Linear regression", "Backtest, 12 folds pooled", "0.638", "0.474", "67.1"],
          ["LightGBM", "Backtest, 12 folds pooled", "0.616", "0.446", "59.9"],
          ["LightGBM (final)", "90-day holdout", "0.655", "0.476", "76.8"],
        ],
        highlight: 3,
      },
      notes: [
        "LightGBM beat seasonal-naive in all 12 folds and linear regression in 10. Linear regression was better in the May 2010 window and tied in April.",
        "Every model was worst in winter (LightGBM RMSE 0.729 kW) and best in summer (0.477 kW), plausibly because heating depends on weather, which the dataset lacks.",
        "The holdout is 6.4% worse than the backtest average. I report it as the headline instead of the better backtest figure. It falls almost entirely in autumn, so much of the gap looks seasonal.",
        "MAPE is inflated because overnight standby load approaches zero. RMSE and MAE in kW are the more meaningful measures. Most of the gain over the baseline comes from feature engineering, not model complexity.",
      ],
    },
    lessons: [
      {
        title: "A leakage test that checked the wrong thing",
        body: "The first feature builder shifted the series by one hour before computing rolling features, and its leakage test passed. That is correct for a one-hour-ahead forecast but not for 24 hours, because the row for T+5 averaged in T+4, which is unknown at forecast time. I rewrote the test to replace every value from T onward with an extreme outlier and fail if any feature in the forecast window changes. Run on the old code, it flagged exactly the four rolling features. The buggy builder stays in the test suite to prove the detector still works.",
      },
      {
        title: "Features that were correct in training and empty at inference",
        body: "Rolling features were all NaN at inference time because the lookup targeted forecast dates that do not exist in a history-only series. A dedicated test now checks that features computed from history alone exactly match features computed with hindsight.",
      },
    ],
    limitations: [
      "No weather covariates, which likely explains the higher winter error.",
      "A single holdout window cannot separate a hard period from genuine backtest optimism.",
      "LightGBM hyperparameters are untuned defaults.",
      "One horizon-safe model uses 24-hour-old inputs even for the first forecast hour.",
      "Not deployed. Monitoring is demonstrated on historical data, not live traffic.",
    ],
    future: [
      "Add weather covariates.",
      "Tune LightGBM on the backtest folds only.",
      "Try per-horizon or recursive models to recover first-hours accuracy.",
      "Deploy the API publicly with real latency benchmarks.",
    ],
  },
  {
    slug: "arxiv-paper-classifier",
    group: "flagship",
    name: "arXiv Paper Classifier",
    tagline: "Multi-label DistilBERT over 172 arXiv categories, built as a pipeline and not a notebook.",
    summary:
      "Predicts a paper's arXiv subject categories from its title and abstract. Most of the effort went into reproducibility and making sure every reported number was measured.",
    year: "2026",
    kind: "NLP · Multi-label classification · MLOps",
    stack: ["Python", "PyTorch", "Hugging Face Transformers", "scikit-learn", "FastAPI", "MLflow", "Docker", "Prometheus", "pytest", "GitHub Actions"],
    repo: "https://github.com/Gaurang-Verse/arxiv-paper-classifier",
    metrics: [
      { value: "0.596", label: "Test micro-F1, 172 labels" },
      { value: "0.323", label: "Test macro-F1" },
      { value: "28", label: "Automated tests" },
    ],
    ledger: {
      result:
        "Test micro-F1 0.596 and macro-F1 0.323 across 172 categories. On the validation split, the TF-IDF and logistic-regression baseline scored 0.471 and 0.210.",
      evaluation:
        "A fixed 120,000 / 15,000 / 15,000 split. The decision threshold of 0.20 was chosen on validation, and the test set was scored exactly once. Test and validation agree to within 0.003.",
      limits:
        "Rare categories stay weak: 66 of 172 categories scored an F1 of 0 on the baseline. 34.1% of inputs exceed the 256-token cap. One run per configuration, no seed variance estimate. Not serving real users.",
    },
    problem:
      "Given a paper's title and abstract, predict every arXiv category it belongs to. A paper can have several at once, for example cs.LG and stat.ML, so this is multi-label classification, not single-class.",
    why:
      "Subject classification is a realistic text-classification task with heavy class imbalance. It is a good test of whether a model, and its evaluation, can be trusted when most labels are rare.",
    contribution:
      "Solo project. I built the data validation, the baseline, the transformer fine-tuning, the tracking, the inference layer, the API, the Docker image, the monitoring and the CI.",
    data: {
      source: "Kaggle arXiv metadata snapshot (Cornell University)",
      detail:
        "2,895,350 papers in a 4.6 GB JSON file. A seeded random sample of 150,000 papers, split 80/10/10 into 120,000 train, 15,000 validation and 15,000 test rows (seed 42). 172 labels: every category with at least 50 papers in the full dataset.",
      license: "CC0 1.0",
    },
    architecture: [
      { label: "Raw metadata", detail: "2.9M papers" },
      { label: "Streaming validation", detail: "Nulls, duplicates, codes" },
      { label: "EDA statistics", detail: "Fixes the label space" },
      { label: "Seeded sample", detail: "150K, asserted row count" },
      { label: "Shared data prep", detail: "One split for all models" },
      { label: "Baseline", detail: "TF-IDF + logistic regression" },
      { label: "DistilBERT", detail: "Multi-label head, fp16" },
      { label: "MLflow", detail: "Runs and results files" },
      { label: "FastAPI", detail: "/predict /health /metrics" },
      { label: "Docker and monitors", detail: "JSON logs, Prometheus, PSI" },
    ],
    methodology: [
      {
        title: "Validate the raw data",
        body: "A streaming validator checks the full 2.9M-row file in chunks for nulls, duplicate IDs, empty text and malformed category codes. It found 26 duplicate IDs. Leaky columns such as submitter were dropped so the model could not learn an author-identity shortcut.",
      },
      {
        title: "Share one data-preparation function",
        body: "Both the baseline and the transformer call the same prepare_dataset(), so they are guaranteed to see identical splits. The whole model comparison depends on this.",
      },
      {
        title: "Train a baseline, then the transformer",
        body: "TF-IDF with 50,000 features feeding a one-vs-rest logistic regression, then distilbert-base-uncased with one sigmoid per label, max length 256, 3 epochs. The final run used a free Colab T4 with fp16 and took about 42 minutes.",
      },
      {
        title: "Tune the threshold on validation only",
        body: "Swept the decision threshold from 0.05 to 0.50 and fixed it at 0.20, a compromise between the micro-F1 peak (0.25) and the macro-F1 peak (0.10). The test split was then scored once, after a leakage check found 0 duplicate IDs and 0 verbatim overlaps with training.",
      },
      {
        title: "Serve, log and monitor",
        body: "A Predictor refuses to start if the model's output size does not match the label space. FastAPI exposes /predict, /health and /metrics. The Docker image is slim, non-root and makes no outbound calls at runtime. Request text is deliberately not logged.",
      },
    ],
    results: {
      table: {
        caption: "Micro-F1 weights frequent categories more. Macro-F1 weights all 172 equally. Higher is better.",
        columns: ["Model", "Split", "Threshold", "Micro-F1", "Macro-F1"],
        rows: [
          ["TF-IDF + logistic regression", "Validation", "0.50", "0.471", "0.210"],
          ["DistilBERT, 20,000 training rows", "Validation", "0.50", "0.225", "0.026"],
          ["DistilBERT, 120,000 training rows", "Validation", "0.50", "0.548", "0.228"],
          ["DistilBERT, 120,000 training rows", "Validation", "0.20", "0.593", "0.323"],
          ["DistilBERT, final", "Test", "0.20", "0.596", "0.323"],
        ],
        highlight: 4,
      },
      notes: [
        "The baseline's best categories were cs.CV (F1 0.802), hep-ph (0.731) and quant-ph (0.721). But 66 of 172 categories (38%) scored an F1 of 0, almost all with very little training data.",
        "Both the failed 20,000-row run and the final run are kept in the repository.",
      ],
    },
    lessons: [
      {
        title: "The transformer first lost to the baseline",
        body: "On 20,000 rows it scored a macro-F1 of 0.026 and no label crossed 0.5 after the first epoch. Sweeping the threshold on the same model lifted macro-F1 4.6 times, from 0.026 to 0.120, which exposed miscalibrated sigmoids. The remaining gap came from too little data per label, which the 120,000-row run fixed.",
      },
      {
        title: "A drift monitor that raised a false alarm",
        body: "The first version reported a PSI of 1.31, which means severe drift, on clean validation data. It compared predictions against true label frequencies and spread a few hundred papers across 172 mostly empty bins. The fix compares predictions with predictions and pools rare categories. It was then checked both ways: PSI 0.054 on same-distribution data and 1.155 on a batch of maths papers.",
      },
      {
        title: "Smaller data bugs",
        body: "pandas read IDs like 0704.0001 as floats and dropped the leading zero. PyYAML parsed 2e-5 as a string and crashed the optimiser. An over-strict regex flagged 21.6% of valid category codes as malformed.",
      },
    ],
    limitations: [
      "Rare categories remain weak, with a macro-F1 of 0.32.",
      "34.1% of inputs exceed the 256-token cap (median 214, 90th percentile 355 tokens).",
      "One run per configuration, with no seed variance estimate and no hyperparameter search.",
      "The API and image run locally. They have not served real users, latency is not benchmarked and nothing scrapes /metrics yet.",
      "CI does not build the Docker image, because the 250 MB weights are kept out of git on purpose.",
    ],
    future: [
      "Train on more of the 2.9M papers to lift rare-category performance.",
      "Try a 512-token input length, the first planned experiment.",
      "Deploy the API publicly and benchmark latency.",
    ],
  },
  {
    slug: "marathi-few-shot-asr",
    group: "flagship",
    name: "Few-Shot Speech Recognition for Marathi",
    tagline:
      "An MSc capstone that freezes a billion-parameter speech encoder, trains a small adapter, and measures how little labelled data it needs.",
    summary:
      "Reaches 7.33% character error rate on Marathi with only 2.2 million trainable parameters, then maps how error falls from 5 to 100 labelled utterances.",
    year: "2026",
    kind: "Speech AI · MSc capstone · Team of two",
    stack: ["Python", "PyTorch", "Hugging Face Transformers", "MMS-1B", "CTC", "torchaudio", "jiwer", "Prototypical Networks"],
    repo: "https://github.com/Gaurang-Verse/marathi-asr-few-shot",
    metrics: [
      { value: "7.33%", label: "Character error rate, 1,199 test utterances" },
      { value: "30% to 9%", label: "CER from 5 to 100 labelled utterances" },
      { value: "0.854", label: "AUROC of the anomaly gate" },
    ],
    ledger: {
      result:
        "7.33% character error rate and 35.66% word error rate on all 1,199 test utterances, against 7.74% and 36.65% for the pretrained MMS-Marathi reference on the same utterances. The paired CER difference is 0.41 percentage points, with a 95% bootstrap interval of [-0.57, -0.25].",
      evaluation:
        "Mozilla Common Voice Marathi with 1,308 training, 972 development and 1,199 test utterances from 6, 7 and 48 speakers, with no speaker overlap. Training ran a fixed 1,000 steps with no checkpoint selection on development data. Greedy CTC decoding, no language model, CER and WER from jiwer.",
      limits:
        "The full-data result is one training run. Only six training speakers, so the budget curve measures data efficiency, not speaker generalisation. Only CER has a significance interval, not WER. Every few-shot budget, even 100 utterances, stays worse than the pretrained reference.",
    },
    problem:
      "Adapting a billion-parameter multilingual speech model to Marathi is expensive, and labelled Marathi speech is scarce. How much labelled data does a frozen encoder with a small language package actually need?",
    why:
      "Low-resource languages cannot afford large labelled corpora or full fine-tuning. Knowing where the learning curve flattens tells you how much data collection is worth paying for.",
    contribution:
      "Team of two with Asif Ur Rehman Shaik, a DCU MSc classmate. We contributed equally to the code, the experiments and the research paper, and both of us are authors of it.",
    data: {
      source: "Mozilla Common Voice, Marathi portion",
      detail:
        "After cleaning: 1,308 training, 972 development and 1,199 test utterances. Rows without audio or transcripts and rows containing Roman script were removed. Text is Unicode NFC normalised and audio is converted to 16 kHz mono.",
      license: "Common Voice is released by Mozilla as open data (CC0). The audio is not included in this site.",
    },
    architecture: [
      { label: "Common Voice clips", detail: "16 kHz mono audio" },
      { label: "Text cleaning", detail: "NFC, no Roman script" },
      { label: "Frozen MMS-1B encoder", detail: "No weights updated" },
      { label: "Marathi adapter", detail: "2,247,243 trainable parameters" },
      { label: "75-class CTC head", detail: "Characters" },
      { label: "Greedy decoding", detail: "No language model" },
      { label: "CER and WER", detail: "jiwer, same normalisation" },
      { label: "Side analyses", detail: "Retrieval, speaker probe, anomaly gate" },
    ],
    methodology: [
      {
        title: "Freeze the big model",
        body: "MMS-1B stays frozen. Only a newly initialised adapter and a 75-class character CTC layer train, 2,247,243 parameters in all (about 0.23% of the full model). The full-data run used 1,000 fixed steps in FP16 on one NVIDIA T4: batch 2 with 8 accumulation steps for an effective batch of 16, learning rate 1e-3, 100 warm-up steps, 5,413 seconds. There was no early stopping and no checkpoint chosen on development data.",
      },
      {
        title: "Clean the text identically",
        body: "Rows without audio or a transcript, rows containing Roman script and rows that become empty are removed. Transcripts are NFC normalised, zero-width joiners are removed, unsupported symbols become spaces, and the same normalisation is applied to references and model output, so the error rates compare like with like. Speaker overlap between train, development and test was checked and is zero.",
      },
      {
        title: "Compare against a matched reference",
        body: "The pretrained MMS-Marathi package transcribes the same ordered test utterances with the same greedy decoding and normalisation. The CER difference is a paired bootstrap over 2,000 resamples of the test utterances. It measures test-set uncertainty, not retraining variability.",
      },
      {
        title: "Sweep the label budget",
        body: "Separate adapters were trained with 5, 10, 25, 50 and 100 labelled utterances for 30 epochs, seeds 42, 43 and 44, with one learning rate for every budget and no tuning. Clips are picked round-robin across speakers, and every run is scored on all 1,199 test utterances. Fifteen runs took 72 minutes in total. At a budget of five, the same five of six training speakers appear for every seed, so the variance there reflects clip choice and model randomness, not speaker mix.",
      },
      {
        title: "Test retrieval, speakers and anomalies around the decoder",
        body: "Retrieval: 300 training supports and 100 test queries, attention-masked mean pooling of adapted MMS hidden states, cosine ranking, compared with 50 matched random draws and a 2,000-sample bootstrap. Speaker probe: 50 episodes, six speakers, five support and five query clips each, adapted against unadapted embeddings on identical episodes. Anomaly gate: nearest-support cosine distance with the threshold set at the 95th percentile of 200 clean development clips, then tested on 100 clean and 100 corrupted test clips (34 with 0-dB noise, 33 clipped, 33 with a 40% time mask).",
      },
      {
        title: "Write down what is not shown",
        body: "The paper ends with a claim-boundary table for every module, for example that retrieval validates a selector and not an ASR improvement, because a CTC decoder cannot consume retrieved examples. It also places the result next to published Marathi numbers and says which of them are not comparable.",
      },
      {
        title: "Say how AI tools were used",
        body: "The paper's disclosure states that ChatGPT, Claude and GLM-5.2 helped with code review, debugging, experiment planning, documentation, language editing and LaTeX formatting. They did not collect or alter the dataset, run the GPU experiments, train models or create measurements. We chose the research scope and implemented and ran the experiments.",
      },
    ],
    results: {
      table: {
        caption:
          "Character and word error rate on all 1,199 test utterances. Few-shot rows are the mean and standard deviation over three seeds. The pretrained MMS-Marathi reference scores 7.74% CER and 36.65% WER.",
        columns: ["Labelled utterances", "Share of training set", "CER (%)", "WER (%)"],
        rows: [
          ["5", "0.38%", "30.33 ± 2.69", "90.90 ± 2.31"],
          ["10", "0.76%", "10.58 ± 0.44", "47.36 ± 1.80"],
          ["25", "1.91%", "9.54 ± 0.17", "43.81 ± 0.55"],
          ["50", "3.82%", "8.92 ± 0.09", "41.53 ± 0.97"],
          ["100", "7.65%", "8.66 ± 0.23", "40.80 ± 0.88"],
          ["1,308 (all)", "100%", "7.33 (one run)", "35.66 (one run)"],
        ],
        highlight: 5,
      },
      notes: [
        "Error falls steeply between 5 and 10 utterances and then flattens. Five utterances are effectively non-functional at word level (90.90% WER).",
        "Retrieval beat matched random selection at every K. At K = 5, best Jaccard rose from 0.0259 to 0.0411, with an interval of [0.0081, 0.0227]. The effect is reliable but small, and it cannot improve this decoder.",
        "In the speaker probe, adapted embeddings scored 30.80% against 36.40% unadapted, with chance at 16.67%. Adaptation reduced speaker separability.",
        "The anomaly gate reached 0.854 AUROC, 0.890 AUPRC, 0.915 precision and 0.650 recall. It caught 100% of time-masked clips and 82.35% of 0-dB noise clips, but only 12.12% of the clipping corruption.",
      ],
      extraTables: [
        {
          caption:
            "SMILE-inspired retrieval against 50 matched random repetitions (300 supports, 100 queries). Difference is retrieved minus random, with a 95% bootstrap interval. Every interval excludes zero.",
          columns: ["K", "Metric", "Retrieved", "Random", "Difference", "95% CI"],
          rows: [
            ["1", "Best Jaccard", "0.0188", "0.0071", "0.0117", "[0.0057, 0.0183]"],
            ["1", "Hit@K / MRR@K / nDCG@K", "0.2700", "0.1100", "0.1600", "[0.0798, 0.2468]"],
            ["2", "Best Jaccard", "0.0268", "0.0139", "0.0130", "[0.0057, 0.0205]"],
            ["2", "Hit@K", "0.3800", "0.2110", "0.1690", "[0.0718, 0.2674]"],
            ["5", "Best Jaccard", "0.0411", "0.0259", "0.0152", "[0.0081, 0.0227]"],
            ["5", "Hit@K", "0.5300", "0.3854", "0.1446", "[0.0596, 0.2320]"],
            ["5", "MRR@K", "0.3633", "0.2019", "0.1615", "[0.0908, 0.2359]"],
            ["5", "nDCG@K", "0.3834", "0.2438", "0.1396", "[0.0743, 0.2039]"],
          ],
          highlight: 4,
        },
        {
          caption:
            "Published Marathi ASR numbers for context, not a leaderboard. Only the first two rows share utterances, normalisation and decoder.",
          columns: ["System", "Benchmark", "Result", "Comparability"],
          rows: [
            ["This work", "Common Voice test", "7.33 CER / 35.66 WER", "Matched to the next row only"],
            ["MMS-Marathi reference", "Same test utterances", "7.74 CER / 36.65 WER", "Direct same-split baseline"],
            ["IndicWav2Vec", "MUCS Marathi", "11.7 WER", "Different corpus and language model"],
            ["MMS (published)", "FLEURS Marathi", "6.6 CER", "Different corpus, external language model"],
          ],
          highlight: 0,
          textual: true,
        },
        {
          caption: "What each module shows and what it does not, as stated in the paper.",
          columns: ["Module", "Executed headline", "Does not establish"],
          rows: [
            ["Full-data ASR", "7.33% CER, 35.66% WER; CER interval below zero", "Multi-seed or cross-corpus superiority"],
            ["Few-shot ASR", "30.33 / 90.90 at 5; 8.66 / 40.80 at 100", "Beating the pretrained reference"],
            ["Retrieval", "Positive differences at every K", "Lexical causality or a CTC improvement"],
            ["Speaker probe", "30.80% adapted vs 36.40% unadapted", "Phoneme prototypes or an ASR gain"],
            ["Anomaly gate", "AUROC 0.854, recall 0.650", "Real-world outliers or transcription benefit"],
          ],
          textual: true,
        },
      ],
    },
    lessons: [
      {
        title: "A small budget hits a floor",
        body: "Even 100 labelled utterances, at 8.66% CER, stay worse than the pretrained reference at 7.74%. Only the full 1,308-utterance system beats it, and only modestly. The paper reports this as a bound on the few-shot claim.",
      },
      {
        title: "One corruption test was weak",
        body: "The clipping corruption was largely cancelled by amplitude normalisation in the feature extractor, so its 12% detection rate is read as a flaw in the test design, not as a clean failure of the detector.",
      },
      {
        title: "The probe went the unexpected way",
        body: "Adaptation lowered speaker separability instead of raising it. That fits an adapter specialising toward content, but with six speakers it is too little to claim in general.",
      },
    ],
    limitations: [
      "The full-data system is a single run with no development-based model selection.",
      "Six training speakers, so results say little about speaker or dialect generalisation.",
      "Retrieval confounds such as clip duration and speaker identity were not measured.",
      "The anomaly benchmark is synthetic and says nothing about real-world outliers or transcription benefit.",
      "Audio duration statistics and the substitution, deletion and insertion breakdown were not saved, so they are not reported.",
      "Empty-output rate was not measured, so blank collapse at five utterances is inferred from error rates, not verified.",
      "The probe difference has separate intervals for each side but no paired interval, and the anomaly gate was not tested on downstream transcription quality.",
      "The repository holds the notebook and paper. The dataset, checkpoints and result files are too large for Git and live on Google Drive. The notebook also contains a larger extended protocol whose results are not in the paper, so none are claimed here.",
    ],
    future: [
      "Repeat the full-data run over several seeds.",
      "Add speaker-diverse and external Marathi corpora.",
      "Test language-model decoding, which should help WER more than CER.",
      "Add a WER bootstrap interval and a substitution, deletion and insertion breakdown.",
      "Use realistic anomalies instead of synthetic corruptions.",
    ],
  },
  {
    slug: "etsy-ai-image-detection",
    group: "more",
    name: "Etsy AI-Generated Image Detection",
    tagline: "An EVA-02 Vision Transformer with focal loss, built with a teammate for the DCU 2026 ML Challenge.",
    summary:
      "Separates real product photos from photorealistic AI-generated ones. Upgrades a ConvNeXt-Small baseline to a 448-pixel Vision Transformer.",
    year: "2026",
    kind: "Computer vision · Team of two",
    stack: ["Python", "PyTorch", "timm", "EVA-02", "albumentations", "scikit-learn", "pytest", "YAML configs"],
    repo: "https://github.com/Gaurang-Verse/etsy-ai-detection",
    metrics: [
      { value: "0.914", label: "Validation F1, 960 images" },
      { value: "448 px", label: "Input size, up from 224" },
      { value: "6", label: "CPU unit tests" },
    ],
    ledger: {
      result:
        "Validation F1 of 0.9144 on 960 held-out images (497 authentic, 463 AI-generated), with precision and recall of about 0.92 on both classes. F1 rose from 0.682 after the frozen warm-up epoch to 0.914 over 10 epochs.",
      evaluation:
        "4,800 labelled images split 80/20 with scikit-learn into 3,840 training and 960 validation images. Metrics are validation only, and the best checkpoint was chosen on that same validation set.",
      limits:
        "No test score: the 2,058 test images are unlabelled. Because the checkpoint was picked on the validation set, 0.914 is likely a little optimistic. The report gives no ConvNeXt F1 on this split, and F1 was still rising at epoch 10.",
    },
    problem:
      "Classify each product photo as authentic or AI-generated, using 4,800 labelled images.",
    why:
      "Photorealistic generated images are hard to spot by eye, and marketplaces depend on buyers trusting product photos. The task was set by the Etsy-sponsored track of the DCU 2026 Machine Learning Challenge.",
    contribution:
      "Team of two with Aditya Dhayagude. My part was the architecture research and the move from ConvNeXt-Small to EVA-02, the focal-loss implementation (gamma 2.0, alpha 0.25), the data pipeline with the missing-image filter and the stratified split, and the final evaluation analysis. Aditya built the augmentation pipeline, the differential learning rates and learning-rate schedule, the inference pipeline and the written report.",
    data: {
      source: "DCU 2026 Machine Learning Challenge data (Etsy track)",
      detail:
        "6,858 images: 4,800 labelled for training and validation, and 2,058 unlabelled test images used only for final predictions.",
      license: "Provided by the challenge organisers. The images are not included in the repository.",
    },
    architecture: [
      { label: "Labelled images", detail: "4,800 with ground truth" },
      { label: "Missing-image filter", detail: "Skips unreadable files" },
      { label: "Stratified split", detail: "80/20, 960 validation" },
      { label: "Augmentation", detail: "Flips, JPEG, noise" },
      { label: "EVA-02 base", detail: "448 px, patch 14" },
      { label: "Warm-up epoch", detail: "Backbone frozen" },
      { label: "Fine-tune", detail: "AdamW, cosine schedule" },
      { label: "Focal loss", detail: "Gamma 2.0, alpha 0.25" },
      { label: "Best checkpoint", detail: "By validation F1" },
      { label: "Test inference", detail: "2,058 images, CSV" },
    ],
    methodology: [
      {
        title: "Choose a Vision Transformer",
        body: "The ConvNeXt-Small baseline works at 224 pixels with local receptive fields. EVA-02 base at 448 pixels gives four times as many pixels and global self-attention, which suits structural flaws such as implausible anatomy. Batch size was limited to 16 by memory at that resolution.",
      },
      {
        title: "Use focal loss",
        body: "Focal loss (gamma 2.0, alpha 0.25) down-weights easy examples, such as obvious cartoons, so the gradient focuses on hard photorealistic fakes.",
      },
      {
        title: "Corrupt the shortcuts",
        body: "Augmentation adds JPEG compression and Gaussian noise so the model cannot memorise low-level pixel artefacts and has to rely on structure.",
      },
      {
        title: "Protect the pretrained weights",
        body: "One warm-up epoch with the backbone frozen, then AdamW with a backbone learning rate of 2e-5 and a head learning rate of 1e-3, on a cosine schedule over 10 epochs with mixed precision.",
      },
      {
        title: "Keep the code testable",
        body: "Configuration lives in YAML files, so experiments swap files instead of editing code. A small-backbone debug config lets the pipeline be smoke-tested on a laptop CPU before spending GPU time, and CPU-only tests cover the loss maths and dataset filtering.",
      },
    ],
    results: {
      table: {
        caption: "Final validation metrics for the best checkpoint (epoch 10).",
        columns: ["Class", "Split", "Precision", "Recall", "F1", "Support"],
        rows: [
          ["Authentic", "Validation", "0.92", "0.92", "0.92", "497"],
          ["AI-generated", "Validation", "0.92", "0.91", "0.91", "463"],
          ["Weighted average", "Validation", "0.92", "0.92", "0.92", "960"],
        ],
        highlight: 2,
      },
      notes: [
        "The largest single jump, +0.11 F1, came when the backbone unfroze: from 0.6820 in the warm-up epoch to 0.7927.",
        "Validation F1 did not plateau by epoch 10 (0.9136 at epoch 9, 0.9144 at epoch 10), so longer training might help.",
        "On the 2,058 unlabelled test images the model predicted 975 as AI-generated (47.4%) and 1,083 as authentic. There are no test labels, so this is not a score.",
      ],
    },
    lessons: [],
    limitations: [
      "Only validation F1 is reported, and the checkpoint was selected on the same validation set.",
      "The test images are unlabelled, so there is no held-out score.",
      "No ConvNeXt F1 on this split is recorded in the repository, so the improvement over the baseline is not shown head to head.",
      "Test-time augmentation is not implemented.",
    ],
    future: [
      "Train for 15 epochs with Cutout regularisation (a config for this is in the repository).",
      "Add test-time augmentation.",
      "Try the smaller 336-pixel EVA-02 model for lower latency.",
    ],
  },
  {
    slug: "ai-code-reviewer",
    group: "more",
    name: "AI Code Reviewer",
    tagline: "A GitHub Action that reviews pull requests with Gemini and posts the findings as a comment.",
    summary:
      "Fetches the changed Python files in a pull request, sends each diff to Gemini, and posts one combined review covering security, performance and code quality.",
    year: "2026",
    kind: "LLM application · GitHub Actions",
    stack: ["Python", "Gemini API", "PyGithub", "GitHub Actions", "pytest", "pyproject packaging"],
    repo: "https://github.com/Gaurang-Verse/ai-code-reviewer",
    metrics: [
      { value: "7", label: "Offline unit tests" },
      { value: "3", label: "Retries on rate limits" },
      { value: "4", label: "Focused modules" },
    ],
    ledger: {
      result:
        "A working GitHub Action that runs on every pull request and posts the review within minutes. Seven offline tests run in a second workflow on every push.",
      evaluation:
        "Unit tests mock both the GitHub API and Gemini, so they run without network access or credentials. A dry-run mode prints the review instead of posting it.",
      limits:
        "Reviews .py files only. Output is free-form Markdown with no quality check. Re-running on the same pull request posts a duplicate comment, and nothing is cached. No measure of review quality exists yet.",
    },
    problem:
      "Give every pull request a quick first-pass review for security risks, performance problems and code quality, before a human reads it.",
    why:
      "A first pass catches obvious problems, such as hardcoded secrets or inefficient loops, early. The hard parts are reliability and trust: rate limits, model changes and a bot that invents nitpicks all make a review tool annoying.",
    contribution:
      "Solo project. It started as a prototype with duplicated logic across several scripts and two different LLM integrations. I consolidated it into one packaged, tested module and wrote the workflows.",
    data: {
      source: "Pull request diffs read from the GitHub API at run time",
      detail: "There is no training data. The tool reads the changed Python files of the pull request it runs on.",
      license: "Apache 2.0 (the project's own licence).",
    },
    architecture: [
      { label: "PR opened or updated", detail: "GitHub event" },
      { label: "Action triggers", detail: "Least-privilege token" },
      { label: "CLI reads context", detail: "Repo and PR number" },
      { label: "PyGithub", detail: "Fetches changed .py diffs" },
      { label: "Gemini review", detail: "One call per file" },
      { label: "Retry and fallback", detail: "429 retry, 404 fallback" },
      { label: "Combined report", detail: "One Markdown comment" },
      { label: "Posted to the PR", detail: "Or printed with dry-run" },
    ],
    methodology: [
      {
        title: "Separate responsibilities",
        body: "config.py validates settings into a frozen dataclass and names any missing variable. github_client.py wraps PyGithub. reviewer.py builds the prompt and handles retries. cli.py is the entry point for both local runs and Actions.",
      },
      {
        title: "Design the prompt to avoid noise",
        body: "Gemini is asked to act as a senior engineer reviewing a colleague's pull request, to stay inside the three focus areas, and to say plainly when there are no issues instead of inventing nitpicks.",
      },
      {
        title: "Handle failure on purpose",
        body: "On HTTP 429 the reviewer retries with linear backoff (30 seconds times the attempt number, 3 attempts by default). On HTTP 404 it falls back to the gemini-flash-latest model. If one file cannot be reviewed, the report says so and continues with the rest.",
      },
      {
        title: "Run the same way everywhere",
        body: "The CLI reads the repository and pull request number from the Actions event, so the same command works locally and in CI. The workflow requests only contents read, pull-requests write and issues write.",
      },
    ],
    results: {
      table: {
        caption: "What the repository demonstrates. There is no accuracy benchmark for the reviews themselves.",
        columns: ["Property", "Status"],
        rows: [
          ["Runs automatically on every pull request", "Yes, via GitHub Actions"],
          ["Offline unit tests", "7, run on every push"],
          ["Rate-limit handling", "Linear backoff, 3 attempts"],
          ["Model-not-found handling", "Falls back to gemini-flash-latest"],
          ["Review quality measured", "No"],
        ],
      },
      notes: [
        "A deliberately vulnerable example file in the repository is there to demonstrate the review output.",
        "No claim is made about how good the reviews are, because that has not been measured.",
      ],
    },
    lessons: [
      {
        title: "Two integrations became one",
        body: "The prototype used the raw Gemini SDK in one script and LangChain in another, with duplicated logic. Consolidating into a single packaged module with tests made the behaviour consistent and testable.",
      },
    ],
    limitations: [
      "Reviews only .py files. Other languages are skipped.",
      "Output is free-form Markdown, with no structured JSON or quality validation.",
      "Re-running on the same pull request posts a new comment instead of updating the previous one.",
      "No caching, so re-reviewing an unchanged pull request spends API quota again.",
    ],
    future: [
      "Return structured JSON and validate it.",
      "Support more languages.",
      "Update one comment instead of posting duplicates.",
      "Measure review quality on a labelled set of pull requests.",
    ],
  },
  {
    slug: "groq-llm-chatbot",
    group: "more",
    name: "Groq LLM Streaming Chatbot",
    tagline: "A streaming chat app with runtime model switching, and a benchmark that reports its own failed runs.",
    summary:
      "A Streamlit chat app on the Groq API. Responses stream chunk by chunk and the model can be switched from a sidebar without restarting.",
    year: "2026",
    kind: "LLM application · Streamlit",
    stack: ["Python", "Streamlit", "Groq API", "python-dotenv"],
    repo: "https://github.com/Gaurang-Verse/Groq-LLM-Chatbot",
    metrics: [
      { value: "0.34 s", label: "Time to first chunk, 120B model" },
      { value: "95", label: "Chunks per second, 120B model" },
      { value: "3 of 9", label: "Empty runs on the 20B model" },
    ],
    ledger: {
      result:
        "gpt-oss-120b averaged 0.337 seconds to the first streamed chunk and 95.1 chunks per second. gpt-oss-20b averaged 0.323 seconds and 49.5 chunks per second.",
      evaluation:
        "benchmark.py runs 3 prompts, 3 times each per model, with streaming, temperature 0 and a 500-token limit. Results are saved to benchmark_results.json.",
      limits:
        "A very small benchmark. Throughput counts streamed chunks, which approximate but are not tokens. 3 of 9 runs on the 20B model returned no visible text. No automated tests or CI, and not deployed.",
    },
    problem:
      "Build a chat interface where the answer appears as it is generated, the model can be changed mid-session, and API errors show in the interface instead of crashing it.",
    why:
      "Streaming and clear error handling decide how responsive an LLM app feels. Comparing two models on the same prompts gives a basis for choosing between them.",
    contribution:
      "Solo project. I built the app, the three-class structure, the error handling and the benchmark script.",
    data: {
      source: "Three fixed benchmark prompts: a short explanation, a haiku and a factual question",
      detail: "No dataset. The app talks to the Groq API, with the key read from a .env file and never hardcoded.",
      license: "Apache 2.0 (the project's own licence).",
    },
    architecture: [
      { label: "User input", detail: "Streamlit chat box" },
      { label: "Message class", detail: "History in session state" },
      { label: "ModelSelector", detail: "Sidebar dropdown" },
      { label: "GroqAPI class", detail: "Owns the client and key" },
      { label: "Groq cloud", detail: "Streams chunks back" },
      { label: "Chat UI", detail: "Renders as it arrives" },
    ],
    methodology: [
      {
        title: "Keep responsibilities apart",
        body: "GroqAPI owns the client and exposes a generator of chunks. Message manages the conversation history and renders it. ModelSelector draws the sidebar and returns the active model.",
      },
      {
        title: "Stream and remember",
        body: "Output renders progressively with st.write_stream. The full history, including a system prompt, is kept in session state and sent with every request. Requests use temperature 0 and a 4,096-token limit.",
      },
      {
        title: "Fail visibly",
        body: "Authentication, rate-limit and connection errors from the API are caught and shown in the interface. A missing API key produces a clear message.",
      },
      {
        title: "Measure the two models",
        body: "A benchmark script runs the same prompts against both models and writes the results to a JSON file, including runs that returned nothing.",
      },
    ],
    results: {
      table: {
        caption: "3 prompts times 3 runs per model. Throughput counts streamed chunks, not exact tokens.",
        columns: ["Model", "Runs", "First chunk (s)", "Chunks per second", "Empty runs"],
        rows: [
          ["openai/gpt-oss-120b", "9", "0.337", "95.1", "0"],
          ["openai/gpt-oss-20b", "9", "0.323", "49.5", "3"],
        ],
        highlight: 0,
      },
      notes: [
        "Three of the nine 20B runs returned no visible text, most likely because reasoning tokens used up the token limit before any answer appeared. Raising the limit reduces this. The script reports these runs separately instead of hiding them.",
      ],
    },
    lessons: [
      {
        title: "Models disappeared from the free tier",
        body: "llama-3.1-8b-instant and llama-3.3-70b-versatile returned HTTP 404 on a standard developer key, so the model list was narrowed to models that were available, with a note to re-check Groq's model page because models are deprecated on a rolling basis.",
      },
    ],
    limitations: [
      "Not deployed to a public URL.",
      "No automated tests or CI.",
      "A very small benchmark, so differences should not be over-read.",
      "The model list needs periodic checks against Groq's documentation.",
    ],
    future: [
      "Deploy to Streamlit Community Cloud.",
      "Add tests and a CI workflow.",
      "Raise the token limit for the reasoning model and re-run the benchmark.",
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
