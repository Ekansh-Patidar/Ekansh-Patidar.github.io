function Achievements() {
  try {
    const achievements = [
      {
        title: 'Case-a-thon Finalist',
        date: 'Sep 2026',
        description: 'PM Club, IIIT Hyderabad. Reached the final round as a Top 10 team out of 70+.',
        icon: 'trophy'
      },
      {
        title: 'GATE & PGEE',
        date: 'GATE 2025',
        lines: [
          'AIR 3012 · Computer Science',
          'AIR 4521 · Data Science & AI',
          'IIIT-H PGEE · Rank 161'
        ],
        icon: 'award'
      },
      {
        title: 'DSA',
        description: '500+ problems solved across LeetCode and GeeksforGeeks.',
        links: [
          { label: 'LeetCode', url: 'https://leetcode.com/u/ekanshpatidar007/' },
          { label: 'GeeksforGeeks', url: 'https://www.geeksforgeeks.org/profile/ekanshpatidar16' }
        ],
        icon: 'code'
      },
      {
        title: 'NASSCOM Hackathon',
        description: 'Built a real-time appointment booking app with React and Firebase.',
        icon: 'calendar-check'
      }
    ];

    return (
      <section id="achievements" className="section-padding" style={{ background: 'rgba(10,10,10,0.5)' }} data-name="achievements" data-file="components/Achievements.js">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold mb-12"><span className="text-white">Achievements</span></h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => (
              <div key={index} className="glass-card rounded-xl p-6 text-center hover:glow-effect transition-all duration-300">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: 'rgba(255,255,255,0.08)' }}>
                  <div className={`icon-${achievement.icon} text-2xl text-white`} aria-hidden="true"></div>
                </div>
                <h3 className="text-xl font-bold text-white mb-1">{achievement.title}</h3>
                {achievement.date && (
                  <p className="text-xs uppercase tracking-wider text-[rgba(255,255,255,0.45)] mb-2">{achievement.date}</p>
                )}
                {achievement.description && (
                  <p className="text-[rgba(255,255,255,0.6)] mb-3">{achievement.description}</p>
                )}
                {achievement.lines && (
                  <ul className="text-[rgba(255,255,255,0.6)] mb-3 space-y-1">
                    {achievement.lines.map((line) => <li key={line}>{line}</li>)}
                  </ul>
                )}
                {achievement.links && (
                  <div className="flex justify-center gap-3">
                    {achievement.links.map((link, i) => (
                      <a
                        key={i}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white underline underline-offset-4 hover:text-[rgba(255,255,255,0.7)] transition-colors text-sm"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Achievements component error:', error);
    return null;
  }
}
