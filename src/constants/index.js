export const HERO_CONTENT = {
  label: "AI Engineer · Aerospace · Forward Deployed",
  headline: "I build AI that aerospace engineers trust.",
  subheadline:
    "AI engineer and founder who has spent the last three years inside aerospace — at Pratt & Whitney, then forward-deployed on its turbine-disk lines with my own startup. I connect fragmented maintenance, inspection, and telemetry data into one source of truth, then put ML and AI agents on top that engineers can review, understand, and sign off on.",
  cta: {
    primary: { text: "See my aerospace work", href: "#aerospace" },
    secondary: { text: "Visit Cogentic", href: "https://cogentichq.com/" },
    tertiary: { text: "Get in Touch", href: "#contact" },
  },
  rotatingRoles: ["AI agents", "aerospace data platforms", "ML for production lines", "human-in-the-loop AI"],
  highlights: ["2.5+ yrs at Pratt & Whitney", "3 aerospace patents pending", "Forward-deployed founder"],
};

export const IMPACT_STATS = [
  { value: 38.2, suffix: "%", label: "MAE improvement", detail: "Over Pratt & Whitney's best internal production model" },
  { value: 23, suffix: "%", label: "Gain in conforming parts", detail: "Turbine-disk lines, Cogentic × Pratt & Whitney" },
  { value: 15, suffix: "%", label: "Fewer quality notifications", detail: "From surfacing unified signals to engineers in near real time" },
  { value: 25, suffix: "%", label: "Lower prediction error", detail: "Cogentic platform in aerospace manufacturing" },
  { value: 16, suffix: "%", label: "Less downtime", detail: "SPC & anomaly-detection systems at Pratt & Whitney" },
  { value: 3, prefix: "$", suffix: "M+", label: "Potential annual savings", detail: "Bayesian NN systems cutting scrap & rework" },
];

export const AEROSPACE = {
  intro:
    "Every aerospace operation I've worked in had the same problem: the data engineers need lives in five systems that don't talk to each other. My work follows one pattern — connect what's already there, unify it into one trustworthy model, then let software do the heavy lifting while engineers stay in control.",
  steps: [
    {
      step: "Connect",
      title: "Plug into the systems that already run the floor",
      body:
        "Built and maintained OPC-UA event-driven ETL pipelines on a live Pratt & Whitney production system, pulling process telemetry, maintenance records, and PI Web inspection data without replacing anything upstream.",
      proof: ["500K+ telemetry points / hour", "2M+ records / day", "OPC-UA · PI Web API · Kafka"],
    },
    {
      step: "Unify",
      title: "One source of truth engineers can query",
      body:
        "Architected a Bronze → Silver → Gold medallion lifecycle with versioned schemas and data-quality contracts, so telemetry, maintenance, and inspection data stay linked and reliable as upstream systems change.",
      proof: ["Versioned schemas", "Data-quality contracts", "Reproducible lineage"],
    },
    {
      step: "Act",
      title: "AI that does the work, engineers that sign off",
      body:
        "Shipped Claude-powered agents that plan tasks and call third-party systems through MCP, plus an AutoML engine whose LLM guidance and SHAP explanations show engineers exactly why a model says what it says.",
      proof: ["Claude agents + MCP tools", "SHAP explainability", "Human review by design"],
    },
  ],
  principles: [
    { title: "Engineers stay in control", body: "Models and agents explain their reasoning. People review and approve." },
    { title: "Work on top of existing systems", body: "Integrate with what the operation already trusts instead of replacing it." },
    { title: "Measure it on the floor", body: "Success is fewer quality notifications and less downtime, not a demo." },
    { title: "Own it end to end", body: "From the customer conversation to the pipeline to the deployed model." },
  ],
};

export const MARQUEE_TECH = [
  "Python", "TypeScript", "React", "FastAPI", "Claude API", "MCP", "AutoGluon", "XGBoost",
  "LightGBM", "Kafka", "PostgreSQL", "Redis", "Docker", "Kubernetes", "Terraform", "AWS",
  "GCP", "OPC-UA", "PI Web API", "SHAP", "DuckDB", "GitHub Actions", "C++", "Go",
];

