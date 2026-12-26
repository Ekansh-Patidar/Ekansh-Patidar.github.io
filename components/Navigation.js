function Navigation() {
  try {
    const [isOpen, setIsOpen] = React.useState(false);

    // Order matches the render order in app.js
    const navItems = [
      { label: 'Home', id: 'home' },
      { label: 'About', id: 'about' },
      { label: 'Experience', id: 'experience' },
      { label: 'Education', id: 'education' },
      { label: 'Projects', id: 'projects' },
      { label: 'Skills', id: 'skills' },
      { label: 'Achievements', id: 'achievements' },
      { label: 'Contact', id: 'contact' }
    ];

    // Deep links: sections render after page load, so the browser can't jump
    // to a #hash on its own. Scroll once the sections exist.
    React.useEffect(() => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id) return;
      const timer = setTimeout(() => {
        const element = document.getElementById(id);
        if (element) element.scrollIntoView();
      }, 300);
      return () => clearTimeout(timer);
    }, []);

    // Plain clicks scroll smoothly and update the URL; modified clicks
    // (new tab, middle-click) fall through to normal link behaviour.
    const handleNavClick = (e, sectionId) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const element = document.getElementById(sectionId);
      if (!element) return;
      e.preventDefault();
      element.scrollIntoView({ behavior: 'smooth' });
      if (window.history && window.history.pushState) {
        window.history.pushState(null, '', `#${sectionId}`);
      }
      setIsOpen(false);
    };

    return (
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[rgba(255,255,255,0.08)]" style={{ background: 'rgba(0, 0, 0, 0.88)', backdropFilter: 'blur(14px)' }} data-name="navigation" data-file="components/Navigation.js">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <a href="#home" className="text-xl font-bold" onClick={(e) => handleNavClick(e, 'home')}>
              <span className="text-white">Ekansh Patidar</span>
            </a>

            <div className="hidden md:flex items-center space-x-6">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className="relative text-[rgba(255,255,255,0.6)] hover:text-white px-2 py-2 transition-all duration-300 group"
                >
                  {item.label}
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-full"></span>
                </a>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-white"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
            >
              <div className={`icon-${isOpen ? 'x' : 'menu'} text-2xl`} aria-hidden="true"></div>
            </button>
          </div>

          {isOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-3">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className="block w-full text-left text-[rgba(255,255,255,0.6)] hover:text-white transition-colors py-2"
                >
                  {item.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </nav>
    );
  } catch (error) {
    console.error('Navigation component error:', error);
    return null;
  }
}
