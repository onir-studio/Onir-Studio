import React from 'react';
import { Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Services() {
  const { t } = useLanguage();

  return (
    <section id="services" className="section">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">
            <Sparkles size={14} />
            <span>{t.services.eyebrow}</span>
          </div>
          <h2 className="section-title display-font">{t.services.title}</h2>
          <p className="section-subtitle">{t.services.subtitle}</p>
        </div>

        <div className="services-grid">
          {t.services.items.map((service) => (
            <article key={service.id} className="service-card">
              <div className="service-media">
                <img src={service.image} alt={service.title} loading="lazy" />
              </div>
              <div className="service-body">
                <span className="service-tag">{service.tag}</span>
                <h3 className="service-title display-font">{service.title}</h3>
                <p className="service-desc">{service.description}</p>
                <ul className="service-features">
                  {service.features.map((feat) => (
                    <li key={feat} className="service-pill">
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
