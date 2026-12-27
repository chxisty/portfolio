import React from 'react';
import { ShieldCheck, Compass, Award, Users } from 'lucide-react';

const EXPERIENCES = [
  {
    title: 'AI Discovery Quest — Team Neuroverse',
    organization: 'Product Evaluated: IrisGo',
    period: 'GenAI Nexus Fellowship',
    type: 'Evaluation & Team Project',
    icon: Compass,
    description:
      "Participated in collaborative AI product evaluation, analysing IrisGo's capabilities, architecture, workflow, security considerations, and industry potential.",
    tags: [
      'Team collaboration',
      'Technical product evaluation',
      'Architecture analysis',
      'Security assessment',
      'Industry potential analysis',
      'Technical presentation',
    ],
  },
  {
    title: 'Cybersecurity Intern',
    organization: 'IIIT Kottayam',
    period: 'May 2026 – Present',
    type: 'Internship',
    icon: ShieldCheck,
    bullets: [
      'Built a hands-on virtual cybersecurity lab featuring Windows Server, Ubuntu, Kali Linux, and OPNsense firewall.',
      'Configured Enterprise SIEM-based log aggregation and real-time security event tracking using Splunk.',
      'Implemented Syslog forwarding protocols and firewall inspection for threat detection and posture monitoring.',
    ],
  },
  {
    title: 'IEEE Student Branch PRC',
    organization: 'Student Branch Leadership',
    period: 'Dec 2023 – Present',
    type: 'Leadership',
    icon: Award,
    roles: [
      {
        role: 'Secretary',
        period: 'Feb 2026 – Present',
        desc: 'Lead strategic direction for IEEE technical events, workshops, hackathons, and student branch operations.',
      },
      {
        role: 'Content Team Lead',
        period: 'Mar 2025 – Feb 2026',
        desc: 'Oversaw official branch publications, media strategies, and editorial review processes.',
      },
      {
        role: 'Content Writer',
        period: 'Dec 2023 – Mar 2025',
        desc: 'Authored technical articles and promotional content for IEEE student initiatives.',
      },
    ],
  },
  {
    title: 'µLearn PRC',
    organization: 'College Chapter Leadership',
    period: 'Feb 2024 – Mar 2026',
    type: 'Community Leadership',
    icon: Users,
    roles: [
      {
        role: 'Technical Lead',
        period: 'Mar 2025 – Mar 2026',
        desc: 'Organized hands-on technical bootcamps, peer learning cohorts, and project buildathons.',
      },
      {
        role: 'Content Team Lead',
        period: 'Aug 2024 – Feb 2025',
        desc: 'Directed content creators, driving student engagement and outreach across campus.',
      },
      {
        role: 'Content Co-Lead',
        period: 'Feb 2024 – Aug 2024',
        desc: 'Co-managed content schedules and technical documentation.',
      },
    ],
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="section container"
      aria-labelledby="experience-heading"
    >
      <span className="section-label">Trajectory</span>
      <h2 id="experience-heading" className="section-title">
        Experience, Leadership &amp; Achievements
      </h2>

      <div className="timeline">
        {EXPERIENCES.map((item) => {
          const IconComponent = item.icon;
          return (
            <div key={item.title} className="timeline-item">
              <div className="timeline-dot" aria-hidden="true"></div>
              <article className="glass-card timeline-card">
                <div className="timeline-header">
                  <div className="timeline-title-group">
                    <span className="skill-icon-box" aria-hidden="true">
                      <IconComponent size={18} />
                    </span>
                    <div>
                      <h3 className="timeline-title">{item.title}</h3>
                      <p className="timeline-subtitle">{item.organization}</p>
                    </div>
                  </div>

                  <div className="timeline-meta">
                    <span className="pill-tag">{item.type}</span>
                    <span className="timeline-period">{item.period}</span>
                  </div>
                </div>

                <div className="timeline-desc">
                  {item.description && (
                    <p className="timeline-paragraph">{item.description}</p>
                  )}

                  {item.tags && (
                    <div className="timeline-tag-list">
                      {item.tags.map((tag) => (
                        <span key={tag} className="pill-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {item.bullets && (
                    <ul>
                      {item.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}

                  {item.roles && (
                    <div className="timeline-roles-list">
                      {item.roles.map((r) => (
                        <div key={r.role} className="timeline-role-entry">
                          <div className="timeline-role-head">
                            <strong>{r.role}</strong>
                            <span>{r.period}</span>
                          </div>
                          <p>{r.desc}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Experience;
