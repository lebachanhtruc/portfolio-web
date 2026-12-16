import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import {
  usePrefersReducedMotion,
  useScrollExpandStage
} from '../../hooks/useMotionEngine';
import { V3_COPY } from '../../locales/v3Copy';

export interface V3HeroProps {
  onOpenReel: () => void;
}

const HERO_PREVIEW_SRC = '/Media/v3/preview-02-lxr.webp';
const LOOP_VIDEO_SRC = '/Media/v3/hero-reel-loop.mp4';
const LOOP_POSTER_SRC = '/Media/v3/hero-reel-clean-poster.webp';

export function V3Hero({ onOpenReel }: V3HeroProps) {
  const { language } = useLanguage();
  const prefersReducedMotion = usePrefersReducedMotion();
  const copy = V3_COPY[language];

  const [isMarqueePaused, setIsMarqueePaused] = useState(false);
  const [isCinemaPaused, setIsCinemaPaused] = useState(false);
  const [hasPageLoaded, setHasPageLoaded] = useState<boolean>(() =>
    typeof document !== 'undefined' ? document.readyState === 'complete' : false
  );
  const [isStageVisible, setIsStageVisible] = useState(false);
  const [videoAttached, setVideoAttached] = useState(false);

  const cinemaStageRef = useRef<HTMLDivElement>(null);
  const cinemaVideoRef = useRef<HTMLVideoElement>(null);

  useScrollExpandStage(cinemaStageRef);

  // Defer below-the-fold cinema video fetch until window load completes
  useEffect(() => {
    if (typeof window === 'undefined' || hasPageLoaded) return;
    if (document.readyState === 'complete') {
      setHasPageLoaded(true);
      return;
    }
    const onLoad = () => setHasPageLoaded(true);
    window.addEventListener('load', onLoad, { once: true });
    return () => window.removeEventListener('load', onLoad);
  }, [hasPageLoaded]);

  // Observe Cinema Stage visibility to lazy-attach, auto-play in view, and auto-pause offscreen
  useEffect(() => {
    const stageEl = cinemaStageRef.current;
    if (!stageEl || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setIsStageVisible(entry.isIntersecting);
      },
      { rootMargin: '120px 0px', threshold: 0.15 }
    );

    observer.observe(stageEl);
    return () => observer.disconnect();
  }, []);

  // Attach video source strictly after page load AND viewport intersection
  useEffect(() => {
    if (prefersReducedMotion) return;
    if (hasPageLoaded && isStageVisible && !videoAttached) {
      setVideoAttached(true);
    }
  }, [hasPageLoaded, isStageVisible, prefersReducedMotion, videoAttached]);

  // Sync playback with viewport visibility and user pause toggle
  useEffect(() => {
    const video = cinemaVideoRef.current;
    if (!video || !videoAttached || prefersReducedMotion) return;

    if (isStageVisible && !isCinemaPaused) {
      video.play().catch(() => {});
    } else if (!video.paused) {
      video.pause();
    }
  }, [isCinemaPaused, isStageVisible, prefersReducedMotion, videoAttached]);

  const toggleCinemaLoop = () => {
    if (!videoAttached) {
      setVideoAttached(true);
      setIsCinemaPaused(false);
      return;
    }
    const video = cinemaVideoRef.current;
    if (!video) return;
    if (video.paused) {
      setIsCinemaPaused(false);
      video.play().catch(() => {});
    } else {
      setIsCinemaPaused(true);
      video.pause();
    }
  };

  return (
    <>
      <section className="v3-hero" id="top">
        <div className="v3-hero-mid">
          <div className="v3-container">
            <div className="v3-hero-grid">
              {/* Column 1: Location & Availability */}
              <div className="v3-hero-col">
                <p className="v3-hero-lead">{copy.hero.city}</p>
                <p className="v3-hero-sub">{copy.hero.availability}</p>
              </div>

              {/* Column 2: Role H1, Discipline Line & Single Primary CTA */}
              <div className="v3-hero-col">
                <h1 className="v3-hero-lead">{copy.hero.h1Role}</h1>
                <p className="v3-hero-sub">{copy.hero.disciplineLine}</p>
                <button type="button" className="v3-hero-cta" onClick={onOpenReel}>
                  {copy.hero.watchReel}
                </button>
              </div>

              {/* Column 3: Quiet Discipline Index (Hidden on compact mobile) */}
              <div className="v3-hero-col v3-hero-col-hide-sm">
                <ul className="v3-hero-list">
                  {copy.hero.disciplines.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              {/* Column 4: Crisp High-Priority Static Luxury Preview Opening Reel */}
              <div className="v3-hero-preview-col">
                <button
                  type="button"
                  className="v3-hero-preview-trigger"
                  onClick={onOpenReel}
                  aria-label={copy.hero.previewAria}
                >
                  <div className="v3-hero-preview">
                    <img
                      src={HERO_PREVIEW_SRC}
                      alt=""
                      width={1440}
                      height={900}
                      decoding="async"
                      fetchPriority="high"
                      className="v3-hero-preview-media"
                    />
                  </div>
                  <div className="v3-hero-preview-caption">
                    <span className="v3-hero-preview-title">{copy.hero.previewTitle}</span>
                    <span className="v3-hero-preview-action">{copy.hero.previewDuration}</span>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Monumental Marquee with WCAG 2.2.2 Pause Control (No aria-pressed on dynamic label) */}
        <div className="v3-marquee-wrap">
          <div className="v3-marquee-bar">
            <button
              type="button"
              className="v3-marquee-pause-btn"
              onClick={() => setIsMarqueePaused((prev) => !prev)}
              aria-label={
                isMarqueePaused ? copy.hero.marqueePlayAria : copy.hero.marqueePauseAria
              }
            >
              {isMarqueePaused ? copy.hero.marqueePlay : copy.hero.marqueePause}
            </button>
          </div>

          <div
            className={`v3-marquee-track${isMarqueePaused ? ' is-paused' : ''}`}
            aria-hidden="true"
          >
            {[0, 1].map((dupIndex) => (
              <div key={dupIndex} className="v3-marquee-group">
                {[0, 1, 2].map((pairIndex) => (
                  <span
                    key={`${dupIndex}-${pairIndex}`}
                    style={{ display: 'inline-flex', alignItems: 'baseline', gap: 'inherit' }}
                  >
                    <span className="v3-marquee-item">TRUC</span>
                    <span className="v3-marquee-sep">/</span>
                    <span className="v3-marquee-item">LE</span>
                    <span className="v3-marquee-sep">·</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Scroll-Expanded 16:9 Cinema Stage (Post-Load Lazy Intersection Video) */}
      <section className="v3-cinema-section">
        <div className="v3-container">
          <div ref={cinemaStageRef} className="v3-cinema-stage">
            <button
              type="button"
              className="v3-cinema-trigger"
              onClick={onOpenReel}
              aria-label={copy.hero.cinemaOpenAria}
            >
              {prefersReducedMotion ? (
                <img
                  src={LOOP_POSTER_SRC}
                  alt=""
                  width={1280}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  className="v3-cinema-media"
                />
              ) : (
                <video
                  ref={cinemaVideoRef}
                  src={videoAttached ? LOOP_VIDEO_SRC : undefined}
                  poster={LOOP_POSTER_SRC}
                  width={1280}
                  height={720}
                  muted
                  loop
                  playsInline
                  preload="none"
                  aria-hidden="true"
                  className="v3-cinema-media"
                />
              )}
            </button>
          </div>

          <div className="v3-cinema-bar">
            <p className="v3-cinema-caption">{copy.hero.cinemaCaption}</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
              {!prefersReducedMotion && (
                <button
                  type="button"
                  className="v3-marquee-pause-btn"
                  onClick={toggleCinemaLoop}
                >
                  {isCinemaPaused ? copy.hero.cinemaPlay : copy.hero.cinemaPause}
                </button>
              )}
              <button
                type="button"
                className="v3-cinema-play-btn"
                onClick={onOpenReel}
              >
                {copy.hero.cinemaSoundCta}
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default V3Hero;