export const AEROML = {
  title: "AeroML",
  subtitle: "No-Code AutoML Platform for Aerospace Manufacturing",
  summary:
    "AeroML is a local-first no-code AutoML platform built for aerospace manufacturing teams. I led a team of 10+ engineers to design and ship an end-to-end ML system that lets non-technical users ingest, clean, visualize, train, evaluate, and deploy predictive models. In a Wire EDM defect-prediction use case for Pratt & Whitney, AeroML outperformed the best internal baseline by 38.2% MAE, while reducing model-building time from weeks to minutes.",
  videoUrl: "https://drive.google.com/file/d/1AyQwt_PZ091EtPpPlzbzziFQuU69pJsA/view?usp=sharing",
  links: {
    presentation:
      "https://drive.google.com/file/d/1AyQwt_PZ091EtPpPlzbzziFQuU69pJsA/view?usp=sharing",
    github: "https://github.com/Aymane-Arfaoui",
    contact: "#contact",
  },
  metrics: [
    { value: "38.2%", label: "MAE Improvement", detail: "vs Pratt & Whitney internal baseline" },
    { value: "10+", label: "Engineers Led", detail: "Full cross-functional team" },
    { value: "Minutes", label: "Model Build Time", detail: "Down from weeks" },
    { value: "Local-First", label: "Secure Desktop", detail: "Data stays on-device" },
  ],
  problem:
    "Aerospace manufacturing teams sit on valuable process data, but building ML models requires data scientists, manual cleaning, Jupyter notebooks, and long iteration cycles. Teams at Pratt & Whitney needed weeks to go from raw manufacturing data to a usable predictive model.",
  solution:
    "AeroML turns the entire ML lifecycle into a guided desktop workflow. Non-technical engineers upload a CSV, clean it with one click, visualize quality trends, train models via AutoML, compare results on a leaderboard, and deploy predictions — all without writing a single line of code.",
  architecture: [
    {
      stage: "Bronze",
      title: "Raw Ingestion",
      description:
        "Raw CSV/Excel data ingested as-is. Schema detected, metadata captured, lineage tracked from the first byte.",
      color: "from-amber-700 to-amber-500",
    },
    {
      stage: "Silver",
      title: "Cleaned & Validated",
      description:
        "Automated cleaning, type inference, null handling, outlier detection, and schema validation. Fully reproducible transformations.",
      color: "from-slate-400 to-slate-300",
    },
    {
      stage: "Gold",
      title: "Analytics-Ready",
      description:
        "Feature-engineered datasets powering visualizations, AutoML training, evaluation leaderboards, and prediction endpoints.",
      color: "from-yellow-500 to-amber-400",
    },
  ],
  features: [
    { title: "CSV / Excel Upload", description: "Drag-and-drop data ingestion with automatic format detection" },
    { title: "Dataset Profiling", description: "Statistical summaries, distributions, and data-quality scores" },
    { title: "Automated Cleaning", description: "One-click null handling, outlier removal, and type casting" },
    { title: "Data Quality Report", description: "Visual report cards highlighting issues and cleaning actions" },
    { title: "Visual Dashboards", description: "Interactive charts for trends, correlations, and distributions" },
    { title: "AutoML Training", description: "CASH-style model search with AutoGluon-level experimentation" },
    { title: "Evaluation Leaderboard", description: "Side-by-side model comparison with metrics and rankings" },
    { title: "Prediction Interface", description: "Upload new data, select a model, get instant predictions" },
    { title: "Desktop Packaging", description: "Electron-wrapped local-first app — no cloud dependency required" },
  ],
  role: "Founder, technical lead, and team lead. Architected the system, defined the roadmap, coordinated a team of 10+ engineers across frontend, backend, ML, deployment, and documentation. Directed backend and ML strategy, led stakeholder communication with Pratt & Whitney, executed release management, and delivered the final presentation.",
  techStack: [
    "Python",
    "FastAPI",
    "Electron",
    "React",
    "TypeScript",
    "Docker",
    "GitHub Actions",
    "Pandas",
    "NumPy",
    "scikit-learn",
    "AutoML",
    "PostgreSQL",
    "DuckDB",
    "Parquet",
    "CI/CD",
  ],
  impact: {
    headline: "38.2% better MAE than Pratt & Whitney's best internal model.",
    points: [
      "Advanced ML models built in minutes instead of weeks",
      "Local-first secure deployment — data never leaves the device",
      "Reusable platform generalizable beyond aerospace manufacturing",
      "Medallion architecture ensuring reproducibility and data lineage",
    ],
  },
};

