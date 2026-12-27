import React from 'react';
import {
  ArrowUpRight,
  TrainFront,
  ShieldAlert,
  Bot,
  Cpu,
  Eye,
  Trophy,
} from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const FEATURED_PROJECTS = [
  {
    num: '01',
    icon: TrainFront,
    title: 'Railway Passenger Help Desk',
    category: 'Generative AI · RAG · Text-to-SQL',
    featured: true,
    description:
      'An end-to-end AI-powered railway passenger assistance system that answers questions using official railway rule documents and train timetable databases.',
    highlights: [
      'OCR and scanned document processing',
      'Document chunking and metadata extraction',
      'Embeddings and hybrid retrieval',
      'Vector search',
      'PostgreSQL and pgvector',
      'Text-to-SQL',
      'Read-only database access',
      'SQL security validation',
      'Source and page citations',
      'Hallucination prevention',
    ],
    tech: ['PostgreSQL', 'pgvector', 'Hybrid Search', 'Text-to-SQL', 'OCR', 'RAG'],
  },
  {
    num: '02',
    icon: ShieldAlert,
    title: 'Incident Response Agent',
    category: 'Agentic AI · LLMOps · Evaluation',
    featured: true,
    description:
      'An AI-powered incident response agent developed through the GenAI Nexus capstone programme.',
    highlights: [
      'Agent workflow development',
      'Incident extraction',
      'Conversation tracing',
      'Structured outputs',
      'Trace and span analysis',
      'Regression testing',
      'Automated test coverage',
      'Evaluation using real conversation traces',
    ],
    tech: ['Agentic AI', 'Structured Outputs', 'Tracing', 'LLMOps', 'Evaluation'],
    repoUrl: 'https://github.com/chxisty/genai-nexus-capstone-neuroverse',
  },
];

const MORE_PROJECTS = [
  {
    num: '03',
    icon: Bot,
    title: 'ACKS-MARL / SWARMSYNC',
    category: 'Multi-Agent Reinforcement Learning · Robotics',
    description:
      'Adaptive Communication and Knowledge-Sharing Multi-Agent Reinforcement Learning Framework for Scalable Swarm Robotics in Dynamic Environments.',
    tech: [
      'Python',
      'ROS 2 Jazzy',
      'Gazebo Sim',
      'MAPPO',
      'Multi-Agent Reinforcement Learning',
    ],
  },
  {
    num: '04',
    icon: Cpu,
    title: 'Drishti: Industrial Intelligence System',
    category: 'AI/ML · Predictive Analytics',
    achievement: '3rd Prize — Industrial Innovation Hackathon 2026',
    description:
      'Industrial AI analytics system built for machinery health monitoring, predictive maintenance workflows, and operational anomaly visibility.',
    tech: ['Python', 'Scikit-learn', 'FastAPI', 'Next.js', 'Tailwind CSS'],
  },
  {
    num: '05',
    icon: Eye,
    title: 'Emotion Detection System',
    category: 'Computer Vision · Deep Learning',
    description:
      'Facial emotion detection project developed as part of Protek 2025.',
    tech: ['Python', 'OpenCV', 'Deep Learning', 'Computer Vision'],
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="section container"
      aria-labelledby="projects-heading"
    >
      <span className="section-label">Featured Work</span>
      <h2 id="projects-heading" className="section-title">
        Featured Projects
      </h2>

      {/* Flagship GenAI Projects */}
      <div className="projects-featured-grid">
        {FEATURED_PROJECTS.map((project) => {
          const IconComponent = project.icon;
          return (
            <article
              key={project.num}
              className="glass-card project-card project-card-featured"
            >
              <div className="project-card-header">
                <div className="project-header-left">
                  <span className="project-num">{project.num}</span>
                  <span className="project-icon-box" aria-hidden="true">
                    <IconComponent size={19} />
                  </span>
                </div>

                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-repo-btn"
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <FaGithub size={15} aria-hidden="true" />
                    <span>GitHub</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                ) : (
                  <span className="project-flagship-tag">GenAI Flagship</span>
                )}
              </div>

              <h3 className="project-title">{project.title}</h3>
              <span className="project-sub">{project.category}</span>
              <p className="project-desc">{project.description}</p>

              <div className="project-highlights-wrap">
                <span className="project-highlights-label">Technical Highlights</span>
                <ul className="project-highlights-list">
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="project-tech">
                {project.tech.map((tech) => (
                  <span key={tech} className="pill-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>

      {/* Additional Engineering & AI Projects */}
      <div className="projects-grid">
        {MORE_PROJECTS.map((project) => {
          const IconComponent = project.icon;
          return (
            <article key={project.num} className="glass-card project-card">
              <div className="project-card-header">
                <div className="project-header-left">
                  <span className="project-num">{project.num}</span>
                  <span className="project-icon-box" aria-hidden="true">
                    <IconComponent size={19} />
                  </span>
                </div>
              </div>

              <h3 className="project-title">{project.title}</h3>
              <span className="project-sub">{project.category}</span>

              {project.achievement && (
                <div className="project-achievement-badge">
                  <Trophy size={14} aria-hidden="true" />
                  <span>{project.achievement}</span>
                </div>
              )}

              <p className="project-desc">{project.description}</p>

              <div className="project-tech">
                {project.tech.map((tech) => (
                  <span key={tech} className="pill-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default Projects;
