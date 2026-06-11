function About() {
    try {
        // Concentric arcs: brightness increases from right (outer) to left (inner)
        const arcs = [
            { rx: 520, ry: 370, opacity: 0.08, strokeWidth: 1.5 },
            { rx: 440, ry: 310, opacity: 0.14, strokeWidth: 2 },
            { rx: 360, ry: 250, opacity: 0.22, strokeWidth: 2.5 },
            { rx: 280, ry: 190, opacity: 0.32, strokeWidth: 3 },
            { rx: 200, ry: 130, opacity: 0.45, strokeWidth: 3.5 },
        ];

        // Planet is placed on arc[3] (rx=280, ry=190) at angle θ=150°
        // All arcs share centre (cx=900, cy=210) in the 900×420 viewBox.
        // Standard-angle formula: x = cx + rx·cos θ,  y = cy − ry·sin θ
        //   cos 150° = −√3/2 ≈ −0.866,  sin 150° = 0.5
        //   x = 900 + 280·(−0.866) = 657.5 ≈ 658
        //   y = 210 − 190·(0.5)    = 115
        // Verified: ((658−900)/280)² + ((115−210)/190)² ≈ 1.00  ✓
        const PLANET_CX = 658;
        const PLANET_CY = 115;
        const PLANET_R  = 27;   // visual radius in SVG units

        return (
            <section id="about" className="section-padding section-space"
                     data-name="about" data-file="components/About.js">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-5xl font-bold mb-8">
                        <span className="text-white">About Me</span>
                    </h2>

                    <div className="planet-cross-section">

                        {/* ── SVG: concentric arcs + planet on orbit ── */}
                        <svg className="planet-arc-svg-bg"
                             viewBox="0 0 900 420"
                             preserveAspectRatio="xMidYMid meet"
                             aria-hidden="true">

                            <defs>
                                {/* Existing arc glow */}
                                <filter id="pGlow">
                                    <feGaussianBlur stdDeviation="3" result="blur"/>
                                    <feMerge>
                                        <feMergeNode in="blur"/>
                                        <feMergeNode in="SourceGraphic"/>
                                    </feMerge>
                                </filter>

                                {/* Planet glow — softer than arc glow */}
                                <filter id="planetGlow" x="-60%" y="-60%" width="220%" height="220%">
                                    <feGaussianBlur stdDeviation="6" result="blur"/>
                                    <feMerge>
                                        <feMergeNode in="blur"/>
                                        <feMergeNode in="SourceGraphic"/>
                                    </feMerge>
                                </filter>

                                {/* Circular clip for the planet image */}
                                <clipPath id="aboutPlanetClip">
                                    <circle cx={PLANET_CX} cy={PLANET_CY} r={PLANET_R}/>
                                </clipPath>

                                {/* Halo gradient behind planet */}
                                <radialGradient id="planetHalo" cx="50%" cy="50%" r="50%">
                                    <stop offset="0%"   stopColor="#ffffff" stopOpacity="0.14"/>
                                    <stop offset="100%" stopColor="#ffffff" stopOpacity="0"/>
                                </radialGradient>

                                {/* Ambient glow on right side */}
                                <radialGradient id="pAmbient" cx="100%" cy="50%" r="50%">
                                    <stop offset="0%"   stopColor="rgba(255,255,255,0.04)"/>
                                    <stop offset="100%" stopColor="rgba(0,0,0,0)"/>
                                </radialGradient>
                            </defs>

                            {/* Soft ambient fill on the right */}
                            <rect x="400" y="0" width="500" height="420"
                                  fill="url(#pAmbient)"/>

                            {/* Concentric arcs */}
                            {arcs.map((arc, i) => (
                                <ellipse
                                    key={i}
                                    cx="900" cy="210"
                                    rx={arc.rx} ry={arc.ry}
                                    fill="none"
                                    stroke="#ffffff"
                                    strokeWidth={arc.strokeWidth}
                                    opacity={arc.opacity}
                                    filter={i >= 3 ? "url(#pGlow)" : undefined}
                                />
                            ))}

                            {/* ── Planet exactly on arc[3] at θ=150° ────────── */}

                            <g className="about-planet-orbit">
  <circle cx={PLANET_CX} cy={PLANET_CY}
          r={PLANET_R + 18}
          fill="url(#planetHalo)"/>

  <image
      href="assets/I3.jpg"
      x={PLANET_CX - PLANET_R}
      y={PLANET_CY - PLANET_R}
      width={PLANET_R * 2}
      height={PLANET_R * 2}
      clipPath="url(#aboutPlanetClip)"
      opacity="0.88"
      filter="url(#planetGlow)"
      preserveAspectRatio="xMidYMid slice"
  />

  <circle cx={PLANET_CX} cy={PLANET_CY}
          r={PLANET_R + 8}
          fill="none"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth="1">
    <animate attributeName="r"
             values={`${PLANET_R + 6};${PLANET_R + 14};${PLANET_R + 6}`}
             dur="3.5s"
             repeatCount="indefinite"/>
    <animate attributeName="opacity"
             values="0.18;0;0.18"
             dur="3.5s"
             repeatCount="indefinite"/>
    <animateTransform
    attributeName="transform"
    attributeType="XML"
    type="rotate"
    from="0 900 210"
    to="360 900 210"
    dur="18s"
    repeatCount="indefinite"/>
  </circle>
</g>
                        </svg>

                        {/* ── Text content ── */}
                        <div className="planet-text-content">
                            <p className="planet-paragraph">
                                I'm currently pursuing an M.Tech in Product Design & Management at IIIT Hyderabad, where I'm learning how products are discovered, shaped, and scaled through a combination of user understanding, business thinking, and technology.
                            </p>
                            <p className="planet-paragraph">
                                Coming from a software engineering background, I've always enjoyed solving problems and building solutions. Over time, my curiosity expanded beyond implementation to understanding why products are built, how decisions are made, and what creates meaningful value for users.
                            </p>
                            <p className="planet-paragraph">
                                Today, I'm particularly interested in product strategy, AI-driven products, and the intersection of user needs, business objectives, and technical possibilities. I'm exploring internships and early-career opportunities across APM, Product Management, AI Product Management, Technical Product Management, and Product Analyst roles as I continue building my foundation in product.
                            </p>
                        </div>

                    </div>
                </div>
            </section>
        );
    } catch (error) {
        console.error('About component error:', error);
        return null;
    }
}