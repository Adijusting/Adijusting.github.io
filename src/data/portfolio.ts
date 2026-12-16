export interface Project {
  slug: string;
  title: string;
  banner: "graph" | "documents" | "terrain" | "network" | "trend" | "query" | "survey";
  tags: string[];
  bullets: string[];
  repoUrl?: string;
  demoUrl?: string;
}

export interface Role {
  title: string;
  org: string;
  mode: string;
  period: string;
  bullets: string[];
}

export interface LeadershipEntry {
  title: string;
  org: string;
  short: string;
  period: string;
  bullets: string[];
}

export interface VolunteerEntry {
  short: string;
  title: string;
  period: string;
  detail: string;
}

export interface Certification {
  name: string;
  issuer: string;
  year?: string;
  detail?: string;
}

export interface SkillRow {
  category: string;
  items: string[];
}

export interface ResumeFile {
  kind: string;
  label: string;
  note: string;
  href: string;
}

export interface TileLink {
  label: string;
  /** External URL (contact tiles). */
  href?: string;
  /** Section id on this page for quick links, e.g. "projects". */
  id?: string;
  value?: string;
}

const email = "deshpandeaditya806@gmail.com";

export const links: {
  email: string;
  /** Web compose link: opens in the browser, unlike mailto: which dies without a mail handler. */
  emailCompose: string;
  github: string;
  linkedin: string;
} = {
  email,
  emailCompose: `https://mail.google.com/mail/?view=cm&fs=1&to=${email}`,

  github: "https://github.com/Adijusting",
  linkedin: "https://www.linkedin.com/in/aditya-deshpande-ml",
};

export const hero = {
  h1Line1: "Hello.",
  h1Line2: "I'm Aditya.",
} as const;

export const quickLinks: TileLink[] = [
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "skills" },
  { label: "Experience", id: "experience" },
  { label: "Contact", id: "contact" },
];

