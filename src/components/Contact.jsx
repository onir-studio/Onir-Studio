import React, { useEffect, useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { buildWhatsAppUrl, STUDIO_EMAIL } from '../data/content';

export default function Contact({ preselectedService }) {
  const { t, isRTL } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: t.contact.form.serviceOptions[0],
    details: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({
        ...prev,
        service: preselectedService,
      }));
      setSubmitted(false);
    }
  }, [preselectedService]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const compiledMessage = isRTL
    ? `طلب إنتاج جديد — استوديو أونير\nالاسم: ${formData.name}\nالهاتف: ${formData.phone}\nالبريد: ${formData.email}\nالباقة/الخدمة: ${formData.service}\nالتفاصيل: ${formData.details}`
    : `New Production Brief — Onir Studio\nName: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nService/Package: ${formData.service}\nBrief: ${formData.details}`;

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = isRTL
      ? `طلب مشروع جديد من ${formData.name} - أونير`
      : `New Production Inquiry from ${formData.name} - Onir Studio`;
    const mailtoUrl = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(compiledMessage)}`;
    window.open(mailtoUrl, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  const quickWhatsappMsg = isRTL
    ? 'مرحباً استوديو أونير، أود الاستفسار عن باقات وتصوير المحتوى.'
    : 'Hello Onir Studio, I would like to inquire about content production packages.';

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header centered">
          <div className="eyebrow">
            <Send size={14} />
            <span>{t.contact.eyebrow}</span>
          </div>
          <h2 className="section-title display-font">{t.contact.title}</h2>
          <p className="section-subtitle">{t.contact.subtitle}</p>
        </div>

        <div className="contact-grid">
          <aside className="contact-info-panel">
            <div>
              <h3 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '22px' }}>
                {t.contact.directInfoTitle}
              </h3>
              <div className="contact-items">
                <div className="contact-item">
                  <span className="contact-icon">
                    <Mail size={20} />
                  </span>
                  <div>
                    <div className="contact-item-label">{t.contact.emailLabel}</div>
                    <a href={`mailto:${STUDIO_EMAIL}`} className="contact-item-value">
                      {STUDIO_EMAIL}
                    </a>
                  </div>
                </div>

                <div className="contact-item">
                  <span className="contact-icon">
                    <MapPin size={20} />
                  </span>
                  <div>
                    <div className="contact-item-label">{t.contact.locationLabel}</div>
                    <div className="contact-item-value">{t.contact.locationValue}</div>
                  </div>
                </div>

                <div className="contact-item">
                  <span className="contact-icon">
                    <Clock size={20} />
                  </span>
                  <div>
                    <div className="contact-item-label">{t.contact.hoursLabel}</div>
                    <div className="contact-item-value">{t.contact.hoursValue}</div>
                  </div>
                </div>
              </div>
            </div>

            <a
              href={buildWhatsAppUrl(quickWhatsappMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
              style={{ width: '100%' }}
            >
              <MessageCircle size={19} />
              <span>{t.contact.whatsappBtn}</span>
            </a>
          </aside>

          <div className="contact-form-panel">
            {submitted ? (
              <div className="form-success">
                <div className="success-icon">
                  <CheckCircle2 size={32} />
                </div>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 800 }}>{t.contact.form.successTitle}</h3>
                <p style={{ color: 'var(--text-secondary)', maxWidth: '460px' }}>
                  {t.contact.form.successDesc}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center' }}>
                  <a
                    href={buildWhatsAppUrl(compiledMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp"
                  >
                    <MessageCircle size={18} />
                    <span>{t.contact.form.sendViaWhatsapp}</span>
                  </a>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setSubmitted(false)}
                  >
                    {t.contact.form.sendAnother}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="form-grid">
                <div className="form-group">
                  <label className="form-label" htmlFor="onir-name">
                    {t.contact.form.name}
                  </label>
                  <input
                    id="onir-name"
                    name="name"
                    type="text"
                    required
                    className="form-control"
                    placeholder={t.contact.form.namePlaceholder}
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="onir-phone">
                    {t.contact.form.phone}
                  </label>
                  <input
                    id="onir-phone"
                    name="phone"
                    type="tel"
                    required
                    className="form-control"
                    placeholder={t.contact.form.phonePlaceholder}
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="onir-email">
                    {t.contact.form.email}
                  </label>
                  <input
                    id="onir-email"
                    name="email"
                    type="email"
                    required
                    className="form-control"
                    placeholder={t.contact.form.emailPlaceholder}
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="onir-service">
                    {t.contact.form.service}
                  </label>
                  <select
                    id="onir-service"
                    name="service"
                    className="form-control"
                    value={formData.service}
                    onChange={handleChange}
                  >
                    {t.contact.form.serviceOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                    {!t.contact.form.serviceOptions.includes(formData.service) && (
                      <option value={formData.service}>{formData.service}</option>
                    )}
                  </select>
                </div>

                <div className="form-group full">
                  <label className="form-label" htmlFor="onir-details">
                    {t.contact.form.details}
                  </label>
                  <textarea
                    id="onir-details"
                    name="details"
                    required
                    className="form-control"
                    placeholder={t.contact.form.detailsPlaceholder}
                    value={formData.details}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group full">
                  <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                    <Send size={17} />
                    <span>{t.contact.form.submitBtn}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
