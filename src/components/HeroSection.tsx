import { useLanguage } from '../contexts/LanguageContext';
import { scrollToElementById } from '../utils/scroll';

export type WorkTabId = 'Featured' | 'Luxury' | 'Web' | 'Culinary' | 'Print';

export function SiteHeader({
  profileMode,
  onSelectHome,
  onNavigateWork,
  onNavigateStory,
  onOpenCvProfile,
  onOpenShowreel,
  onOpenServices,
  onOpenQuote
}: {
  profileMode: 'agency' | 'cv';
  onSelectHome: () => void;
  onNavigateWork: () => void;
  onNavigateStory: () => void;
  onOpenCvProfile: () => void;
  onOpenShowreel?: () => void;
  onOpenServices?: () => void;
  onOpenQuote?: () => void;
}) {
  const { language, setLanguage, translations } = useLanguage();
  const heroExtra = (translations as any)?.hero || {};

  return (
    <div className="site-header no-print">
      <div className="container site-header-inner">
        <button
          type="button"
          className="site-brand-btn"
          onClick={onSelectHome}
          aria-label="Ba Chanh Truc Le — Home"
        >
          <img
            src="/favicon.svg?v=2"
            alt=""
            width={26}
            height={26}
            className="site-brand-logo"
          />
          <span>
            Truc Le<span className="site-brand-full"> · TYM</span>
          </span>
        </button>

        <nav className="site-nav" aria-label="Primary navigation">
          <button
            type="button"
            className={`site-nav-link ${profileMode === 'agency' ? 'active' : ''}`}
            onClick={onNavigateWork}
          >
            {heroExtra.navWork || 'Work'}
          </button>
          <button
            type="button"
            className="site-nav-link site-nav-hide-mobile"
            onClick={onNavigateStory}
          >
            {heroExtra.navStory || 'Story'}
          </button>
          <button
            type="button"
            className={`site-nav-link ${profileMode === 'cv' ? 'active' : ''}`}
            onClick={onOpenCvProfile}
          >
            {heroExtra.navCv || 'CV'}
          </button>
          {onOpenServices && (
            <button
              type="button"
              className="site-nav-link site-nav-hide-mobile"
              onClick={onOpenServices}
            >
              {heroExtra.navServices || 'Services'}
            </button>
          )}
          {onOpenQuote && (
            <button
              type="button"
              className="site-nav-link"
              onClick={onOpenQuote}
            >
              {heroExtra.navQuote || 'Rates'}
            </button>
          )}
        </nav>

        <div className="site-header-right">
          <div className="site-lang-group" role="group" aria-label="Language switcher">
            {(['en', 'fr', 'vi'] as const).map((code) => (
              <button
                key={code}
                type="button"
                className={`site-lang-btn ${language === code ? 'active' : ''}`}
                aria-pressed={language === code}
                onClick={() => setLanguage(code)}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>

          {onOpenShowreel && (
            <button type="button" className="site-reel-btn" onClick={onOpenShowreel}>
              <span aria-hidden="true">▶</span>
              <span>{heroExtra.navReel || 'Reel'}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function HeroSection({
  onJumpToProject,
  onOpenShowreel,
  onOpenServices
}: {
  onJumpToProject?: (projectId: string, tab: WorkTabId) => void;
  onOpenShowreel?: () => void;
  onOpenServices?: () => void;
}) {
  const { t, translations } = useLanguage();
  const heroExtra = (translations as any)?.hero || {};
  const proofStats: { value: string; label: string }[] = Array.isArray(
    (translations as any)?.about?.modes?.proofStats
  )
    ? (translations as any).about.modes.proofStats
    : [];

  const handleWorkJump = () => {
    void scrollToElementById('portfolio-work', 64);
  };

  const handleTileClick = (projectId: string, tab: WorkTabId) => {
    if (onJumpToProject) {
      onJumpToProject(projectId, tab);
      return;
    }
    void scrollToElementById(`project-${projectId}`, 124);
  };

  return (
    <header className="hero-editorial" id="top">
      <div className="container">
        <div className="hero-split-grid">
          {/* Left Column: Crisp 3-Second Editorial Positioning */}
          <div className="hero-copy-col">
            <span className="hero-kicker">
              {heroExtra.editorialKicker || 'MONTRÉAL, QC · CREATIVE & AI VISUAL LEAD'}
            </span>

            <h1 className="hero-title">
              <span className="hero-name-display">
                {heroExtra.editorialName || 'Ba Chanh Truc Le'}
              </span>
              <span className="hero-role-serif">
                {heroExtra.editorialSubtitle || 'Luxury Direction, Brand Systems & AI Film'}
              </span>
            </h1>

            <p className="hero-summary">
              {heroExtra.editorialSummary ||
                'From Saigon at 25 to nearly 10 years in Montréal — pairing hands-on studio photography, CMYK print craft, and AI-directed production for work built to convert.'}
            </p>

            <div className="hero-cta-row">
              <button
                type="button"
                className="studio-btn-primary"
                onClick={handleWorkJump}
              >
                {heroExtra.ctaWork || 'Explore Selected Work ↓'}
              </button>

              {onOpenShowreel && (
                <button
                  type="button"
                  className="studio-btn-ghost"
                  onClick={onOpenShowreel}
                >
                  <span aria-hidden="true">▶</span>
                  <span>{t('hero.showreelCta')}</span>
                </button>
              )}

              {onOpenServices && (
                <button
                  type="button"
                  className="hero-inline-link"
                  onClick={onOpenServices}
                >
                  {heroExtra.ctaServices || 'Services & Rate Card →'}
                </button>
              )}
            </div>
          </div>

          {/* Right Column: Real Shipped Work Mosaic (Zero AI Decorative Monuments) */}
          <div className="hero-visual-mosaic" aria-label={heroExtra.mosaicAria || 'Selected flagship projects'}>
            <button
              type="button"
              className="hero-mosaic-tile hero-mosaic-primary"
              onClick={() => handleTileClick('AtelierDuNordFashion360', 'Featured')}
            >
              <img
                src="/Media/atelier-du-nord/after_studio_hero_4x5.webp"
                alt={heroExtra.mosaic1Alt || 'Atelier du Nord FW26 luxury outerwear studio lookbook'}
                width={800}
                height={1000}
                fetchPriority="high"
                decoding="async"
                className="hero-mosaic-img"
              />
              <span className="hero-mosaic-caption">
                <span className="hero-mosaic-label">Atelier du Nord</span>
                <span className="hero-mosaic-tag">{heroExtra.mosaic1Tag || 'Fashion 360°'}</span>
              </span>
            </button>

            <button
              type="button"
              className="hero-mosaic-tile hero-mosaic-secondary tile-board"
              onClick={() => handleTileClick('DMGAerospaceRebrand2026', 'Featured')}
            >
              <img
                src="/Media/dmg-rebrand/dmg-board-01-before-after-identity.webp"
                alt={heroExtra.mosaic2Alt || 'Usinage Mécanique D.M.G. aerospace corporate brand identity system'}
                width={960}
                height={600}
                decoding="async"
                className="hero-mosaic-img"
              />
              <span className="hero-mosaic-caption">
                <span className="hero-mosaic-label">Usinage D.M.G.</span>
                <span className="hero-mosaic-tag">{heroExtra.mosaic2Tag || 'Brand Identity'}</span>
              </span>
            </button>

            <button
              type="button"
              className="hero-mosaic-tile hero-mosaic-secondary"
              onClick={() => handleTileClick('CaseStudyLXRStudio', 'Featured')}
            >
              <img
                src="/Media/lxr-editorial/lxr-cny-lady-dior-wallet.webp"
                alt={heroExtra.mosaic3Alt || 'LXRandCo Montréal luxury studio photography for Dior'}
                width={800}
                height={1000}
                decoding="async"
                className="hero-mosaic-img tile-lxr-center"
              />
              <span className="hero-mosaic-caption">
                <span className="hero-mosaic-label">LXRandCo Studio</span>
                <span className="hero-mosaic-tag">{heroExtra.mosaic3Tag || 'Luxury Photo'}</span>
              </span>
            </button>
          </div>
        </div>

        {/* Quiet 4-Metric Proof Strip (Hairline-Separated, Zero Heavy Cards) */}
        {proofStats.length > 0 && (
          <div className="hero-proof-strip" aria-label="Verified career metrics">
            {proofStats.map((stat, idx) => (
              <div key={idx} className="hero-proof-item">
                <span className="hero-proof-val tabular-nums">{stat.value}</span>
                <span className="hero-proof-label">{stat.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
