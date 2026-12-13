// Pin evidence to the revisions used for the reported results.
function sources(repo, revision, files) {
  return files.map(([label, path]) => ({
    label,
    href: `https://github.com/Sarthak0205/${repo}/blob/${revision}/${path}`,
  }));
}

export const projects = [
  {
    id: "adaptive-payment-recovery",
    title: "Adaptive Payment Recovery",
    category: "AI / ML",
    filterCategories: ["AI", "ML", "AI / ML", "Full Stack", "Systems"],
    type: "Fintech Decision Systems",
    tagline: "When is another payment attempt worth its cost?",
    shortDescription: "A simulation compares five actions for a failed payment, including doing nothing. It weighs predicted recovery against action costs and retry limits.",
    technologies: [
      "Python",
      "FastAPI",
      "Scikit-learn",
      "Logistic Regression",
      "Pandas",
      "NumPy",
      "React",
      "Vite",
      "Ollama"
    ],
    highlights: [
      "The model estimates recovery for an immediate retry, a later retry, a payment link, a different payment method or no action.",
      "Policy rules exclude ineligible retries before the engine ranks the remaining options.",
      "Ollama can explain the decision. A rule-based explanation is available offline."
    ],
    metricsTitle: "Synthetic data · 80% training / 20% test",
    metrics: [
      { label: "Test ROC-AUC", value: "72.41%" },
      { label: "Test accuracy", value: "65.70%" },
      { label: "Test F1", value: "61.93%" },
      { label: "Total records", value: "20,000" },
      { label: "Actions", value: "5" }
    ],
    primaryMetric: {
      value: "72.41% test ROC-AUC",
      label: "20,000 synthetic payments · 80/20 split"
    },
    featuredContext: "80/20 split on 20,000 synthetic payments. No real payments were processed.",
    sources: sources("adaptive-payment-recovery", "34a226a991e65d0715814df27ba31d5e10ac6991", [
      ["Reported test metrics", "README.md#model-metrics"],
      ["Training and split", "src/train_model.py"],
      ["Decision rules", "src/decision_engine.py"]
    ]),
    github: "https://github.com/Sarthak0205/adaptive-payment-recovery",
    live: "https://adaptive-payment-recovery-1.onrender.com",
    api: "https://adaptive-payment-recovery.onrender.com",
    docs: "",
    image: "/images/projects/recovery-decision.jpg",
    imageAlt: "Simulated payment decision and recovery probabilities for five actions",
    imagePosition: "center",
    featured: true,
    status: "Live",
    accent: "#ff2a2a",
    details: {
      overview: "Retrying every failed payment can add fees. This simulator compares the cost and predicted benefit of five actions, including doing nothing.",
      contribution: "I connected the dashboard to the scoring service and used retry limits and action costs to turn predictions into a decision.",
      architecture: "A React dashboard sends payment details to FastAPI. A scikit-learn logistic regression model scores each option, then the decision engine applies eligibility rules and estimates incremental value.",
      technicalApproach: "For each eligible action, the engine compares estimated recovery probability with the no-action baseline. It multiplies the difference by the transaction amount and subtracts the action cost.",
      evaluation: [
        "The test set comprises 20% of 20,000 synthetic transactions. The results measure prediction quality within this simulation.",
        "The estimates do not establish causal effects. The simulation processed no real payments and measured no actual revenue recovery."
      ],
      guardrails: [
        "An attempt number of three or higher blocks both retry options.",
        "A blocked card also rules out automated retries.",
        "The minimum predicted recovery probability is 0.30."
      ],
      formulas: [
        {
          name: "Estimated recovery lift",
          formula: "ΔP = P(action) - P(no_action)",
          description: "Difference between two model predictions for the same payment."
        },
        {
          name: "Incremental expected value",
          formula: "IEV = (ΔP × transaction_amount) - action_cost",
          description: "Estimated net gain relative to taking no action."
        }
      ]
    }
  },
  {
    id: "cinesense",
    title: "CineSense",
    category: "AI / ML",
    filterCategories: ["AI", "ML", "AI / ML", "Full Stack", "Systems"],
    type: "Recommender Systems",
    tagline: "How can a recommender suggest similar anime without repeating the same franchise?",
    shortDescription: "CineSense retrieves candidates by semantic similarity, reranks them using shared viewing patterns and filters franchise repeats.",
    technologies: [
      "Python",
      "FastAPI",
      "React",
      "TypeScript",
      "Sentence-Transformers",
      "all-MiniLM-L6-v2",
      "NumPy",
      "Pandas",
      "Parquet"
    ],
    highlights: [
      "Search by title and select multiple shows to describe your preferences.",
      "Combine text similarity with a graph of titles watched by the same users.",
      "Compare ranking quality, franchise diversity and catalog coverage in separate evaluations."
    ],
    metricsTitle: "Validation · anime_user_watches_v1 · 1,000 users",
    metrics: [
      { label: "Two-stage HR@10", value: "51.50%" },
      { label: "V1 HR@10", value: "8.60%" },
      { label: "Two-stage precision@10", value: "8.07%" },
      { label: "Two-stage NDCG@10", value: "0.0953" }
    ],
    primaryMetric: {
      value: "51.50% validation Hit Rate@10",
      label: "Two-stage vs. 8.60% for v1 · 1,000 users"
    },
    featuredContext: "Two-stage model on 1,000 users. A separate holdout comparison flagged six regressions.",
    sources: sources("Cine_Sense", "a9a8154edec59e7e9d5b6319deb9047a722da7f3", [
      ["Two-stage validation", "evaluation/results/cinesense_two_stage_validation.json"],
      ["V1 validation", "evaluation/results/cinesense_v1_validation.json"],
      ["26-scenario benchmark", "docs/benchmark_summary.md"],
      ["Offline timing", "evaluation/results/cinesense_two_stage_scalability_summary.json"],
      ["Holdout procedure", "evaluation/holdout_benchmark_eval.py"],
      ["Holdout regressions", "docs/audits/holdout_results.md"],
      ["Coverage and release audit", "docs/final_validation_summary.md"]
    ]),
    github: "https://github.com/Sarthak0205/Cine_Sense",
    live: "https://cine-sense-eight.vercel.app",
    api: "https://cine-sense-94ry.onrender.com",
    docs: "https://cine-sense-94ry.onrender.com/docs",
    image: "/images/projects/cinesense-recommendations.jpg",
    imageAlt: "CineSense recommendations for Death Note with match explanations",
    imagePosition: "center",
    featured: true,
    status: "Live",
    accent: "#ff2a2a",
    details: {
      overview: "CineSense finds titles with similar descriptions, then uses shared viewing patterns to reorder the results and filters out franchise repeats.",
      contribution: "I combined semantic retrieval with graph reranking, improved the recommendation interface and added latency measurements.",
      architecture: "The React client uses FastAPI for title search and recommendations. The service loads precomputed embeddings and graph data for ranking.",
      methodTitle: "Validation method",
      technicalApproach: "Hit Rate@10 measures the share of users with at least one relevant title in their first ten results. The cinesense_v1 and cinesense_two_stage reports use the validation portion of an 80/10/10 train, validation and test split with seed 42.",
      evaluation: [
        "Across 26 curated scenarios, the average discovery rate was 99.62%, with 9.92 distinct franchises per ten results. The worst case was Death Note in Similar mode, where sequels made up 40% of the list.",
        "Catalog coverage measures the share of the catalog reached. In the separate release audit, Model C reached 1.79% and candidate D reached 2.26%. Both failed the diversity check.",
        "The release audit compared C and D on the test split for 1,000 users. D failed with six regression flags. NDCG@10 fell from 0.0833 to 0.0703 (−15.61%) and recall@20 fell 3.74%. D also failed the seed expansion stability check.",
        "The offline scalability run averaged 5.35 ms per recommendation across 188,240 users. Live requests also incur network and service startup time."
      ]
    }
  },
  {
    id: "trainwise",
    title: "TrainWise",
    category: "AI / ML",
    filterCategories: ["AI", "ML", "AI / ML", "Full Stack", "Systems"],
    type: "Fitness Intelligence Platform",
    tagline: "How much weight and how many reps should a lifter aim for next?",
    shortDescription: "TrainWise forecasts next-session targets from workout history. Coaching rules adjust the suggestions using self-reported recovery signals.",
    technologies: [
      "React",
      "Node.js",
      "Express",
      "Python",
      "FastAPI",
      "Scikit-learn",
      "Random Forest",
      "MongoDB Atlas",
      "Recharts",
      "Tailwind CSS"
    ],
    highlights: [
      "Log workouts and review training volume and personal records.",
      "Record sleep duration, sleep quality, soreness, fatigue, stress, nutrition and hydration.",
      "Estimate next-session weight and repetitions with two Random Forest regressors.",
      "Use a rule-based fallback if the prediction service times out."
    ],
    metricsTitle: "Reported mean absolute error · 331 sessions",
    metrics: [
      { label: "Heuristic weight", value: "6.23 kg" },
      { label: "ML-only weight", value: "1.24 kg" },
      { label: "Hybrid weight", value: "3.36 kg" },
      { label: "Heuristic reps", value: "10.97" },
      { label: "ML-only reps", value: "1.02" },
      { label: "Hybrid reps", value: "1.71" }
    ],
    primaryMetric: {
      value: "1.24 kg ML-only weight MAE",
      label: "Hybrid 3.36 kg · Heuristic 6.23 kg · Possible training overlap"
    },
    featuredContext: "Hybrid 3.36 kg · Heuristic 6.23 kg. The 331 sessions may overlap with training data.",
    sources: sources("TrainWise", "f9fb1dd3bd68f8d1900c68a4973e9c02b7a10696", [
      ["Benchmark report", "backend/ml-service/models/benchmark_report.json"],
      ["Chronological split and training", "backend/ml-service/src/train.py"],
      ["Method comparison", "backend/ml-service/src/benchmark.py"]
    ]),
    github: "https://github.com/Sarthak0205/TrainWise",
    live: "", // No verified live URL
    api: "",
    docs: "",
    image: "/images/projects/trainwise-dashboard.png",
    gallery: [
      {
        title: "Dashboard",
        image: "/images/projects/trainwise-dashboard.png",
        caption: "Comprehensive workout tracking dashboard, weekly training volume, and recent session activity."
      },
      {
        title: "Training Guidance",
        image: "/images/projects/trainwise-guidance.png",
        caption: "AI-driven next-session weight and rep recommendations with confidence scores and progressive overload rationale."
      },
      {
        title: "Daily Recovery",
        image: "/images/projects/trainwise-recovery.png",
        caption: "A daily check-in collects seven self-reported recovery indicators."
      },
      {
        title: "Analytics",
        image: "/images/projects/trainwise-analytics.png",
        caption: "Longitudinal volume trends, exercise-specific 1RM progression, and personal record distributions."
      },
      {
        title: "Architecture",
        image: "/images/projects/trainwise-architecture.png",
        caption: "Distributed system design: Node.js Express core backend coupled with Python FastAPI Scikit-learn microservice."
      }
    ],
    imagePosition: "top",
    featured: true,
    status: "GitHub",
    accent: "#ff2a2a",
    details: {
      overview: "Two Random Forest models forecast weight and repetitions from workout history. Coaching rules can adjust the targets using self-reported recovery signals.",
      contribution: "I built the workout logger and recovery check-in, then compared ML forecasts with rule-based and hybrid predictions.",
      architecture: "Node.js and Express handle workout logging and MongoDB storage. A separate Python service runs the trained models behind FastAPI.",
      methodTitle: "Benchmark methods",
      technicalApproach: "The benchmark compares three methods on the last 20% of sessions by date. The heuristic uses fixed progression rules. ML-only uses the model predictions directly. The hybrid adds coaching rules to those predictions.",
      evaluation: [
        "Relative to the heuristic, weight MAE fell by about 80% for ML alone and 46% for the hybrid. These reductions use unrounded errors from the report.",
        "After the initial 80/20 evaluation, the training script refits both models on all sessions. The comparison script loads the saved models, so the 331 sessions may overlap with training data. The reported errors cannot establish accuracy on unseen workouts."
      ]
    }
  },
  {
    id: "studyflow",
    title: "StudyFlow",
    category: "Full Stack",
    filterCategories: ["Full Stack", "Systems"],
    type: "Scheduling & Systems",
    tagline: "How should a study plan change after a missed session?",
    shortDescription: "StudyFlow ranks topics using six signals and reschedules unfinished work within the student's daily time budget.",
    technologies: [
      "React",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Sequelize",
      "TanStack Query",
      "Zustand",
      "Zod",
      "JWT",
      "Jest"
    ],
    highlights: [
      "Clone a public plan into a private workspace.",
      "Review why a topic was scheduled and how daily capacity limits affect the plan.",
      "Redistribute missed work while limiting the share of each day spent catching up.",
      "Unit tests exercise deterministic scheduling and flag workloads that cannot fit."
    ],
    metricsTitle: "Priority score weights · priority_balanced_v1",
    metrics: [
      { label: "Deadline urgency", value: "30%" },
      { label: "Workload", value: "25%" },
      { label: "Difficulty", value: "15%" },
      { label: "Progress gap", value: "15%" },
      { label: "Feedback", value: "10%" },
      { label: "Revision", value: "5%" }
    ],
    primaryMetric: {
      value: "6-factor scheduler",
      label: "30% deadline urgency · 25% workload · 10% feedback"
    },
    sources: sources("StudyFlow", "7e4e4d70547cba3358ba723574790f0d2359da32", [
      ["Weights and constraints", "backend/src/modules/scheduler/engine/scheduler.constants.js"],
      ["Scoring formula", "backend/src/modules/scheduler/engine/scoring.service.js"],
      ["Scheduler tests", "backend/tests/unit/scheduler.test.js"]
    ]),
    github: "https://github.com/Sarthak0205/StudyFlow",
    live: "https://studyflow-puce-five.vercel.app",
    api: "",
    docs: "https://studyflow-api-hddv.onrender.com/api/v1/docs",
    image: "/images/studyflow.png",
    imagePosition: "top",
    featured: false,
    status: "Live",
    accent: "#ff2a2a",
    details: {
      overview: "StudyFlow ranks unfinished topics and redistributes work across the remaining days without exceeding daily study limits.",
      contribution: "I implemented the scheduling algorithm and organized the backend into modules for planning, scheduling and logging.",
      scope: "The dashboard requires sign-in. The weights describe how priorities are calculated. They do not measure learning outcomes.",
      architecture: "A React client connects to a modular Express application. Separate modules handle plans, topics, scheduling and study logs. Sequelize manages the PostgreSQL records.",
      technicalApproach: "The scheduler computes a weighted sum of six normalized signals. It uses that priority score alongside daily capacity and session constraints, then records the reasons for each allocation. The percentages describe configuration choices."
    }
  },
  {
    id: "sweta-enterprises",
    title: "Sweta Enterprises",
    category: "Full Stack",
    filterCategories: ["Full Stack", "Systems"],
    type: "B2B Platform",
    tagline: "How can buyers request a quote and staff track the inquiry?",
    shortDescription: "Buyers filter products and submit inquiries. Staff review requests, update their status and manage the catalog from an admin panel.",
    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Mongoose",
      "JWT",
      "bcrypt",
      "Tailwind CSS",
      "Recharts",
      "Axios"
    ],
    highlights: [
      "Filter products across Surfactants, Personal Care, Emulsifiers and Industrial.",
      "Validate contact details, product and quantity. Check the GST format when a number is supplied.",
      "Track each inquiry as pending, contacted, completed or cancelled.",
      "Review dashboard statistics and manage catalog entries."
    ],
    metricsTitle: "API routes by resource · HTTP method and path",
    metrics: [
      { label: "Products", value: "5" },
      { label: "Inquiries", value: "3" },
      { label: "Admin login", value: "1" },
      { label: "Dashboard", value: "1" }
    ],
    primaryMetric: {
      value: "10 API routes",
      label: "5 product · 3 inquiry · 1 login · 1 dashboard"
    },
    sources: sources("sweta-enterprises", "06beca4e9d3c67d8307e92e92b1e4eb72fe6722a", [
      ["Inquiry statuses", "server/constants/inquiry-status.js"],
      ["Product categories", "server/constants/product-categories.js"],
      ["Inquiry validation", "server/validators/inquiry.validator.js"],
      ["Route registration", "server/app.js"],
      ["Products", "server/routes/product.routes.js"],
      ["Inquiries", "server/routes/inquiry.routes.js"],
      ["Admin login", "server/routes/admin.routes.js"],
      ["Dashboard", "server/routes/dashboard.routes.js"]
    ]),
    github: "https://github.com/Sarthak0205/sweta-enterprises",
    live: "",
    api: "",
    docs: "",
    image: "/images/projects/sweta-inquiries.svg",
    imageAlt: "Inquiry status diagram showing pending, contacted, completed and cancelled",
    imagePosition: "center",
    featured: false,
    status: "GitHub",
    accent: "#ff2a2a",
    details: {
      overview: "A buyer can request a quote for a specific product and quantity. Staff can then see the request alongside other inquiries and record its status.",
      contribution: "I built the catalog and inquiry workflow and added the admin dashboard for monitoring requests.",
      scope: "The route count describes the API surface. The diagram shows supported statuses, with no required order after the initial pending state.",
      architecture: "The customer site and admin panel use a Node.js and Express API. Mongoose stores product and inquiry records in MongoDB.",
      technicalApproach: "New inquiries default to pending. The update validator accepts any of the four defined statuses. The route count treats different HTTP methods on the same path as separate operations."
    }
  }
];
