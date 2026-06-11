function Footer() {
  try {
    return (
      <footer className="py-8 border-t border-[var(--border-color)] section-space" style={{ background: 'rgba(0, 0, 0, 0.75)' }} data-name="footer" data-file="components/Footer.js">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-[var(--text-secondary)]">
            © 2026 <span className="gradient-text">Ekansh Patidar</span>. All rights reserved.
          </p>
        </div>
      </footer>
    );
  } catch (error) {
    console.error('Footer component error:', error);
    return null;
  }
}