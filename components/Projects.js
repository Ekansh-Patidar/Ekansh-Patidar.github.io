// Projects section
// 1. Orbit: avatar with four category buttons that open the modal (projects-ui.js).
//    Hidden below 640px.
// 2. Grid: every project as a plain card, filterable. Always visible.
// Data lives in assets/js/projects-data.js.

function ProjectCard({ project, categoryLabel }) {
  const href = window.projectPrimaryHref(project);
  const hasCaseStudy = Boolean(project.slug);

  return (
    <article className={`proj-card ${project.featured ? 'proj-card-featured' : ''}`}>
      <div className="proj-card-meta">
        <span>{categoryLabel}</span>
        {project.featured && <span className="proj-card-badge">Featured</span>}
      </div>

      <h3 className="proj-card-title">
        {href ? (
          <a
            href={href}
            {...(hasCaseStudy ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
          >
            {project.title}
          </a>
        ) : (
          project.title
        )}
      </h3>

      {project.role && <p className="proj-card-role">{project.role}</p>}
      <p className="proj-card-desc">{project.oneLiner}</p>

      <p className="proj-card-outcome">
        <span className="proj-card-outcome-label">Outcome</span>
        {project.outcome}
      </p>

      <ul className="proj-card-stack" aria-label="Stack and methods">
        {project.stack.slice(0, 5).map((s) => <li key={s}>{s}</li>)}
      </ul>

      <div className="proj-card-links">
        {hasCaseStudy && (
          <a href={href} className="proj-card-link proj-card-link-primary">
            Read the case study <span className="icon-arrow-right" aria-hidden="true"></span>
          </a>
        )}
        {project.links.map((l) => (
          <a
            key={l.url}
            href={l.url}
            target="_blank"
            rel="noopener noreferrer"
            className="proj-card-link"
          >
            {l.type === 'demo' ? 'Live demo' : l.label}
            <span className="icon-external-link" aria-hidden="true"></span>
          </a>
        ))}
        {!hasCaseStudy && project.links.length === 0 && (
          <span className="proj-card-note">Repo coming soon</span>
        )}
      </div>
      {project.links.some((l) => l.type === 'demo' && l.label.includes('chat bubble')) && (
        <p className="proj-card-hint">Demo: open it, then click the chat bubble (bottom-right) and ask a question.</p>
      )}
    </article>
  );
}

function Projects() {
  try {
    const categories = window.PROJECT_CATEGORIES || [];
    const data = window.PROJECTS_DATA || {};
    const [filter, setFilter] = React.useState('all');

    const labelFor = {};
    categories.forEach((c) => { labelFor[c.id] = c.label; });

    // Featured first (in category order), then the rest
    const all = categories.flatMap((c) => (data[c.id] || []).map((p) => ({ ...p, category: c.id })));
    const sorted = [...all.filter((p) => p.featured), ...all.filter((p) => !p.featured)];
    const visible = filter === 'all' ? sorted : sorted.filter((p) => p.category === filter);

    const orbitClass = {
      'case-studies': 'cat-orbit-left',
      'ai-ml': 'cat-orbit-bl',
      'data': 'cat-orbit-right',
      'engineering': 'cat-orbit-br'
    };

    return (
      <section id="projects" className="section-padding section-space" data-name="projects" data-file="components/Projects.js">
        <div className="max-w-6xl mx-auto">

          <h2 className="text-5xl font-bold mb-4">
            <span className="text-white">Projects</span>
          </h2>

          {/* Centered avatar with orbital category buttons (desktop/tablet only) */}
          <div className="projects-hero-layout projects-orbit-only">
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

                {/* Category buttons around avatar hands; keys match projects-data.js */}
                {categories.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    className={`cat-btn ${orbitClass[c.id] || ''}`}
                    data-category={c.id}
                    aria-label={`Open ${c.label} projects`}
                  >
                    <span className="cat-label">{c.short}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Full-screen blurred overlay for projects */}
          <div className="projects-modal-backdrop" id="projectsModalBackdrop">
            <button className="projects-modal-close" id="projectsModalClose" aria-label="Close">✕</button>
            <div className="projects-modal" id="projectsModal">
              <div className="projects-modal-body" id="projectsModalBody"></div>
              <p className="projects-modal-hint" id="projectsModalHint">
                <span className="hint-desktop">Hover a card for details</span>
                <span className="hint-mobile">Tap a card for details</span>
              </p>
            </div>
          </div>

          {/* Plain grid of every project */}
          <div className="proj-grid-head">
            <h3 className="proj-grid-title">All projects</h3>
            <div className="proj-filters" role="group" aria-label="Filter projects by category">
              {[{ id: 'all', label: 'All' }, ...categories].map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`proj-filter ${filter === c.id ? 'proj-filter-active' : ''}`}
                  aria-pressed={filter === c.id}
                  onClick={() => setFilter(c.id)}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <div className="proj-grid">
            {visible.map((p) => (
              <ProjectCard key={p.id} project={p} categoryLabel={labelFor[p.category]} />
            ))}
          </div>

        </div>
      </section>
    );
  } catch (error) {
    console.error('Projects component error:', error);
    return null;
  }
}
