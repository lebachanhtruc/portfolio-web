import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import {
  useOpticalShutterGate,
  usePrefersReducedMotion,
  useTypographicApertureSplit
} from '../../hooks/useMotionEngine';
import { V3_COPY } from '../../locales/v3Copy';

export interface V3HeroProps {
  onOpenReel: () => void;
}

const HERO_PREVIEW_SRC = '/Media/v3/preview-01-atelier.webp';
const LOOP_VIDEO_SRC = '/Media/v3/hero-reel-loop.mp4';
const LOOP_POSTER_SRC = '/Media/v3/hero-reel-clean-poster.webp';

export function V3Hero({ onOpenReel }: V3HeroProps) {
  const { language } = useLanguage();
  const prefersReducedMotion = usePrefersReducedMotion();
  const copy = V3_COPY[language];

  const [isCinemaPaused, setIsCinemaPaused] = useState(false);
  const [hasPageLoaded, setHasPageLoaded] = useState<boolean>(() =>
    typeof document !== 'undefined' ? document.readyState === 'complete' : false
  );
  const [isStageVisible, setIsStageVisible] = useState(false);
  const [videoAttached, setVideoAttached] = useState(false);

  // Beat 2: Opposing Architectural Typographic Doors refs
  const heroRef = useRef<HTMLElement>(null);
  const leftWordRef = useRef<HTMLSpanElement>(null);
  const rightWordRef = useRef<HTMLSpanElement>(null);

  // Beat 3: Medium-Format Optical Shutter Aperture Gate refs
  const cinemaSectionRef = useRef<HTMLElement>(null);
  const shutterStageRef = useRef<HTMLDivElement>(null);
  const mediaWrapRef = useRef<HTMLDivElement>(null);
  const leftBladeRef = useRef<HTMLDivElement>(null);
  const rightBladeRef = useRef<HTMLDivElement>(null);
  const marksRef = useRef<HTMLDivElement>(null);
  const cinemaVideoRef = useRef<HTMLVideoElement>(null);

  useTypographicApertureSplit(heroRef, leftWordRef, rightWordRef);
  useOpticalShutterGate(
    cinemaSectionRef,
    leftBladeRef,
    rightBladeRef,
    mediaWrapRef,
    marksRef
  );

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

  // Observe Shutter Stage visibility to lazy-attach, auto-play in view, and auto-pause offscreen
  useEffect(() => {
    const stageEl = shutterStageRef.current;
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
      <section ref={heroRef} className="v3-hero" id="top">
        <div className="v3-hero-mid">
          <div className="v3-container">
            <div className="v3-hero-grid">
              {/* Column 1: Location & Availability */}
              <div className="v3-hero-col">
                <p className="v3-hero-lead">{copy.hero.city}</p>
                <p className="v3-hero-sub">{copy.hero.availability}</p>
              </div>

              {/* Column 2: Honest Craft H1, Discipline Line & Single Primary CTA */}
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
                      width={1600}
                      height={1000}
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

        {/* Beat 2: Architectural Opposing Typographic Doors (Calm at Rest · Parts on Scroll) */}
        <div className="v3-hero-doors" aria-hidden="true">
          <div className="v3-container v3-hero-doors-inner">
            <span ref={leftWordRef} className="v3-hero-door-left">
              TRUC
            </span>
            <span className="v3-hero-door-divider" />
            <span ref={rightWordRef} className="v3-hero-door-right">
              LE
            </span>
          </div>
        </div>
      </section>

      {/* Beat 3: Medium-Format Optical Shutter Aperture Gate (Post-Load Lazy Video) */}
      <section ref={cinemaSectionRef} className="v3-cinema-section">
        <div className="v3-container">
          <div ref={shutterStageRef} className="v3-shutter-stage">
            <div ref={mediaWrapRef} className="v3-shutter-media-wrap">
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

            <div
              ref={leftBladeRef}
              className="v3-shutter-blade v3-shutter-blade-left"
              aria-hidden="true"
            />
            <div
              ref={rightBladeRef}
              className="v3-shutter-blade v3-shutter-blade-right"
              aria-hidden="true"
            />

            <div ref={marksRef} className="v3-crop-marks" aria-hidden="true">
              <span className="v3-crop-mark v3-crop-mark-tl" />
              <span className="v3-crop-mark v3-crop-mark-tr" />
              <span className="v3-crop-mark v3-crop-mark-bl" />
              <span className="v3-crop-mark v3-crop-mark-br" />
            </div>
          </div>

          <div className="v3-cinema-bar">
            <p className="v3-cinema-caption">{copy.hero.cinemaCaption}</p>
            <div className="v3-cinema-actions">
              {!prefersReducedMotion && (
                <button
                  type="button"
                  className="v3-cinema-pause-btn"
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
