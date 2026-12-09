import React from 'react';
import { Check, Crown, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { buildWhatsAppUrl } from '../data/content';

export default function Pricing({ onSelectPackageForForm }) {
  const { t, isRTL } = useLanguage();

  return (
    <section id="pricing" className="section">
      <div className="container">
        <div className="section-header centered">
          <div className="eyebrow">
            <Crown size={14} />
            <span>{t.pricing.eyebrow}</span>
          </div>
          <h2 className="section-title display-font">{t.pricing.title}</h2>
          <p className="section-subtitle">{t.pricing.subtitle}</p>
        </div>

        <div className="pricing-grid">
          {t.pricing.plans.map((plan) => {
            const msg = isRTL
              ? `مرحباً استوديو أونير، أرغب في حجز "${plan.name}" (${plan.price} ${t.pricing.currency} ${plan.period}).`
              : `Hello Onir Studio, I would like to book the "${plan.name}" package (${plan.price} ${t.pricing.currency} ${plan.period}).`;

            return (
              <article
                key={plan.id}
                className={`pricing-card ${plan.highlighted ? 'highlighted' : ''}`}
              >
                {plan.highlighted && (
                  <span className="popular-badge">{t.pricing.popularBadge}</span>
                )}

                <span className="plan-tag">{plan.enTag}</span>
                <h3 className="plan-name display-font">{plan.name}</h3>
                <p className="plan-desc">{plan.description}</p>

                <div className="plan-price-row">
                  <span className="plan-price display-font">{plan.price}</span>
                  <span className="plan-currency">{t.pricing.currency}</span>
                  <span className="plan-period">{plan.period}</span>
                </div>

                <ul className="plan-features">
                  {plan.features.map((feat) => (
                    <li key={feat} className="plan-feature">
                      <Check size={16} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="plan-actions">
                  <a
                    href={buildWhatsAppUrl(msg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`btn ${plan.highlighted ? 'btn-primary' : 'btn-secondary'}`}
                  >
                    <MessageCircle size={17} />
                    <span>{t.pricing.choosePlan}</span>
                  </a>
                  <button
                    type="button"
                    className="plan-quote-link"
                    onClick={() => onSelectPackageForForm(plan.name)}
                  >
                    {t.pricing.requestQuote}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
