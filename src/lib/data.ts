export const personalInfo = {
  name: "Kashyap Patel",
  title: "Software Engineer · Full Stack · Cloud Infrastructure · AI/ML Systems",
  tagline: "Engineering systems that scale, survive, and ship.",
  email: "kashyappatel2673@gmail.com",
  phone: "+91-9898318841",
  location: "Noida, India",
  linkedin: "https://www.linkedin.com/in/kashyap-patel2673",
  github: "https://github.com/DeAtHfIrE26",
  leetcode: "https://leetcode.com/u/Kashyap_patel26/",
  resume: "/kashyap-patel-resume.pdf",
  available: true,
  targetRoles: ["Hyderabad", "Pune", "Bengaluru", "Gurgaon", "Noida", "Remote", "International"],
  minSalary: "10 LPA",
} as const;

export type StatItem = {
  value: number;
  suffix?: string;
  decimals?: number;
  label: string;
  sublabel: string;
  accent: "accent" | "cyan" | "success" | "warning";
};

export const stats: readonly StatItem[] = [
  {
    value: 4000,
    suffix: "+",
    label: "Production Endpoints",
    sublabel: "serving live healthcare infrastructure",
    accent: "accent",
  },
  {
    value: 8.54,
    decimals: 2,
    label: "Academic Excellence",
    sublabel: "CGPA · VIT Computer Science",
    accent: "cyan",
  },
  {
    value: 98.7,
    suffix: "%",
    label: "AI Model Precision",
    sublabel: "multimodal facial recognition · inPASS",
    accent: "success",
  },
  {
    value: 3,
    suffix: "",
    label: "Published Research",
    sublabel: "IEEE · INCONSYM · ICICT peer-reviewed",
    accent: "warning",
  },
] as const;

export type ExperienceItem = {
  num: string;
  company: string;
  role: string;
  period: string;
  location: string;
  isCurrent: boolean;
  impact: readonly string[];
  stack: readonly string[];
  link?: string;
};

export const experiences: readonly ExperienceItem[] = [
  {
    num: "01",
    company: "Gentell",
    role: "Junior Application Developer",
    period: "Jul 2025 – Present",
    location: "Noida, India",
    isCurrent: true,
    impact: [
      "Sole architect of Gentell MyOrders — a mission-critical Next.js + .NET + Azure platform powering 4,000+ healthcare facilities at guaranteed sub-100ms SLA",
      "Engineered Playwright + Cucumber E2E automation suite eliminating regression surface across all critical clinical user journeys; validated Snowflake (AWS) analytics pipelines with zero data drift",
      "Shipped Fastcare's full feature surface: React + .NET ASP + Redis caching layer, RBAC auth, API rate-limiting, mobile-first UI — end-to-end ownership with Azure DevOps CI/CD",
    ],
    stack: ["React", "Next.js", ".NET ASP", "Azure", "Snowflake", "Redis", "SQL Server", "Playwright", "Cucumber", "Azure DevOps"],
    link: "https://github.com/DeAtHfIrE26",
  },
  {
    num: "02",
    company: "Homoeocare Pharma",
    role: "Tech Advisor & Full Stack Developer",
    period: "Aug 2024 – Apr 2025",
    location: "Remote",
    isCurrent: false,
    impact: [
      "Architected e-commerce platform from scratch → 45% surge in organic traffic, 30% reduction in bounce rate within 60 days of launch",
      "Integrated Stripe payment gateway, real-time inventory management, and a custom appointment orchestration engine",
    ],
    stack: ["WordPress", "PHP", "CSS", "Stripe"],
  },
  {
    num: "03",
    company: "TeachNook",
    role: "AI/ML Engineer Intern",
    period: "Jun 2024 – Jul 2024",
    location: "Remote",
    isCurrent: false,
    impact: [
      "Optimized TensorFlow model training pipeline → 30% accuracy uplift, 40% reduction in GPU training time",
      "Built Kary-ChatBot and Doctor-ChatBot with full MLOps pipelines; deployed on production NLP infrastructure",
    ],
    stack: ["TensorFlow", "Python", "NLP", "MLOps"],
  },
] as const;

export type ProjectTagColor = "success" | "cyan" | "accent" | "warning";
export type ProjectItem = {
  num: string;
  title: string;
  subtitle: string;
  tag: string;
  tagColor: ProjectTagColor;
  desc: string;
  tech: readonly string[];
  github: string;
  badges?: readonly string[];
  featured?: boolean;
};

