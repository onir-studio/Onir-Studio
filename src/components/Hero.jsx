import React from 'react';
import { ArrowLeft, ArrowRight, MessageCircle, Play } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { buildWhatsAppUrl } from '../data/content';

export default function Hero({ onOpenShowreel }) {
  const { t, isRTL } = useLanguage();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const whatsappMsg = isRTL
    ? 'مرحباً استوديو أونير، أرغب في حجز استشارة لإنتاج محتوى.'
    : 'Hello Onir Studio, I would like to book a content production consultation.';

  return (
    <section className="hero">
      <div className="hero-backdrop" aria-hidden="true">
        <img src="/images/hero-studio.jpg" alt="" />
      </div>

      <div className="container">
        <div className="hero-grid">
          <div>
            <div className="hero-badge">
              <span className="pulse-dot" />
              <span>{t.hero.badge}</span>
            </div>

            <h1 className="hero-title display-font">
              {t.hero.titleLine1}{' '}
              <span className="hero-highlight">{t.hero.titleHighlight}</span>{' '}
              {t.hero.titleLine2}
            </h1>

            <p className="hero-subtitle">{t.hero.subtitle}</p>

            <div className="hero-actions">
              <a href="#contact" className="btn btn-primary">
                <span>{t.hero.primaryCta}</span>
                <ArrowIcon size={18} />
              </a>
              <a href="#portfolio" className="btn btn-secondary">
                <span>{t.hero.secondaryCta}</span>
              </a>
              <a
                href={buildWhatsAppUrl(whatsappMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                <MessageCircle size={18} />
                <span>{t.hero.whatsappCta}</span>
              </a>
            </div>
          </div>

          <div
            className="showreel-card"
            role="button"
            tabIndex={0}
            onClick={onOpenShowreel}
            onKeyDown={(e) => e.key === 'Enter' && onOpenShowreel()}
          >
            <div className="showreel-thumb">
              <img src="/images/commercial-shoot.jpg" alt={t.hero.showreelLabel} />
              <div className="showreel-overlay">
                <div className="rec-pill">
                  <span className="rec-dot" />
                  <span>REC • ONIR CAM A</span>
                </div>
                <div className="play-circle">
                  <Play size={26} fill="#fff" color="#fff" />
                </div>
                <div style={{ fontSize: '0.78rem', color: '#d8b4fe', fontWeight: 700 }}>
                  24 FPS • S-LOG3 • CAIRO
                </div>
              </div>
            </div>
            <div className="showreel-meta">
              <div>
                <div style={{ fontWeight: 800, fontSize: '1rem' }}>{t.hero.showreelLabel}</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  {t.hero.showreelDuration}
                </div>
              </div>
              <span className="service-pill">4K HDR</span>
            </div>
          </div>
        </div>

        <div className="hero-stats">
          {t.hero.stats.map((stat) => (
            <div key={stat.label}>
              <div className="stat-value display-font">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