export const PROJECTS = [
  {
    title: "AeroML",
    type: "No-Code AutoML Platform",
    description:
      "Led 10+ engineers to ship a local-first AutoML platform for Pratt & Whitney. Outperformed their best internal model by 38.2% MAE in Wire EDM defect prediction.",
    technologies: ["Python", "FastAPI", "Electron", "React", "AutoML", "Docker"],
    metric: "38.2% MAE Improvement",
    href: "#aeroml",
    featured: true,
  },
  {
    title: "Cogentic",
    type: "Data Engineering & ML for Manufacturing",
    description:
      "Co-founded an AI startup whose full-stack platform centralizes fragmented production data and automates ML workflows for industrial manufacturing. Deployed in aerospace manufacturing, reducing prediction error by 25%.",
    technologies: ["Python", "FastAPI", "React", "TypeScript", "Docker", "AutoML"],
    metric: "25% Lower Prediction Error",
    href: "https://cogentichq.com/",
    featured: true,
  },
  {
    title: "Dataground",
    type: "AI Math Explainer",
    description:
      "Desktop app that transforms screenshots of math problems into animated video explanations using Manim and AI.",
    technologies: ["Electron", "Python", "Manim", "OpenAI API", "AWS"],
    href: "https://trydataground.com",
    github: "https://github.com/Aymane-Arfaoui/Almentor",
    featured: false,
  },
];

export const EXPERIENCES = [
  {
    period: "03/2026 – Present",
    role: "Co-Founder & CEO",
    company: "Cogentic",
    location: "Montreal, QC",
    description:
      "Co-founded an AI startup building data engineering and machine learning solutions for industrial manufacturing. Led a forward-deployed engagement with Pratt & Whitney, connecting a live production system to our platform and unifying process telemetry, maintenance records, and PI Web inspection data into one queryable source of truth. On turbine-disk lines this drove a 23% gain in conforming-part quality and 15% fewer quality notifications, and our models cut prediction error by 25%.",
    technologies: ["Python", "FastAPI", "React", "TypeScript", "OPC-UA", "Docker", "AutoML"],
    impact: "23% More Conforming Parts",
    href: "https://cogentichq.com/",
  },
  {
    period: "04/2026 – 07/2026",
    role: "AI / Software Engineer",
    company: "Lexsy AI",
    location: "Remote",
    description:
      "Developed autonomous AI agents and cloud infrastructure for legal-tech applications. Built Python agents powered by Claude that plan tasks and act on third-party systems through MCP, with real-time voice and screen sharing so people could collaborate with and supervise the agent as it worked. Deployed and optimized the services on AWS with Docker, improving inference efficiency through caching, model routing, and context optimization.",
    technologies: ["Python", "Claude API", "MCP", "AWS", "Docker"],
    impact: "Agents in Production",
  },
  {
    period: "09/2023 – 04/2026",
    role: "Software Engineer / ML Infrastructure",
    company: "Pratt & Whitney / RTX",
    location: "Longueuil, QC",
    description:
      "Built backend and ML infrastructure for aerospace manufacturing. Ingested 500K+ telemetry points per hour through OPC-UA event-driven pipelines, ran ETL processing 2M+ records a day, and shipped SPC and anomaly-detection systems that cut downtime 16%. Invented Bayesian Monte Carlo surrogate models for uncertainty-aware predictions (patent pending) and led the AeroML platform that beat the best production baseline by 38.2% MAE.",
    technologies: ["Python", "FastAPI", "React", "OPC-UA", "AWS", "TensorFlow", "Docker"],
    impact: "38.2% MAE Improvement · $3M+ Potential Savings",
  },
];