export const navSections = [
  { id: "top", label: "Home" },
  { id: "resumes", label: "Resume" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "leadership", label: "Leadership" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const projects: Project[] = [
  {
    slug: "text-to-sql-qlora",
    title: "Text-to-SQL QLoRA Fine-Tuning",
    banner: "query",
    tags: ["Python", "PyTorch", "Hugging Face", "PEFT", "bitsandbytes", "Gradio"],
    bullets: [
      "Fine-tuned Qwen2.5-1.5B-Instruct with 4-bit QLoRA (1.18% trainable parameters) on 2,500 schema-grouped Text-to-SQL examples using a single free-tier T4 GPU.",
      "Improved unseen-schema Exact Match from 12.8% (zero-shot) to 64.4%, a +15.2 pp gain over a 3-shot baseline, with 95.2% SQLite execution validity.",
      "Performed categorized error analysis and deployed a live Gradio demo on Hugging Face Spaces.",
    ],
    demoUrl: "https://huggingface.co/spaces/Adijusting/qwen2.5-text2sql-demo",
  },
  {
    slug: "graphrag-engine",
    title: "GraphRAG Academic Synthesis Engine",
    banner: "graph",
    tags: ["Python", "LangChain", "Neo4j AuraDB", "Groq", "Streamlit"],
    bullets: [
      "Knowledge-graph pipeline using LLMGraphTransformer to index 50+ research papers into Neo4j across 5 node types and 5 relationship types.",
      "Deterministic Cypher query generation (Llama-3 70B via Groq) with multi-hop retrieval, enabling cross-paper synthesis that standard vector-only RAG does not provide.",
    ],
    repoUrl: "https://github.com/Adijusting/Research_Reconstructor",
  },
  {
    slug: "documind",
    title: "DocuMind: Local-First RAG Platform",
    banner: "documents",
    tags: ["Python", "FastAPI", "Qdrant", "Ollama", "React", "Docker"],
    bullets: [
      "Local-first RAG platform (FastAPI, Qdrant, Ollama with Llama 3.2) for querying multiple PDFs with no API cost and full data privacy.",
      "Two-stage hybrid retrieval: dense and sparse embeddings fused with Reciprocal Rank Fusion, then reranked with a FlashRank cross-encoder.",
      "Visual PDF citation engine (PyMuPDF) and an evaluation harness tracking Hit@k and MRR to benchmark retrieval accuracy.",
    ],
    repoUrl: "https://github.com/Adijusting/DocuMind",
  },
  {
    slug: "pinn-flood-simulation",
    title: "PINN Flood Simulation",
    banner: "terrain",
    tags: ["Python", "PyTorch", "ERA5", "SRTM", "Sentinel-1 SAR"],
    bullets: [
      "Physics-Informed Neural Network built from scratch in PyTorch to simulate the 2021 Ahr Valley flood.",
      "Integrates ERA5 climate data and SRTM topography, and validates predictions against raw Sentinel-1 SAR satellite imagery.",
    ],
    repoUrl: "https://github.com/Adijusting/PINN_Project",
  },
  {
    slug: "neural-network-from-scratch",
    title: "Neural Network from Scratch",
    banner: "network",
    tags: ["Python", "NumPy", "Scikit-Learn", "Pandas", "SMOTE", "Jupyter"],
    bullets: [
      "Implementation of a neural network from scratch.",
      "Applied to credit card fraud detection with Scikit-Learn and Pandas, applying SMOTE.",
    ],
    repoUrl: "https://github.com/Adijusting/neural_network",
  },
  {
    slug: "stock-trend-predictor",
    title: "Stock Trend Predictor",
    banner: "trend",
    tags: ["Python", "Scikit-Learn", "yfinance", "Pandas", "Seaborn"],
    bullets: [
      "Terminal-based stock trend predictor using Logistic Regression on real market data fetched with yfinance.",
      "Engineers features like percentage change, moving average and volume to predict an uptrend or downtrend.",
      "Saves a visualized trend graph with the predicted movement as a PNG using Seaborn.",
    ],
    repoUrl: "https://github.com/Adijusting/Stock-Trend-Predictor",
  },
  {
    slug: "d2c-consumer-behavior",
    title: "Consumer Behavior Analysis: D2C Repeat Purchase Drivers",
    banner: "survey",
    tags: ["Python", "Pandas", "Statistical Testing", "Customer Segmentation", "Market Research"],
    bullets: [
      "Led an independent consumer research study for a D2C personal care brand with 120+ respondents, identifying repeat-purchase drivers through statistical testing and customer segmentation.",
      "Delivered a 3-point retention strategy (loyalty tiers, targeted discounting) projected to lift repeat purchases by up to 20%, via a stakeholder-ready report and deck.",
    ],
  },
];

export const skillRows: SkillRow[] = [
  { category: "Languages", items: ["Python (Advanced)", "C++", "MATLAB"] },
  {
    category: "ML / DL",
    items: ["PyTorch", "TensorFlow", "Scikit-Learn", "XGBoost", "Deep Learning", "1D-CNN", "SMOTE", "OpenCV"],
  },
  {
    category: "NLP & GenAI",
    items: [
      "Generative AI",
      "RAG",
      "LangChain",
      "OpenAI API",
      "Model Context Protocol (MCP)",
      "Sentence Transformers",
      "Prompt Engineering",
      "Neo4j",
    ],
  },
  {
    category: "Data",
    items: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "EDA", "Data Science", "Data Visualisation"],
  },
  { category: "MLOps & Cloud", items: ["FastAPI", "Docker", "AWS (EC2, S3)", "REST APIs"] },
  {
    category: "Robotics",
    items: ["ROS 2", "NVIDIA Jetson", "TensorRT", "ONNX", "Real-Time Inference", "Autonomous Systems"],
  },
  { category: "Dev Tools", items: ["Git", "Linux", "Bash"] },
  {
    category: "Design",
    items: [
      "Adobe Photoshop (CS6 Certified)",
      "Canva",
      "Brand Identity Design",
      "Poster & Social Media Creatives",
    ],
  },
  {
    category: "Business & Consulting",
    items: [
      "Business Case Analysis",
      "Project Management",
      "Client/Brand Communication",
      "Stakeholder Management",
      "Market Research",
      "Data-Driven Decision Making",
    ],
  },
  {
    category: "Leadership",
    items: [
      "Team Leadership",
      "Event Management",
      "Cross-Functional Collaboration",
      "Public Speaking",
    ],
  },
];

export const experiences: Role[] = [
  {
    title: "Data Science Trainee",
    org: "Instructo",
    mode: "Remote",
    period: "Sept 2025 – Dec 2025",
    bullets: [
      "Built and evaluated ML models for movie review sentiment analysis with Scikit-Learn and XGBoost; feature engineering and model selection improved processing efficiency by 35%.",
      "Ran EDA on 10,000+ review records using Pandas, NumPy and Matplotlib, surfacing sentiment and tone patterns that informed model design.",
      "Designed and trained a neural network from scratch for credit card fraud detection using Scikit-Learn and Pandas, applying SMOTE.",
    ],
  },
  {
    title: "Graphic Design Intern",
    org: "Campus Connect",
    mode: "Thapar Venture Lab · Startup",
    period: "Aug 2024 – Aug 2026",
    bullets: [
      "Designed the company's official logo and core brand visual identity, adopted as the primary brand mark across all platforms.",
      "Created promotional posters and event creatives for multiple events, ensuring consistent branding across campaigns.",
    ],
  },
  {
    title: "Design Intern",
    org: "Fooddle",
    mode: "Thapar Venture Lab · Startup",
    period: "Jun 2024 – Aug 2024",
    bullets: [
      "Produced posters and social media creatives as part of a design team, working directly with the founding team to iterate on social media activation and drive campus engagement.",
    ],
  },
];

export const leadership: LeadershipEntry[] = [
  {
    title: "General Secretary",
    org: "Paryawaran Welfare Society (PWS)",
    short: "General Secretary · PWS",
    period: "Aug 2025 – Aug 2026",
    bullets: [
      "Led a 150-member society, rising from Core Member; organised 3 large-scale events (2 sustainability carnivals, 1 environmental awareness hackathon) through end-to-end planning and stakeholder coordination.",
      "As Overall Event Coordinator, delivered ECONGIMA (logistics, vendors, volunteers) within budget; as Event Management Head, cut event preparation lead time by 60% with standardised planning frameworks.",
    ],
  },
  {
    title: "General Secretary",
    org: "Mecivions (Research Society)",
    short: "General Secretary · Mecivions",
    period: "Jan 2026 – Aug 2026",
    bullets: [
      "Founding General Secretary of a multidisciplinary research society (Mechanical, Mechatronics, Robotics & AI, Civil); onboarded 120+ members and launched 5 initiatives in the first quarter.",
      "Volunteered in organising a nationwide research conference at Thapar University (April 2026), coordinating logistics and participant engagement.",
    ],
  },
  {
    title: "Deputy PR & Content Head",
    org: "Saturnalia 51",
    short: "Deputy PR & Content Head · Saturnalia 51",
    period: "Aug 2026 – Dec 2026",
    bullets: ["Led a 50-student team running campus-wide PR campaigns, gathering crowds for all 3 pre-events."],
  },
];

export const volunteering: VolunteerEntry[] = [
  {
    short: "PWS",
    title: "Core Member",
    period: "2023 – 2025",
    detail:
      "Worked as a core member at Paryawaran Welfare Society (PWS), handling responsibilities like design, creativity and content, and managed cultural events as Event Management Head and Overall Event Coordinator with a footfall of around 5,000 and a team of around 50 members. This experience helped develop my confidence, leadership and teamwork skills.",
  },
  {
    short: "LitSoc · Cineaste",
    title: "Convener",
    period: "Aug 2024 – Jan 2025",
    detail:
      "Worked at the Cineaste subsociety of the Literary Society (LitSoc) as a movie reviewer: we would discuss a movie and then post the insights about that movie as an Instagram post every week. This helped me work on my critical thinking skills.",
  },
  {
    short: "Saturnalia",
    title: "Executive Committee Member of Design",
    period: "Nov 2024 – Nov 2025",
    detail:
      "Worked as a design core member and Executive Committee member at Saturnalia, the university's annual cultural fest, handling tasks like designing sponsor stall flexes, Instagram stories, faculty invitations and ID cards. During this experience I learnt to use various design software and improved my leadership and hard-working ability.",
  },
  {
    short: "Food Festival",
    title: "Creativity Executive Committee",
    period: "Jan – Feb 2025",
    detail:
      "Served on the Creativity Executive Committee for Thapar Food Festival, contributing to the fest's creative work and on-ground execution alongside the organising team.",
  },
];

export const windowTitles = {
  skills: "Skills",
  certifications: "Certifications",
} as const;

export const education = {
  title: "Education",
  school: "Thapar Institute of Engineering & Technology (Thapar University)",
  location: "Patiala, India",
  degree: "B.E. in Robotics and Artificial Intelligence",
  period: "2023 – 2027",
  cgpa: "7.31 / 10",
};

export const certifications: Certification[] = [
  {
    name: "BCG Data Science Job Simulation",
    issuer: "Boston Consulting Group via Forage",
    year: "2025",
    detail:
      "EDA, churn prediction with Random Forest, and an executive-level insight presentation for a Fortune 500 client scenario.",
  },
  {
    name: "BCG GenAI Job Simulation",
    issuer: "Boston Consulting Group via Forage",
  },
  {
    name: "AI Applied for Business",
    issuer: "Coursera",
  },
  {
    name: "AWS S3 Basics",
    issuer: "Coursera",
  },
  {
    name: "Introduction to Machine Learning",
    issuer: "Duke University via Coursera",
    year: "2024",
  },
];

export const contact = {
  line: "Reach out by email, or find me on LinkedIn and GitHub.",
  tiles: [
    {
      label: "Email",
      href: links.emailCompose,
      value: email,
    },
    {
      label: "Phone",
      href: "tel:+917030392610",
      value: "+91 70303 92610",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/aditya-deshpande-ml",
      value: "linkedin.com/in/aditya-deshpande-ml",
    },
    {
      label: "GitHub",
      href: "https://github.com/Adijusting",
      value: "github.com/Adijusting",
    },
  ] satisfies TileLink[],
};

export const resumes: ResumeFile[] = [
  {
    kind: "AI & ML",
    label: "Machine Learning Resume",
    note: "ML engineering, RAG systems and robotics",
    href: "https://drive.google.com/file/d/1xJ0K_45kcWXadQGpQjvNCTtpu52VQ5dC/view",
  },
  {
    kind: "Non-tech",
    label: "Design & Consulting Resume",
    note: "Design, consumer research and leadership",
    href: "https://drive.google.com/file/d/1Io2kDc-edXYEBgCADRkWgvN0mo0DTtKa/view",
  },
];

export const footer = {
  line: "© Aditya Deshpande",
};
