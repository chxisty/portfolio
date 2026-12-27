import React from 'react';
import {
  Code2,
  Sparkles,
  Database,
  Brain,
  Wrench,
  Activity,
} from 'lucide-react';

const SKILL_CATEGORIES = [
  {
    title: 'Programming',
    icon: Code2,
    skills: ['Python', 'JavaScript', 'Java', 'C', 'SQL'],
  },
  {
    title: 'Generative AI & Agentic AI',
    icon: Sparkles,
    skills: [
      'LLMs',
      'Prompt Engineering',
      'Context Engineering',
      'Tool Calling',
      'Agentic AI',
      'LangChain',
      'LangGraph',
      'MCP',
      'Multi-Agent Systems',
    ],
  },
  {
    title: 'RAG & Data Engineering',
    icon: Database,
    skills: [
      'RAG',
      'Embeddings',
      'Hybrid Search',
      'Vector Databases',
      'pgvector',
      'PostgreSQL',
      'Text-to-SQL',
      'OCR',
      'Retrieval Evaluation',
    ],
  },
  {
    title: 'Machine Learning',
    icon: Brain,
    skills: [
      'Machine Learning',
      'Deep Learning',
      'Computer Vision',
      'NLP',
      'Scikit-learn',
      'OpenCV',
      'Pandas',
      'NumPy',
    ],
  },
  {
    title: 'Development',
    icon: Wrench,
    skills: [
      'FastAPI',
      'React',
      'Next.js',
      'Node.js',
      'Express',
      'Tailwind CSS',
      'Git',
      'GitHub',
    ],
  },
  {
    title: 'Production AI & Infrastructure',
    icon: Activity,
    skills: [
      'LLMOps',
      'Tracing',
      'Observability',
      'Evaluation',
      'Guardrails',
      'Docker',
      'Linux',
      'Splunk',
    ],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="section container" aria-labelledby="skills-heading">
      <span className="section-label">Capabilities</span>
      <h2 id="skills-heading" className="section-title">
        Technical Skills
      </h2>

      <div className="skills-grid">
        {SKILL_CATEGORIES.map((category) => {
          const IconComponent = category.icon;
          return (
            <div key={category.title} className="glass-card skill-category">
              <h3 className="skill-category-title">
                <span className="skill-icon-box" aria-hidden="true">
                  <IconComponent size={19} />
                </span>
                <span>{category.title}</span>
              </h3>
              <ul className="skill-tags" aria-label={category.title}>
                {category.skills.map((skill) => (
                  <li key={skill} className="pill-tag interactive">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Skills;
