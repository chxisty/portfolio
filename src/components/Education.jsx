import React from 'react';

const Education = () => {
  const educationList = [
    {
      institution: 'Providence College of Engineering',
      degree: "Bachelor's degree, Computer Science Engineering with AI",
      period: 'Sep 2023 - Jul 2027',
      highlights: 'Focus on Machine Learning, Computer Vision, Deep Learning, and Software Engineering.',
    },
    {
      institution: 'APJ Abdul Kalam Technological University (KTU)',
      degree: 'Bachelor of Engineering - BE, Computer Science with AI',
      period: 'Sep 2023 - Jul 2027',
      highlights: 'Comprehensive CS curriculum covering Data Structures, Algorithms, DBMS, and AI Architecture.',
    },
  ];

  return (
    <section id="education" className="section container">
      <span className="section-label">Academics</span>
      <h2 className="section-title">Academic Journey</h2>

      <div className="timeline">
        {educationList.map((edu, idx) => (
          <div key={idx} className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="glass-card timeline-card">
              <div className="timeline-header">
                <div>
                  <h3 className="timeline-title">{edu.institution}</h3>
                  <p className="timeline-subtitle">{edu.degree}</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <span className="pill-tag">Education</span>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-dim)', fontWeight: '600' }}>
                    {edu.period}
                  </span>
                </div>
              </div>
              <p className="timeline-desc">{edu.highlights}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