export const SKILLS = {
  languages: ["Python", "C++", "C", "Java", "JavaScript", "SQL", "Go", "Bash/Shell"],
  software_engineering: [
    "Software Development",
    "Systems Engineering",
    "Software Design",
    "Version Control",
    "Automation",
    "CI/CD",
    "SRE",
    "Reliability Engineering",
  ],
  backend_systems: [
    "FastAPI",
    "Node.js",
    "Kafka",
    "RabbitMQ",
    "PostgreSQL",
    "Redis",
    "MQTT",
    "OPC-UA",
    "ETL / Medallion",
    "Distributed Systems",
  ],
  ai_ml: [
    "LLMs",
    "AI Agents",
    "Claude API",
    "MCP / Tool Use",
    "Explainable AI (SHAP)",
    "Bayesian Methods",
    "AutoML / HPO",
    "CASH Algorithms",
    "Data Analysis",
    "Simulation",
    "scikit-learn",
    "NumPy",
    "Pandas",
  ],
  infra_cloud: [
    "Terraform",
    "Docker",
    "Kubernetes",
    "AWS EC2/EKS/S3",
    "GCP GKE/GCS",
    "Tailscale",
    "GitHub Actions",
  ],
};

export const EDUCATION = [
  {
    institution: "Georgia Institute of Technology",
    degree: "Master of Science in Computer Science",
    period: "09/2026 – 05/2028",
    highlight: true,
  },
  {
    institution: "Concordia University, Gina Cody School of Engineering",
    degree: "Bachelor of Engineering in Software Engineering",
    period: "09/2022 – 05/2026",
    exchange: {
      institution: "San Francisco State University",
      label: "Exchange Term",
      gpa: "3.7/4.0",
    },
  },
];

export const PATENTS = [
  {
    title: "Scalable Bayesian Monte Carlo for Aerospace EDM",
    status: "Patent Pending",
    description:
      "Surrogate-model-driven framework predicting electrode consumption using UTM-based depth sensing. Potential to save millions annually in manufacturing costs.",
  },
  {
    title: "Reality-Gap Analysis for Digital Twins",
    status: "Patent Pending",
    description:
      "Minimizes simulation-to-reality discrepancies using domain, physics-guided, and context losses with Lagrangian-based error detection.",
  },
  {
    title: "3D Visualization via Dirichlet-to-Neumann Maps",
    status: "Patent Pending",
    description:
      "Novel approach to 3D visualization of complex mathematical models and simulations for aerospace engineering applications.",
  },
];

export const LEADERSHIP = [
  {
    role: "VP Sponsorship",
    organization: "Engineering & Computer Science Association",
    description:
      "Secured corporate sponsorships for hackathons and student tech initiatives at Concordia University.",
  },
  {
    role: "Student Ambassador",
    organization: "San Francisco State University Exchange Program",
    description:
      "Represented the international exchange program and supported incoming students during the SFSU term.",
  },
];

export const CONTACT = {
  name: "Aymane Arfaoui",
  location: "Montreal, QC",
  email: "arfaouiaymane@hotmail.com",
  phone: "514-632-8622",
  linkedin: "https://www.linkedin.com/in/aymanearfaoui",
  github: "https://github.com/Aymane-Arfaoui",
  portfolio: "https://aymanearfaoui.vercel.app",
  cogentic: "https://cogentichq.com/",
  aeromlPresentation:
    "https://drive.google.com/file/d/1AyQwt_PZ091EtPpPlzbzziFQuU69pJsA/view?usp=sharing",
};
