// Experience section — Vertical S-curve trajectory
// Cards show a summary only; full details open in a modal via "View details"
// Add new experiences to the array -> they auto-stack with alternating curves

const EXPERIENCES = [
  {
    role: 'Summer Intern',
    company: 'Persistent Systems',
    companyUrl: 'https://www.persistent.com/',
    location: 'Remote',
    duration: 'Jun 2023 – Aug 2023',
    summary: 'Built DBMS mini-projects and strengthened SQL, schema design, and data structures fundamentals.',
    tags: ['SQL', 'DBMS', 'Data Structures'],
    highlights: [
      { value: 'SQL', label: 'Core Focus' },
      { value: 'DBMS', label: 'Domain' },
      { value: 'Certified', label: 'Outcome' }
    ],
    points: [
      'Developed DBMS mini-projects with optimized schema design',
      'Wrote efficient SQL queries and practiced normalization techniques',
      'Completed DSA assignments covering arrays, trees, and sorting',
      'Earned internship certification after practical evaluations'
    ]
  },
  {
    role: 'SDE Intern',
    company: 'Safar Wanderlust',
    companyUrl: 'https://www.linkedin.com/company/safarwanderlust/',
    location: 'Indore',
    duration: 'Jan 2024 – Apr 2024',
    summary: 'Built an internal operations platform managing 200+ leads, cutting manual processing time by ~30%.',
    tags: ['React', 'React Query', 'Internal Tools'],
    highlights: [
      { value: '200+', label: 'Leads Managed' },
      { value: '~40%', label: 'Fewer Mismatches' },
      { value: '~30%', label: 'Time Saved' }
    ],
    points: [
      'Built an internal operations platform to manage 200+ leads and ongoing trips',
      'Implemented real-time data sync using React Query for seamless updates',
      'Reduced data mismatches by ~40% through improved state management',
      'Cut manual processing time by ~30% with automated workflows',
      'Designed responsive UI for field employees across devices'
    ]
  },
  // Add more experiences here -> they auto-alternate left/right
  {
    role: 'Product Manager Intern',
    company: 'Krypton AI Technologies',
    companyUrl: 'https://www.linkedin.com/company/krypton-ai-technologies-private-limited/',
    location: 'Remote',
    duration: 'Jun 2026 – Present',
    summary: 'Driving 0-to-1 product definition for a property management SaaS platform — research, PRD, and UML modelling.',
    tags: ['Product Discovery', 'PRD', 'UML Modelling', 'Market Research', 'Stakeholder Management', '0-to-1'],
    highlights: [
      { value: '15+', label: 'User Interviews' },
      { value: '50+', label: 'Requirements' },
      { value: '8', label: 'Core Modules' }
    ],
    points: [
      'Led market and competitive research across 5+ Indian proptech products to define customer segmentation and MVP scope for a property management SaaS platform',
      'Conducted 15+ stakeholder and user interviews to uncover how Indian property owners manage rent, tenants, and maintenance workflows',
      'Authored the Product Requirements Document, consolidating 50+ functional requirements across 8 core modules including Dashboard, Payments, and Maintenance',
      'Defined the Owner Dashboard as a cross-module aggregation layer, structuring information hierarchy to surface portfolio-level insights without duplicating source data',
      'Translated product requirements into UML class and sequence diagrams, bridging product decisions with engineering implementation',
      'Collaborated with engineering on data-model design, aligning database schema with product workflows on a Node.js/Firebase backend',
      'Worked at the intersection of product, design, and engineering — translating ambiguous 0-to-1 problems into structured, buildable requirements'
    ]
  }
];

