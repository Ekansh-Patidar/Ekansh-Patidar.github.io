function Contact() {
  try {
    const contacts = [
      {
        id: 'email',
        label: 'Email',
        value: 'ekanshpatidar007@gmail.com',
        href: 'mailto:ekanshpatidar007@gmail.com',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
            <rect x="2" y="4" width="20" height="16" rx="2"/>
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
          </svg>
        )
      },
      {
        id: 'phone',
        label: 'Mobile',
        value: '+91-7748892188',
        href: 'tel:+917748892188',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.07 11a19.79 19.79 0 0 1-3-8.57A2 2 0 0 1 3 2.18h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.1 6.1l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
          </svg>
        )
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        value: 'linkedin.com/in/ekansh-patidar',
        href: 'https://www.linkedin.com/in/ekansh-patidar',
        external: true,
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
            <rect x="2" y="9" width="4" height="12"/>
            <circle cx="4" cy="4" r="2"/>
          </svg>
        )
      },
      {
        id: 'github',
        label: 'GitHub',
        value: 'github.com/Ekansh-Patidar',
        href: 'https://github.com/Ekansh-Patidar',
        external: true,
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
          </svg>
        )
      },
      {
        id: 'huggingface',
        label: 'Hugging Face',
        value: 'huggingface.co/Ekansh16',
        href: 'https://huggingface.co/Ekansh16',
        external: true,
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
            <circle cx="12" cy="12" r="10"/>
            <path d="M8 14s1.5 2 4 2 4-2 4-2"/>
            <line x1="9" x2="9.01" y1="9" y2="9"/>
            <line x1="15" x2="15.01" y1="9" y2="9"/>
          </svg>
        )
      },
      {
        id: 'leetcode',
        label: 'LeetCode',
        value: 'leetcode.com/u/ekanshpatidar007',
        href: 'https://leetcode.com/u/ekanshpatidar007/',
        external: true,
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
            <path d="m18 16 4-4-4-4"/>
            <path d="m6 8-4 4 4 4"/>
            <path d="m14.5 4-5 16"/>
          </svg>
        )
      },
      {
        id: 'geeksforgeeks',
        label: 'GeeksforGeeks',
        value: 'geeksforgeeks.org/profile/ekanshpatidar16',
        href: 'https://www.geeksforgeeks.org/profile/ekanshpatidar16',
        external: true,
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
            <polyline points="4 17 10 11 4 5"/>
            <line x1="12" x2="20" y1="19" y2="19"/>
          </svg>
        )
      },
      {
        id: 'location',
        label: 'Location',
        value: 'Hyderabad, India',
        href: null,
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
        )
      }
    ];

    const [hovered, setHovered] = React.useState(null);

    return (
      <section id="contact" className="section-padding section-space" data-name="contact" data-file="components/Contact.js">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold mb-4">
            <span className="text-white">Get In Touch</span>
          </h2>

          <p className="contact-intro-text">
            I'm always open to discussing new opportunities, collaborations, or just having a chat about product and AI. Feel free to reach out!
          </p>

          {/* Contact card grid — 3 per row, last row of 2 centred */}
          <div className="contact-grid">
            {contacts.map((contact) => {
              const isHov = hovered === contact.id;
              const isExternal = contact.href && contact.external;
              const Tag = contact.href ? 'a' : 'div';
              const extraProps = contact.href
                ? {
                    href: contact.href,
                    target: contact.external ? '_blank' : undefined,
                    rel: contact.external ? 'noopener noreferrer' : undefined,
                    'aria-label': isExternal ? `${contact.label}: ${contact.value} (opens in a new tab)` : undefined,
                  }
                : {};

              return (
                <Tag
                  key={contact.id}
                  className={`contact-card ${isHov ? 'contact-card-active' : ''}`}
                  {...extraProps}
                  onMouseEnter={() => setHovered(contact.id)}
                  onMouseLeave={() => setHovered(null)}
                >
                  <div className="contact-card-icon-box" aria-hidden="true">
                    {contact.icon}
                  </div>
                  <div className="contact-card-text">
                    <div className="contact-card-label">{contact.label}</div>
                    <div className="contact-card-value">{contact.value}</div>
                  </div>
                </Tag>
              );
            })}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Contact component error:', error);
    return null;
  }
}