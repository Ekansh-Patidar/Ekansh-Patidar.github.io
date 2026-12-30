/**
 * projects-data.js — the single source for every project on the site.
 *
 * After editing, run:  node build/build.mjs
 * That regenerates index.html (featured cards + project grid), every
 * p/<slug>.html case study, and sitemap.xml. Commit the generated files.
 *
 * Schema (one object per project)
 *   id              unique string
 *   slug            case-study page at p/<slug>.html, or null (needs caseStudy)
 *   title           product name
 *   challengeTitle  the problem, written as a headline (used on featured cards)
 *   oneLiner        what it is, one sentence
 *   outcome         REQUIRED: a result, not a method
 *   metric          { value, label } big number on featured cards, or null
 *   role            your role, or null if not stated
 *   timeframe       e.g. "2025", or null (hidden when null)
 *   category        product | ai | data | eng   (see PROJECT_CATEGORIES)
 *   stack           tools / methods, most important first
 *   links           [{ label, url, type }]   type: demo | live | code | model | doc
 *   featured        true = big card above the work history (keep it to 4)
 *   caseStudy       content for p/<slug>.html (featured projects only)
 *
 * Every number must match the resume. No estimates. Every project needs at
 * least one working link; the build refuses a project without one.
 */

globalThis.PROJECT_CATEGORIES = [
  { id: "product", label: "Case Studies & Research" },
  { id: "ai", label: "AI & ML" },
  { id: "data", label: "Data & Analytics" },
  { id: "eng", label: "Engineering" },
];