export const projects: readonly ProjectItem[] = [
  {
    num: "01",
    title: "GenAI-Powered Virtual Interview Coach",
    subtitle: "with LipSync Verification Technology",
    tag: "AI / FEATURED",
    tagColor: "success",
    desc: "Production AI interview platform achieving 98.7% facial recognition precision via DeepFace + OpenCV multimodal fusion. Real-time lip-sync verification, adaptive Q&A generation, and intelligent behavioral analytics — IEEE published, patent granted.",
    tech: ["Python", "TensorFlow", "OpenCV", "NLP", "Generative AI", "DeepFace"],
    github: "https://github.com/DeAtHfIrE26/Next-Generation-Virtual-Interview-Training-System",
    badges: ["IEEE ICCCNT-2025", "Patent #202541122226"],
    featured: true,
  },
  {
    num: "02",
    title: "Unified Face Attend",
    subtitle: "Enterprise-Grade Attendance Intelligence",
    tag: "AI / CV",
    tagColor: "cyan",
    desc: "98% precision multi-face detection with active anti-spoofing validation and real-time Firebase cloud sync — built for enterprise scale.",
    tech: ["Python", "OpenCV", "DeepFace", "Firebase"],
    github: "https://github.com/DeAtHfIrE26/Unified-Face-Attend",
  },
  {
    num: "03",
    title: "CarpoolRewards Platform",
    subtitle: "ML-Powered Mobility Infrastructure",
    tag: "FULL STACK",
    tagColor: "accent",
    desc: "Intelligent ride-sharing ecosystem with ML-powered matching algorithms, E2E encrypted messaging, and blockchain-native reward distribution.",
    tech: ["React", "Node.js", "MongoDB", "Blockchain"],
    github: "https://github.com/DeAtHfIrE26/RideShare-Incentive-Platform",
  },
  {
    num: "04",
    title: "Document Retrieval System",
    subtitle: "Dockerized High-Performance Enterprise Search",
    tag: "CLOUD / INFRA",
    tagColor: "warning",
    desc: "Neo4j graph-optimized search infrastructure orchestrated with Docker/K8s — 40% faster retrieval at enterprise document scale.",
    tech: ["Neo4j", "Docker", "Kubernetes", "ML"],
    github: "https://github.com/DeAtHfIrE26/document_retrieval_system",
  },
  {
    num: "05",
    title: "HealthHubPro",
    subtitle: "AI-Driven Precision Wellness Platform",
    tag: "FULL STACK / AI",
    tagColor: "success",
    desc: "ML-powered biometric tracking, adaptive workout personalization, and gamified social challenges — full stack wellness at scale.",
    tech: ["React", "Node.js", "PostgreSQL", "TensorFlow.js"],
    github: "https://github.com/DeAtHfIrE26/HealthHubPro-Advanced-HealthMonitoring-App",
  },
  {
    num: "06",
    title: "ML Chess · Blockchain · VITS TTS",
    subtitle: "Three Production AI Systems",
    tag: "AI / ALGORITHMS",
    tagColor: "accent",
    desc: "ML chess evaluation engine + Merkle-tree blockchain verification + VITS Neural Text-to-Speech synthesis — three independent research-grade systems.",
    tech: ["Python", "ML", "Blockchain", "Neural TTS"],
    github: "https://github.com/DeAtHfIrE26",
  },
] as const;

export type SkillLevel = 1 | 2 | 3 | 4 | 5;
export type SkillCardSize = "large" | "medium" | "tall" | "small" | "wide";
export type SkillCardColor = "accent" | "cyan" | "success" | "warning";

export type SkillBentoItem = {
  id: string;
  label: string;
  icon: string;
  size: SkillCardSize;
  color: SkillCardColor;
  skills: readonly { name: string; level: SkillLevel }[];
};

export const skillBento: readonly SkillBentoItem[] = [
  {
    id: "fullstack",
    label: "Full Stack",
    icon: "⚡",
    size: "large",
    color: "accent",
    skills: [
      { name: "React / Next.js", level: 5 },
      { name: "TypeScript", level: 5 },
      { name: ".NET / ASP.NET Core", level: 4 },
      { name: "Node.js / Express", level: 4 },
      { name: "Angular", level: 3 },
    ],
  },
  {
    id: "cloud",
    label: "Cloud & DevOps",
    icon: "☁",
    size: "medium",
    color: "cyan",
    skills: [
      { name: "Microsoft Azure", level: 4 },
      { name: "AWS / GCP", level: 4 },
      { name: "Docker / Kubernetes", level: 3 },
      { name: "CI/CD · Terraform", level: 3 },
    ],
  },
  {
    id: "aiml",
    label: "AI / ML",
    icon: "◈",
    size: "tall",
    color: "success",
    skills: [
      { name: "TensorFlow / Keras", level: 4 },
      { name: "OpenCV / DeepFace", level: 4 },
      { name: "NLP / LLMs", level: 4 },
      { name: "Generative AI", level: 4 },
      { name: "MLOps Pipelines", level: 3 },
    ],
  },
  {
    id: "db",
    label: "Databases",
    icon: "⬡",
    size: "medium",
    color: "warning",
    skills: [
      { name: "SQL Server / Snowflake", level: 5 },
      { name: "PostgreSQL / Redis", level: 4 },
      { name: "MongoDB / Firebase", level: 4 },
      { name: "Neo4j (Graph DB)", level: 3 },
    ],
  },
  {
    id: "testing",
    label: "Testing & Tools",
    icon: "◎",
    size: "small",
    color: "cyan",
    skills: [
      { name: "Playwright + Cucumber", level: 4 },
      { name: "Jest · Azure DevOps", level: 4 },
    ],
  },
  {
    id: "languages",
    label: "Languages",
    icon: "{ }",
    size: "wide",
    color: "accent",
    skills: [
      { name: "TypeScript · JavaScript · C# · Python · SQL · C++ · Java", level: 5 },
    ],
  },
] as const;

