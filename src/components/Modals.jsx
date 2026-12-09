import React, { useEffect, useState } from 'react';
import { Camera, Check, Pause, Play, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function ProjectModal({ project, onClose, onBookSimilar }) {
  const { t } = useLanguage();

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (!project) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label={t.portfolio.modal.close}>
          <X size={18} />
        </button>

        <div className="modal-media">
          <img src={project.image} alt={project.title} />
          <div className="reel-hud">
            <div className="reel-hud-top">
              <span className="rec-pill">
                <span className="rec-dot" />
                <span>{project.categoryLabel}</span>
              </span>
              <span className="badge-metric">{project.metrics}</span>
            </div>
            <div style={{ fontSize: '0.82rem', color: '#e9d5ff', fontWeight: 700 }}>
              {project.duration} • ONIR PRODUCTION ARCHIVE
            </div>
          </div>
        </div>

        <div className="modal-body">
          <h3 style={{ fontSize: '1.65rem', fontWeight: 800, marginBottom: '10px' }} className="display-font">
            {project.title}
          </h3>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.75 }}>{project.summary}</p>

          <div className="modal-meta-grid">
            <div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{t.portfolio.modal.client}</div>
              <div style={{ fontWeight: 700 }}>{project.client}</div>
            </div>
            <div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{t.portfolio.modal.category}</div>
              <div style={{ fontWeight: 700 }}>{project.categoryLabel}</div>
            </div>
            <div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{t.portfolio.modal.results}</div>
              <div style={{ fontWeight: 700, color: 'var(--violet-400)' }}>{project.metrics}</div>
            </div>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <div style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Camera size={16} color="#c084fc" />
              <span>{t.portfolio.modal.gear}</span>
            </div>
            <div className="service-pill" style={{ display: 'inline-block' }}>
              {project.gear}
            </div>
          </div>

          <div style={{ marginBottom: '26px' }}>
            <div style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: '10px' }}>
              {t.portfolio.modal.deliverables}
            </div>
            <ul style={{ listStyle: 'none', display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {project.deliverables.map((item) => (
                <li
                  key={item}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '6px 12px',
                    borderRadius: '10px',
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid var(--border-subtle)',
                    fontSize: '0.86rem',
                  }}
                >
                  <Check size={14} color="#c084fc" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onBookSimilar(project.categoryLabel)}
            >
              {t.portfolio.modal.bookSimilar}
            </button>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              {t.portfolio.modal.close}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

const REEL_SCENES = [
  { img: '/images/hero-studio.jpg', tc: '00:00:08:12', label: 'SCENE 01 — STUDIO STAGE A' },
  { img: '/images/podcast-set.jpg', tc: '00:00:24:05', label: 'SCENE 02 — 4K VIDEO PODCAST' },
  { img: '/images/commercial-shoot.jpg', tc: '00:00:46:19', label: 'SCENE 03 — COMMERCIAL LIGHTING' },
  { img: '/images/color-grading.jpg', tc: '00:01:09:02', label: 'SCENE 04 — DAVINCI COLOR SUITE' },
];

export function ShowreelModal({ open, onClose }) {
  const { t, isRTL } = useLanguage();
  const [sceneIdx, setSceneIdx] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!open || !playing) return undefined;
    const timer = setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % REEL_SCENES.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [open, playing]);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    if (open) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const scene = REEL_SCENES[sceneIdx];
  const progress = ((sceneIdx + 1) / REEL_SCENES.length) * 100;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
          <X size={18} />
        </button>

        <div className="modal-media">
          <img src={scene.img} alt={scene.label} />
          <div className="reel-hud">
            <div className="reel-hud-top">
              <span className="rec-pill">
                <span className="rec-dot" />
                <span>ONIR 2026 SHOWREEL</span>
              </span>
              <span className="badge-dark">{scene.tc}</span>
            </div>

            <div className="reel-controls">
              <button
                type="button"
                className="btn btn-secondary"
                style={{ padding: '8px 14px' }}
                onClick={() => setPlaying((p) => !p)}
              >
                {playing ? <Pause size={15} /> : <Play size={15} />}
                <span>{playing ? (isRTL ? 'إيقاف' : 'Pause') : (isRTL ? 'تشغيل' : 'Play')}</span>
              </button>

              <div className="reel-progress">
                <div className="reel-progress-fill" style={{ width: `${progress}%` }} />
              </div>

              <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#e9d5ff' }}>
                {scene.label}
              </span>
            </div>
          </div>
        </div>

        <div className="modal-body" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <h3 style={{ fontWeight: 800, fontSize: '1.25rem' }}>{t.hero.showreelLabel}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              {isRTL
                ? 'استعراض بصري لمشاهد التصوير والإضاءة والبودكاست وتصحيح الألوان داخل استوديو أونير.'
                : 'A visual showcase of Onir studio cinematography, podcast sets, commercial lighting, and grading.'}
            </p>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            {REEL_SCENES.map((s, idx) => (
              <button
                key={s.tc}
                type="button"
                onClick={() => setSceneIdx(idx)}
                className={`filter-tab ${sceneIdx === idx ? 'active' : ''}`}
                style={{ padding: '6px 12px', fontSize: '0.78rem' }}
              >
                0{idx + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
