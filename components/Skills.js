function Skills() {
  try {
    const categories = [
  {
    id: "product",
    label: "Product & Technology",
    icon: "✦",
    skills: [
      { name: "Product Thinking", icon: "product-thinking" },
      { name: "User Research", icon: "user-research" },
      { name: "User Stories", icon: "user-stories" },
      { name: "PRDs", icon: "prd" },
      { name: "Requirement Gathering", icon: "requirements" },
      { name: "Journey Mapping", icon: "journey-mapping" },
      { name: "Personas", icon: "personas" },
      { name: "Market Research", icon: "market-research" },
      { name: "Competitor Analysis", icon: "competitor-analysis" },
      { name: "Prioritization", icon: "prioritization" },
      { name: "Stakeholder Management", icon: "stakeholder" },
      { name: "Cross-functional Collaboration", icon: "collaboration" }
    ]
  },

  {
    id: "tools",
    label: "AI & Tools",
    icon: "⌬",
    skills: [
      { name: "Figma", icon: "figma.svg" },
      { name: "Tableau", icon: "tableau.svg" },
      { name: "Postman", icon: "postman.svg" },
      { name: "Cursor", icon: "cursor.svg" },
      { name: "Git/Github", icon: "github.svg" },
      { name: "Lovable", icon: "lovable.svg" },
      { name: "LLM APIs", icon: null },
      { name: "Generative AI", icon: null }
    ]
  },

  {
    id: "development",
    label: "Development",
    icon: "⌘",
    skills: [
      { name: "JavaScript", icon: "javascript.svg" },
      { name: "React", icon: "react.svg" },
      { name: "Node.js", icon: "nodedotjs.svg" },
      { name: "Express.js", icon: "express.svg" },
      { name: "MongoDB", icon: "mongodb.svg" },
      { name: "HTML5", icon: "html5.svg" },
      { name: "CSS3", icon: "css.svg" },

      { name: "Python", icon: null },
      { name: "SQL", icon: null },
      { name: "REST APIs", icon: null }
    ]
  }
];

    const [activeTab, setActiveTab] = React.useState(0);
    const [hovered, setHovered] = React.useState(null);

    return (
      <section id="skills" className="section-padding section-space" data-name="skills" data-file="components/Skills.js">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold mb-10">
            <span className="text-white">Skills</span>
          </h2>

          {/* Category tabs */}
          <div className="skill-tabs">
            {categories.map((cat, i) => (
              <button
                key={cat.id}
                className={`skill-tab-btn ${activeTab === i ? 'skill-tab-active' : ''}`}
                onClick={() => { setActiveTab(i); setHovered(null); }}
              >
                <span className="skill-tab-icon">{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            ))}
          </div>

          {/* Individual skill hexagons */}
          <div className="skill-hex-grid" key={activeTab}>
            {categories[activeTab].skills.map((skill, i) => {
              const key = `${activeTab}-${i}`;
              const isHov = hovered === key;
              return (
                <div
                  key={key}
                  className={`skill-hex-item ${isHov ? 'skill-hex-hovered' : ''}`}
                  style={{ animationDelay: `${i * 0.06}s` }}
                  onMouseEnter={() => setHovered(key)}
                  onMouseLeave={() => setHovered(null)}
                >
                  <div className="skill-hex-border"></div>
                  <div className="skill-hex-inner">
                    <div className="skill-icon-container">

  {skill.icon &&
  skill.icon.endsWith(".svg") ? (

    <img
      src={`assets/icons/${skill.icon}`}
      alt={skill.name}
      className="skill-svg-icon"
    />

  ) : (

  skill.icon ? (

    <div className="skill-generic-icon">

      {skill.icon === "product-thinking" && "◈"}
      {skill.icon === "user-research" && "⌕"}
      {skill.icon === "user-stories" && "☰"}
      {skill.icon === "prd" && "▤"}
      {skill.icon === "requirements" && "◫"}
      {skill.icon === "journey-mapping" && "⌖"}
      {skill.icon === "personas" && "◉"}
      {skill.icon === "market-research" && "◔"}
      {skill.icon === "competitor-analysis" && "◎"}
      {skill.icon === "prioritization" && "◆"}
      {skill.icon === "stakeholder" && "◍"}
      {skill.icon === "collaboration" && "✦"}

    </div>

  ) : (

    <div className="skill-placeholder-icon"></div>

  )

)}


</div>
                    <div className="skill-hex-name">{skill.name}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Skills component error:', error);
    return null;
  }
}