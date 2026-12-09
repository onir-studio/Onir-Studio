import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function MarqueeStrip() {
  const { t } = useLanguage();
  const items = [...t.marquee, ...t.marquee];

  return (
    <div className="marquee-strip" aria-hidden="true">
      <div className="marquee-track">
        {items.map((label, idx) => (
          <div key={`${label}-${idx}`} className="marquee-item">
            <span>{label}</span>
            <span className="marquee-sep" />
          </div>
        ))}
      </div>
    </div>
  );
}
