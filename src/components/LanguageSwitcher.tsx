import { useEffect, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { scrollToElementById } from '../utils/scroll';

const ArrowUpIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 19V5M5 12l7-7 7 7" />
  </svg>
);

/**
 * Unobtrusive Back-to-Top control (Language, Contact & Reel live in the single sticky SiteHeader
 * so mobile 390px reading is never occluded by a wide floating dock).
 */
export default function LanguageSwitcher({
  showQuoteButton = false,
  onOpenQuote,
  backToTopTargetId = 'top'
}: {
  showQuoteButton?: boolean;
  onOpenQuote?: () => void;
  backToTopTargetId?: string;
}) {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let rafId = 0;
    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const shouldShow = window.scrollY > 900;
        setVisible((prev) => (prev !== shouldShow ? shouldShow : prev));
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleScrollUp = () => {
    if (backToTopTargetId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const targetEl = document.getElementById(backToTopTargetId);
    if (targetEl) {
      void scrollToElementById(backToTopTargetId, 64);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className={`floating-scroll-rail no-print ${visible ? '' : 'hidden'} ${showQuoteButton ? 'has-quote-btn' : ''}`.trim()}>
      {showQuoteButton && (
        <button
          type="button"
          className="floating-circle-btn quote-accent"
          onClick={() => {
            if (onOpenQuote) {
              onOpenQuote();
              return;
            }
            void scrollToElementById('section-Pricing & Services', 64);
          }}
          title={t('projects.tabs.Pricing & Services')}
          aria-label={t('projects.tabs.Pricing & Services')}
        >
          $
        </button>
      )}
      <button
        type="button"
        className="floating-circle-btn"
        onClick={handleScrollUp}
        aria-label={t('a11y.backToTop')}
        title={t('a11y.backToTop')}
      >
        <ArrowUpIcon />
      </button>
    </div>
  );
}
