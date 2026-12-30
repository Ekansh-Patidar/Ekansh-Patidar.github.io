/**
 * site-data.js — everything on the home page that isn't a project.
 * Projects live in assets/js/projects-data.js.
 *
 * After editing, run:  node build/build.mjs
 * Every fact here must match the resume. No estimates.
 */

globalThis.SITE = {
  url: "https://ekansh-patidar.github.io",
  name: "Ekansh Patidar",
  email: "ekanshpatidar007@gmail.com",
  phone: "+91 7748892188",
  phoneHref: "tel:+917748892188",
  location: "Hyderabad, India",
  resumeUrl: "https://drive.google.com/file/d/157MZDX_0CSd-JMlx8R0SS4hTHs8Ogude/view?usp=sharing",

  profiles: [
    { id: "linkedin", label: "LinkedIn", handle: "in/ekansh-patidar", url: "https://www.linkedin.com/in/ekansh-patidar" },
    { id: "github", label: "GitHub", handle: "Ekansh-Patidar", url: "https://github.com/Ekansh-Patidar" },
    { id: "huggingface", label: "Hugging Face", handle: "Ekansh16", url: "https://huggingface.co/Ekansh16" },
    { id: "leetcode", label: "LeetCode", handle: "ekanshpatidar007", url: "https://leetcode.com/u/ekanshpatidar007/" },
    { id: "gfg", label: "GeeksforGeeks", handle: "ekanshpatidar16", url: "https://www.geeksforgeeks.org/profile/ekanshpatidar16" },
  ],

  hero: {
    headline: ["Hi, I'm Ekansh.", "Welcome to my little corner of the universe."],
    tracks: [
      { accent: "product", label: "Product", roles: "APM · Product Analyst · Technical PM" },
      { accent: "ai", label: "AI", roles: "AI Product · RAG · Fine-tuning · LLM evaluation" },
    ],
    intro:
      "I'm someone who likes to understand people first and build second. These days I'm doing my M.Tech in Product Design and Management at IIIT Hyderabad, and what I enjoy most is turning messy, real-world problems into things people actually like using. Have a look around, and say hi if something here sparks a conversation.",
    availability: "Open to internships and full-time roles from January 2027 onwards",
  },

  // Facts only — no "currently learning" claims that aren't on the resume.
  currently: [
    { label: "Studying", text: "M.Tech, Product Design and Management · IIIT Hyderabad" },
    { label: "Just wrapped", text: "Product Manager Intern · Krypton AI Technologies (Jun – Aug 2026)" },
    { label: "Latest ship", text: "Sitechat, a multi-tenant RAG agent, live with a public demo" },
    { label: "Recent", text: "Case-a-thon Finalist, PM Club, IIIT Hyderabad (Sep 2026)" },
    { label: "GATE 2025", text: "AIR 3012 (Computer Science) · AIR 4521 (Data Science & AI)" },
  ],

  experience: [
    {
      role: "Product Manager Intern",
      company: "Krypton AI Technologies",
      companyUrl: "https://www.linkedin.com/company/krypton-ai-technologies-private-limited/",
      dates: "June 2026 – August 2026",
      place: "Remote",
      context: "Property management platform (India)",
      highlights: [
        ["15+", "interviews, run with the team"],
        ["20+", "functional requirements"],
        ["8", "core modules"],
      ],
      points: [
        "Made the research-backed case for an <strong>owner-first MVP</strong> (owners managing 1–10 properties) instead of building for owners and tenants at once; the team adopted it.",
        "Studied 5+ Indian proptech products and, with the team, ran 15+ stakeholder and user interviews to define customer segments and MVP scope.",
        "Authored PRDs covering <strong>20+ functional requirements across 8 core modules</strong>, written as user stories with acceptance criteria.",
        "Defined the Owner Dashboard as a single cross-module view of portfolio insights without duplicating source data.",
        "Translated requirements into UML class and sequence diagrams; aligned the data model with engineering on a Node.js / Firebase backend.",
        "Used Generative AI tools for research synthesis and documentation; the product reached prototype stage.",
      ],
    },
    {
      role: "SDE Intern",
      company: "Safar Wanderlust",
      companyUrl: "https://www.linkedin.com/company/safar-wanderlust/",
      dates: "Jan 2024 – Apr 2024",
      place: "Indore",
      context: null,
      highlights: [
        ["200+", "leads managed in the tool"],
        ["40%", "fewer data mismatches"],
        ["30%", "less manual processing"],
      ],
      points: [
        "Built the internal operations web interface staff use to manage 200+ leads and track trips and traveller records.",
        "Worked mainly on the frontend (React.js), fetching backend data through REST APIs with React Query for real-time sync.",
        "Cut data mismatches by 40% and manual processing time by 30%.",
      ],
    },
    {
      role: "Summer Intern",
      company: "Persistent Systems",
      companyUrl: "https://www.persistent.com/",
      dates: "Jun 2023 – Aug 2023",
      place: "Remote",
      context: null,
      highlights: [],
      points: [
        "Designed database schemas and wrote optimised multi-table SQL queries in DBMS mini-projects; completed structured DSA tasks.",
      ],
    },
  ],

  education: [
    { degree: "M.Tech, Product Design and Management", school: "IIIT Hyderabad", dates: "July 2025 – July 2027", score: "CGPA 8.56/10" },
    { degree: "B.Tech, Computer Science and Engineering", school: "University Institute of Technology, RGPV, Bhopal", dates: "Aug 2020 – May 2024", score: "CGPA 8.36/10" },
    { degree: "Higher Secondary (PCM)", school: "Jagriti High School", dates: "Apr 2017 – Mar 2019", score: "Board 86% · JEE 94.10 %ile" },
  ],

  // Kept personal and general on purpose: who I am, not project metrics.
  about: [
    "I'm pursuing an M.Tech in Product Design and Management at IIIT Hyderabad, where I'm learning how products are discovered, shaped, and scaled through a combination of user understanding, business thinking, and technology.",
    "Coming from a computer science background, I've always enjoyed solving problems and building things myself. Over time, my curiosity expanded beyond implementation to understanding why products are built, how decisions are made, and what creates meaningful value for the people who use them.",
    "Today I'm most drawn to product strategy and AI-driven products, where user needs, business goals and what the technology can actually do meet.",
  ],

  achievements: [
    { accent: "product", title: "Case-a-thon Finalist", date: "Sep 2026", text: "PM Club, IIIT Hyderabad. Reached the final round as a Top 10 team out of 70+." },
    { accent: "ai", title: "GATE & PGEE", date: "GATE 2025", text: "AIR 3012 (Computer Science) · AIR 4521 (Data Science & AI) · IIIT Hyderabad PGEE Rank 161." },
    {
      accent: "data", title: "500+ DSA problems", date: null, text: "Solved across LeetCode and GeeksforGeeks.",
      links: [
        { label: "LeetCode", url: "https://leetcode.com/u/ekanshpatidar007/" },
        { label: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/profile/ekanshpatidar16" },
      ],
    },
    { accent: "eng", title: "NASSCOM Hackathon", date: null, text: "Built a real-time appointment booking app with React and Firebase." },
  ],

  skills: [
    {
      accent: "product", label: "Product",
      items: ["Product Discovery", "User Research", "PRDs", "User Stories & Acceptance Criteria", "Requirement Gathering", "Competitive Analysis", "Customer Segmentation", "MVP Scoping", "Prioritisation", "Kano Model", "Journey Mapping", "Personas", "Stakeholder Management", "Wireframing"],
    },
    {
      accent: "ai", label: "AI & GenAI",
      items: ["RAG", "AI Agents", "Tool Calling", "Prompt Engineering", "Fine-tuning (QLoRA, PEFT)", "LLM Evaluation", "OpenAI API", "Gemini API", "Hugging Face", "PyTorch", "scikit-learn", "Transformers", "CNNs"],
    },
    {
      accent: "data", label: "Data",
      items: ["SQL", "pandas", "NumPy", "Power BI (DAX, Power Query)", "Matplotlib", "Excel", "Hypothesis Testing", "K-Means", "Logistic Regression", "Association Rule Mining"],
    },
    {
      accent: "eng", label: "Engineering",
      items: ["Python", "JavaScript", "C++", "React.js", "Node.js", "Express.js", "FastAPI", "MongoDB", "Firestore", "Pinecone", "REST APIs", "Docker", "GCP Cloud Run", "pytest", "Git", "Postman", "UML", "Figma"],
    },
  ],

  lookingFor: {
    roles: ["Associate Product Manager", "Product Manager Intern", "Product Analyst", "Technical PM", "AI Product Manager"],
    also: "Also open to Data / Business Analyst and SDE / Frontend roles.",
    locations: ["Hyderabad", "Bengaluru", "Pune", "Mumbai", "Delhi NCR", "Gurugram", "Noida", "Remote"],
  },
};
