import { useEffect, useId, useRef, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { scrollToElementById } from '../utils/scroll';

const LIVE_DEMO_URL = 'https://lime-payroll-production.up.railway.app';
const NOTION_CASE_URL =
  'https://lime-payroll-case-study.notion.site/Technical-Case-Studies-AI-Operations-Product-Portfolio-322c07b9eb0b80718cc7e5499a014d9f';
const LOOM_WALKTHROUGH_URL =
  'https://www.loom.com/share/53a308e120bb4ef5a62091bfed495c29';
const PATISSERIE_LIVE_URL = 'https://www.patisseriedzung.ca/';
const PATISSERIE_QR_URL = 'https://www.patisseriedzung.ca/goi-bo';
const PATISSERIE_REPO_URL = 'https://github.com/lebachanhtruc/patisseriedzung-web';
const PATISSERIE_FIGMA_URL = 'https://www.figma.com/design/9UvKtvpz1mI8no9taz9pFj';
const PATISSERIE_MAPS_URL =
  'https://www.google.com/maps/place/Patisserie+Dzung/@45.4714654,-73.4587648,17z/data=!3m1!4b1!4m6!3m5!1s0x4cc9054ca9b665f5:0x451da51af4413046!8m2!3d45.4714654!4d-73.4587648!16s%2Fg%2F11zx0_530d';
const PATISSERIE_IG_URL = 'https://www.instagram.com/patisseriedzung/';
const TYM_SCREEN_LIVE_URL = 'https://tym-screen.vercel.app/';
const TYM_SCREEN_REPO_URL = 'https://github.com/lebachanhtruc/tym-screen';
const LINKEDIN_URL = 'https://www.linkedin.com/in/lebachanhtruc/';
const GITHUB_URL = 'https://github.com/lebachanhtruc';

interface AboutSectionProps {
  profileMode: 'agency' | 'cv';
  onProfileModeChange: (mode: 'agency' | 'cv') => void;
  onOpenQuote?: (targetId?: string, offset?: number) => void;
  isShowreelOpen?: boolean;
  onCloseShowreel?: () => void;
}

const SHOWREEL_CHAPTER_TIMES = [0, 12.1, 20.6, 26.8, 35.1];

export default function AboutSection({
  profileMode,
  onProfileModeChange,
  onOpenQuote,
  isShowreelOpen = false,
  onCloseShowreel
}: AboutSectionProps) {
  const { t, translations } = useLanguage();
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const showreelDialogRef = useRef<HTMLDialogElement>(null);
  const showreelVideoRef = useRef<HTMLVideoElement>(null);
  const showreelTitleId = useId();

  useEffect(() => {
    const dialog = showreelDialogRef.current;
    if (!dialog) return;
    if (isShowreelOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isShowreelOpen && dialog.open) {
      dialog.close();
    }
  }, [isShowreelOpen]);

  useEffect(() => {
    const dialog = showreelDialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const handleClick = (event: MouseEvent) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) dialog.close();
    };

    dialog.addEventListener('click', handleClick);
    return () => dialog.removeEventListener('click', handleClick);
  }, []);

  const handleShowreelClose = () => {
    if (showreelVideoRef.current) {
      showreelVideoRef.current.pause();
    }
    onCloseShowreel?.();
  };

  const jumpToChapter = (chapterIndex: number) => {
    const video = showreelVideoRef.current;
    if (!video) return;
    const seekTime = SHOWREEL_CHAPTER_TIMES[chapterIndex] ?? 0;
    video.currentTime = seekTime;
    video.play().catch(() => {});
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText('438-985-7846');
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('lebachanhtruc@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const story = (translations as any)?.story || {};
  const about = (translations as any)?.about || {};
  const agencyModes = about.modes || {};
  const builder = about.builder;
  const proofStats: { value: string; label: string }[] = Array.isArray(agencyModes.proofStats)
    ? agencyModes.proofStats
    : [];
  const milestones: { year: string; title: string; sub: string }[] = Array.isArray(story.milestones)
    ? story.milestones
    : [];
  const paragraphs: string[] = Array.isArray(story.paragraphs) ? story.paragraphs : [];
  const bp = story.boardingPass || {};
  const showreelChapters = ((translations as any)?.hero?.showreelChapters || []) as string[];

  return (
    <section
      id="about-studio"
      className="about-editorial-section surface-grid-cream"
    >
      <div className="container">
        {/* Top Mode Bar: Origin Story / Studio vs Full Profile & CV */}
        <div className="about-mode-header">
          <span className="cream-eyebrow">
            {profileMode === 'agency'
              ? story.eyebrow || '00 / ORIGIN STORY · SGN → YUL'
              : t('about.modes.badgeCv')}
          </span>

          <div className="profile-mode-pills" role="tablist" aria-label="Portfolio mode">
            <button
              type="button"
              role="tab"
              aria-selected={profileMode === 'agency'}
              className="profile-mode-btn"
              onClick={() => onProfileModeChange('agency')}
            >
              {t('about.modes.agency')}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={profileMode === 'cv'}
              className="profile-mode-btn"
              onClick={() => onProfileModeChange('cv')}
            >
              {t('about.modes.cv')}
            </button>
          </div>
        </div>

        {/* ============================================================
            MODE 1: SAIGON AT 25 -> ~10 YEARS IN MONTRÉAL STORY SPREAD
            ============================================================ */}
        {profileMode === 'agency' ? (
          <>
            <div className="story-spread-grid">
              {/* Left Narrative Column */}
              <div>
                <p className="story-greeting">{story.greeting || 'Hi, I’m Truc Le.'}</p>
                <h2 className="story-headline">
                  {story.headline || 'Left Saigon at 25. Nearly 10 years building in Montréal.'}
                </h2>

                <div className="story-body">
                  {paragraphs.map((text, idx) => (
                    <p key={idx}>{text}</p>
                  ))}
                </div>

                {milestones.length > 0 && (
                  <div className="story-milestones" aria-label="Career milestones">
                    {milestones.map((m, idx) => (
                      <div key={idx} className="story-milestone-card">
                        <span className="milestone-year">{m.year}</span>
                        <span className="milestone-title">{m.title}</span>
                        <span className="milestone-sub">{m.sub}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="story-actions">
                  {onOpenQuote ? (
                    <button
                      type="button"
                      className="studio-btn-primary"
                      onClick={() => void scrollToElementById('section-Services', 16)}
                    >
                      {story.storyCtaServices || 'Explore Services & Rates ↓'}
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="studio-btn-primary"
                      onClick={() => void scrollToElementById('section-Luxury', 16)}
                    >
                      {t('hero.ctaWork') || 'Explore Selected Work ↓'}
                    </button>
                  )}
                  <button
                    type="button"
                    className="studio-btn-cream-outline"
                    onClick={() => onProfileModeChange('cv')}
                  >
                    {story.storyCtaCv || 'Read Full Profile & CV →'}
                  </button>
                </div>
              </div>

              {/* Right Visual Column: Die-Cut Vermilion Photo + SGN->YUL Boarding Pass */}
              <div className="story-visual-col">
                <figure
                  className="diecut-photo-frame"
                  data-impeccable-ignore="hard-offset-shadow"
                >
                  <div className="diecut-photo-inner">
                    <img
                      src="/Media/posters/studio-bts-lxr-montreal.jpg"
                      alt="LXRandCo Montréal luxury fashion studio shoot — Dior & Prada editorial by Ba Chanh Truc Le"
                      width={1080}
                      height={810}
                      loading="lazy"
                      decoding="async"
                      className="diecut-photo-img"
                    />
                    <span className="diecut-photo-badge">
                      {story.photoStickerCaption || 'ON-SET · LXR MONTRÉAL STUDIO'}
                    </span>
                  </div>
                </figure>

                <div className="boarding-pass-card" aria-label="Saigon to Montréal journey">
                  <div className="boarding-pass-top">
                    <span>{bp.label || 'JOURNEY & STUDIO PASS'}</span>
                    <span>2017 — 2026</span>
                  </div>

                  <div className="boarding-pass-route">
                    <div className="bp-airport">
                      <span className="bp-code">{bp.fromCode || 'SGN'}</span>
                      <span className="bp-sub">{bp.fromSub || 'SAIGON · AGE 25'}</span>
                    </div>

                    <div className="bp-flight-line" aria-hidden="true">
                      <span>—</span>
                      <span>✈</span>
                      <span>—</span>
                    </div>

                    <div className="bp-airport align-right">
                      <span className="bp-code">{bp.toCode || 'YUL'}</span>
                      <span className="bp-sub">{bp.toSub || 'MONTRÉAL · ~10 YRS'}</span>
                    </div>
                  </div>

                  <div className="boarding-pass-footer">
                    <span>{bp.coords || '10.8231° N → 45.5017° N'}</span>
                    <span className="boarding-pass-stamp">
                      {bp.stamp || 'CREATIVE & AI VISUAL LEAD'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Verified 4-Metric Proof Strip */}
            {proofStats.length > 0 && (
              <div className="story-proof-bar" aria-label="Verified results">
                {proofStats.map((stat, idx) => (
                  <div key={idx} className="proof-stat-box">
                    <span className="proof-stat-val tabular-nums">{stat.value}</span>
                    <span className="proof-stat-label">{stat.label}</span>
                  </div>
                ))}
              </div>
            )}
          </>
        ) : (
          /* ============================================================
             MODE 2: FULL PROFILE & CV (PRESERVING 100% OF VERIFIED DATA)
             ============================================================ */
          builder && (
            <div className="builder-cv-layout">
              <div className="builder-hero-grid">
                <div>
                  <h2 className="builder-headline">{builder.headline}</h2>
                  <p className="builder-lead">{builder.lead}</p>

                  <div className="builder-honesty-note">
                    <strong>{builder.approachLabel}</strong>
                    <p>{builder.approachText}</p>
                  </div>

                  <div className="builder-hero-actions">
                    <button
                      type="button"
                      className="studio-btn-dark"
                      onClick={() => onProfileModeChange('agency')}
                    >
                      {t('about.modes.ctaSwitchAgency')}
                    </button>
                    {onOpenQuote && (
                      <button
                        type="button"
                        className="studio-btn-primary"
                        onClick={() => onOpenQuote('section-Pricing & Services', 16)}
                      >
                        {t('about.modes.ctaViewQuote')}
                      </button>
                    )}
                    <a
                      href={LINKEDIN_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="studio-btn-cream-outline"
                    >
                      {builder.linkedinLabel}
                    </a>
                    <a
                      href={GITHUB_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="studio-btn-cream-outline"
                    >
                      {builder.githubLabel}
                    </a>
                  </div>
                </div>

                <div className="builder-metrics-col">
                  {(builder.metrics || []).map(
                    (metric: { value: string; label: string; sub: string }, idx: number) => (
                      <div key={idx} className="builder-metric-card">
                        <span className="builder-metric-value tabular-nums">{metric.value}</span>
                        <span className="builder-metric-label">{metric.label}</span>
                        <span className="builder-metric-sub">{metric.sub}</span>
                      </div>
                    )
                  )}
                </div>
              </div>

              {/* Flagship Architecture Spotlights */}
              <div className="builder-flagship-stack">
                {builder.growthSpotlight && (
                  <article className="builder-flagship-card">
                    <header>
                      <div className="builder-flagship-title-wrap">
                        <span className="builder-flagship-badge">
                          {builder.growthSpotlight.badge}
                        </span>
                        <h3>{builder.growthSpotlight.title}</h3>
                        <span className="builder-flagship-period">
                          {builder.growthSpotlight.period}
                        </span>
                      </div>
                      <p className="builder-flagship-summary">
                        {builder.growthSpotlight.summary}
                      </p>
                    </header>

                    <div className="builder-arch-grid">
                      {(builder.growthSpotlight.cards || []).map(
                        (card: { tag: string; title: string; desc: string }, idx: number) => (
                          <article key={idx} className="builder-arch-card">
                            <span className="builder-arch-tag">{card.tag}</span>
                            <h4>{card.title}</h4>
                            <p>{card.desc}</p>
                          </article>
                        )
                      )}
                    </div>

                    <footer>
                      <div className="builder-flagship-actions">
                        <a
                          href={PATISSERIE_LIVE_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="agency-btn-primary"
                        >
                          {builder.growthSpotlight.ctaLive}
                        </a>
                        {builder.growthSpotlight.ctaFigma && (
                          <a
                            href={PATISSERIE_FIGMA_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="agency-btn-secondary"
                          >
                            {builder.growthSpotlight.ctaFigma}
                          </a>
                        )}
                        {builder.growthSpotlight.ctaMaps && (
                          <a
                            href={PATISSERIE_MAPS_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="agency-btn-secondary"
                          >
                            {builder.growthSpotlight.ctaMaps}
                          </a>
                        )}
                        {builder.growthSpotlight.ctaIg && (
                          <a
                            href={PATISSERIE_IG_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="agency-btn-secondary"
                          >
                            {builder.growthSpotlight.ctaIg}
                          </a>
                        )}
                        <a
                          href={PATISSERIE_QR_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="agency-btn-secondary"
                        >
                          {builder.growthSpotlight.ctaQr}
                        </a>
                        <a
                          href={PATISSERIE_REPO_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="agency-btn-secondary"
                        >
                          {builder.growthSpotlight.ctaRepo}
                        </a>
                      </div>
                      <p className="builder-demo-hint">{builder.growthSpotlight.demoHint}</p>
                    </footer>
                  </article>
                )}

                {builder.tymScreenSpotlight && (
                  <article className="builder-flagship-card">
                    <header>
                      <div className="builder-flagship-title-wrap">
                        <span className="builder-flagship-badge">
                          {builder.tymScreenSpotlight.badge}
                        </span>
                        <h3>{builder.tymScreenSpotlight.title}</h3>
                        <span className="builder-flagship-period">
                          {builder.tymScreenSpotlight.period}
                        </span>
                      </div>
                      <p className="builder-flagship-summary">
                        {builder.tymScreenSpotlight.summary}
                      </p>
                    </header>

                    <div className="builder-arch-grid">
                      {(builder.tymScreenSpotlight.cards || []).map(
                        (card: { tag: string; title: string; desc: string }, idx: number) => (
                          <article key={idx} className="builder-arch-card">
                            <span className="builder-arch-tag">{card.tag}</span>
                            <h4>{card.title}</h4>
                            <p>{card.desc}</p>
                          </article>
                        )
                      )}
                    </div>

                    <footer>
                      <div className="builder-flagship-actions">
                        <a
                          href={TYM_SCREEN_LIVE_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="agency-btn-primary"
                        >
                          {builder.tymScreenSpotlight.ctaLive}
                        </a>
                        <a
                          href={TYM_SCREEN_REPO_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="agency-btn-secondary"
                        >
                          {builder.tymScreenSpotlight.ctaRepo}
                        </a>
                      </div>
                      <p className="builder-demo-hint">{builder.tymScreenSpotlight.demoHint}</p>
                    </footer>
                  </article>
                )}

                {builder.spotlight && (
                  <article className="builder-flagship-card">
                    <header>
                      <div className="builder-flagship-title-wrap">
                        <span className="builder-flagship-badge">{builder.spotlight.badge}</span>
                        <h3>{builder.spotlight.title}</h3>
                        <span className="builder-flagship-period">{builder.spotlight.period}</span>
                      </div>
                      <p className="builder-flagship-summary">{builder.spotlight.summary}</p>
                    </header>

                    <div className="builder-arch-grid">
                      {(builder.spotlight.cards || []).map(
                        (card: { tag: string; title: string; desc: string }, idx: number) => (
                          <article key={idx} className="builder-arch-card">
                            <span className="builder-arch-tag">{card.tag}</span>
                            <h4>{card.title}</h4>
                            <p>{card.desc}</p>
                          </article>
                        )
                      )}
                    </div>

                    <footer>
                      <div className="builder-flagship-actions">
                        <a
                          href={LIVE_DEMO_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="agency-btn-primary"
                        >
                          {builder.spotlight.ctaDemo}
                        </a>
                        <a
                          href={NOTION_CASE_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="agency-btn-secondary"
                        >
                          {builder.spotlight.ctaNotion}
                        </a>
                        <a
                          href={LOOM_WALKTHROUGH_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="agency-btn-secondary"
                        >
                          {builder.spotlight.ctaLoom}
                        </a>
                      </div>
                      <p className="builder-demo-hint">{builder.spotlight.demoHint}</p>
                    </footer>
                  </article>
                )}
              </div>

              {/* 3-Column Capabilities Matrix */}
              <div>
                <h3 className="builder-section-heading">{builder.capabilitiesTitle}</h3>
                <div className="builder-cap-grid">
                  {(builder.capabilityCols || []).map(
                    (col: { badge: string; title: string; items: string[] }, idx: number) => (
                      <article key={idx} className="builder-cap-card">
                        <span className="builder-cap-badge">{col.badge}</span>
                        <h4>{col.title}</h4>
                        <ul className="builder-cap-list">
                          {col.items.map((item, i) => (
                            <li key={i}>{item}</li>
                          ))}
                        </ul>
                      </article>
                    )
                  )}
                </div>
              </div>

              {/* Experience Timeline + Contact / Education / Languages */}
              <div className="builder-dossier-grid">
                <div>
                  <h3 className="section-title">{t('about.experience')}</h3>
                  <div className="timeline">
                    {[
                      { start: '12/2019', end: t('about.present'), org: 'TYM Production', key: 't1' },
                      { start: '06/2022', end: '01/2026', org: 'Lime Griffintown & Shushu Group', key: 't2' },
                      { start: '10/2020', end: '06/2022', org: 'LXR (LXRandCo, Inc.)', key: 't3' },
                      { start: '2018', end: t('about.internDuration'), org: 'Imprimerie St Amand & Fils Ltée', key: 't4' },
                      { start: '2018', end: t('about.internDuration'), org: 'De Feuilles en Feuilles', key: 't5' },
                      { start: '08/2015', end: '03/2017', org: 'SaKos LLC · ARCHCAFÉ', key: 't6' }
                    ].map((entry) => (
                      <div key={entry.key} className="timeline-item">
                        <div className="timeline-node" aria-hidden="true" />
                        <div className="timeline-year">
                          <span>{entry.start}</span>
                          <span>{entry.end}</span>
                        </div>
                        <div className="timeline-content">
                          <h4>{entry.org}</h4>
                          <p className="role">{t(`about.timeline.${entry.key}.role`)}</p>
                          <p className="desc">{t(`about.timeline.${entry.key}.desc`)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="builder-meta-col" id="contact-section">
                  <div className="builder-meta-card">
                    <h3 className="section-title">{t('about.contact')}</h3>
                    <ul className="contact-list">
                      <li>{builder.locationValue}</li>
                      <li>
                        <a href="tel:+14389857846">+1 (438) 985-7846</a>
                        <button
                          type="button"
                          className="builder-inline-chip"
                          onClick={handleCopyPhone}
                        >
                          {copiedPhone ? t('about.copiedPhone') : 'Copy'}
                        </button>
                      </li>
                      <li>
                        <a href="mailto:lebachanhtruc@gmail.com">lebachanhtruc@gmail.com</a>
                        <button
                          type="button"
                          className="builder-inline-chip"
                          onClick={handleCopyEmail}
                        >
                          {copiedEmail ? t('about.copiedEmail') : 'Copy'}
                        </button>
                      </li>
                      <li>
                        <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
                          {builder.linkedinLabel}
                        </a>
                        <span>·</span>
                        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
                          {builder.githubLabel}
                        </a>
                      </li>
                    </ul>
                  </div>

                  <div className="builder-meta-card">
                    <h3 className="section-title">{t('about.education')}</h3>
                    <ul className="builder-edu-list">
                      {(builder.educationItems || []).map(
                        (edu: { title: string; org: string; date: string }, idx: number) => (
                          <li key={idx} className="builder-edu-item">
                            <div className="builder-edu-top">
                              <h4>{edu.title}</h4>
                              <span className="builder-edu-date">{edu.date}</span>
                            </div>
                            <p>{edu.org}</p>
                          </li>
                        )
                      )}
                    </ul>
                  </div>

                  <div className="builder-meta-card">
                    <h3 className="section-title">{t('about.languages')}</h3>
                    <ul className="hobby-list">
                      <li>{t('about.proficiencies.vi')}</li>
                      <li>{t('about.proficiencies.en')}</li>
                      <li>{t('about.proficiencies.fr')}</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )
        )}
      </div>

      {/* Native <dialog closedby="any"> 46s Showreel Modal */}
      <dialog
        ref={showreelDialogRef}
        {...({ closedby: 'any' } as any)}
        onClose={handleShowreelClose}
        aria-labelledby={showreelTitleId}
        className="quote-native-dialog showreel-dialog"
      >
        <div className="dialog-inner-box showreel-dialog-box">
          <div className="dialog-top-bar">
            <div className="showreel-header-meta">
              <h2 id={showreelTitleId} className="showreel-dialog-title">
                {t('hero.showreelTitle')}
              </h2>
              <p className="showreel-dialog-sub">{t('hero.showreelSubtitle')}</p>
            </div>
            <form method="dialog">
              <button type="submit" value="close" autoFocus className="dialog-close-btn">
                ✕ {t('hero.showreelClose')}
              </button>
            </form>
          </div>

          <div className="dialog-media-stage showreel-video-stage">
            {isShowreelOpen && (
              <video
                ref={showreelVideoRef}
                src="/Media/showreel-60s.mp4"
                poster="/Media/posters/showreel-poster.jpg"
                controls
                autoPlay
                playsInline
                preload="metadata"
                className="showreel-video"
              />
            )}
          </div>

          {showreelChapters.length > 0 && (
            <div className="showreel-chapters-bar" aria-label="Showreel chapters">
              {showreelChapters.map((chapter, idx) => (
                <button
                  key={idx}
                  type="button"
                  className="showreel-chapter-chip"
                  onClick={() => jumpToChapter(idx)}
                >
                  {chapter}
                </button>
              ))}
            </div>
          )}
        </div>
      </dialog>
    </section>
  );
}
