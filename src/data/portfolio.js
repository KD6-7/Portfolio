export const personal = {
  name: "Nihal N",
  titles: ["AI/ML Student", "Full-Stack Developer", "Content Strategist"],
  tagline: "I build intelligent systems — and write clearly about them.",
  bio: "Third-year B.E. student in AI & Machine Learning at RNS Institute of Technology, Bengaluru. I work at the intersection of software engineering and communication — building real full-stack systems with modern AI tooling, while also writing content that makes complex ideas land.",
  email: "nnihal255@gmail.com",
  phone: "+91 8660919088",
  location: "Bengaluru, India",
  blog: "https://justanothercinephile05.blogspot.com/",
  // TODO: Replace these with your real URLs before publishing
  github: "https://github.com/KD6-7", // TODO: Add your GitHub username
  linkedin: "https://www.linkedin.com/in/nihal-n-514a42349", // TODO: Add your LinkedIn handle
  resumeTech: "/Nihal_N_Resume.pdf",          // Place PDF in /public folder
  resumeContent: "/Nihal_N_Content_Writing_Resume.pdf", // Place PDF in /public folder
};

export const education = [
  {
    institution: "RNS Institute of Technology",
    degree: "B.E. — AI & Machine Learning",
    duration: "2023 – 2027",
    grade: "CGPA: 8.04 / 10",
    highlight: true,
  },
  {
    institution: "National Public School, Banashankari",
    degree: "12th · CBSE",
    duration: "2023",
    grade: "78 / 100",
    highlight: false,
  },
  {
    institution: "Martin Luther Public School",
    degree: "10th",
    duration: "2020",
    grade: "86 / 100",
    highlight: false,
  },
];

export const techSkills = [
  { label: "Python", category: "Language" },
  { label: "JavaScript", category: "Language" },
  { label: "C", category: "Language" },
  { label: "SQL", category: "Language" },
  { label: "React.js", category: "Frontend" },
  { label: "HTML5", category: "Frontend" },
  { label: "CSS3", category: "Frontend" },
  { label: "FastAPI", category: "Backend" },
  { label: "Node.js", category: "Backend" },
  { label: "REST APIs", category: "Backend" },
  { label: "PostgreSQL", category: "Database" },
  { label: "MongoDB", category: "Database" },
  { label: "NLP", category: "AI/ML" },
  { label: "scikit-learn", category: "AI/ML" },
  { label: "Groq API", category: "AI/ML" },
  { label: "Machine Learning", category: "AI/ML" },
  { label: "Git", category: "Tools" },
  { label: "Docker", category: "Tools" },
  { label: "Linux", category: "Tools" },
  { label: "Data Analytics", category: "AI/ML" },
];

export const writingSkills = [
  "Copywriting",
  "Editing & Proofreading",
  "Creative Writing",
  "Academic Writing",
  "Blog Writing",
  "Social Media Content",
  "SEO & Engagement",
  "Editorial Scheduling",
  "Audience-Specific Writing",
  "Visual Content Collaboration",
  "Anecdotal Writing",
  "Observational Writing",
  "Technical Communication",
  "Content Strategy",
];