function ExperienceModal({ exp, onClose }) {
  const closeRef = React.useRef(null);
  const panelRef = React.useRef(null);

  React.useEffect(() => {
    const onKey = e => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (closeRef.current) closeRef.current.focus();

    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  if (!exp) return null;

  return (
    <div
      className="exp-modal-overlay"
      onMouseDown={e => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        className="exp-modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="exp-modal-title"
      >
        <button
          ref={closeRef}
          type="button"
          className="exp-modal-close"
          onClick={onClose}
          aria-label="Close details"
        >
          ×
        </button>

        <div className="exp-modal-eyebrow">
          <a
            href={exp.companyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="exp-modal-company"
          >
            {exp.company}
          </a>
          <span className="exp-modal-dot">•</span>
          <span>{exp.location}</span>
        </div>

        <h3 id="exp-modal-title" className="exp-modal-title">{exp.role}</h3>
        <p className="exp-modal-duration">{exp.duration}</p>

        <div className="exp-modal-rule" />

        <div className="exp-modal-section">
          <h4 className="exp-modal-label">Overview</h4>
          <p className="exp-modal-overview">{exp.summary}</p>
        </div>

        <div className="exp-modal-section">
          <h4 className="exp-modal-label">Scope / Tools</h4>
          <div className="exp-modal-tags">
            {exp.tags.map((tag, ti) => (
              <span key={ti} className="exp-modal-tag">{tag}</span>
            ))}
          </div>
        </div>

        <div className="exp-modal-section">
          <h4 className="exp-modal-label">Key Contributions</h4>
          <ul className="exp-modal-points">
            {exp.points.map((point, pi) => (
              <li key={pi} className="exp-modal-point">
                <span className="exp-modal-check" aria-hidden="true">✓</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {exp.highlights && exp.highlights.length > 0 && (
          <div className="exp-modal-section">
            <h4 className="exp-modal-label">Highlights</h4>
            <div className="exp-modal-highlights">
              {exp.highlights.map((h, hi) => (
                <div key={hi} className="exp-modal-highlight">
                  <div className="exp-modal-highlight-value">{h.value}</div>
                  <div className="exp-modal-highlight-label">{h.label}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Experience() {
  try {
    const experiences = EXPERIENCES;

    const N = experiences.length;
    const segmentH = 230;
    const bottomPad = 90;
    const topPad = 70;
    const totalH = bottomPad + N * segmentH + topPad;

    const svgW = 1000;
    const centerX = 500;
    const leftX = 350;
    const rightX = 650;

    const [hoveredIndex, setHoveredIndex] = React.useState(null);
    const [activeIndex, setActiveIndex] = React.useState(null);
    const [rocketPose, setRocketPose] = React.useState({
      x: centerX,
      y: totalH - 30,
      angle: 0
    });

    const pathRef = React.useRef(null);
    const rocketLenRef = React.useRef(0);
    const rocketAnimRef = React.useRef(null);

    const rocketStart = React.useMemo(
      () => ({ x: centerX, y: totalH - 30 }),
      [centerX, totalH]
    );

    const milestones = React.useMemo(() => {
      return experiences.map((_, i) => {
        const y = totalH - bottomPad - (i + 0.5) * segmentH;
        const isLeft = i % 2 === 0;
        const x = isLeft ? leftX : rightX;
        return { x, y, isLeft };
      });
    }, [totalH]);

    const pathEnd = React.useMemo(() => {
      return N > 0
        ? { x: centerX, y: milestones[N - 1].y - topPad }
        : { x: centerX, y: topPad };
    }, [N, milestones, centerX, topPad]);

    const getRocketPoseAtLength = React.useCallback((path, len) => {
      const totalLen = path.getTotalLength();
      const clampedLen = Math.max(0, Math.min(len, totalLen));

      const pt = path.getPointAtLength(clampedLen);
      const delta = Math.max(2, totalLen * 0.004);
      const ptBefore = path.getPointAtLength(Math.max(clampedLen - delta, 0));
      const ptAfter = path.getPointAtLength(Math.min(clampedLen + delta, totalLen));

      const dx = ptAfter.x - ptBefore.x;
      const dy = ptAfter.y - ptBefore.y;
      const angle = Math.atan2(dx, -dy) * (180 / Math.PI);

      return { x: pt.x, y: pt.y, angle };
    }, []);

    const getLengthForTarget = React.useCallback((path, target) => {
      const totalLen = path.getTotalLength();
      let bestDist = Infinity;
      let bestLen = 0;
      const steps = 240;

      for (let s = 0; s <= steps; s++) {
        const len = (s / steps) * totalLen;
        const pt = path.getPointAtLength(len);
        const dist = Math.hypot(pt.x - target.x, pt.y - target.y);
        if (dist < bestDist) {
          bestDist = dist;
          bestLen = len;
        }
      }

      return bestLen;
    }, []);

    const animateRocketTo = React.useCallback((targetLen) => {
      const path = pathRef.current;
      if (!path) return;

      if (rocketAnimRef.current) {
        cancelAnimationFrame(rocketAnimRef.current);
      }

      const startLen = rocketLenRef.current;
      const duration = 1500;
      const startTime = performance.now();

      const tick = now => {
        const t = Math.min((now - startTime) / duration, 1);
        const eased = t < 0.5
          ? 4 * t * t * t
          : 1 - Math.pow(-2 * t + 2, 3) / 2;

        const currentLen = startLen + (targetLen - startLen) * eased;
        rocketLenRef.current = currentLen;

        const pose = getRocketPoseAtLength(path, currentLen);
        setRocketPose(pose);

        if (t < 1) {
          rocketAnimRef.current = requestAnimationFrame(tick);
        }
      };

      rocketAnimRef.current = requestAnimationFrame(tick);
    }, [getRocketPoseAtLength]);

    const pathD = React.useMemo(() => {
      const allPoints = [rocketStart, ...milestones, pathEnd];
      let d = `M ${allPoints[0].x} ${allPoints[0].y}`;

      for (let i = 0; i < allPoints.length - 1; i++) {
        const a = allPoints[i];
        const b = allPoints[i + 1];
        const dx = b.x - a.x;
        const dy = b.y - a.y;

        const curveX = Math.min(120, Math.max(70, Math.abs(dx) * 0.35));
        const curveY = Math.min(110, Math.max(55, Math.abs(dy) * 0.28));
        const direction = dx >= 0 ? 1 : -1;

        d += ` C ${a.x + direction * curveX} ${a.y - curveY}, ${b.x - direction * curveX} ${b.y + curveY}, ${b.x} ${b.y}`;
      }

      return d;
    }, [milestones, rocketStart, pathEnd]);

    React.useEffect(() => {
      const path = pathRef.current;
      if (!path) return undefined;

      const focusIndex = hoveredIndex !== null ? hoveredIndex : activeIndex;

      const targetLen = focusIndex === null
        ? 0
        : getLengthForTarget(path, milestones[focusIndex]);

      animateRocketTo(targetLen);

      return () => {
        if (rocketAnimRef.current) {
          cancelAnimationFrame(rocketAnimRef.current);
        }
      };
    }, [hoveredIndex, activeIndex, milestones, getLengthForTarget, animateRocketTo]);

    return (
      <section
        id="experience"
        className="section-padding section-space"
        data-name="experience"
        data-file="components/Experience.js"
        aria-labelledby="experience-heading"
      >
        <div className="max-w-6xl mx-auto">
          <h2 id="experience-heading" className="text-5xl font-bold mb-6">
            <span className="gradient-text">Experience</span>
          </h2>

          <div className="exp-trajectory-field" style={{ height: `${totalH}px` }}>
            <svg
              className="exp-traj-svg"
              viewBox={`0 0 ${svgW} ${totalH}`}
              preserveAspectRatio="xMidYMid meet"
              aria-hidden="true"
            >
              <defs>
                <filter id="rktGlow">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>

                <filter id="trailGlow">
                  <feGaussianBlur stdDeviation="8" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>

                <linearGradient id="trailGrad" x1="50%" y1="100%" x2="50%" y2="0%">
                  <stop offset="0%" stopColor="#333333" stopOpacity="0.3" />
                  <stop offset="40%" stopColor="#ffffff" stopOpacity="0.7" />
                  <stop offset="100%" stopColor="#cccccc" stopOpacity="0.4" />
                </linearGradient>

                <linearGradient id="trailGlowG" x1="50%" y1="100%" x2="50%" y2="0%">
                  <stop offset="0%" stopColor="#333333" stopOpacity="0.04" />
                  <stop offset="40%" stopColor="#ffffff" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="#cccccc" stopOpacity="0.04" />
                </linearGradient>
              </defs>

              <path
                d={pathD}
                fill="none"
                stroke="url(#trailGlowG)"
                strokeWidth="30"
                strokeLinecap="round"
                filter="url(#trailGlow)"
              />

              <path
                ref={pathRef}
                d={pathD}
                fill="none"
                stroke="url(#trailGrad)"
                strokeWidth="3"
                strokeLinecap="round"
                filter="url(#rktGlow)"
              />

              {milestones.map((m, i) => {
                const isHov = hoveredIndex === i || activeIndex === i;
                return (
                  <g key={i}>
                    <circle
                      cx={m.x}
                      cy={m.y}
                      r="14"
                      fill="none"
                      stroke={isHov ? '#ffffff' : 'rgba(255,255,255,0.25)'}
                      strokeWidth={isHov ? 2.5 : 1.5}
                      style={{ transition: 'all 0.3s ease' }}
                    />
                    <circle
                      cx={m.x}
                      cy={m.y}
                      r="5"
                      fill={isHov ? '#ffffff' : '#aaaaaa'}
                      filter="url(#rktGlow)"
                      style={{ transition: 'fill 0.3s ease' }}
                    />
                  </g>
                );
              })}

              <g
                className="exp-rocket-group"
                style={{
                  transform: `translate(${rocketPose.x}px, ${rocketPose.y}px) rotate(${rocketPose.angle}deg)`,
                }}
              >
                <ellipse cx="0" cy="0" rx="7" ry="18" fill="#e0e0e0" />
                <path d="M -7 -12 Q 0 -30 7 -12 Z" fill="#ffffff" />
                <path d="M -7 12 L -15 24 L -5 18 Z" fill="#888888" />
                <path d="M 7 12 L 15 24 L 5 18 Z" fill="#888888" />
                <circle cx="0" cy="-2" r="3.5" fill="#ffffff" opacity="0.6" />
                <g className="rocket-flame" style={{ transformOrigin: '0px 18px' }}>
                  <ellipse cx="0" cy="28" rx="4" ry="10" fill="#cccccc" opacity="0.7" />
                  <ellipse cx="0" cy="30" rx="2.5" ry="7" fill="#ffffff" opacity="0.5" />
                </g>
              </g>

              <g>
                <ellipse
                  cx={rocketStart.x}
                  cy={rocketStart.y + 22}
                  rx="22"
                  ry="5"
                  fill="none"
                  stroke="rgba(255,255,255,0.2)"
                  strokeWidth="1.2"
                />
                <text
                  x={rocketStart.x}
                  y={rocketStart.y + 42}
                  textAnchor="middle"
                  fontSize="10"
                  fill="rgba(255,255,255,0.25)"
                  fontFamily="Inter, sans-serif"
                  letterSpacing="0.1em"
                >
                  LAUNCH
                </text>
              </g>
            </svg>

            {experiences.map((exp, i) => {
              const m = milestones[i];
              const topPct = (m.y / totalH) * 100;
              const mxPct = (m.x / svgW) * 100;

              const cardStyle = {
                top: `${topPct}%`,
                transform: 'translateY(-50%)',
              };

              if (m.isLeft) {
                cardStyle.left = '0';
                cardStyle.width = `${mxPct - 3}%`;
              } else {
                cardStyle.left = `${mxPct + 3}%`;
                cardStyle.width = `${100 - mxPct - 3}%`;
              }

              return (
                <div
                  key={i}
                  className={`exp-arc-card ${hoveredIndex === i ? 'exp-arc-card-active' : ''}`}
                  style={cardStyle}
                  role="button"
                  tabIndex={0}
                  aria-haspopup="dialog"
                  aria-label={`${exp.role} at ${exp.company} — view details`}
                  onMouseEnter={() => setHoveredIndex(i)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  onFocus={() => setHoveredIndex(i)}
                  onBlur={() => setHoveredIndex(null)}
                  onClick={() => setActiveIndex(i)}
                  onKeyDown={e => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveIndex(i);
                    }
                  }}
                >
                  <div className="exp-arc-card-body">
                    <div className="exp-arc-card-top-row">
                      <h3 className="exp-arc-role">{exp.role}</h3>
                      <span className="exp-arc-duration">{exp.duration}</span>
                    </div>

                    <div className="exp-arc-company-row">
                      <a
                        href={exp.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="exp-arc-company"
                        onClick={e => e.stopPropagation()}
                      >
                        {exp.company}
                      </a>
                      <span className="exp-arc-location">• {exp.location}</span>
                    </div>

                    <p className="exp-arc-summary">{exp.summary}</p>

                    <div className="exp-arc-tags">
                      {exp.tags.slice(0, 3).map((tag, ti) => (
                        <span key={ti} className="exp-arc-tag">{tag}</span>
                      ))}
                      {exp.tags.length > 3 && (
                        <span className="exp-arc-tag exp-arc-tag-more">
                          +{exp.tags.length - 3}
                        </span>
                      )}
                    </div>

                    <div className="exp-arc-footer">
                      <span className="exp-arc-cta">
                        View details <span aria-hidden="true">→</span>
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {activeIndex !== null && (
          <ExperienceModal
            exp={experiences[activeIndex]}
            onClose={() => setActiveIndex(null)}
          />
        )}
      </section>
    );
  } catch (error) {
    console.error('Experience component error:', error);
    return null;
  }
}