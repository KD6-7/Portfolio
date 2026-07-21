export const personal = {
  name: "Nihal N",
  email: "nnihal255@gmail.com",
  phone: "+91 8660919088",
  phoneHref: "tel:+918660919088",
  location: "bengaluru, india",
  blog: "https://justanothercinephile05.blogspot.com/",
  github: "https://github.com/KD6-7",
  linkedin: "https://www.linkedin.com/in/nihal-n-514a42349",
  resumeTech: "/Nihal_N_Resume.pdf",
  resumeContent: "/Nihal_N_Content_Writing_Resume.pdf",
};

// the engineer's manifest — rendered as a config file in Skills
export const engineerManifest = [
  ["languages", "python · javascript · c · sql"],
  ["frontend", "react · html5 · css3"],
  ["backend", "fastapi · node · rest apis"],
  ["data", "postgresql · mongodb"],
  ["ml", "nlp · scikit-learn · groq api"],
  ["tools", "git · docker · linux"],
];

// the writer's manifest — rendered as running prose in Skills
export const writerManifest = [
  "copywriting",
  "editing & proofreading",
  "creative writing",
  "blog writing",
  "SEO & engagement",
  "editorial scheduling",
  "audience-specific narrative",
  "technical communication",
  "content strategy",
];

// projects shown as dark "screen" panels — the systems-heavy flagship work
export const featuredProjects = [
  {
    path: "~/built/instagram-profile-intelligence",
    tag: "featured",
    name: "Instagram Profile Intelligence Engine",
    description:
      "A four-layer full-stack system that scrapes public Instagram profiles, computes engagement metrics, scores them through an LLM, and surfaces growth strategies on a React dashboard.",
    highlights: [
      "async metric computation across scraping, aggregation, scoring & UI layers",
      "Groq LLM integration for natural-language profile analysis",
      "dockerized deployment, clean four-layer architecture",
    ],
    stack: "fastapi · python · instaloader · react · postgresql · docker · groq llm",
    note: {
      before: "Built with ",
      accent: "zero paid APIs and zero mock data",
      after: " — every number on the dashboard is real.",
    },
    repo: null,
    repoLabel: null,
  },
  {
    path: "~/built/vibeguard",
    tag: "new",
    name: "VibeGuard",
    description:
      "An async security proxy that sits between an app and any LLM provider — masking PII (emails, SSNs, API keys) before requests leave your perimeter and blocking prompt-injection attempts with a semantic firewall. It reverses the redaction on the way back, even across streaming chunks, so the client gets a personalized answer the model itself never saw.",
    highlights: [
      "deterministic PII masking — regex + Aho-Corasick, O(n+m)",
      "semantic prompt-injection firewall via cosine similarity",
      "stream-safe token rehydration across SSE chunk boundaries",
    ],
    stack: "python · fastapi · httpx · redis · docker",
    note: {
      before: "The model answers a redacted prompt — ",
      accent: "the client still gets a personalized reply",
      after: ".",
    },
    repo: "https://github.com/KD6-7/Jam-UP/pull/1",
    repoLabel: "view the pull request ↗",
  },
];

export const projects = [
  {
    name: "NLP Model for Philanthropy",
    fnref: "*",
    type: "academic · solo",
    description:
      "An ML model trained on donation datasets that recommends the most feasible charity options within a user's budget. Selected for presentation at an Intel Bootcamp AI conference.",
    stack: "nlp · machine learning · data analytics · python",
  },
  {
    name: "Urban Menu",
    type: "team of 4 · lead",
    description:
      "A food-discovery app rebuilt on a live city restaurant database, tracking per-user preferences and running a personalised recommendation algorithm.",
    stack: "python · dbms · sql · frontend",
  },
  {
    name: "Everything — E-Commerce Platform",
    type: "team of 2",
    description:
      "A full-stack electronics store with dynamic per-user pricing and a browsing-behaviour-driven engine that predicts which product specifications matter to each visitor.",
    stack: "python · react · algorithms · backend",
  },
];

export const roles = [
  {
    role: "Content Writer & Tech Lead",
    fnref: "†",
    org: "rnsit munsoc & luminus rnsit · 2024 — present",
    bullets: [
      "Write and edit content for club websites, blogs and social channels",
      "Lead junior writers toward structured, on-brand output",
      "SEO and engagement work that contributed to record event attendance",
      "Editorial schedules that established consistent multi-channel publishing",
    ],
  },
  {
    role: "Creative Writer",
    fnref: "‡",
    org: "personal blog · 2025 — present",
    bullets: [
      "Long-form essays as a structured creative practice — anecdotal and observational",
      "Original, audience-specific narratives paired with visual design",
    ],
  },
];

export const education = [
  {
    institution: "RNS Institute of Technology",
    credential: "B.E. — AI & Machine Learning",
    years: "2023 – 2027",
    result: "CGPA 8.04 / 10",
  },
  {
    institution: "National Public School, Banashankari",
    credential: "12th · CBSE",
    years: "2023",
    result: "78 / 100",
  },
  {
    institution: "Martin Luther Public School",
    credential: "10th",
    years: "2020",
    result: "86 / 100",
  },
];

// markers *, † and ‡ are cross-referenced from the project and role entries above
export const footnotes = [
  { mark: "*", text: "Selected to present the NLP philanthropy model at the Intel Bootcamp for AI Development." },
  { mark: "†", text: "1st place, Critic Challenge, BMSCE 2024 — competitive writing and criticism." },
  { mark: "‡", text: "3rd place as writer, Nukkad Natak street theatre, NITK — 2025 and 2026, two years running." },
  { mark: "§", text: "Core committee, RNSIT MUN — represented and hosted colleges across UN simulation events." },
  { mark: "‖", text: "Core member, Cultural Activity Team — coordinating college events across teams." },
];

export const tracks = [
  {
    title: "Software / AI-ML",
    label: "reads code first",
    points: [
      "Full-stack work across FastAPI, React, PostgreSQL and Docker",
      "Hands-on ML and NLP projects with real deployment",
      "LLM APIs, async systems, containerised architecture",
      "VTU B.E. in AI & ML — CGPA 8.04",
    ],
    roles: ["backend developer", "full-stack engineer", "ml engineer", "ai app developer"],
    resume: "/Nihal_N_Resume.pdf",
    resumeLabel: "tech résumé (pdf) ↓",
  },
  {
    title: "Content / Technical Writing",
    label: "reads prose first",
    points: [
      "Content creation and editing across blogs, social and events",
      "Technical depth that makes complex systems explainable",
      "SEO, editorial scheduling, audience-specific writing",
      "A demonstrated voice — blog, stage, and print",
    ],
    roles: ["technical writer", "content strategist", "developer content", "communications"],
    resume: "/Nihal_N_Content_Writing_Resume.pdf",
    resumeLabel: "writing résumé (pdf) ↓",
  },
];
