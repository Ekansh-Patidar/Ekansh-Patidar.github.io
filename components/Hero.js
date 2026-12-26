function Hero() {
  try {
    return (
      <section id="home" className="section-padding section-space pt-32 min-h-screen flex items-center" data-name="hero" data-file="components/Hero.js">
        <div className="max-w-6xl mx-auto w-full">
          <div className="flex flex-col-reverse md:flex-row items-center gap-12">
            {/* Text Content */}
            <div className="flex-1">
              {/* Role chips + availability */}
              <div className="hero-chips">
                <span className="hero-badge">Product Management · APM · Product Analyst</span>
                <span className="hero-badge">AI Product · Technical PM</span>
              </div>
              <p className="hero-availability">
                <span className="hero-availability-dot" aria-hidden="true"></span>
                Open to internships and full-time roles from January 2027 onwards
              </p>

              {/* Heading */}
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6" style={{ lineHeight: '1.1' }}>
                I write the PRD<br />
                <span className="text-[var(--text-secondary)] italic font-normal">and</span><br />
                build the AI.
              </h1>

              {/* Intro */}
              <p className="text-lg text-[var(--text-secondary)] mb-3 leading-relaxed max-w-xl">
                <strong className="text-white">Hi, I'm Ekansh Patidar.</strong>
              </p>
              <p className="text-lg text-[var(--text-secondary)] mb-4 leading-relaxed max-w-xl">
                I'm pursuing an M.Tech in Product Design and Management at IIIT Hyderabad, and most recently interned as a Product Manager at Krypton AI Technologies.
              </p>
              <p className="text-lg text-[var(--text-secondary)] mb-8 leading-relaxed max-w-xl">
                I come from computer science and still build AI products myself, including a multi-tenant RAG chat agent and a fine-tuned Mistral 7B, so my product decisions start from what the technology can actually do.
              </p>

              <div className="flex flex-wrap items-center gap-4">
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
                  className="w-12 h-12 rounded-lg gradient-border bg-[var(--bg-color)] flex items-center justify-center hover:bg-[var(--secondary-color)] transition-all"
                  title="Email me"
                  aria-label="Email me"
                >
                  <div className="icon-mail text-xl text-white" aria-hidden="true"></div>
                </a>

                <a
                  href="https://www.linkedin.com/in/ekansh-patidar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-lg gradient-border bg-[var(--bg-color)] flex items-center justify-center hover:bg-[var(--secondary-color)] transition-all"
                  title="LinkedIn"
                  aria-label="LinkedIn"
                >
                  <div className="icon-linkedin text-xl text-white" aria-hidden="true"></div>
                </a>

                <a
                  href="https://github.com/Ekansh-Patidar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-lg gradient-border bg-[var(--bg-color)] flex items-center justify-center hover:bg-[var(--secondary-color)] transition-all"
                  title="GitHub"
                  aria-label="GitHub"
                >
                  <div className="icon-github text-xl text-white" aria-hidden="true"></div>
                </a>

                <a
                  href="https://huggingface.co/Ekansh16"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-lg gradient-border bg-[var(--bg-color)] flex items-center justify-center hover:bg-[var(--secondary-color)] transition-all"
                  title="Hugging Face"
                  aria-label="Hugging Face"
                >
                  <div className="icon-smile text-xl text-white" aria-hidden="true"></div>
                </a>
              </div>
            </div>

            {/* Profile Image */}
            <div className="flex-shrink-0 flex justify-center w-full md:w-auto">
              <div className="hero-profile-wrapper">
                {/* Subtle outer orbit ring */}
                <div className="hero-orbit-ring" aria-hidden="true"></div>

                {/* Photo container */}
                <div className="hero-photo-frame">
                  <img
                    src="assets/profile3.jpg"
                    alt="Ekansh Patidar"
                    className="hero-photo-img"
                  />
                </div>

                {/* Small accent dot */}
                <div className="hero-dot hero-dot-1" aria-hidden="true"></div>
                <div className="hero-dot hero-dot-2" aria-hidden="true"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Hero component error:', error);
    return null;
  }
}