export type CertificationColor = "google" | "aws" | "udemy" | "coursera" | "accent";
export type CertificationItem = {
  name: string;
  provider: string;
  color: CertificationColor;
};

export const certifications: readonly CertificationItem[] = [
  { name: "Google Cloud Certified – Digital Leader", provider: "Google Cloud", color: "google" },
  { name: "Google Cloud Certified – Computing Foundation", provider: "Google Cloud", color: "google" },
  { name: "AWS Cloud Practitioner CLF-02", provider: "Amazon Web Services", color: "aws" },
  { name: "Complete Full-Stack Web Development Bootcamp", provider: "Udemy", color: "udemy" },
  { name: "Machine Learning Fundamentals", provider: "Coursera", color: "coursera" },
] as const;

export type PublicationItem = {
  type: "ieee" | "conference";
  badge: string;
  title: string;
  venue: string;
};

export const publications: readonly PublicationItem[] = [
  {
    type: "ieee",
    badge: "IEEE · ICCCNT-2025",
    title: "Spontaneous Virtual Interview Coaching via Lip-Sync-Empowered Generative AI",
    venue: "International Conference on Communication & Network Technologies · Dec 2025",
  },
  {
    type: "conference",
    badge: "CONFERENCE · INCONSYM-2025",
    title: "Unified Multi-Face Detection Framework for Enhanced Automated Attendance Systems",
    venue: "INCONSYM-2025 International Conference",
  },
  {
    type: "conference",
    badge: "CONFERENCE · ICICT-2024",
    title: "AgriSmart: Empowering Small-Scale Farmers with Precision Agriculture Tools",
    venue: "ICICT-2024 International Conference",
  },
] as const;

export const patent = {
  title: "AI-Powered Virtual Interview Coaching System with Multimodal Authentication",
  office: "Indian Patent Office (inPASS)",
  appNumber: "202541122226",
  year: "2025",
  status: "Published & Verified",
  tech: "AI · LipSync · Multimodal Authentication",
} as const;

export const marqueeRow1 = [
  "React", "Next.js", "TypeScript", ".NET Core", "C#", "Python",
  "TensorFlow", "Azure", "SQL Server", "Snowflake", "Redis", "Playwright",
] as const;

export const marqueeRow2 = [
  "Node.js", "PostgreSQL", "MongoDB", "Docker", "Kubernetes", "OpenCV",
  "Generative AI", "Firebase", "Neo4j", "Grafana", "Hugging Face", "GSAP",
] as const;

export type CommandItem = {
  id: string;
  label: string;
  section?: string;
  url?: string;
  icon: string;
};

export const commands: readonly CommandItem[] = [
  { id: "home",     label: "Go Home",               section: "hero",       icon: "⌂" },
  { id: "about",    label: "About Me",               section: "about",      icon: "◉" },
  { id: "exp",      label: "View Experience",        section: "experience", icon: "◈" },
  { id: "skills",   label: "My Tech Stack",          section: "skills",     icon: "⬡" },
  { id: "projects", label: "View Projects",          section: "projects",   icon: "◆" },
  { id: "research", label: "Research & Patents",     section: "research",   icon: "✦" },
  { id: "contact",  label: "Contact Me",             section: "contact",    icon: "✉" },
  { id: "cv",       label: "Download Resume",        url: "/kashyap-patel-resume.pdf", icon: "↓" },
  { id: "github",   label: "View GitHub",            url: "https://github.com/DeAtHfIrE26", icon: "⌥" },
  { id: "linkedin", label: "View LinkedIn",          url: "https://www.linkedin.com/in/kashyap-patel2673", icon: "⊞" },
  { id: "leetcode", label: "View LeetCode",          url: "https://leetcode.com/u/Kashyap_patel26/", icon: "⌘" },
  { id: "patent",   label: "View Patent #202541122226", url: "https://iprsearch.ipindia.gov.in", icon: "⊗" },
] as const;

export const heroTerminalLines = [
  "→  role          ::  Software Engineer · Full Stack · Cloud · AI/ML",
  "→  patent        ::  inPASS App #202541122226  [Published & Verified]",
  "→  research      ::  IEEE ICCCNT-2025 · INCONSYM · ICICT  [3 papers]",
  "→  impact        ::  4,000+ production healthcare endpoints @ Gentell",
  "→  status        ::  ● Available for Senior-track roles globally",
] as const;
