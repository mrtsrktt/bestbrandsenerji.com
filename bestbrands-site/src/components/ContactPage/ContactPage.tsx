import React, { useState } from 'react';
import { siteConfig } from '../../config/siteConfig';
import { ContactMap, GOOGLE_MAPS_DIRECTIONS_URL } from './ContactMap';
import styles from './ContactPage.module.css';

interface FormValues {
  adSoyad: string;
  eposta: string;
  sirket: string;
  telefon: string;
  mesaj: string;
  kvkkOnay: boolean;
  botField: string;
}

interface FormErrors {
  adSoyad?: string;
  eposta?: string;
  mesaj?: string;
  kvkkOnay?: string;
}

const INITIAL_VALUES: FormValues = {
  adSoyad: '',
  eposta: '',
  sirket: '',
  telefon: '',
  mesaj: '',
  kvkkOnay: false,
  botField: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactPage() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const validate = (current: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (!current.adSoyad.trim()) {
      next.adSoyad = 'Lütfen ad ve soyad bilginizi girin.';
    }
    if (!current.eposta.trim()) {
      next.eposta = 'Lütfen e-posta adresinizi girin.';
    } else if (!EMAIL_PATTERN.test(current.eposta.trim())) {
      next.eposta = 'Lütfen geçerli bir e-posta adresi girin.';
    }
    if (!current.mesaj.trim()) {
      next.mesaj = 'Lütfen mesajınızı yazın.';
    }
    if (!current.kvkkOnay) {
      next.kvkkOnay = 'Devam etmek için KVKK Aydınlatma Metni’ni onaylamanız gerekmektedir.';
    }
    return next;
  };

  const handleFieldChange = (
    field: keyof FormValues,
    value: string | boolean,
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setStatus(null);
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus(null);

    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Spam koruması (honeypot doluysa sunucuya istek gönderme)
    if (values.botField.trim()) {
      return;
    }

    setSubmitting(true);
    try {
      const payload = new URLSearchParams();
      payload.append('form-name', 'iletisim');
      payload.append('bot-field', values.botField);
      payload.append('adSoyad', values.adSoyad.trim());
      payload.append('eposta', values.eposta.trim());
      payload.append('sirket', values.sirket.trim());
      payload.append('telefon', values.telefon.trim());
      payload.append('mesaj', values.mesaj.trim());
      payload.append('kvkkOnay', values.kvkkOnay ? 'Onaylandı' : '');

      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: payload.toString(),
      });

      const isLocalDev =
        window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost';

      if (!response.ok || isLocalDev) {
        throw new Error('Form endpoint unavailable');
      }

      setValues(INITIAL_VALUES);
      setErrors({});
      setStatus({
        type: 'success',
        message: 'Mesajınız başarıyla iletildi. En kısa sürede sizinle iletişime geçeceğiz.',
      });
    } catch {
      setStatus({
        type: 'error',
        message:
          'Mesajınız şu anda sunucu üzerinden gönderilemedi. Lütfen daha sonra tekrar deneyin veya doğrudan info@bestbrandsenerji.com adresine e-posta gönderin.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main id="main-content" className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.heroEyebrow}>İLETİŞİM</p>
          <h1 className={styles.heroTitle}>
            Bize <em>ulaşın.</em>
          </h1>
        </div>
      </header>

      <div data-header-theme="dark">
        <section className={styles.contactSection} aria-label="Genel Merkez ve İletişim Formu">
          <div className={styles.contactGrid}>
            {/* Sol Sütun — Genel Merkez */}
            <div className={styles.infoCol}>
              <p className={styles.infoEyebrow}>GENEL MERKEZ</p>
              <h2 className={styles.infoHeading}>Kavacık, İstanbul</h2>

              <address className={styles.address}>
                Rüzgarlıbahçe Mahallesi,
                <br />
                Şehit Topçu Yzb. Sinan Eroğlu
                <br />
                Caddesi No: 6, Beykoz / İstanbul
              </address>

              <a
                href={GOOGLE_MAPS_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.directionsLink}
              >
                <svg className={styles.directionsArrow} viewBox="0 0 24 16" fill="none" aria-hidden="true">
                  <path
                    d="M1 8h21m0 0-6.5-6.5M22 8l-6.5 6.5"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>Yol tarifi al</span>
              </a>

              <div className={styles.directContacts}>
                <a className={styles.directLink} href={`mailto:${siteConfig.contact.email}`}>
                  {siteConfig.contact.email}
                </a>
                <a className={styles.directLink} href={`tel:${siteConfig.contact.phoneRaw}`}>
                  {siteConfig.contact.phone}
                </a>
              </div>

              <nav className={styles.socials} aria-label="Sosyal medya bağlantıları">
                <a
                  href={siteConfig.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                  aria-label="Best Brands Enerji LinkedIn (yeni sekmede açılır)"
                >
                  <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
                    <rect x="2.5" y="2.5" width="31" height="31" rx="6.5" stroke="currentColor" strokeWidth="1.9" />
                    <path
                      d="M11.6 15.2v10.2M11.6 10.9a1.4 1.4 0 1 1 0 .01M16.8 25.4V15.2m0 3.2c.7-2 2.4-3.4 4.7-3.4 2.8 0 4.5 1.8 4.5 5.1v5.3"
                      stroke="currentColor"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
                <a
                  href={siteConfig.contact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                  aria-label="Best Brands Enerji Instagram (yeni sekmede açılır)"
                >
                  <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
                    <rect x="2.5" y="2.5" width="31" height="31" rx="8.5" stroke="currentColor" strokeWidth="1.9" />
                    <circle cx="18" cy="18" r="6.8" stroke="currentColor" strokeWidth="1.9" />
                    <circle cx="26.4" cy="9.6" r="1.6" fill="currentColor" />
                  </svg>
                </a>
              </nav>
            </div>

            {/* Sağ Sütun — İletişim Formu (Netlify Forms uyumlu) */}
            <div className={styles.formCol}>
              <h2 className={styles.formHeading}>Mesaj gönderin</h2>

              <form
                name="iletisim"
                method="POST"
                data-netlify="true"
                netlify-honeypot="bot-field"
                onSubmit={handleSubmit}
                noValidate
                className={styles.form}
              >
                <input type="hidden" name="form-name" value="iletisim" />
                <p className={styles.honeypot} aria-hidden="true">
                  <label>
                    Bu alanı doldurmayın:
                    <input
                      type="text"
                      name="bot-field"
                      tabIndex={-1}
                      autoComplete="off"
                      value={values.botField}
                      onChange={(e) => handleFieldChange('botField', e.target.value)}
                    />
                  </label>
                </p>

                <div className={styles.formRowTwo}>
                  <div className={styles.field}>
                    <label htmlFor="contact-name" className={styles.label}>
                      Ad Soyad *
                    </label>
                    <input
                      id="contact-name"
                      name="adSoyad"
                      type="text"
                      required
                      autoComplete="name"
                      value={values.adSoyad}
                      onChange={(e) => handleFieldChange('adSoyad', e.target.value)}
                      className={`${styles.input} ${errors.adSoyad ? styles.inputError : ''}`}
                      aria-invalid={Boolean(errors.adSoyad)}
                      aria-describedby={errors.adSoyad ? 'contact-name-error' : undefined}
                    />
                    {errors.adSoyad && (
                      <p id="contact-name-error" className={styles.fieldError} role="alert">
                        {errors.adSoyad}
                      </p>
                    )}
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="contact-email" className={styles.label}>
                      E-posta *
                    </label>
                    <input
                      id="contact-email"
                      name="eposta"
                      type="email"
                      required
                      autoComplete="email"
                      value={values.eposta}
                      onChange={(e) => handleFieldChange('eposta', e.target.value)}
                      className={`${styles.input} ${errors.eposta ? styles.inputError : ''}`}
                      aria-invalid={Boolean(errors.eposta)}
                      aria-describedby={errors.eposta ? 'contact-email-error' : undefined}
                    />
                    {errors.eposta && (
                      <p id="contact-email-error" className={styles.fieldError} role="alert">
                        {errors.eposta}
                      </p>
                    )}
                  </div>
                </div>

                <div className={styles.formRowTwo}>
                  <div className={styles.field}>
                    <label htmlFor="contact-company" className={styles.label}>
                      Şirket / Kurum
                    </label>
                    <input
                      id="contact-company"
                      name="sirket"
                      type="text"
                      autoComplete="organization"
                      value={values.sirket}
                      onChange={(e) => handleFieldChange('sirket', e.target.value)}
                      className={styles.input}
                    />
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="contact-phone" className={styles.label}>
                      Telefon
                    </label>
                    <input
                      id="contact-phone"
                      name="telefon"
                      type="tel"
                      autoComplete="tel"
                      value={values.telefon}
                      onChange={(e) => handleFieldChange('telefon', e.target.value)}
                      className={styles.input}
                    />
                  </div>
                </div>

                <div className={styles.field}>
                  <label htmlFor="contact-message" className={styles.label}>
                    Mesajınız *
                  </label>
                  <textarea
                    id="contact-message"
                    name="mesaj"
                    rows={4}
                    required
                    value={values.mesaj}
                    onChange={(e) => handleFieldChange('mesaj', e.target.value)}
                    className={`${styles.textarea} ${errors.mesaj ? styles.inputError : ''}`}
                    aria-invalid={Boolean(errors.mesaj)}
                    aria-describedby={errors.mesaj ? 'contact-message-error' : undefined}
                  />
                  {errors.mesaj && (
                    <p id="contact-message-error" className={styles.fieldError} role="alert">
                      {errors.mesaj}
                    </p>
                  )}
                </div>

                <div className={styles.formFooter}>
                  <div className={styles.kvkkWrap}>
                    <label className={styles.checkboxLabel}>
                      <input
                        type="checkbox"
                        name="kvkkOnay"
                        checked={values.kvkkOnay}
                        onChange={(e) => handleFieldChange('kvkkOnay', e.target.checked)}
                        className={styles.checkbox}
                        aria-invalid={Boolean(errors.kvkkOnay)}
                        aria-describedby={errors.kvkkOnay ? 'contact-kvkk-error' : undefined}
                      />
                      <span>
                        <a
                          href="/kvkk-aydinlatma-metni/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.kvkkLink}
                        >
                          KVKK Aydınlatma Metni
                        </a>
                        ’ni okudum.
                      </span>
                    </label>
                    {errors.kvkkOnay && (
                      <p id="contact-kvkk-error" className={styles.fieldError} role="alert">
                        {errors.kvkkOnay}
                      </p>
                    )}
                  </div>

                  <button type="submit" disabled={submitting} className={styles.submitBtn}>
                    <span>{submitting ? 'Gönderiliyor…' : 'Mesajı Gönder'}</span>
                    {!submitting && (
                      <svg viewBox="0 0 18 18" fill="none" aria-hidden="true">
                        <path
                          d="M4 14 14 4M6 4h8v8"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </button>
                </div>

                {status && (
                  <p
                    className={status.type === 'success' ? styles.statusSuccess : styles.statusError}
                    role="status"
                  >
                    {status.message}
                  </p>
                )}
              </form>
            </div>
          </div>
        </section>

        <ContactMap />
      </div>
    </main>
  );
}
