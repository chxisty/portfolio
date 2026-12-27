import React from 'react';
import { GraduationCap, BookOpen } from 'lucide-react';

const EDUCATION_LIST = [
  {
    id: 'btech-pce',
    title: 'Providence College of Engineering, Chengannur, Kerala',
    subtitle: 'B.Tech Computer Science and Engineering — Artificial Intelligence',
    period: 'Expected Graduation: 2027 (2023 – 2027)',
    badge: 'Education',
    highlights:
      'Focused on Generative AI, Machine Learning, Computer Vision, Deep Learning, and Software Engineering.',
    icon: GraduationCap,
  },
  {
    id: 'btech-ktu',
    title: 'APJ Abdul Kalam Technological University (KTU)',
    subtitle: 'Bachelor of Technology — Computer Science and Engineering (AI)',
    period: '2023 – 2027',
    badge: 'Education',
    highlights:
      'Affiliating university curriculum covering Data Structures, Algorithms, Database Management Systems, Operating Systems, and AI foundations.',
    icon: GraduationCap,
  },
  {
    id: 'class-xii',
    title: 'Class XII (CBSE)',
    subtitle: 'Bethany Central School',
    period: '2022–2023',
    badge: 'Senior Secondary',
    percentage: '76.2%',
    icon: BookOpen,
  },
  {
    id: 'class-x',
    title: 'Class X (CBSE)',
    subtitle: 'Bethany Central School',
    period: '2020–2021',
    badge: 'Secondary',
    percentage: '91.4%',
    icon: BookOpen,
  },
];

const Education = () => {
  return (
    <section
      id="education"
      className="section container"
      aria-labelledby="education-heading"
    >
      <span className="section-label">Academics</span>
      <h2 id="education-heading" className="section-title">
        Education
      </h2>

      <div className="timeline">
        {EDUCATION_LIST.map((edu) => {
          const IconComponent = edu.icon;
          return (
            <div key={edu.id} className="timeline-item">
              <div className="timeline-dot" aria-hidden="true"></div>
              <article className="glass-card timeline-card">
                <div className="timeline-header" style={edu.highlights ? undefined : { marginBottom: 0 }}>
                  <div className="timeline-title-group">
                    <span className="skill-icon-box" aria-hidden="true">
                      <IconComponent size={18} />
                    </span>
                    <div>
                      <h3 className="timeline-title">{edu.title}</h3>
                      <p className="timeline-subtitle">{edu.subtitle}</p>
                      {edu.percentage && (
                        <p className="timeline-desc" style={{ marginTop: '0.2rem' }}>
                          Percentage: {edu.percentage}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="timeline-meta">
                    <span className="pill-tag">{edu.badge}</span>
                    <span className="timeline-period">{edu.period}</span>
                  </div>
                </div>
                {edu.highlights && <p className="timeline-desc">{edu.highlights}</p>}
              </article>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Education;
