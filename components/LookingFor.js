// "What I'm looking for" — compact block rendered just above Contact.
// Every value here comes from the resume fact sheet; update it there first.

function LookingFor() {
  try {
    const roles = [
      'Associate Product Manager',
      'Product Manager Intern',
      'Product Analyst',
      'Technical PM',
      'AI Product Manager'
    ];

    const timeline = [
      { when: 'From Jan 2027', what: 'Internships and full-time roles' }
    ];

    const locations = [
      'Hyderabad', 'Bengaluru', 'Pune', 'Mumbai',
      'Delhi NCR', 'Gurugram', 'Noida', 'Remote'
    ];

    return (
      <section id="looking-for" className="section-padding section-space" data-name="looking-for" data-file="components/LookingFor.js">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold mb-4">
            <span className="text-white">What I'm Looking For</span>
          </h2>
          <p className="contact-intro-text">
            Product roles, with AI at the core.
          </p>

          <div className="looking-grid">
            <div className="looking-card">
              <h3 className="looking-label">
                <span className="icon-briefcase" aria-hidden="true"></span> Roles
              </h3>
              <ul className="looking-chips">
                {roles.map((r) => <li key={r} className="looking-chip">{r}</li>)}
              </ul>
            </div>

            <div className="looking-card">
              <h3 className="looking-label">
                <span className="icon-calendar" aria-hidden="true"></span> Availability
              </h3>
              <ul className="looking-timeline">
                {timeline.map((t) => (
                  <li key={t.when}>
                    <span className="looking-when">{t.when}</span>
                    <span className="looking-what">{t.what}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="looking-card">
              <h3 className="looking-label">
                <span className="icon-map-pin" aria-hidden="true"></span> Locations
              </h3>
              <ul className="looking-chips">
                {locations.map((l) => <li key={l} className="looking-chip">{l}</li>)}
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 mt-8">
            <a
              href="https://drive.google.com/file/d/157MZDX_0CSd-JMlx8R0SS4hTHs8Ogude/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 gradient-btn text-black rounded-lg font-medium"
            >
              <div className="icon-file-text text-xl" aria-hidden="true"></div>
              View Resume
            </a>
            <a
              href="mailto:ekanshpatidar007@gmail.com"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-white border border-[rgba(255,255,255,0.25)] hover:bg-[rgba(255,255,255,0.06)] transition-all"
            >
              <div className="icon-mail text-xl" aria-hidden="true"></div>
              Email me
            </a>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('LookingFor component error:', error);
    return null;
  }
}
