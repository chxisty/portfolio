import React, { useState } from 'react';
import {
  ChevronDown,
  Cpu,
  Database,
  Workflow,
  Plug,
  Activity,
  ShieldCheck,
  Sliders,
} from 'lucide-react';
import { JOURNEY_MODULES, JOURNEY_STATUS_META } from '../data/fellowship';

const MODULE_ICONS = {
  'module-1': Cpu,
  'module-2': Database,
  'module-3': Workflow,
  'module-4': Plug,
  'module-5': Activity,
  'module-6': ShieldCheck,
  'module-7': Sliders,
};

const GenAIJourney = () => {
  const [expandedIds, setExpandedIds] = useState(['module-5', 'module-6']);

  const toggleModule = (id) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allExpanded = expandedIds.length === JOURNEY_MODULES.length;

  const handleToggleAll = () => {
    if (allExpanded) {
      setExpandedIds([]);
    } else {
      setExpandedIds(JOURNEY_MODULES.map((m) => m.id));
    }
  };

  return (
    <section
      id="journey"
      className="section container"
      aria-labelledby="journey-heading"
    >
      <div className="journey-section-head">
        <div>
          <span className="section-label">Curriculum</span>
          <h2 id="journey-heading" className="section-title journey-title">
            My GenAI Engineering Journey
          </h2>
          <p className="section-intro">
            Seven structured engineering modules spanning core LLM primitives, hybrid RAG, multi-agent systems, MCP, production LLMOps, evaluation guardrails, and model adaptation.
          </p>
        </div>

        <div className="journey-controls">
          <div className="journey-legend" aria-label="Module status legend">
            {Object.entries(JOURNEY_STATUS_META).map(([key, meta]) => (
              <span key={key} className={`status-badge ${meta.className}`}>
                <span className="status-indicator" aria-hidden="true" />
                {meta.label}
              </span>
            ))}
          </div>

          <button
            type="button"
            className="copy-btn journey-toggle-all"
            onClick={handleToggleAll}
          >
            {allExpanded ? 'Collapse All' : 'Expand All'}
          </button>
        </div>
      </div>

      <div className="journey-timeline">
        {JOURNEY_MODULES.map((mod) => {
          const isOpen = expandedIds.includes(mod.id);
          const statusMeta = JOURNEY_STATUS_META[mod.status];
          const IconComponent = MODULE_ICONS[mod.id] || Cpu;

          return (
            <div
              key={mod.id}
              id={`journey-${mod.id}`}
              className={`journey-item ${statusMeta.className} ${isOpen ? 'is-open' : ''}`}
            >
              <div className="journey-node" aria-hidden="true">
                <IconComponent size={16} />
              </div>

              <div className="glass-card journey-card">
                <button
                  type="button"
                  className="journey-card-trigger"
                  onClick={() => toggleModule(mod.id)}
                  aria-expanded={isOpen}
                  aria-controls={`panel-${mod.id}`}
                >
                  <div className="journey-card-heading">
                    <span className="journey-module-num">Module {mod.number}</span>
                    <h3 className="journey-module-title">{mod.title}</h3>
                  </div>

                  <div className="journey-card-meta">
                    <span className={`status-badge ${statusMeta.className}`}>
                      <span className="status-indicator" aria-hidden="true" />
                      {statusMeta.label}
                    </span>
                    <span className="journey-topic-count">
                      {mod.topics.length} topics
                    </span>
                    <span
                      className={`journey-chevron ${isOpen ? 'rotated' : ''}`}
                      aria-hidden="true"
                    >
                      <ChevronDown size={18} />
                    </span>
                  </div>
                </button>

                <div
                  id={`panel-${mod.id}`}
                  className={`journey-panel ${isOpen ? 'open' : ''}`}
                  aria-hidden={!isOpen}
                >
                  <div className="journey-panel-inner">
                    <p className="journey-module-summary">{mod.summary}</p>
                    <ul className="journey-topics-grid">
                      {mod.topics.map((topic) => (
                        <li key={topic} className="journey-topic-chip">
                          <span className="topic-bullet" aria-hidden="true" />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default GenAIJourney;
