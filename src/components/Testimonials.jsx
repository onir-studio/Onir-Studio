import React from 'react';
import { Award, Quote } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Testimonials() {
  const { t } = useLanguage();

  return (
    <section id="testimonials" className="section">
      <div className="container">
        <div className="section-header centered">
          <div className="eyebrow">
            <Award size={14} />
            <span>{t.testimonials.eyebrow}</span>
          </div>
          <h2 className="section-title display-font">{t.testimonials.title}</h2>
          <p className="section-subtitle">{t.testimonials.subtitle}</p>
        </div>

        <div className="clients-bar">
          <div className="clients-label">{t.testimonials.clientsLabel}</div>
          <div className="clients-logos">
            {t.testimonials.clients.map((client) => (
              <span key={client} className="client-chip display-font">
                {client}
              </span>
            ))}
          </div>
        </div>

        <div className="testimonials-grid">
          {t.testimonials.items.map((item) => (
            <article key={item.author} className="testimonial-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="testimonial-metric">{item.metric}</span>
                <Quote size={20} color="rgba(192,132,252,0.4)" />
              </div>
              <p className="testimonial-quote">“{item.quote}”</p>
              <div className="testimonial-author">
                <div className="author-name">{item.author}</div>
                <div className="author-role">{item.role}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
