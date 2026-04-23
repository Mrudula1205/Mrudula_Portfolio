export type NavItem = {
  id: string;
  label: string;
};

export type EducationItem = {
  degree: string;
  school: string;
  duration: string;
  details: string;
};

export type ExperienceItem = {
  role: string;
  company: string;
  duration: string;
  impact: string[];
  stack: string[];
};

export type ProjectItem = {
  title: string;
  description: string;
  impact: string;
  stack: string[];
  links: {
    demo?: string;
    repo?: string;
  };
};

export type CertificationItem = {
  name: string;
  issuer: string;
  year: string;
  credentialLink?: string;
};

export const profile = {
  name: "Mrudula Rahate",
  role: "Associate AI Engineer",
  location: "Dubai, UAE",
  photo: "https://avatars.githubusercontent.com/u/91323146?v=4",
  summary:
    "AI Engineer with a B.E. in Computer Science and Minor in Data Science, focused on production-ready GenAI systems for applied AI, automation, and cybersecurity use cases.",
  mission:
    "Building reliable AI products from idea to deployment using RAG architectures, LLM guardrails, and measurable evaluation frameworks.",
  highlights: [
    "Built and deployed AI systems on GCP and Vertex AI",
    "Delivered research and monitoring automation used in production",
    "Strong focus on LLM safety, quality, and practical business impact",
  ],
};

export const navItems: NavItem[] = [
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

export const education: EducationItem[] = [
  {
    degree: "B.E. in Computer Science (Minor in Data Science)",
    school: "Birla Institute of Technology and Science (BITS), Pilani - Dubai Campus",
    duration: "2021 - 2025",
    details: "Graduated with CGPA 9.17/10.0 with emphasis on data science, machine learning, and engineering systems.",
  },
  {
    degree: "Higher Secondary (Grade 12) and Secondary (Grade 10)",
    school: "Indian High School, Dubai",
    duration: "Completed 2021",
    details: "Grade 12: 94.8% and Grade 10: 94.5%.",
  },
];

export const experience: ExperienceItem[] = [
  {
    role: "AI Engineer Intern",
    company: "Deriv, Dubai, UAE",
    duration: "Feb 2025 - Oct 2025",
    impact: [
      "Built an LLM-powered research automation tool using LangChain and Tavily APIs, reducing manual research from hours to minutes.",
      "Developed and deployed an AI monitoring platform on GCP to track 25 keywords across 30 countries and deliver real-time Slack alerts.",
      "Designed a Partner Intelligence Dashboard with SQL and Next.js to support growth and retention decisions across thousands of partners.",
      "Built a Vertex AI RAG-powered Slack assistant using historical support data and internal documentation with an LLM-as-judge evaluation setup.",
    ],
    stack: ["Python", "LangChain", "Vertex AI", "GCP", "SQL", "Next.js", "Slack APIs"],
  },
];

export const projects: ProjectItem[] = [
  {
    title: "AI-SOC-Triage",
    description:
      "AI-assisted SOC incident triage platform that ingests alerts, enriches IOCs with threat intelligence APIs, and maps incidents to MITRE ATT&CK tactics.",
    impact: "Enabled contextual and structured triage flows with guardrails for severity classification and escalation recommendations.",
    stack: ["Python", "Streamlit", "Groq LLM", "MITRE ATT&CK", "AbuseIPDB"],
    links: {
      repo: "https://github.com/Mrudula1205/AI-SOC-Triage",
    },
  },
  {
    title: "FinRAG",
    description:
      "SEC 10-K financial analysis system using hybrid retrieval with ChromaDB, BM25, reciprocal rank fusion, and reranking.",
    impact: "Built a containerized end-to-end pipeline that reduced financial analysis time from hours to seconds.",
    stack: ["Python", "FastAPI", "React", "ChromaDB", "LangChain", "Docker"],
    links: {
      repo: "https://github.com/Mrudula1205/FinRAG",
    },
  },
  {
    title: "Hate-Speech-Detection",
    description:
      "ML and deep learning project for hate speech detection across Twitter and Instagram datasets.",
    impact: "Explored supervised and unsupervised learning approaches for more robust social media moderation signals.",
    stack: ["Python", "NLP", "Jupyter", "Scikit-learn", "Deep Learning"],
    links: {
      repo: "https://github.com/Mrudula1205/Hate-Speech-Detection",
    },
  },
];

export const certifications: CertificationItem[] = [
  {
    name: "AWS Certified AI Practitioner",
    issuer: "Amazon Web Services",
    year: "2026",
    credentialLink: "https://aws.amazon.com/certification/",
  },
];

export const contact = {
  email: "mrudula.rahate12@gmail.com",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/mrudula-rahate/" },
    { label: "GitHub", href: "https://github.com/Mrudula1205" },
    { label: "Kaggle", href: "https://www.kaggle.com/mrudularahate" },
    { label: "X", href: "https://x.com/mrudula_125" },
  ],
};
