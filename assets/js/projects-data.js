/**
 * projects-data.js — Real project data organized by category
 */
const PROJECTS_DATA = {
  "case-studies": [
    {
      id: "proj_cs_001",
      title: "Canva Product-Market Fit",
      description:
        "How Canva achieved strong PMF by closing the gap between complex professional tools and overly basic alternatives.",
      tags: [
        "PMF Pyramid",
        "Value Proposition Mapping",
        "Growth Metrics",
        "Market Segmentation",
        "Freemium Model",
      ],
      link: "https://drive.google.com/file/d/1CFeIgyGC47o433lOiikJc3yHTpF4ISku/view?usp=sharing",
      color: "#FFFFFF",
    },
    {
      id: "proj_cs_002",
      title: "Canva Product Strategy",
      description:
        "Canva's shift from beginner-friendly design tool to a scalable professional creative ecosystem — GTM, market sizing, and risk assessment.",
      tags: [
        "Product Teardown",
        "TAM/SAM/SOM",
        "User Segmentation",
        "GTM Strategy",
        "Risk Assessment",
      ],
      link: "https://drive.google.com/file/d/1LiTkkbu0Ml8GOfIrbXuNKrZHO6pLSKfs/view?usp=sharing",
      color: "#FFFFFF",
    },
  ],

  "design-research": [
    {
      id: "proj_dr_001",
      title: "EventAssist",
      description:
        "Campus event entry redesign at IIIT Hyderabad's annual event. 18 user interviews and Kano scoring led to a QR-based, self-hosted entry system, adopted and implemented at the 2026 event in place of third-party ticketing.",
      tags: [
        "User Interviews",
        "Affinity Mapping",
        "Personas",
        "Journey Mapping",
        "Kano Model",
      ],
      link: "https://drive.google.com/file/d/1K_Ps34CHdKOi4nA-kLCFeV1q-zDyL__q/view?usp=sharing",
      color: "#FFFFFF",
    },
    {
      id: "proj_dr_002",
      title: "YatraSaheli",
      description:
        "End-to-end UX design for a solo women travellers' safety app — literature synthesis, user interviews, information architecture, and interactive prototyping.",
      tags: [
        "Literature Review",
        "User Interviews",
        "Information Architecture",
        "Wireframing",
        "Hi-Fi Prototyping",
        "Persona Development",
        "Task Flow Mapping",
        "Usability Design",
      ],
      link: "https://drive.google.com/file/d/1rUcoIg76GfnvCyzqr8U6rwqn4H5qGU6L/view?usp=sharing",
      color: "#FFFFFF",
    },
    {
      id: "proj_dr_003",
      title: "Walking in Indian Cities",
      description:
        "Mixed-method UX research on everyday walking and road-crossing challenges in Indian cities — footpaths, crossings, and vehicle-centric design.",
      tags: [
        "Field Observation",
        "Photo Documentation",
        "Google Forms Survey",
        "Likert-Scale Evaluation",
        "Mixed-Method Analysis",
        "UX Research",
      ],
      link: "https://drive.google.com/file/d/1RorkDRDt1HYrFSKzdg5QF0SYnI4VneWL/view?usp=sharing",
      color: "#FFFFFF",
    },
  ],

  engineering: [
    {
      id: "proj_eng_001",
      title: "Peer2Loan",
      description:
        "Full-stack MERN lending platform with Razorpay payments, scoring system, penalties, and real-time dashboards.",
      tags: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Razorpay"],
      link: "https://github.com/Ekansh-Patidar/Peer2Loan",
      color: "#FFFFFF",
    },
    {
      id: "proj_eng_002",
      title: "VidyaVichar",
      description:
        "Student-teacher Q&A platform with role-based access, file uploads, and real-time classroom collaboration.",
      tags: [
        "React (TS)",
        "Tailwind",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Passport.js",
      ],
      link: "https://github.com/Ekansh-Patidar/VidyaVichar",
      color: "#FFFFFF",
    },
  ],

  "ai-ml": [
    {
      id: "proj_ai-ml_001",
      title: "Indian Currency Identifier",
      description:
        "Built an end-to-end Indian currency classification pipeline using PyTorch, training a baseline CNN and a mobile-friendly CNN with depthwise separable convolutions, then improving robustness with data augmentation and analyzing model behavior using Grad-CAM and a confusion matrix.",
      tags: ["CNN", " PyTorch", "torchvision", "Grad-CAM", "Data Augmentation"],
      link: "https://github.com/Ekansh-Patidar/Indian_Currency_Identifier",
      color: "#FFFFFF",
    },
  ],
};

window.PROJECTS_DATA = PROJECTS_DATA;
