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
  const [liveStatus, setLiveStatus] = useState('');
  const outro = (translations as any)?.outro || {};

  const handleCopyEmail = async () => {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard unavailable');
      }
      await navigator.clipboard.writeText('lebachanhtruc@gmail.com');
      setCopiedEmail(true);
      setLiveStatus(t('a11y.copiedEmailStatus'));
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setLiveStatus(t('a11y.copyFailed'));
    }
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
              className="studio-btn-primary"
            >
              {`${t('about.sendEmail')} · lebachanhtruc@gmail.com`}
            </a>
            <button
              type="button"
              onClick={() => void handleCopyEmail()}
              className="studio-btn-ghost"
            >
              {copiedEmail ? t('about.copiedEmail') : t('a11y.copyEmailBtn')}
            </button>
            <a
              href="sms:+14389857846"
              className="studio-btn-ghost"
            >
              {`${t('about.sendSms')} · (438) 985-7846`}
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

          <p className="footer-reassurance">{t('a11y.footerReassurance')}</p>
          <span className="visually-hidden" role="status" aria-live="polite">
            {liveStatus}
          </span>
        </div>

        <div className="footer-contact-strip">
          <p className="footer-editorial-copy">{t('footer.copy')}</p>
          <nav className="footer-editorial-links" aria-label={t('a11y.footerNav')}>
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