export const projects = [
  {
    name: "Instagram Profile Intelligence Engine",
    type: "Personal Project · Featured",
    description:
      "A 4-layer full-stack system that scrapes public Instagram profiles, computes engagement metrics, scores them through an LLM, and surfaces AI-driven growth strategies via a React dashboard. Built with zero paid APIs and zero mock data — every output is real.",
    stack: ["FastAPI", "Python", "Instaloader", "React.js", "PostgreSQL", "Docker", "Groq LLM"],
    highlights: [
      "Async metric computation across scraping, aggregation, scoring, and UI layers",
      "Groq LLM integration for natural-language profile analysis",
      "Dockerized deployment with clean 4-layer architecture",
    ],
    color: "blue",
    featured: true,
    // TODO: Add live demo and repo links
    demo: null,
    repo: null,
  },
  {
    name: "NLP Model for Philanthropy",
    type: "Academic · Intel Bootcamp",
    description:
      "An ML model trained on donation datasets that recommends the most feasible charity options within a user's defined budget. Selected to be presented at an Intel Bootcamp AI conference.",
    stack: ["NLP", "Machine Learning", "Data Analytics", "Python"],
    highlights: [
      "Presented at Intel Bootcamp for AI Development",
      "Solo project — end-to-end model design and evaluation",
    ],
    color: "violet",
    featured: false,
    demo: null,
    repo: null,
  },
  {
    name: "Urban Menu — Restaurant Recommendation App",
    type: "Team of 4",
    description:
      "A recreation of a popular food discovery app, built on a live city restaurant database. The system tracks per-user preferences and runs a personalised recommendation algorithm to surface relevant results.",
    stack: ["Python", "DBMS", "Frontend Dev", "SQL"],
    highlights: [
      "Live restaurant database integration",
      "Per-user preference tracking and scoring",
      "Team lead responsibilities across 4 members",
    ],
    color: "emerald",
    featured: false,
    demo: null,
    repo: null,
  },
  {
    name: "Everything — E-Commerce Gadget Platform",
    type: "Team of 2",
    description:
      "A full-stack electronics e-commerce platform with dynamic per-user pricing and a browsing-behaviour-driven product recommendation engine that predicts relevant specifications.",
    stack: ["Python", "React.js", "Backend Processing", "Algorithms"],
    highlights: [
      "Dynamic pricing engine tailored per user",
      "Algorithmic product specification prediction",
      "Full-stack architecture from DB to UI",
    ],
    color: "amber",
    featured: false,
    demo: null,
    repo: null,
  },
];

export const experience = [
  {
    role: "Content Writer & Tech Lead",
    org: "RNSIT MUNSoc & Luminus RNSIT",
    duration: "2024 – Present",
    bullets: [
      "Write and edit content for club websites, blogs, and social media channels",
      "Lead junior content writers in producing structured, on-brand output",
      "Applied SEO and engagement techniques, contributing to record event attendance",
      "Built editorial schedules that established consistent multi-channel publishing",
    ],
    track: "writing",
  },
  {
    role: "Creative Writer",
    org: "Personal Blog — justanothercinephile05.blogspot.com",
    orgUrl: "https://justanothercinephile05.blogspot.com/",
    duration: "2025 – Present",
    bullets: [
      "Author long-form articles and social media content as a structured creative practice",
      "Develop original, audience-specific narratives in anecdotal and observational styles",
      "Collaborate with graphic design tools to pair written content with complementary visuals",
    ],
    track: "writing",
  },
];

export const achievements = [
  {
    title: "Intel Bootcamp — AI Development in NLP",
    desc: "Selected to present an NLP model at the Intel Bootcamp for AI Development.",
    icon: "🏅",
    color: "blue",
  },
  {
    title: "1st Place — Critic Challenge, BMSCE 2024",
    desc: "Won first place in the competitive writing and criticism event at BMSCE.",
    icon: "🥇",
    color: "amber",
  },
  {
    title: "3rd Place — Writer, Nukkad Natak, NITK 2025 & 2026",
    desc: "Placed third as writer in the street theatre competition at NITK for two consecutive years.",
    icon: "🎭",
    color: "violet",
  },
];

export const positions = [
  {
    role: "Core Member — Cultural Activity Team",
    org: "RNS Institute of Technology",
    desc: "Managed and contributed to college cultural events, coordinating across teams.",
  },
  {
    role: "Core Committee — RNSIT MUN Team",
    org: "RNS Institute of Technology",
    desc: "Represented and hosted colleges across multiple UN simulation events as part of the core committee.",
  },
];

export const recruiterFit = [
  {
    track: "Software / AI-ML",
    color: "blue",
    points: [
      "Full-stack development across FastAPI, React, PostgreSQL, and Docker",
      "Hands-on ML and NLP project work with real deployment experience",
      "Working knowledge of LLM APIs, async systems, and containerised architecture",
      "Strong CS fundamentals — VTU B.E. AI & ML, CGPA 8.04",
    ],
    roles: ["Backend Developer", "Full-Stack Engineer", "ML Engineer (Entry)", "AI Application Developer"],
  },
  {
    track: "Content / Technical Writing",
    color: "violet",
    points: [
      "Proven content creation and editing across blogs, social media, and event communications",
      "Technical depth that makes complex systems explainable to any audience",
      "SEO, editorial scheduling, and audience-specific writing experience",
      "Demonstrated voice and style through personal blog and stand-up comedy",
    ],
    roles: ["Technical Writer", "Content Strategist", "Developer Content Writer", "Communications Associate"],
  },
];
