import { useLanguage } from '../contexts/LanguageContext';
import { scrollToElementById } from '../utils/scroll';

export default function HeroSection({
  onNavigatePillar,
  onOpenShowreel,
  onOpenCvProfile,
  onOpenQuote
}: {
  onNavigatePillar?: (targetId: string) => void;
  onOpenShowreel?: () => void;
  onOpenCvProfile?: () => void;
  onOpenQuote?: () => void;
}) {
  const { language, setLanguage, t, translations } = useLanguage();
  const heroExtra = (translations as any)?.hero || {};
  const marqueeItems: string[] = Array.isArray(heroExtra.marquee)
    ? heroExtra.marquee
    : [
        'SGN (25) → CANADA',
        'TYM PRODUCTION',
        'ART DIRECTION',
        'LUXURY PHOTOGRAPHY',
        'AI COMMERCIAL TVC',
        'BRAND & WEB CRO',
        'PRINT & PRE-PRESS'
      ];

  const handleJump = (targetId: string) => {
    if (onNavigatePillar) {
      onNavigatePillar(targetId);
      return;
    }
    void scrollToElementById(targetId, 16);
  };

  return (
    <header className="hero-masterpiece surface-grid-dark" id="top">
      {/* Top Minimal Studio Bar with Official TYM SVG Mark */}
      <div className="hero-topbar no-print">
        <a href="#top" className="hero-brand-mark" aria-label="TYM Production — Ba Chanh Truc Le">
          <img
            src="/favicon.svg"
            alt=""
            width={30}
            height={30}
            className="hero-brand-logo"
          />
          <span className="hero-brand-text">TYM / TRUC LE</span>
        </a>

        <nav className="hero-nav-links" aria-label="Primary navigation">
          <button
            type="button"
            className="hero-nav-btn"
            onClick={() => void scrollToElementById('about-studio', 12)}
          >
            {heroExtra.navStory || 'Story'}
          </button>
          <button
            type="button"
            className="hero-nav-btn"
            onClick={() => handleJump('section-Luxury')}
          >
            {heroExtra.navWork || 'Work'}
          </button>
          {onOpenQuote && (
            <button
              type="button"
              className="hero-nav-btn"
              onClick={() => handleJump('section-Services')}
            >
              {heroExtra.navServices || 'Services'}
            </button>
          )}
          {onOpenCvProfile && (
            <button type="button" className="hero-nav-btn" onClick={onOpenCvProfile}>
              {heroExtra.navCv || 'CV'}
            </button>
          )}
          {onOpenQuote && (
            <button
              type="button"
              className="hero-nav-btn"
              onClick={() => onOpenQuote()}
            >
              {heroExtra.navQuote || 'Rates'}
            </button>
          )}
        </nav>

        <div className="hero-topbar-right">
          <div className="hero-lang-pills" role="group" aria-label="Language switcher">
            {(['vi', 'en', 'fr'] as const).map((code) => (
              <button
                key={code}
                type="button"
                className={`hero-lang-btn ${language === code ? 'active' : ''}`}
                aria-pressed={language === code}
                onClick={() => setLanguage(code)}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>

          {onOpenShowreel && (
            <button type="button" className="hero-topbar-reel" onClick={onOpenShowreel}>
              <span aria-hidden="true">▶</span>
              <span>REEL</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Story-Driven Flatlay Stage: Left = Saigon (Age 25) -> Right = Canada / Montréal Craft */}
      <div className="hero-stage">
        {/* Golden Flight-Path Bezier Arc: SGN (10.82° N) -> YUL (45.50° N) */}
        <svg
          className="hero-bezier-bg"
          viewBox="0 0 1440 760"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <path
            d="M 95 615 C 320 555, 450 225, 760 280 C 1020 326, 1170 215, 1365 110"
            stroke="rgba(235,176,62,0.34)"
            strokeWidth="1.5"
            strokeDasharray="6 7"
          />
          {/* Departure Node: SGN */}
          <circle cx="195" cy="575" r="5" fill="#EBB03E" />
          <circle cx="195" cy="575" r="11" stroke="rgba(235,176,62,0.4)" strokeWidth="1" />
          {/* Arrival Node: YUL */}
          <circle cx="1235" cy="182" r="5" fill="#FFE3A3" />
          <circle cx="1235" cy="182" r="11" stroke="rgba(255,227,163,0.4)" strokeWidth="1" />
          {/* Minimalist Plane Vector climbing UP-RIGHT toward Montréal, Canada */}
          <g transform="translate(1078, 250) rotate(-25)">
            <path
              d="M 10 0 L -8 -7 L -4 0 L -8 7 Z"
              fill="#EBB03E"
            />
          </g>
        </svg>

        {/* 4 Bespoke Saigon (Left) & Montréal (Right) Architectural Landmark Icons */}
        <div className="hero-flatlay-layer" aria-hidden="true">
          {/* LEFT: SAIGON ICONIC LANDMARKS */}
          <figure className="hero-landmark hero-landmark-benthanh">
            <img
              src="/Media/hero-props/sgn-benthanh.webp"
              alt=""
              className="hero-landmark-img"
              width={540}
              height={474}
              fetchPriority="high"
              decoding="async"
            />
            <figcaption className="hero-landmark-tag">SGN · BẾN THÀNH</figcaption>
          </figure>

          <figure className="hero-landmark hero-landmark-bitexco">
            <img
              src="/Media/hero-props/sgn-bitexco.webp"
              alt=""
              className="hero-landmark-img"
              width={440}
              height={709}
              decoding="async"
            />
            <figcaption className="hero-landmark-tag">SGN · BITEXCO</figcaption>
          </figure>

          {/* RIGHT: MONTRÉAL ICONIC LANDMARKS */}
          <figure className="hero-landmark hero-landmark-olympic">
            <img
              src="/Media/hero-props/yul-olympic.webp"
              alt=""
              className="hero-landmark-img"
              width={560}
              height={474}
              fetchPriority="high"
              decoding="async"
            />
            <figcaption className="hero-landmark-tag">YUL · STADE OLYMPIQUE</figcaption>
          </figure>

          <figure className="hero-landmark hero-landmark-biosphere">
            <img
              src="/Media/hero-props/yul-biosphere.webp"
              alt=""
              className="hero-landmark-img"
              width={520}
              height={484}
              decoding="async"
            />
            <figcaption className="hero-landmark-tag">YUL · BIOSPHÈRE</figcaption>
          </figure>
        </div>

        {/* Centerpiece Saigon -> Montréal Story Poster */}
        <div className="hero-poster-center">
          <div className="hero-meta-row">
            <span className="hero-meta-pill">
              <span className="hero-live-dot" aria-hidden="true" />
              {heroExtra.kickerLeft || 'DEPARTED · SAIGON (AGE 25)'}
            </span>
            <span className="hero-meta-dest">
              {heroExtra.kickerRight || 'CANADA · ~10 YRS HOME'}
            </span>
          </div>

          <div className="hero-vector-frame">
            <span className="vector-node tl" aria-hidden="true" />
            <span className="vector-node tr" aria-hidden="true" />
            <span className="vector-node bl" aria-hidden="true" />
            <span className="vector-node br" aria-hidden="true" />
            <span className="hero-serif-stamp" aria-hidden="true">
              10.82° N → 45.50° N
            </span>
            <span className="hero-dim-stamp" aria-hidden="true">
              SGN · 2017 — YUL · 2026
            </span>

            <h1 className="hero-display-stack">
              <span className="hero-display-line">
                <span className="hero-display-word">
                  {heroExtra.displayTop || 'Saigon'}
                </span>
                <span className="hero-display-italic">
                  {heroExtra.displayTopAccent || 'at 25'}
                </span>
              </span>

              <span className="hero-name-sticker">
                <span className="sticker-flight-code">
                  {heroExtra.stickerFlight || '✈ SGN → YUL · A 10-YEAR JOURNEY'}
                </span>
                <span className="sticker-name-main">
                  {heroExtra.stickerName || 'BA CHANH TRUC LE'}
                </span>
                <span className="sticker-name-sub">
                  {heroExtra.stickerRole || 'TYM PRODUCTION · CREATIVE PORTFOLIO'}
                </span>
              </span>

              <span className="hero-display-line line-bottom">
                <span className="hero-display-word">
                  {heroExtra.displayBottom || 'Montréal'}
                </span>
                <span className="hero-display-italic">
                  {heroExtra.displayBottomAccent || 'Canada'}
                </span>
              </span>
            </h1>
          </div>

          <p className="hero-lead-caption">
            {heroExtra.captionLine ||
              'Left Saigon at 25 for Canada — nearly 10 years growing from Montréal printmaking and LXR luxury studio lead to TYM Production & AI systems.'}
          </p>

          <div className="hero-cta-row">
            <button
              type="button"
              className="studio-btn-primary"
              onClick={() => handleJump('section-Luxury')}
            >
              {heroExtra.ctaWork || 'Explore Selected Work ↓'}
            </button>
            {onOpenQuote ? (
              <button
                type="button"
                className="studio-btn-ghost"
                onClick={() => handleJump('section-Services')}
              >
                {heroExtra.ctaServices || 'Services & Rate Card →'}
              </button>
            ) : (
              onOpenCvProfile && (
                <button
                  type="button"
                  className="studio-btn-ghost"
                  onClick={onOpenCvProfile}
                >
                  {t('about.modes.cv')} →
                </button>
              )
            )}
            {onOpenShowreel && (
              <button type="button" className="studio-btn-ghost" onClick={onOpenShowreel}>
                ▶ {t('hero.showreelCta')}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Full-Bleed Kinetic Marquee Powered by Official TYM 45° Growth Arrow */}
      <div className="hero-marquee-bar" aria-hidden="true">
        {[0, 1].map((loopIdx) => (
          <div key={loopIdx} className="hero-marquee-track">
            {marqueeItems.map((item, idx) => (
              <span key={`${loopIdx}-${idx}`} className="marquee-item">
                <span className="marquee-spark">↗</span>
                <span>{item}</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </header>
  );
}
