function Projects() {
  try {
    return (
      <section id="projects" className="section-padding section-space" data-name="projects" data-file="components/Projects.js">
        <div className="max-w-6xl mx-auto">

          <h2 className="text-5xl font-bold mb-4">
            <span className="text-white">Projects</span>
          </h2>

          {/* Centered avatar with orbital category buttons */}
          <div className="projects-hero-layout">
            <div className="projects-avatar-col">
              <div className="avatar-orbit-wrapper">
                <div className="avatar-container">
  <img
    src="assets/avatar_hands.png"
    alt="Ekansh presenting work"
    className="avatar-main"
  />

  <svg className="avatar-static-ring" viewBox="0 0 400 400" aria-hidden="true">
    <ellipse cx="200" cy="200" rx="190" ry="105" fill="none" stroke="rgba(255,255,255,0.30)" strokeWidth="1.5" />
  </svg>

  <svg className="avatar-orbit-ring" viewBox="0 0 400 400" aria-hidden="true">
    <ellipse cx="200" cy="200" rx="185" ry="95" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="1.5" opacity="0.95"/>
  </svg>
</div>

                {/* Category buttons around avatar hands */}
                <button className="cat-btn cat-orbit-left" data-category="case-studies">
                  {/* <span className="cat-emoji">📋</span> */}
                  <span className="cat-label">Case Studies</span>
                </button>
                <button className="cat-btn cat-orbit-bl" data-category="design-research">
                  {/* <span className="cat-emoji">🎨</span> */}
                  <span className="cat-label">Product &amp; Research</span>
                </button>
                <button className="cat-btn cat-orbit-right" data-category="engineering">
                  {/* <span className="cat-emoji">⚙️</span> */}
                  <span className="cat-label">Technical</span>
                </button>
                <button className="cat-btn cat-orbit-br" data-category="ai-ml">
                  {/* <span className="cat-emoji">🤖</span> */}
                  <span className="cat-label">AI &amp; ML</span>
                </button>
              </div>
            </div>
          </div>

          {/* Full-screen blurred overlay for projects */}
          <div className="projects-modal-backdrop" id="projectsModalBackdrop">
            <button className="projects-modal-close" id="projectsModalClose" aria-label="Close">✕</button>
            <div className="projects-modal" id="projectsModal">
              <div className="projects-modal-body" id="projectsModalBody"></div>
              <p className="projects-modal-hint" id="projectsModalHint">
                <span className="hint-desktop">Hover any emoji to see project details</span>
                <span className="hint-mobile">Tap any emoji to see project details</span>
              </p>
            </div>
          </div>

        </div>
      </section>
    );
  } catch (error) {
    console.error('Projects component error:', error);
    return null;
  }
}
