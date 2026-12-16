import { useEffect, useState } from 'react';
import type { MouseEvent } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import type { V3Theme } from '../../hooks/useMotionEngine';
import { V3_COPY } from '../../locales/v3Copy';

export interface V3FooterProps {
  theme: V3Theme;
  onToggleTheme: () => void;
  onOpenCv: () => void;
}

const LINKEDIN_URL = 'https://www.linkedin.com/in/lebachanhtruc/';

function formatMontrealTime(): string {
  try {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Toronto',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).format(new Date());
  } catch {
    return '';
  }
}

function isPlainLeftClick(event: MouseEvent<HTMLAnchorElement>): boolean {
  return (
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey
  );
}

export function V3Footer({ theme, onToggleTheme, onOpenCv }: V3FooterProps) {
  const { language } = useLanguage();
  const copy = V3_COPY[language];
  const [montrealTime, setMontrealTime] = useState<string>(() => formatMontrealTime());

  useEffect(() => {
    setMontrealTime(formatMontrealTime());
    const intervalId = window.setInterval(() => {
      setMontrealTime(formatMontrealTime());
    }, 15_000);
    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  const handleCvClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!isPlainLeftClick(event)) return;
    event.preventDefault();
    onOpenCv();
  };

  return (
    <footer className="v3-footer">
      <div className="v3-container v3-footer-grid">
        <p className="v3-footer-copy">{copy.footer.copyright}</p>

        <div className="v3-footer-links">
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
            {copy.footer.linkedin}
          </a>
          <a href="/?mode=cv" onClick={handleCvClick}>
            {copy.footer.cv}
          </a>
          <a href="mailto:lebachanhtruc@gmail.com">{copy.footer.email}</a>
        </div>

        <div className="v3-footer-right">
          {montrealTime && (
            <span className="v3-footer-clock">
              {copy.footer.city} {montrealTime}
            </span>
          )}

          <button
            type="button"
            className="v3-lights-btn"
            aria-pressed={theme === 'light'}
            onClick={onToggleTheme}
          >
            <svg
              className="v3-lights-icon"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              {theme === 'light' ? (
                <circle cx="8" cy="8" r="5.5" fill="currentColor" />
              ) : (
                <>
                  <circle cx="8" cy="8" r="3.2" />
                  <path d="M8 1.5v1.6M8 12.9v1.6M1.5 8h1.6M12.9 8h1.6M3.4 3.4l1.1 1.1M11.5 11.5l1.1 1.1M12.6 3.4l-1.1 1.1M4.5 11.5l-1.1 1.1" />
                </>
              )}
            </svg>
            <span>{copy.footer.lights}</span>
          </button>
        </div>
      </div>
    </footer>
  );
}

export default V3Footer;
