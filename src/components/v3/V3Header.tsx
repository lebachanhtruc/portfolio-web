import type { MouseEvent } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { useScrolledHeader } from '../../hooks/useMotionEngine';
import { V3_COPY, type V3Lang } from '../../locales/v3Copy';

export interface V3HeaderProps {
  activeSection: 'work' | 'profile' | 'archive' | 'cv' | 'quote';
  solid?: boolean;
  onNavigateHome: () => void;
  onNavigateWork: () => void;
  onNavigateProfile: () => void;
}

const LANG_OPTIONS: readonly V3Lang[] = ['en', 'fr', 'vi'];

function isPlainLeftClick(event: MouseEvent<HTMLAnchorElement>): boolean {
  return (
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey
  );
}

export function V3Header({
  activeSection,
  solid = false,
  onNavigateHome,
  onNavigateWork,
  onNavigateProfile
}: V3HeaderProps) {
  const { language, setLanguage } = useLanguage();
  const isScrolled = useScrolledHeader(24);
  const copy = V3_COPY[language];

  const handleHomeClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!isPlainLeftClick(event)) return;
    event.preventDefault();
    onNavigateHome();
  };

  const handleWorkClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!isPlainLeftClick(event)) return;
    event.preventDefault();
    onNavigateWork();
  };

  const handleProfileClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!isPlainLeftClick(event)) return;
    event.preventDefault();
    onNavigateProfile();
  };

  return (
    <header className={`v3-header${isScrolled || solid ? ' is-scrolled' : ''}`}>
      <div className="v3-container v3-header-inner">
        <a
          href="/"
          className="v3-brand"
          aria-label={copy.header.brandAria}
          onClick={handleHomeClick}
        >
          {copy.header.brandLabel}
        </a>

        <span className="v3-header-role">{copy.header.role}</span>

        <nav className="v3-nav" aria-label={copy.header.navAria}>
          <a
            href="/#work"
            className={`v3-nav-link${activeSection === 'work' || activeSection === 'archive' ? ' is-active' : ''}`}
            aria-current={activeSection === 'work' ? 'page' : undefined}
            onClick={handleWorkClick}
          >
            {copy.header.work}
          </a>
          <a
            href="/#profile"
            className={`v3-nav-link${activeSection === 'profile' || activeSection === 'cv' ? ' is-active' : ''}`}
            aria-current={activeSection === 'profile' ? 'page' : undefined}
            onClick={handleProfileClick}
          >
            {copy.header.profile}
          </a>
        </nav>

        <div className="v3-header-controls">
          <div className="v3-lang-group" role="group" aria-label={copy.header.langAria}>
            {LANG_OPTIONS.map((code) => (
              <button
                key={code}
                type="button"
                className="v3-lang-btn"
                aria-pressed={language === code}
                onClick={() => setLanguage(code)}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>

          <a href="mailto:lebachanhtruc@gmail.com" className="v3-header-reel-btn">
            {copy.header.email}
          </a>
        </div>
      </div>
    </header>
  );
}

export default V3Header;
