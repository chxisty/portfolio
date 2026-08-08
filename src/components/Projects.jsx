import React from 'react';
import { ArrowUpRight, Bot, Cpu, Eye } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      num: '01',
      icon: <Bot size={22} />,
      title: 'AI-Driven Internship Discovery Platform',
      sub: 'MULTI-AGENT AI · RAG & LLMs',
      description:
        'Architected an autonomous multi-agent AI engine for automated internship discovery and matching. Integrated PDF Resume Parsing, Retrieval-Augmented Generation (RAG), and Gemini AI for personalized candidate scoring and cover letter generation.',
      tech: ['FastAPI', 'Gemini AI', 'RAG', 'PostgreSQL', 'Docker', 'Supabase'],
      link: 'https://github.com/christymarrya',
    },
    {
      num: '02',
      icon: <Cpu size={22} />,
      title: 'Drishti - Industrial Intelligence System',
      sub: 'PREDICTIVE MAINTENANCE · HACKATHON WINNER 🏆',
      description:
        'Engineered an industrial AI analytics suite for real-time machinery health monitoring and predictive anomaly detection. Built high-throughput FastAPI backend pipelines paired with an interactive Next.js dashboard. Awarded 3rd Prize at the Industrial Innovation Hackathon.',
      tech: ['FastAPI', 'Next.js', 'Pandas', 'Scikit-Learn', 'IoT Analytics'],
      link: 'https://github.com/christymarrya',
      badge: '3rd Place Hackathon Winner',
    },
    {
      num: '03',
      icon: <Eye size={22} />,
      title: 'Real-Time Emotion Detection System',
      sub: 'COMPUTER VISION · DEEP LEARNING',
      description:
        'Developed a Deep Convolutional Neural Network (CNN) for facial emotion recognition in real-time video streams. Optimized inference speed with OpenCV for Human-Computer Interaction (HCI) applications.',
      tech: ['Python', 'OpenCV', 'TensorFlow', 'CNN', 'HCI'],
      link: 'https://github.com/christymarrya',
    },
  ];

  return (
    <section id="projects" className="section container">
      <span className="section-label">Featured Work</span>
      <h2 className="section-title">Projects & Innovations</h2>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div key={index} className="glass-card project-card">
            <div className="project-card-header">
              <span className="project-num">{project.num}</span>
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="project-icon-link"
                title="View Repository / Demo"
              >
                <ArrowUpRight size={20} />
              </a>
            </div>

            <h3 className="project-title">{project.title}</h3>
            <span className="project-sub">{project.sub}</span>

            <p className="project-desc">{project.description}</p>

            <div className="project-tech">
              {project.tech.map((tech, i) => (
                <span key={i} className="pill-tag">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
