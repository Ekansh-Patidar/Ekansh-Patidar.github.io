class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center glass-card p-8 rounded-2xl">
            <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-4">Something went wrong</h1>
            <p className="text-[var(--text-secondary)] mb-4">We're sorry, but something unexpected happened.</p>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-3 gradient-btn rounded-lg"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function SpaceDecor() {
  return (
    <div className="space-decor" aria-hidden="true">
      <canvas id="spaceCanvas"></canvas>
      <svg className="space-orbitals" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <ellipse cx="720" cy="450" rx="680" ry="280" fill="none" stroke="url(#globalOrbit1)" strokeWidth="0.8" opacity="0.18"/>
        <ellipse cx="720" cy="450" rx="520" ry="380" fill="none" stroke="url(#globalOrbit2)" strokeWidth="0.6" opacity="0.12"/>
        <ellipse cx="200" cy="700" rx="160" ry="60" fill="none" stroke="#8A2BE2" strokeWidth="0.5" opacity="0.15"/>
        <ellipse cx="1240" cy="180" rx="140" ry="50" fill="none" stroke="#FF8C00" strokeWidth="0.5" opacity="0.15"/>
        <defs>
          <linearGradient id="globalOrbit1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8A2BE2"/>
            <stop offset="50%" stopColor="#FF8C00"/>
            <stop offset="100%" stopColor="#FF1493"/>
          </linearGradient>
          <linearGradient id="globalOrbit2" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00BFFF"/>
            <stop offset="100%" stopColor="#FFD700"/>
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function App() {
  try {
    return (
      <div className="min-h-screen relative" data-name="app" data-file="app.js">
        <SpaceDecor />
        <div className="planets-layer" id="planetsLayer" aria-hidden="true"></div>
        <div className="relative z-10">
          <Navigation />
          <Hero />
          <About />
          <Experience />
          <Education />
          <Projects />
          <Skills />
          <Achievements />
          <LookingFor />
          <Contact />
          <Footer />
        </div>
      </div>
    );
  } catch (error) {
    console.error('App component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);
