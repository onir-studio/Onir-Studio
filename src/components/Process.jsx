import React from 'react';
import { Clapperboard } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Process() {
  const { t } = useLanguage();

  return (
    <section className="section" style={{ paddingBlock: '64px' }}>
      <div className="container">
        <div className="section-header centered">
          <div className="eyebrow">
            <Clapperboard size={14} />
            <span>{t.process.eyebrow}</span>
          </div>
          <h2 className="section-title display-font">{t.process.title}</h2>
        </div>

        <div className="process-grid">
          {t.process.steps.map((step) => (
            <div key={step.num} className="process-card">
              <div className="process-num display-font">{step.num}</div>
              <h3 className="process-title">{step.title}</h3>
              <p className="process-desc">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
