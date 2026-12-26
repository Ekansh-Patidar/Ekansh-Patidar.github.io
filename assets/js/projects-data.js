/**
 * projects-data.js — single source for every project on the site.
 *
 * Read by: the orbit modal (assets/js/projects-ui.js) and the project grid
 * (components/Projects.js). Case-study pages in /p/ are hand-written HTML,
 * so if you change a number here, change it on that page too.
 *
 * Schema
 *   id         unique string
 *   title      card title
 *   oneLiner   what it is, one sentence
 *   role       your role, or null if not stated
 *   timeframe  e.g. "2025", or null (not shown when null)
 *   stack      tools / methods, most important first
 *   outcome    REQUIRED: a result, not a method
 *   links      [{ label, url, type }]  type: demo | code | doc | model | live
 *   slug       case-study page at p/<slug>.html, or null
 *   featured   true = shown first and has a case-study page
 *
 * Every number must match the resume. No estimates.
 */

const PROJECT_CATEGORIES = [
  { id: "case-studies", label: "Case Studies & Research", short: "Case Studies" },
  { id: "ai-ml", label: "AI & ML", short: "AI & ML" },
  { id: "data", label: "Data & Analytics", short: "Data" },
  { id: "engineering", label: "Engineering", short: "Engineering" },
];

