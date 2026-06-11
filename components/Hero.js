function Hero() {
  try {
    return (
      <section id="home" className="section-padding section-space pt-32 min-h-screen flex items-center" data-name="hero" data-file="components/Hero.js">
        <div className="max-w-6xl mx-auto w-full">
          <div className="flex flex-col-reverse md:flex-row items-center gap-12">
            {/* Text Content */}
            <div className="flex-1">
              {/* Badge */}
              <div className="hero-badge">
                Open to APM, Product Management, AI PM &amp; Technical PM Opportunities
              </div>

              {/* Heading */}
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6" style={{ lineHeight: '1.1' }}>
                Exploring Product<br />
                <span className="text-[var(--text-secondary)] italic font-normal">through</span><br />
                Technology &amp; AI
              </h1>

              {/* Intro */}
              <p className="text-lg text-[var(--text-secondary)] mb-3 leading-relaxed max-w-xl">
                <strong className="text-white">Hi, I'm Ekansh Patidar.</strong>
              </p>
              <p className="text-lg text-[var(--text-secondary)] mb-4 leading-relaxed max-w-xl">
                I'm pursuing an M.Tech in Product Design &amp; Management at IIIT Hyderabad, where I'm learning how to combine user needs, business thinking, and technology to build meaningful products.
              </p>
              <p className="text-lg text-[var(--text-secondary)] mb-8 leading-relaxed max-w-xl">
                With a background in software development and a growing interest in AI-driven experiences, I'm exploring how great products are discovered, designed, and scaled.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="https://drive.google.com/file/d/157MZDX_0CSd-JMlx8R0SS4hTHs8Ogude/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 gradient-btn text-black rounded-lg font-medium"
                >
                  <div className="icon-file-text text-xl"></div>
                  View Resume
                </a>

                {/* Email Icon */}
                <a
                  href="mailto:ekanshpatidar007@gmail.com"
                  className="w-12 h-12 rounded-lg gradient-border bg-[var(--bg-color)] flex items-center justify-center hover:bg-[var(--secondary-color)] transition-all"
                  title="Email me"
                >
                  <div className="icon-mail text-xl text-white"></div>
                </a>

                {/* LinkedIn Icon */}
                <a
                  href="https://www.linkedin.com/in/ekansh-patidar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-lg gradient-border bg-[var(--bg-color)] flex items-center justify-center hover:bg-[var(--secondary-color)] transition-all"
                  title="Connect on LinkedIn"
                >
                  <div className="icon-linkedin text-xl text-white"></div>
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