import React, { useState } from 'react';
import { ArrowUpLeft, ArrowUpRight, Film, Play } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Portfolio({ onSelectProject }) {
  const { t, isRTL } = useLanguage();
  const [activeFilter, setActiveFilter] = useState('all');

  const projects =
    activeFilter === 'all'
      ? t.portfolio.projects
      : t.portfolio.projects.filter((p) => p.category === activeFilter);

  const ArrowIcon = isRTL ? ArrowUpLeft : ArrowUpRight;

  return (
    <section id="portfolio" className="section">
      <div className="container">
        <div className="portfolio-toolbar">
          <div className="section-header">
            <div className="eyebrow">
              <Film size={14} />
              <span>{t.portfolio.eyebrow}</span>
            </div>
            <h2 className="section-title display-font">{t.portfolio.title}</h2>
            <p className="section-subtitle">{t.portfolio.subtitle}</p>
          </div>

          <div className="filter-tabs" role="tablist" aria-label="Portfolio categories">
            {t.portfolio.filters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter.id}
                className={`filter-tab ${activeFilter === filter.id ? 'active' : ''}`}
                onClick={() => setActiveFilter(filter.id)}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        <div className="portfolio-grid">
          {projects.map((project) => (
            <article
              key={project.id}
              className="project-card"
              onClick={() => onSelectProject(project)}
            >
              <div className="project-thumb">
                <img src={project.image} alt={project.title} loading="lazy" />
                <div className="project-thumb-overlay">
                  <div className="project-badges">
                    <span className="badge-dark">{project.categoryLabel}</span>
                    <span className="badge-metric">{project.metrics}</span>
                  </div>
                  <div className="project-play-hint">
                    <Play size={18} fill="#fff" color="#fff" />
                  </div>
                </div>
              </div>

              <div className="project-content">
                <div className="project-client">
                  {project.client} • {project.duration}
                </div>
                <h3 className="project-title display-font">{project.title}</h3>
                <p className="project-summary">{project.summary}</p>
                <div className="project-footer">
                  <span>{t.portfolio.viewCase}</span>
                  <ArrowIcon size={16} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
