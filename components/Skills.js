function Skills() {
  try {
    // Source of truth: resume fact sheet. `svg` = file in assets/icons/,
    // `glyph` = text symbol, neither = plain dot placeholder.
    const categories = [
      {
        id: "product",
        label: "Product",
        icon: "✦",
        skills: [
          { name: "Product Discovery", glyph: "◈" },
          { name: "User Research", glyph: "⌕" },
          { name: "PRDs", glyph: "▤" },
          { name: "User Stories & Acceptance Criteria", glyph: "☰" },
          { name: "Requirement Gathering", glyph: "◫" },
          { name: "Competitive Analysis", glyph: "◎" },
          { name: "Customer Segmentation", glyph: "◔" },
          { name: "MVP Scoping", glyph: "◇" },
          { name: "Prioritisation", glyph: "◆" },
          { name: "Kano Model", glyph: "▦" },
          { name: "Journey Mapping", glyph: "⌖" },
          { name: "Personas", glyph: "◉" },
          { name: "Stakeholder Management", glyph: "◍" },
          { name: "Wireframing", glyph: "▭" }
        ]
      },
      {
        id: "ai",
        label: "AI & GenAI",
        icon: "⌬",
        skills: [
          { name: "RAG" },
          { name: "AI Agents" },
          { name: "Tool Calling" },
          { name: "Prompt Engineering" },
          { name: "Fine-tuning (QLoRA, PEFT)" },
          { name: "LLM Evaluation" },
          { name: "OpenAI API" },
          { name: "Gemini API" },
          { name: "Hugging Face" },
          { name: "PyTorch" },
          { name: "scikit-learn" },
          { name: "Transformers" },
          { name: "CNNs" }
        ]
      },
      {
        id: "data",
        label: "Data",
        icon: "◔",
        skills: [
          { name: "SQL" },
          { name: "pandas" },
          { name: "NumPy" },
          { name: "Power BI (DAX, Power Query)" },
          { name: "Matplotlib" },
          { name: "Excel" },
          { name: "Hypothesis Testing" },
          { name: "K-Means" },
          { name: "Logistic Regression" },
          { name: "Association Rule Mining" }
        ]
      },
      {
        id: "engineering",
        label: "Engineering",
        icon: "⌘",
        skills: [
          { name: "Python" },
          { name: "JavaScript", svg: "javascript.svg" },
          { name: "C++" },
          { name: "React.js", svg: "react.svg" },
          { name: "Node.js", svg: "nodedotjs.svg" },
          { name: "Express.js", svg: "express.svg" },
          { name: "FastAPI" },
          { name: "MongoDB", svg: "mongodb.svg" },
          { name: "Firestore" },
          { name: "Pinecone" },
          { name: "REST APIs" },
          { name: "Docker" },
          { name: "GCP Cloud Run" },
          { name: "pytest" },
          { name: "Git", svg: "github.svg" },
          { name: "Postman", svg: "postman.svg" },
          { name: "UML" },
          { name: "Figma", svg: "figma.svg" }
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
                type="button"
                key={cat.id}
                aria-pressed={activeTab === i}
                className={`skill-tab-btn ${activeTab === i ? 'skill-tab-active' : ''}`}
                onClick={() => { setActiveTab(i); setHovered(null); }}
              >
                <span className="skill-tab-icon" aria-hidden="true">{cat.icon}</span>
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
                    <div className="skill-icon-container" aria-hidden="true">
                      {skill.svg ? (
                        <img src={`assets/icons/${skill.svg}`} alt="" className="skill-svg-icon" />
                      ) : skill.glyph ? (
                        <div className="skill-generic-icon">{skill.glyph}</div>
                      ) : (
                        <div className="skill-placeholder-icon"></div>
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