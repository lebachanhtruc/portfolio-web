import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Footer({
  onOpenCvProfile,
  onOpenQuote,
  onOpenShowreel
}: {
  onOpenCvProfile?: () => void;
  onOpenQuote?: () => void;
  onOpenShowreel?: () => void;
}) {
  const { t, translations } = useLanguage();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const outro = (translations as any)?.outro || {};

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText('lebachanhtruc@gmail.com').catch(() => {});
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard?.writeText('438-985-7846').catch(() => {});
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  return (
    <footer id="contact-section" className="footer-masterpiece no-print">
      <div className="container">
        <div className="footer-outro-center">
          <div className="footer-brand-row">
            <img src="/favicon.svg?v=2" alt="" width={36} height={36} className="footer-logo-img" />
            <span className="footer-editorial-eyebrow">
              {outro.eyebrow || t('footer.eyebrow')}
            </span>
          </div>

          <h2 className="footer-editorial-headline">
            {outro.headline || t('footer.headline')}
          </h2>

          <div className="footer-editorial-actions">
            <a
              href="mailto:lebachanhtruc@gmail.com"
              onClick={handleCopyEmail}
              className="studio-btn-primary"
            >
              {copiedEmail ? t('about.copiedEmail') : `${t('about.sendEmail')} · lebachanhtruc@gmail.com`}
            </a>
            <a
              href="sms:+14389857846"
              onClick={handleCopyPhone}
              className="studio-btn-ghost"
            >
              {copiedPhone ? t('about.copiedPhone') : `${t('about.sendSms')} · (438) 985-7846`}
            </a>
            {onOpenShowreel && (
              <button
                type="button"
                className="studio-btn-ghost"
                onClick={onOpenShowreel}
              >
                {outro.reelBtn || '▶ Showreel 46s'}
              </button>
            )}
          </div>
        </div>

        <div className="footer-contact-strip">
          <p className="footer-editorial-copy">{t('footer.copy')}</p>
          <nav className="footer-editorial-links" aria-label="Footer navigation">
            <a
              href="https://www.linkedin.com/in/lebachanhtruc/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>
            <a
              href="https://github.com/lebachanhtruc"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>
            {onOpenCvProfile && (
              <button type="button" onClick={onOpenCvProfile}>
                {t('about.modes.cv')}
              </button>
            )}
            {onOpenQuote && (
              <button type="button" onClick={onOpenQuote}>
                {t('footer.rateCard')}
              </button>
            )}
          </nav>
        </div>
      </div>
    </footer>
  );
}