const PROJECTS_DATA = {
  "case-studies": [
    {
      id: "eventassist",
      title: "EventAssist: Campus Event Entry Redesign",
      oneLiner:
        "Redesigned entry for IIIT Hyderabad's annual campus event, from 18 user interviews to a QR-based, self-hosted entry system.",
      role: null, // [ADD] solo or team?
      timeframe: null, // [ADD]
      stack: ["User Interviews", "Affinity Mapping", "Personas", "Journey Mapping", "Kano Model"],
      outcome:
        "Adopted and implemented at the 2026 event, replacing third-party ticketing.",
      links: [
        { label: "Case study (PDF)", url: "https://drive.google.com/file/d/1K_Ps34CHdKOi4nA-kLCFeV1q-zDyL__q/view", type: "doc" },
      ],
      slug: "eventassist",
      featured: true,
    },
    {
      id: "yatrasaheli",
      title: "YatraSaheli: Safety App for Solo Women Travellers",
      oneLiner:
        "End-to-end UX for a safety app for solo women travellers: literature synthesis, user interviews, personas, information architecture and task flows.",
      role: null, // [ADD]
      timeframe: null, // [ADD]
      stack: ["Literature Review", "User Interviews", "Personas", "Information Architecture", "Task Flows", "Hi-Fi Prototyping"],
      outcome: "Delivered a hi-fi interactive prototype grounded in interviews and personas.", // [ADD] stronger result if any
      links: [
        { label: "Case study (PDF)", url: "https://drive.google.com/file/d/1rUcoIg76GfnvCyzqr8U6rwqn4H5qGU6L/view", type: "doc" },
      ],
      slug: null,
      featured: false,
    },
    {
      id: "walking-indian-cities",
      title: "Walking in Indian Cities: Pedestrian UX Research",
      oneLiner:
        "Mixed-method research on footpaths, crossings and vehicle-centric street design in Indian cities.",
      role: null, // [ADD]
      timeframe: null, // [ADD]
      stack: ["Field Observation", "Photo Documentation", "Survey", "Likert-Scale Evaluation", "Mixed-Method Analysis"],
      outcome: "Documented pedestrian pain points with field evidence and a Likert-scale survey.", // [ADD] stronger result if any
      links: [
        { label: "Case study (PDF)", url: "https://drive.google.com/file/d/1RorkDRDt1HYrFSKzdg5QF0SYnI4VneWL/view", type: "doc" },
      ],
      slug: null,
      featured: false,
    },
    {
      id: "canva-pmf",
      title: "Canva: Product-Market Fit Teardown",
      oneLiner:
        "How Canva reached product-market fit by closing the gap between complex professional tools and overly basic alternatives.",
      role: null,
      timeframe: null, // [ADD]
      stack: ["PMF Pyramid", "Value Proposition Mapping", "Growth Metrics", "Market Segmentation", "Freemium Model"],
      outcome: "A teardown that explains Canva's fit through its value proposition, segments and growth metrics.",
      links: [
        { label: "Teardown (PDF)", url: "https://drive.google.com/file/d/1CFeIgyGC47o433lOiikJc3yHTpF4ISku/view", type: "doc" },
      ],
      slug: null,
      featured: false,
    },
    {
      id: "canva-strategy",
      title: "Canva: Product Strategy",
      oneLiner:
        "Canva's shift from a beginner-friendly design tool to a professional creative ecosystem: GTM, market sizing and risk assessment.",
      role: null,
      timeframe: null, // [ADD]
      stack: ["Product Teardown", "TAM/SAM/SOM", "User Segmentation", "GTM Strategy", "Risk Assessment"],
      outcome: "A strategy brief covering market sizing, go-to-market and risks for Canva's shift toward professional users.",
      links: [
        { label: "Strategy (PDF)", url: "https://drive.google.com/file/d/1LiTkkbu0Ml8GOfIrbXuNKrZHO6pLSKfs/view", type: "doc" },
      ],
      slug: null,
      featured: false,
    },
  ],

  "ai-ml": [
    {
      id: "sitechat",
      title: "Sitechat: Multi-Tenant RAG Chat Agent",
      oneLiner:
        "An embeddable chat agent that answers website visitors from each business's own documents, added with one script tag.",
      role: "Built and deployed solo",
      timeframe: null, // [ADD]
      stack: ["Python", "FastAPI", "OpenAI API", "Pinecone", "Firestore", "GCP Cloud Run", "Docker", "pytest"],
      outcome:
        "Recall 0.99 and MRR 0.86 on an 82-question evaluation; deploys gated on 492 tests (85.7% coverage).",
      links: [
        {
          label: "Live demo: open it, then click the chat bubble (bottom-right) and ask a question",
          url: "https://sitechat-api-h2wewtohra-uc.a.run.app/widget/test-page.html",
          type: "demo",
        },
        { label: "Code on GitHub", url: "https://github.com/Ekansh-Patidar/Sitechat", type: "code" },
      ],
      slug: "sitechat",
      featured: true,
    },
    {
      id: "hinglish-song-generator",
      title: "Hinglish Song Generator: Fine-tuned Mistral 7B",
      oneLiner:
        "Fine-tuned Mistral 7B Instruct with QLoRA on a custom 5,952-example lyrics dataset, on a single Kaggle T4.",
      role: null, // [ADD]
      timeframe: null, // [ADD]
      stack: ["Mistral 7B", "QLoRA", "PEFT", "TRL", "bitsandbytes", "llama.cpp", "Gradio", "Gemini API"],
      outcome: "250+ downloads on Hugging Face; GGUF build 69% smaller (14.5 GB to 4.5 GB).",
      links: [
        { label: "Try the demo", url: "https://huggingface.co/spaces/Ekansh16/hinglish-song-generator-gpu", type: "demo" },
        { label: "Model on Hugging Face", url: "https://huggingface.co/Ekansh16/hinglish-song-generator-merged", type: "model" },
      ],
      slug: "hinglish-song-generator",
      featured: true,
    },
    {
      id: "indian-currency-identifier",
      title: "Indian Currency Identifier",
      oneLiner:
        "Indian currency classification in PyTorch: a baseline CNN and a mobile-friendly CNN using depthwise separable convolutions.",
      role: null,
      timeframe: null, // [ADD]
      stack: ["PyTorch", "CNN", "torchvision", "Grad-CAM", "Data Augmentation"],
      outcome:
        "A mobile-friendly classifier made more robust with data augmentation, its behaviour explained with Grad-CAM and a confusion matrix.",
      links: [
        { label: "Code on GitHub", url: "https://github.com/Ekansh-Patidar/Indian_Currency_Identifier", type: "code" },
      ],
      slug: null,
      featured: false,
    },
  ],

  data: [
    {
      id: "customer-segmentation",
      title: "Customer Segmentation & Campaign Targeting",
      oneLiner:
        "Diagnosed why a retail pilot campaign lost money, then segmented customers and built a response model to target the right ones.",
      role: null, // [ADD]
      timeframe: null, // [ADD]
      stack: ["pandas", "Power Query", "K-Means", "Logistic Regression", "Power BI", "DAX"],
      outcome:
        "Targeting the top 18% turns a 2,719 MU loss into an expected profit of 1,173 MU (ROC-AUC 0.89).",
      links: [], // TODO: add repo URL once pushed
      slug: "customer-segmentation",
      featured: true,
    },
    {
      id: "movie-recommender",
      title: "Movie Recommendation with Association Rules",
      oneLiner:
        "FP-Growth implemented from scratch on MovieLens: 100,836 ratings turned into baskets of liked movies for 608 users.",
      role: null, // [ADD]
      timeframe: null, // [ADD]
      stack: ["Python", "FP-Growth", "Apriori", "Association Rule Mining", "MovieLens"],
      outcome:
        "Beat a most-popular baseline on held-out users (precision@10: 0.214 vs 0.175); up to 5.3× faster than Apriori.",
      links: [], // TODO: add repo URL once pushed
      slug: null,
      featured: false,
    },
  ],

  engineering: [
    {
      id: "influencehub",
      title: "InfluenceHub: Brand & Influencer Platform",
      oneLiner:
        "Co-built a two-sided platform connecting small brands with micro-influencers, a segment existing platforms exclude through follower minimums.",
      role: "Co-built with a team; I owned the non-functional test suite",
      timeframe: null, // [ADD]
      stack: ["Java", "Spring Boot", "React", "MySQL/TiDB", "Docker", "GCP Cloud Run", "JUnit 5"],
      outcome:
        "My 18-test NFR suite (performance, security) surfaced fixes that cut SQL queries per request from 1,027 to 7.",
      links: [
        { label: "Live site", url: "https://influencehub-511105.web.app/", type: "live" },
        { label: "Code on GitHub", url: "https://github.com/Ekansh-Patidar/influencehub", type: "code" },
      ],
      slug: null,
      featured: false,
    },
    {
      id: "peer2loan",
      title: "Peer2Loan",
      oneLiner:
        "Full-stack MERN lending platform with Razorpay payments, a scoring system, penalties and real-time dashboards.",
      role: null,
      timeframe: null, // [ADD]
      stack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Razorpay"],
      outcome: "A working lending platform with payments, scoring and real-time dashboards.",
      links: [
        { label: "Code on GitHub", url: "https://github.com/Ekansh-Patidar/Peer2Loan", type: "code" },
      ],
      slug: null,
      featured: false,
    },
    {
      id: "vidyavichar",
      title: "VidyaVichar",
      oneLiner:
        "Student-teacher Q&A platform with role-based access, file uploads and real-time classroom collaboration.",
      role: null,
      timeframe: null, // [ADD]
      stack: ["React (TS)", "Tailwind", "Node.js", "Express.js", "MongoDB", "Passport.js"],
      outcome: "A working Q&A platform with role-based access and real-time classroom collaboration.",
      links: [
        { label: "Code on GitHub", url: "https://github.com/Ekansh-Patidar/VidyaVichar", type: "code" },
      ],
      slug: null,
      featured: false,
    },
  ],
};

// Where a card should send people first: the case study if there is one,
// otherwise the first link, otherwise nowhere.
function projectPrimaryHref(p) {
  if (p.slug) return `p/${p.slug}.html`;
  return p.links.length ? p.links[0].url : null;
}

window.PROJECT_CATEGORIES = PROJECT_CATEGORIES;
window.PROJECTS_DATA = PROJECTS_DATA;
window.projectPrimaryHref = projectPrimaryHref;
