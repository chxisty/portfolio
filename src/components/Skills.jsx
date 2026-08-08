import React from 'react';
import { Code2, Brain, Wrench, Shield } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: <Code2 size={22} className="gradient-text" />,
      skills: ['Python', 'Java', 'SQL', 'C', 'JavaScript'],
    },
    {
      title: 'AI & Machine Learning',
      icon: <Brain size={22} className="gradient-text" />,
      skills: [
        'Machine Learning',
        'NLP',
        'LLMs & RAG',
        'Computer Vision',
        'TensorFlow',
        'Scikit-Learn',
        'Pandas',
        'NumPy',
        'OpenCV',
      ],
    },
    {
      title: 'Frameworks & Systems',
      icon: <Wrench size={22} className="gradient-text" />,
      skills: [
        'FastAPI',
        'Next.js',
        'PostgreSQL',
        'Supabase',
        'Firebase',
        'Docker',
        'Git & GitHub',
      ],
    },
    {
      title: 'Security & Lab Monitoring',
      icon: <Shield size={22} className="gradient-text" />,
      skills: [
        'Splunk Enterprise',
        'Windows Server',
        'Ubuntu & Kali Linux',
        'OPNsense Firewall',
        'Syslog Forwarding',
      ],
    },
  ];

  return (
    <section id="skills" className="section container">
      <span className="section-label">Capabilities</span>
      <h2 className="section-title">Technical Expertise</h2>

      <div className="skills-grid">
        {skillCategories.map((category, index) => (
          <div key={index} className="glass-card skill-category">
            <h3 className="skill-category-title">
              {category.icon}
              <span>{category.title}</span>
            </h3>
            <div className="skill-tags">
              {category.skills.map((skill, i) => (
                <span key={i} className="pill-tag interactive">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
