import { useEffect, useId, useRef, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const NOTION_CASE_URL =
  'https://lime-payroll-case-study.notion.site/Technical-Case-Studies-AI-Operations-Product-Portfolio-322c07b9eb0b80718cc7e5499a014d9f';
const PATISSERIE_LIVE_URL = 'https://www.patisseriedzung.ca/';
const PATISSERIE_QR_URL = 'https://www.patisseriedzung.ca/goi-bo';
const PATISSERIE_REPO_URL = 'https://github.com/lebachanhtruc/patisserie-dzung';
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
  const [copyStatusMsg, setCopyStatusMsg] = useState('');
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const showreelDialogRef = useRef<HTMLDialogElement>(null);
  const showreelVideoRef = useRef<HTMLVideoElement>(null);
  const showreelTitleId = useId();

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setPrefersReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const dialog = showreelDialogRef.current;
    if (!dialog) return;
    if (isShowreelOpen && !dialog.open) {
      setActiveChapterIdx(0);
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
    setActiveChapterIdx(chapterIndex);
    video.play().catch(() => {});
  };

  const handleShowreelTimeUpdate = () => {
    const video = showreelVideoRef.current;
    if (!video) return;
    const current = video.currentTime;
    let nextIdx = 0;
    for (let i = SHOWREEL_CHAPTER_TIMES.length - 1; i >= 0; i--) {
      if (current >= SHOWREEL_CHAPTER_TIMES[i] - 0.15) {
        nextIdx = i;
        break;
      }
    }
    setActiveChapterIdx((prev) => (prev !== nextIdx ? nextIdx : prev));
  };

  const handleCopyPhone = async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText('438-985-7846');
      setCopiedPhone(true);
      setCopyStatusMsg(t('a11y.copiedPhoneStatus'));
      window.setTimeout(() => setCopiedPhone(false), 2200);
    } catch {
      setCopyStatusMsg(t('a11y.copyFailed'));
    }
  };

  const handleCopyEmail = async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText('lebachanhtruc@gmail.com');
      setCopiedEmail(true);
      setCopyStatusMsg(t('a11y.copiedEmailStatus'));
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopyStatusMsg(t('a11y.copyFailed'));
    }
  };

  const story = (translations as any)?.story || {};
  const about = (translations as any)?.about || {};
  const builder = about.builder;
  const milestones: { year: string; title: string; sub: string }[] = Array.isArray(story.milestones)
    ? story.milestones
    : [];
  const paragraphs: string[] = Array.isArray(story.paragraphs) ? story.paragraphs : [];
  const showreelChapters = ((translations as any)?.hero?.showreelChapters || []) as string[];
  const inspectArchLabel = builder?.inspectArchLabel || 'Inspect architecture & QA details (4) ▾';

  return (
    <section
      id="about-studio"
      className="about-editorial-section surface-grid-cream"
    >
      <div className="container">
        {profileMode === 'agency' ? (
          /* ============================================================
             MODE 1: DISTILLED ORIGIN STORY (PLACED AFTER SELECTED WORK)
             ============================================================ */
          <div className="story-spread-grid">
            <div>
              <span className="cream-eyebrow">
                {story.eyebrow || 'ORIGIN STORY · SAIGON → MONTRÉAL'}
              </span>
              <p className="story-greeting">{story.greeting || 'Hi, I’m Truc Le.'}</p>
              <h2 className="story-headline">
                {story.headline || 'Left Saigon at 25. Nearly 10 years crafting in Montréal.'}
              </h2>

              <div className="story-body">
                {paragraphs.map((text, idx) => (
                  <p key={idx}>{text}</p>
                ))}
              </div>

              {milestones.length > 0 && (
                <div className="story-arc-strip" aria-label={t('a11y.careerArc')}>
                  {milestones.map((m, idx) => (
                    <div key={idx} className="story-arc-item">
                      <span className="story-arc-year tabular-nums">{m.year}</span>
                      <span className="story-arc-title">{m.title}</span>
                      <span className="story-arc-sub">{m.sub}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="story-actions">
                <button
                  type="button"
                  className="studio-btn-dark"
                  onClick={() => {
                    onProfileModeChange('cv');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                >
                  {story.storyCtaCv || 'Read Full Profile & CV →'}
                </button>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="studio-btn-cream-outline"
                >
                  {builder?.linkedinLabel || 'LinkedIn ↗'}
                </a>
              </div>
            </div>

            {/* Right Column: Clean Borderless Real Studio Photo (Zero Die-Cut / Boarding Pass Clutter) */}
            <figure className="story-photo-figure">
              <div className="story-photo-frame">
                <img
                  src="/Media/posters/studio-bts-lxr-montreal.jpg"
                  alt={t('a11y.storyPhotoAlt')}
                  width={1080}
                  height={810}
                  loading="lazy"
                  decoding="async"
                  className="story-photo-img"
                />
              </div>
              <figcaption className="story-photo-caption">
                {story.photoStickerCaption || 'On-set · LXRandCo Montréal Luxury Studio'}
              </figcaption>
            </figure>
          </div>
        ) : (
          /* ============================================================
             MODE 2: SCANNABLE FULL PROFILE & CV (PROGRESSIVE DISCLOSURE)
             ============================================================ */
          builder && (
            <div className="cv-dossier-wrap" id="cv-dossier">
              <div className="cv-top-bar">
                <span className="cream-eyebrow">{t('about.modes.badgeCv')}</span>
                <div className="cv-top-actions no-print">
                  <button
                    type="button"
                    className="studio-btn-cream-outline"
                    onClick={() => window.print()}
                  >
                    {t('a11y.printCv')}
                  </button>
                  <button
                    type="button"
                    className="studio-btn-dark"
                    onClick={() => {
                      onProfileModeChange('agency');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                  >
                    {t('about.modes.ctaSwitchAgency')}
                  </button>
                </div>
              </div>

              <div className="builder-hero-grid">
                <div>
                  <h1 className="builder-headline">{builder.headline}</h1>
                  <p className="builder-lead">{builder.lead}</p>

                  <div className="builder-honesty-note">
                    <strong>{builder.approachLabel}</strong>
                    <p>{builder.approachText}</p>
                  </div>

                  <div className="builder-hero-actions">
                    {onOpenQuote && (
                      <button
                        type="button"
                        className="studio-btn-primary"
                        onClick={() => onOpenQuote('section-Pricing & Services', 64)}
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

              {/* Flagship Architecture Spotlights (Progressive Disclosure via <details>) */}
              <div className="builder-flagship-section">
                <h2 className="builder-section-heading">
                  {builder.flagshipHeading || 'Flagship Systems & Case Spotlights'}
                </h2>
                <div className="builder-flagship-stack">
                {builder.growthSpotlight && (
                  <article className="builder-flagship-card">
                    <div className="builder-flagship-head">
                      <span className="builder-flagship-badge">{builder.growthSpotlight.badge}</span>
                      <span className="builder-flagship-period">{builder.growthSpotlight.period}</span>
                    </div>
                    <h3>{builder.growthSpotlight.title}</h3>
                    <p className="builder-flagship-summary">{builder.growthSpotlight.summary}</p>

                    <div className="builder-flagship-actions">
                      <a href={PATISSERIE_LIVE_URL} target="_blank" rel="noopener noreferrer" className="agency-btn-primary">
                        {builder.growthSpotlight.ctaLive}
                      </a>
                      {builder.growthSpotlight.ctaFigma && (
                        <a href={PATISSERIE_FIGMA_URL} target="_blank" rel="noopener noreferrer" className="agency-btn-secondary">
                          {builder.growthSpotlight.ctaFigma}
                        </a>
                      )}
                      {builder.growthSpotlight.ctaMaps && (
                        <a href={PATISSERIE_MAPS_URL} target="_blank" rel="noopener noreferrer" className="agency-btn-secondary">
                          {builder.growthSpotlight.ctaMaps}
                        </a>
                      )}
                      {builder.growthSpotlight.ctaIg && (
                        <a href={PATISSERIE_IG_URL} target="_blank" rel="noopener noreferrer" className="agency-btn-secondary">
                          {builder.growthSpotlight.ctaIg}
                        </a>
                      )}
                      <a href={PATISSERIE_QR_URL} target="_blank" rel="noopener noreferrer" className="agency-btn-secondary">
                        {builder.growthSpotlight.ctaQr}
                      </a>
                      <a href={PATISSERIE_REPO_URL} target="_blank" rel="noopener noreferrer" className="agency-btn-secondary">
                        {builder.growthSpotlight.ctaRepo}
                      </a>
                    </div>

                    <details className="cv-details-disclosure">
                      <summary className="cv-details-summary">{inspectArchLabel}</summary>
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
                      <p className="builder-demo-hint">{builder.growthSpotlight.demoHint}</p>
                    </details>
                  </article>
                )}

                {builder.tymScreenSpotlight && (
                  <article className="builder-flagship-card">
                    <div className="builder-flagship-head">
                      <span className="builder-flagship-badge">{builder.tymScreenSpotlight.badge}</span>
                      <span className="builder-flagship-period">{builder.tymScreenSpotlight.period}</span>
                    </div>
                    <h3>{builder.tymScreenSpotlight.title}</h3>
                    <p className="builder-flagship-summary">{builder.tymScreenSpotlight.summary}</p>

                    <div className="builder-flagship-actions">
                      <a href={TYM_SCREEN_LIVE_URL} target="_blank" rel="noopener noreferrer" className="agency-btn-primary">
                        {builder.tymScreenSpotlight.ctaLive}
                      </a>
                      <a href={TYM_SCREEN_REPO_URL} target="_blank" rel="noopener noreferrer" className="agency-btn-secondary">
                        {builder.tymScreenSpotlight.ctaRepo}
                      </a>
                    </div>

                    <details className="cv-details-disclosure">
                      <summary className="cv-details-summary">{inspectArchLabel}</summary>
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
                      <p className="builder-demo-hint">{builder.tymScreenSpotlight.demoHint}</p>
                    </details>
                  </article>
                )}

                {builder.spotlight && (
                  <article className="builder-flagship-card">
                    <div className="builder-flagship-head">
                      <span className="builder-flagship-badge">{builder.spotlight.badge}</span>
                      <span className="builder-flagship-period">{builder.spotlight.period}</span>
                    </div>
                    <h3>{builder.spotlight.title}</h3>
                    <p className="builder-flagship-summary">{builder.spotlight.summary}</p>

                    <div className="builder-flagship-actions">
                      <a href={NOTION_CASE_URL} target="_blank" rel="noopener noreferrer" className="agency-btn-primary">
                        {builder.spotlight.ctaNotion}
                      </a>
                    </div>

                    <details className="cv-details-disclosure">
                      <summary className="cv-details-summary">{inspectArchLabel}</summary>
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
                      <p className="builder-demo-hint">{builder.spotlight.demoHint}</p>
                    </details>
                  </article>
                )}
                </div>
              </div>

              {/* 3-Column Capabilities Matrix */}
              <div>
                <h2 className="builder-section-heading">{builder.capabilitiesTitle}</h2>
                <div className="builder-cap-grid">
                  {(builder.capabilityCols || []).map(
                    (col: { badge: string; title: string; items: string[] }, idx: number) => (
                      <article key={idx} className="builder-cap-card">
                        <span className="builder-cap-badge">{col.badge}</span>
                        <h3>{col.title}</h3>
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
                  <h2 className="section-title">{t('about.experience')}</h2>
                  <div className="timeline">
                    {[
                      { start: '12/2019', end: t('about.present'), org: 'TYM Production', key: 't1' },
                      { start: '06/2022', end: '01/2026', org: 'Lime Griffintown & Shushu Group', key: 't2' },
                      { start: '10/2020', end: '06/2022', org: 'LXR (LXRandCo, Inc.)', key: 't3' },
                      { start: '06/2019', end: '08/2019', org: 'Imprimerie St Amand & Fils Ltée', key: 't4' },
                      { start: '10/2018', end: '12/2018', org: 'De Feuilles en Feuilles', key: 't5' },
                      { start: '08/2015', end: '03/2017', org: 'SaKos LLC · ARCHCAFÉ', key: 't6' }
                    ].map((entry) => (
                      <div key={entry.key} className="timeline-item">
                        <div className="timeline-year">
                          <span>{entry.start}</span>
                          <span>{entry.end}</span>
                        </div>
                        <div className="timeline-content">
                          <h3>{entry.org}</h3>
                          <p className="role">{t(`about.timeline.${entry.key}.role`)}</p>
                          <p className="desc">{t(`about.timeline.${entry.key}.desc`)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="builder-meta-col" id="cv-contact-section">
                  <div className="builder-meta-card">
                    <h2 className="section-title">{t('about.contact')}</h2>
                    <ul className="contact-list">
                      <li>{builder.locationValue}</li>
                      <li>
                        <a href="tel:+14389857846">+1 (438) 985-7846</a>
                        <button
                          type="button"
                          className="builder-inline-chip no-print"
                          aria-label={t('a11y.copyPhoneBtn')}
                          onClick={() => void handleCopyPhone()}
                        >
                          {copiedPhone ? t('about.copiedPhone') : t('about.copyBtn')}
                        </button>
                      </li>
                      <li>
                        <a href="mailto:lebachanhtruc@gmail.com">lebachanhtruc@gmail.com</a>
                        <button
                          type="button"
                          className="builder-inline-chip no-print"
                          aria-label={t('a11y.copyEmailBtn')}
                          onClick={() => void handleCopyEmail()}
                        >
                          {copiedEmail ? t('about.copiedEmail') : t('about.copyBtn')}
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
                    <h2 className="section-title">{t('about.education')}</h2>
                    <ul className="builder-edu-list">
                      {(builder.educationItems || []).map(
                        (edu: { title: string; org: string; date: string }, idx: number) => (
                          <li key={idx} className="builder-edu-item">
                            <div className="builder-edu-top">
                              <h3>{edu.title}</h3>
                              <span className="builder-edu-date">{edu.date}</span>
                            </div>
                            <p>{edu.org}</p>
                          </li>
                        )
                      )}
                    </ul>
                  </div>

                  <div className="builder-meta-card">
                    <h2 className="section-title">{t('about.languages')}</h2>
                    <ul className="hobby-list">
                      <li>{t('about.proficiencies.vi')}</li>
                      <li>{t('about.proficiencies.en')}</li>
                      <li>{t('about.proficiencies.fr')}</li>
                    </ul>
                  </div>
                  <span className="visually-hidden" role="status" aria-live="polite">
                    {copyStatusMsg}
                  </span>
                </div>
              </div>
            </div>
          )
        )}
      </div>

      {/* Native <dialog closedby="any"> 46s Showreel Modal (Available in Both Modes) */}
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
                src="/Media/showreel-60s.mp4?v=20261230"
                poster="/Media/posters/showreel-poster.jpg"
                controls
                autoPlay={!prefersReducedMotion}
                playsInline
                preload="metadata"
                onTimeUpdate={handleShowreelTimeUpdate}
                className="showreel-video"
              />
            )}
          </div>

          {showreelChapters.length > 0 && (
            <div className="showreel-chapters-bar" aria-label={t('a11y.showreelChapters')}>
              {showreelChapters.map((chapter, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`showreel-chapter-chip ${activeChapterIdx === idx ? 'active' : ''}`}
                  aria-current={activeChapterIdx === idx ? 'true' : undefined}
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