globalThis.PROJECTS = [
  // ───────────────────────────── AI & ML ─────────────────────────────
  {
    id: "sitechat",
    slug: "sitechat",
    title: "Sitechat",
    challengeTitle: "Website visitors ask questions a business's own documents can answer",
    oneLiner:
      "A multi-tenant RAG chat agent that any business can embed with one script tag. It answers from that business's documents and hands off to a person on request.",
    outcome:
      "Recall 0.99 and MRR 0.86 on an 82-question evaluation; deploys gated on 492 tests (85.7% coverage).",
    metric: { value: "0.99", label: "recall on an 82-question evaluation" },
    role: "Built and deployed solo",
    timeframe: null,
    category: "ai",
    stack: ["Python", "FastAPI", "OpenAI API", "Pinecone", "Firestore", "GCP Cloud Run", "Docker", "pytest"],
    links: [
      {
        label: "Open the demo, click the chat bubble bottom-right, and ask it a question",
        url: "https://sitechat-api-h2wewtohra-uc.a.run.app/widget/test-page.html",
        type: "demo",
      },
      { label: "Code on GitHub", url: "https://github.com/Ekansh-Patidar/Sitechat", type: "code" },
    ],
    featured: true,
    caseStudy: {
      pageTitle: "Sitechat: a multi-tenant RAG chat agent for websites",
      meta:
        "Case study: Sitechat, a multi-tenant RAG chat agent built and deployed solo by Ekansh Patidar. Recall 0.99 and MRR 0.86 on an 82-question evaluation; vector-only search chosen over hybrid search and reranking.",
      stats: [
        ["0.99", "Recall on the evaluation set"],
        ["0.86", "MRR"],
        ["82", "Evaluation questions"],
        ["492", "pytest tests · 85.7% coverage"],
      ],
      problem: [
        "Visitors to a business's website ask questions that the business's own documents can answer. Sitechat lets any business add an assistant, with one script tag, that answers from those documents and hands the conversation to a person when a visitor asks for one.",
      ],
      did: [
        "Built a retrieval-augmented (RAG) chat agent that answers from each business's own documents, embeddable on any site with a single script tag.",
        "Added an <strong>OpenAI tool-calling workflow</strong> that records visitor lead details and, when a visitor asks for a human, emails the business the visitor's questions with a drafted reply.",
        "Built an <strong>82-question evaluation harness</strong> measuring recall and MRR, with an LLM-as-judge for answer quality.",
        "Isolated tenants with per-tenant Pinecone namespaces and scoped Firestore data, and hardened the agent against <strong>prompt injection</strong>.",
        "Deployed on GCP Cloud Run with Docker. Cloud Build deploys only when the <strong>492-test pytest suite</strong> passes (85.7% coverage).",
      ],
      decisions: [
        [
          "Shipped vector-only search, not hybrid search or reranking",
          "Hybrid search and reranking are common upgrades for RAG retrieval, so I measured both on the 82-question harness. Both scored worse than vector-only search. I shipped the simpler version rather than add complexity the numbers didn't support.",
        ],
        [
          "Isolated every business at the data layer",
          "One deployment serves many businesses, so each one's documents live in their own Pinecone namespace and their Firestore data is scoped to them. The design keeps one business's content out of another's answers.",
        ],
        [
          "Built human handoff into the agent",
          "When a visitor asks for a person, the agent records their details and emails the business the visitor's questions with a drafted reply, so the business gets the context and a starting point for its answer.",
        ],
        [
          "Gated every deploy on the test suite",
          "Cloud Build deploys only when all 492 pytest tests pass, so a change can't reach the live widget without passing the suite.",
        ],
      ],
      testing: {
        intro:
          "A chat agent that sounds confident is easy to build. One that finds the right passage is the hard part, so I measured retrieval before deciding how to build it.",
        steps: [
          [
            "The harness",
            "82 questions, each paired with the document passage that answers it. Every change to retrieval runs against the same 82 questions, so results are comparable.",
          ],
          [
            "What it measures",
            "<strong>Recall</strong>: how often the passage that answers the question is among the passages retrieved. <strong>MRR</strong> (mean reciprocal rank): how near the top that passage appears; 1.0 would mean it always comes first. Answer quality is scored separately by an <strong>LLM-as-judge</strong>.",
          ],
          [
            "The result",
            "Vector-only retrieval reached <strong>recall 0.99</strong> and <strong>MRR 0.86</strong>.",
          ],
          [
            "The experiments that lost",
            "I tried <strong>hybrid search</strong> and <strong>reranking</strong>, two standard ways to improve retrieval. On this harness, both measured worse than vector-only search, so neither shipped.",
          ],
          [
            "Guarding the code, not just the model",
            "Alongside the evaluation, 492 pytest tests (85.7% coverage) gate every Cloud Build deploy, and the agent is hardened against prompt injection.",
          ],
        ],
      },
      result:
        "Recall <strong>0.99</strong> and MRR <strong>0.86</strong> on the 82-question evaluation. Live on GCP Cloud Run, with every deploy gated on 492 passing tests at 85.7% coverage.",
    },
  },
  {
    id: "hinglish-song-generator",
    slug: "hinglish-song-generator",
    title: "Hinglish Song Generator",
    challengeTitle: "Could a 7B model learn to write Hinglish lyrics on a single Kaggle T4?",
    oneLiner:
      "Mistral 7B Instruct, fine-tuned with QLoRA on a custom 5,952-example lyrics dataset, published with a demo anyone can try.",
    outcome: "250+ downloads on Hugging Face; GGUF build 69% smaller (14.5 GB to 4.5 GB).",
    metric: { value: "250+", label: "downloads on Hugging Face" },
    role: null,
    timeframe: null,
    category: "ai",
    stack: ["Mistral 7B", "QLoRA", "PEFT", "TRL", "bitsandbytes", "llama.cpp", "Gradio", "Gemini API"],
    links: [
      { label: "Try the demo", url: "https://huggingface.co/spaces/Ekansh16/hinglish-song-generator-gpu", type: "demo" },
      { label: "Model on Hugging Face", url: "https://huggingface.co/Ekansh16/hinglish-song-generator-merged", type: "model" },
    ],
    featured: true,
    caseStudy: {
      pageTitle: "Hinglish Song Generator: fine-tuning Mistral 7B with QLoRA",
      meta:
        "Case study: Ekansh Patidar fine-tuned Mistral 7B Instruct with QLoRA on a 5,952-example Hinglish lyrics dataset on a single Kaggle T4. 0.61 validation loss, 69% smaller GGUF build, 250+ downloads.",
      stats: [
        ["0.61", "Validation loss"],
        ["69%", "Smaller GGUF build (14.5 → 4.5 GB)"],
        ["250+", "Downloads"],
        ["5,952", "Custom training examples"],
      ],
      problem: [
        "Could an open 7B model learn to write Hinglish song lyrics when fine-tuned on a single Kaggle T4 GPU, and end up small enough for other people to download and run?",
      ],
      did: [
        "Built a custom <strong>5,952-example</strong> Hinglish lyrics dataset, plus <strong>1,000 synthetic examples</strong> prompted from Gemini.",
        "Fine-tuned <strong>Mistral 7B Instruct</strong> with <strong>QLoRA</strong> (4-bit NF4, LoRA rank 16) using PEFT, TRL and bitsandbytes, reaching <strong>0.61 validation loss</strong> on a single Kaggle T4.",
        "Published a merged model and a <strong>GGUF Q4_K_M</strong> build made with llama.cpp: 14.5 GB down to 4.5 GB.",
        "Deployed a Gradio demo on Hugging Face <strong>ZeroGPU</strong>.",
      ],
      decisions: [
        [
          "Fine-tuned with QLoRA rather than full fine-tuning",
          "Loading the base model in 4-bit NF4 and training rank-16 LoRA adapters made it possible to fine-tune a 7B model on a single Kaggle T4.",
        ],
        [
          "Added synthetic examples to the custom dataset",
          "I added 1,000 examples prompted from Gemini alongside the 5,952 custom examples.",
        ],
        [
          "Shipped a quantised GGUF build alongside the merged model",
          "Q4_K_M quantisation cut the model from 14.5 GB to 4.5 GB (69% smaller), small enough to run locally with llama.cpp.",
        ],
        [
          "Hosted the demo on Hugging Face ZeroGPU",
          "Anyone can try the model in the browser through Gradio, without setting up a GPU.",
        ],
      ],
      result:
        "<strong>0.61</strong> validation loss, a GGUF build <strong>69% smaller</strong> than the merged model, and <strong>250+ downloads</strong> on Hugging Face.",
    },
  },
  {
    id: "indian-currency-identifier",
    slug: null,
    title: "Indian Currency Identifier",
    challengeTitle: null,
    oneLiner:
      "Indian currency classification in PyTorch: a baseline CNN and a mobile-friendly CNN using depthwise separable convolutions.",
    outcome:
      "A mobile-friendly classifier made more robust with data augmentation, its behaviour explained with Grad-CAM and a confusion matrix.",
    metric: null,
    role: null,
    timeframe: null,
    category: "ai",
    stack: ["PyTorch", "CNN", "torchvision", "Grad-CAM", "Data Augmentation"],
    links: [{ label: "Code on GitHub", url: "https://github.com/Ekansh-Patidar/Indian_Currency_Identifier", type: "code" }],
    featured: false,
  },

  // ─────────────────────── Case Studies & Research ───────────────────────
  {
    id: "eventassist",
    slug: "eventassist",
    title: "EventAssist",
    challengeTitle: "Campus event entry ran on a third-party ticketing tool",
    oneLiner:
      "A redesign of entry for IIIT Hyderabad's annual campus event, from 18 user interviews to a QR-based, self-hosted entry system.",
    outcome: "The QR entry system I proposed was adopted at the 2026 event, replacing third-party ticketing.",
    metric: { value: "Adopted", label: "for entry at the 2026 event" },
    role: null,
    timeframe: null,
    category: "product",
    stack: ["User Interviews", "Affinity Mapping", "Personas", "Journey Mapping", "Kano Model"],
    links: [
      { label: "Full case study (PDF)", url: "https://drive.google.com/file/d/1K_Ps34CHdKOi4nA-kLCFeV1q-zDyL__q/view", type: "doc" },
    ],
    featured: true,
    caseStudy: {
      pageTitle: "EventAssist: redesigning entry for IIIT Hyderabad's annual campus event",
      meta:
        "Case study: EventAssist by Ekansh Patidar. 18 user interviews and Kano scoring led to a QR-based, self-hosted entry system, adopted at IIIT Hyderabad's 2026 campus event in place of third-party ticketing.",
      stats: [
        ["18", "User interviews"],
        ["Kano", "Model used to prioritise"],
        ["2026", "Adopted at the event"],
      ],
      problem: [
        "Entry to IIIT Hyderabad's annual campus event ran through third-party ticketing. I set out to redesign how attendees get in, starting from the people who use it.",
      ],
      did: [
        "Conducted <strong>18 user interviews</strong> at the annual campus event.",
        "Synthesised the findings with affinity mapping, then built personas and user journey maps.",
        "Used <strong>Kano scoring</strong> to prioritise what the solution had to include.",
        "Proposed a <strong>QR-based, self-hosted entry system</strong>.",
      ],
      decisions: [
        [
          "Let Kano scoring decide what made the cut",
          "Kano scoring sorted the candidate features from the research by how they affect attendee satisfaction, which set the priorities for the proposal.",
        ],
        [
          "Proposed a self-hosted, QR-based entry system in place of third-party ticketing",
          "This was the recommendation the research led to, and the one the event went on to adopt.",
        ],
      ],
      result: "<strong>Adopted and implemented at the 2026 event</strong>, replacing third-party ticketing.",
    },
  },
  {
    id: "yatrasaheli",
    slug: null,
    title: "YatraSaheli",
    challengeTitle: null,
    oneLiner:
      "End-to-end UX for a safety app for solo women travellers: literature synthesis, user interviews, personas, information architecture and task flows.",
    outcome: "Delivered a hi-fi interactive prototype grounded in interviews and personas.",
    metric: null,
    role: null,
    timeframe: null,
    category: "product",
    stack: ["Literature Review", "User Interviews", "Personas", "Information Architecture", "Task Flows", "Hi-Fi Prototyping"],
    links: [{ label: "Case study (PDF)", url: "https://drive.google.com/file/d/1rUcoIg76GfnvCyzqr8U6rwqn4H5qGU6L/view", type: "doc" }],
    featured: false,
  },
  {
    id: "walking-indian-cities",
    slug: null,
    title: "Walking in Indian Cities",
    challengeTitle: null,
    oneLiner: "Mixed-method pedestrian UX research on footpaths, crossings and vehicle-centric street design in Indian cities.",
    outcome: "Documented pedestrian pain points with field evidence and a Likert-scale survey.",
    metric: null,
    role: null,
    timeframe: null,
    category: "product",
    stack: ["Field Observation", "Photo Documentation", "Survey", "Likert-Scale Evaluation", "Mixed-Method Analysis"],
    links: [{ label: "Case study (PDF)", url: "https://drive.google.com/file/d/1RorkDRDt1HYrFSKzdg5QF0SYnI4VneWL/view", type: "doc" }],
    featured: false,
  },
  {
    id: "canva-pmf",
    slug: null,
    title: "Canva: Product-Market Fit Teardown",
    challengeTitle: null,
    oneLiner:
      "How Canva reached product-market fit by closing the gap between complex professional tools and overly basic alternatives.",
    outcome: "A teardown that explains Canva's fit through its value proposition, segments and growth metrics.",
    metric: null,
    role: null,
    timeframe: null,
    category: "product",
    stack: ["PMF Pyramid", "Value Proposition Mapping", "Growth Metrics", "Market Segmentation", "Freemium Model"],
    links: [{ label: "Teardown (PDF)", url: "https://drive.google.com/file/d/1CFeIgyGC47o433lOiikJc3yHTpF4ISku/view", type: "doc" }],
    featured: false,
  },
  {
    id: "canva-strategy",
    slug: null,
    title: "Canva: Product Strategy",
    challengeTitle: null,
    oneLiner:
      "Canva's shift from a beginner-friendly design tool to a professional creative ecosystem: GTM, market sizing and risk assessment.",
    outcome: "A strategy brief covering market sizing, go-to-market and risks for Canva's shift toward professional users.",
    metric: null,
    role: null,
    timeframe: null,
    category: "product",
    stack: ["Product Teardown", "TAM/SAM/SOM", "User Segmentation", "GTM Strategy", "Risk Assessment"],
    links: [{ label: "Strategy (PDF)", url: "https://drive.google.com/file/d/1LiTkkbu0Ml8GOfIrbXuNKrZHO6pLSKfs/view", type: "doc" }],
    featured: false,
  },

  // ───────────────────────── Data & Analytics ─────────────────────────
  {
    id: "customer-segmentation",
    slug: "customer-segmentation",
    title: "Customer Segmentation & Campaign Targeting",
    challengeTitle: "A retail pilot campaign lost 2,719 MU",
    oneLiner:
      "Diagnosed why the campaign lost money, segmented customers with K-Means and built a response model to target the right ones.",
    outcome: "Targeting the top 18% turns a 2,719 MU loss into an expected profit of 1,173 MU (ROC-AUC 0.89).",
    metric: { value: "+1,173 MU", label: "expected profit by targeting the top 18%" },
    role: null,
    timeframe: null,
    category: "data",
    stack: ["pandas", "Power Query", "K-Means", "Logistic Regression", "Power BI", "DAX"],
    links: [{ label: "Code on GitHub", url: "https://github.com/Ekansh-Patidar/Retail-Customer-Analytics", type: "code" }],
    featured: true,
    caseStudy: {
      pageTitle: "Customer segmentation and campaign targeting for a retail campaign",
      meta:
        "Case study: Ekansh Patidar diagnosed a retail pilot campaign's 2,719 MU loss, segmented 2,054 customers with K-Means and built a logistic regression response model (ROC-AUC 0.89); targeting the top 18% gives an expected profit of 1,173 MU.",
      stats: [
        ["−2,719 MU", "Pilot campaign result"],
        ["+1,173 MU", "Expected profit, top 18% targeted"],
        ["0.89", "ROC-AUC of the response model"],
        ["2,240", "Customer records cleaned"],
      ],
      problem: [
        "A retail pilot campaign lost money. Only <strong>15.2%</strong> of customers responded, against the <strong>27.3%</strong> needed to break even, so the pilot lost <strong>2,719 MU</strong> (monetary units). The question was whether better targeting could make the next campaign profitable.",
      ],
      did: [
        "Cleaned <strong>2,240 customer records</strong> in Power Query and pandas, removing <strong>182 duplicates</strong> and invalid values.",
        "Diagnosed the loss: a 15.2% response rate against the 27.3% needed to break even, with even the most affluent segment falling short.",
        "Segmented <strong>2,054 customers into 3 personas</strong> with K-Means: affluent, deal-seeking families, and budget-constrained.",
        "Built a <strong>logistic regression response model</strong> (ROC-AUC 0.89).",
        "Built a <strong>4-page Power BI dashboard</strong> with DAX measures for response rate, spend and campaign profit.",
      ],
      decisions: [
        [
          "Diagnosed the loss before modelling anything",
          "Comparing the 15.2% response rate with the 27.3% break-even rate showed how big the gap was, and that even the most affluent segment fell short of break-even.",
        ],
        [
          "Moved from segments to individual response scores",
          "Since even the most affluent segment fell short of break-even, targeting by segment alone couldn't make the campaign pay. A logistic regression model (ROC-AUC 0.89) scores individual customers on how likely they are to respond.",
        ],
        [
          "Targeted only the top 18%",
          "Restricting the campaign to the top 18% of customers turns the pilot's 2,719 MU loss into an expected profit of 1,173 MU.",
        ],
      ],
      result:
        "Targeting the top 18% turns a <strong>2,719 MU loss</strong> into an <strong>expected profit of 1,173 MU</strong>, backed by a response model with ROC-AUC 0.89 and a 4-page Power BI dashboard.",
    },
  },
  {
    id: "movie-recommender",
    slug: null,
    title: "Movie Recommendation with Association Rules",
    challengeTitle: null,
    oneLiner:
      "FP-Growth implemented from scratch on MovieLens: 100,836 ratings turned into baskets of liked movies for 608 users.",
    outcome:
      "Beat a most-popular baseline on held-out users (precision@10: 0.214 vs 0.175); up to 5.3× faster than Apriori.",
    metric: null,
    role: null,
    timeframe: null,
    category: "data",
    stack: ["Python", "FP-Growth", "Apriori", "Association Rule Mining", "MovieLens"],
    links: [{ label: "Code on GitHub", url: "https://github.com/Ekansh-Patidar/MovieLens", type: "code" }],
    featured: false,
  },

  // ─────────────────────────── Engineering ───────────────────────────
  {
    id: "influencehub",
    slug: null,
    title: "InfluenceHub",
    challengeTitle: null,
    oneLiner:
      "Co-built a two-sided platform connecting small brands with micro-influencers, a segment existing platforms exclude through follower minimums.",
    outcome: "My 18-test NFR suite (performance, security) surfaced fixes that cut SQL queries per request from 1,027 to 7.",
    metric: null,
    role: "Co-built with a team; I owned the non-functional test suite",
    timeframe: null,
    category: "eng",
    stack: ["Java", "Spring Boot", "React", "MySQL/TiDB", "Docker", "GCP Cloud Run", "JUnit 5"],
    links: [
      { label: "Live site", url: "https://influencehub-511105.web.app/", type: "live" },
      { label: "Code on GitHub", url: "https://github.com/Ekansh-Patidar/influencehub", type: "code" },
    ],
    featured: false,
  },
  {
    id: "peer2loan",
    slug: null,
    title: "Peer2Loan",
    challengeTitle: null,
    oneLiner: "Full-stack MERN lending platform with Razorpay payments, a scoring system, penalties and real-time dashboards.",
    outcome: "A working lending platform with payments, scoring and real-time dashboards.",
    metric: null,
    role: null,
    timeframe: null,
    category: "eng",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Razorpay"],
    links: [{ label: "Code on GitHub", url: "https://github.com/Ekansh-Patidar/Peer2Loan", type: "code" }],
    featured: false,
  },
  {
    id: "vidyavichar",
    slug: null,
    title: "VidyaVichar",
    challengeTitle: null,
    oneLiner: "Student-teacher Q&A platform with role-based access, file uploads and real-time classroom collaboration.",
    outcome: "A working Q&A platform with role-based access and real-time classroom collaboration.",
    metric: null,
    role: null,
    timeframe: null,
    category: "eng",
    stack: ["React (TS)", "Tailwind", "Node.js", "Express.js", "MongoDB", "Passport.js"],
    links: [{ label: "Code on GitHub", url: "https://github.com/Ekansh-Patidar/VidyaVichar", type: "code" }],
    featured: false,
  },
];
