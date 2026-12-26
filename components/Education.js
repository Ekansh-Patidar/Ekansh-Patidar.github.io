function Education() {
    try {
        const educationData = [
            {
                degree: 'M.Tech, Product Design and Management',
                institution: 'IIIT Hyderabad',
                duration: 'Jul 2025 – Jul 2027',
                details: 'CGPA: 8.56/10',
                current: true,
                left: '68%',
                top: '14%',
                starSize: 54,
                glowColor: '#ffffff',
                starColor: '#ffffff',
                label: 'M.Tech'
            },
            {
                degree: 'B.Tech, Computer Science and Engineering',
                institution: 'UIT RGPV, Bhopal',
                duration: 'Aug 2020 – May 2024',
                details: 'CGPA: 8.36/10',
                current: false,
                left: '38%',
                top: '42%',
                starSize: 42,
                glowColor: '#ffffff',
                starColor: '#ffffff',
                label: 'B.Tech'
            },
            {
                degree: 'Higher Secondary, PCM',
                institution: 'Jagriti High School',
                duration: 'Apr 2017 – Mar 2019',
                details: 'Board: 86% | JEE: 94.10%ile',
                current: false,
                left: '14%',
                top: '70%',
                starSize: 32,
                glowColor: '#ffffff',
                starColor: '#ffffff',
                label: 'Class XII'
            }
        ];

        const [hoveredIndex, setHoveredIndex] = React.useState(null);

        return (
            <section id="education" className="section-padding section-space" data-name="education" data-file="components/Education.js">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-5xl font-bold mb-12"><span className="text-white">Education</span></h2>

                    <div className="edu-starfield">
                        {/* Background SVG grid + micro stars */}
                        <svg className="edu-grid-svg" viewBox="0 0 1000 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                            {/* Faint elliptical grid rings */}
                            {[120, 200, 300, 400].map(r => (
                                <ellipse key={r} cx="500" cy="250" rx={r} ry={r * 0.48}
                                    fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="0.8" />
                            ))}
                            {/* Grid crosshairs */}
                            <line x1="500" y1="0" x2="500" y2="500" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5"/>
                            <line x1="0" y1="250" x2="1000" y2="250" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5"/>
                            {/* Micro stars */}
                            {[
                                {x:50,y:30},{x:150,y:80},{x:250,y:20},{x:350,y:120},{x:450,y:60},
                                {x:550,y:40},{x:650,y:110},{x:750,y:30},{x:850,y:90},{x:950,y:50},
                                {x:80,y:200},{x:200,y:350},{x:320,y:420},{x:480,y:380},{x:600,y:450},
                                {x:720,y:350},{x:830,y:280},{x:900,y:400},{x:100,y:450},{x:580,y:180},
                                {x:420,y:260},{x:760,y:180},{x:160,y:160},{x:690,y:440},{x:300,y:300}
                            ].map((s, i) => (
                                <circle key={i} cx={s.x} cy={s.y} r={0.6 + Math.random() * 1}
                                    fill="rgba(255,255,255,0.3)" />
                            ))}
                        </svg>

                        {/* Dotted orbit connection lines */}
                        <svg className="edu-orbit-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                            <defs>
                                <filter id="eduLineGlow">
                                    <feGaussianBlur stdDeviation="0.5" result="blur"/>
                                    <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                                </filter>
                            </defs>
                            <line x1="17" y1="75" x2="42" y2="48" stroke="rgba(255,255,255,0.20)" strokeWidth="0.4" strokeDasharray="1.5,1.5" filter="url(#eduLineGlow)"/>
                            <line x1="42" y1="48" x2="71" y2="20" stroke="rgba(255,255,255,0.20)" strokeWidth="0.4" strokeDasharray="1.5,1.5" filter="url(#eduLineGlow)"/>
                        </svg>

                        {/* Star nodes with embedded info */}
                        {educationData.map((edu, i) => {
                            const isHovered = hoveredIndex === i;
                            return (
                                <div
                                    key={i}
                                    className={`edu-star-node ${isHovered ? 'edu-star-active' : ''} ${edu.current ? 'edu-star-current' : ''}`}
                                    style={{
                                        left: edu.left,
                                        top: edu.top,
                                        '--star-color': '#ffffff',
                                        '--star-bright': '#ffffff',
                                    }}
                                    onMouseEnter={() => setHoveredIndex(i)}
                                    onMouseLeave={() => setHoveredIndex(null)}
                                >
                                    <div className="edu-star-core" style={{
                                        width: edu.starSize,
                                        height: edu.starSize,
                                    }}>
                                        {edu.current && <div className="edu-star-pulse-ring"></div>}
                                        <div className="edu-star-glow"></div>
                                        <div className="edu-star-center"></div>
                                    </div>

                                    <div className="edu-star-info">
                                        <div className="edu-star-info-header">
                                            <span className="edu-star-degree">{edu.degree}</span>
                                            {edu.current && <span className="edu-badge-current">Current</span>}
                                        </div>
                                        <span className="edu-star-institution">{edu.institution}</span>
                                        <div className="edu-star-meta">
                                            <span className="edu-star-duration">{edu.duration}</span>
                                            {edu.details && <span className="edu-star-detail">{edu.details}</span>}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>
        );
    } catch (error) {
        console.error('Education component error:', error);
        return null;
    }
}
