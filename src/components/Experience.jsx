import React from 'react';
import { ShieldCheck, Award, Users } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: 'Cybersecurity Intern',
      organization: 'IIIT Kottayam',
      period: 'May 2026 - Present',
      type: 'Internship',
      icon: <ShieldCheck size={20} className="gradient-text" />,
      bullets: [
        'Built a hands-on virtual cybersecurity lab featuring Windows Server, Ubuntu, Kali Linux, and OPNsense firewall.',
        'Configured Enterprise SIEM-based log aggregation and real-time security event tracking using Splunk.',
        'Implemented Syslog forwarding protocols and firewall inspection for threat detection and posture monitoring.',
      ],
    },
    {
      title: 'IEEE Student Branch PRC',
      organization: 'Student Branch Leadership',
      period: 'Dec 2023 - Present',
      type: 'Leadership',
      icon: <Award size={20} className="gradient-text" />,
      roles: [
        {
          role: 'Secretary',
          period: 'Feb 2026 - Present',
          desc: 'Lead strategic direction for IEEE technical events, workshops, hackathons, and student branch operations.',
        },
        {
          role: 'Content Team Lead',
          period: 'Mar 2025 - Feb 2026',
          desc: 'Oversaw official branch publications, media strategies, and editorial review processes.',
        },
        {
          role: 'Content Writer',
          period: 'Dec 2023 - Mar 2025',
          desc: 'Authored technical articles and promotional content for IEEE student initiatives.',
        },
      ],
    },
    {
      title: 'µLearn PRC',
      organization: 'College Chapter Leadership',
      period: 'Feb 2024 - Mar 2026',
      type: 'Community Leadership',
      icon: <Users size={20} className="gradient-text" />,
      roles: [
        {
          role: 'Technical Lead',
          period: 'Mar 2025 - Mar 2026',
          desc: 'Organized hands-on technical bootcamps, peer learning cohorts, and project buildathons.',
        },
        {
          role: 'Content Team Lead',
          period: 'Aug 2024 - Feb 2025',
          desc: 'Directed content creators, driving student engagement and outreach across campus.',
        },
        {
          role: 'Content Co-Lead',
          period: 'Feb 2024 - Aug 2024',
          desc: 'Co-managed content schedules and technical documentation.',
        },
      ],
    },
  ];

  return (
    <section id="experience" className="section container">
      <span className="section-label">Trajectory</span>
      <h2 className="section-title">Experience & Leadership</h2>

      <div className="timeline">
        {experiences.map((item, idx) => (
          <div key={idx} className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="glass-card timeline-card">
              <div className="timeline-header">
                <div>
                  <h3 className="timeline-title">{item.title}</h3>
                  <p className="timeline-subtitle">{item.organization}</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <span className="pill-tag">{item.type}</span>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-dim)', fontWeight: '600' }}>
                    {item.period}
                  </span>
                </div>
              </div>

              <div className="timeline-desc">
                {item.bullets && (
                  <ul>
                    {item.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                )}

                {item.roles && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '0.5rem' }}>
                    {item.roles.map((r, i) => (
                      <div key={i} style={{ borderLeft: '2px solid var(--glass-border)', paddingLeft: '1rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.2rem' }}>
                          <strong style={{ color: 'var(--text-main)', fontSize: '1rem' }}>{r.role}</strong>
                          <span style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>{r.period}</span>
                        </div>
                        <p style={{ margin: 0, fontSize: '0.925rem' }}>{r.desc}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
