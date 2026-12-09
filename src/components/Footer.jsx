import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { buildWhatsAppUrl, STUDIO_EMAIL } from '../data/content';
import { OnirLogo } from './Navbar';

export default function Footer() {
  const { t, lang, toggleLang, isRTL } = useLanguage();

  const whatsappMsg = isRTL
    ? 'مرحباً استوديو أونير، أرغب في حجز جلسة تصوير.'
    : 'Hello Onir Studio, I would like to book a studio session.';

  return (
    <>
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <a href="#" className="brand-logo" style={{ marginBottom: '18px' }} aria-label="Onir for Media Production">
                <OnirLogo footer />
              </a>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', maxWidth: '380px' }}>
                {t.footer.description}
              </p>
            </div>

            <div>
              <h4 className="footer-heading">{t.footer.quickLinks}</h4>
              <ul className="footer-links">
                <li><a href="#services">{t.nav.services}</a></li>
                <li><a href="#portfolio">{t.nav.portfolio}</a></li>
                <li><a href="#pricing">{t.nav.pricing}</a></li>
                <li><a href="#testimonials">{t.nav.testimonials}</a></li>
                <li><a href="#contact">{t.nav.contact}</a></li>
              </ul>
            </div>

            <div>
              <h4 className="footer-heading">{t.footer.contactTitle}</h4>
              <ul className="footer-links">
                <li>
                  <a href={`mailto:${STUDIO_EMAIL}`}>{STUDIO_EMAIL}</a>
                </li>
                <li>{t.brand.location}</li>
                <li>
                  <a
                    href={buildWhatsAppUrl(whatsappMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: '#86efac', fontWeight: 700 }}
                  >
                    WhatsApp • Onir Studio
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={toggleLang}
                    className="lang-btn"
                    style={{ marginTop: '6px' }}
                  >
                    {lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>{t.footer.rights}</span>
            <span>Cairo • Egypt</span>
          </div>
        </div>
      </footer>

      <a
        href={buildWhatsAppUrl(whatsappMsg)}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-fab"
        aria-label="Chat on WhatsApp"
        title="WhatsApp"
      >
        <MessageCircle size={26} />
      </a>
    </>
  );
}
