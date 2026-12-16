import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../../hooks/useMotionEngine';

export const INTRO_SPLASH_SESSION_KEY = 'tym_v3_intro_seen';

const FRAME_INTERVAL_MS = 200;
const EXIT_DURATION_MS = 420;
const MAX_PLATES = 4;

export interface IntroSplashProps {
  frames: string[];
  onDone?: () => void;
}

function isDirectUtilityEntry(): boolean {
  if (typeof window === 'undefined') return true;
  const pathname = window.location.pathname;
  if (pathname !== '/' && pathname !== '/index.html') {
    return true;
  }
  const params = new URLSearchParams(window.location.search);
  const mode = params.get('mode')?.trim().toLowerCase();
  if (mode === 'cv' || mode === 'builder' || mode === 'quote' || mode === 'services') {
    return true;
  }
  const quoteParam = params.get('q')?.trim();
  if (quoteParam && quoteParam.length > 0) {
    return true;
  }
  if (params.get('admin') === '1') {
    return true;
  }
  return false;
}

function hasSeenIntroInSession(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    return window.sessionStorage.getItem(INTRO_SPLASH_SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

function prefersReducedMotionNow(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function shouldSkipIntro(frames: string[]): boolean {
  return (
    frames.length === 0 ||
    prefersReducedMotionNow() ||
    hasSeenIntroInSession() ||
    isDirectUtilityEntry()
  );
}

/**
 * Rapid-cut monochrome editorial intro (`TRUC [16:10 plate] LE`).
 * Plays once per browser session (~800ms across 4 plates) then lifts out via GPU translate3d.
 * Skips immediately under prefers-reduced-motion, repeat session visits, or direct utility URLs.
 */
export function IntroSplash({ frames, onDone }: IntroSplashProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => !shouldSkipIntro(frames));
  const [frameIndex, setFrameIndex] = useState<number>(0);
  const [isExiting, setIsExiting] = useState<boolean>(false);

  const onDoneRef = useRef(onDone);
  const notifiedRef = useRef(false);

  useEffect(() => {
    onDoneRef.current = onDone;
  }, [onDone]);

  const notifyDoneOnce = () => {
    if (notifiedRef.current) return;
    notifiedRef.current = true;
    onDoneRef.current?.();
  };

  // Notify caller cleanly if splash was skipped on mount or aborted by reduced motion toggle.
  useEffect(() => {
    if (!visible || prefersReducedMotion) {
      if (visible && prefersReducedMotion) {
        setVisible(false);
      }
      notifyDoneOnce();
    }
  }, [prefersReducedMotion, visible]);

  useEffect(() => {
    if (!visible || prefersReducedMotion) return;

    const activeFrames = frames.slice(0, MAX_PLATES);
    if (activeFrames.length === 0) {
      setVisible(false);
      notifyDoneOnce();
      return;
    }

    try {
      window.sessionStorage.setItem(INTRO_SPLASH_SESSION_KEY, '1');
    } catch {
      // Ignore storage write errors in restricted browsing contexts.
    }

    const totalHoldMs = Math.max(FRAME_INTERVAL_MS, activeFrames.length * FRAME_INTERVAL_MS);
    const timers: number[] = [];

    for (let i = 1; i < activeFrames.length; i += 1) {
      timers.push(
        window.setTimeout(() => {
          setFrameIndex(i);
        }, i * FRAME_INTERVAL_MS)
      );
    }

    timers.push(
      window.setTimeout(() => {
        setIsExiting(true);
      }, totalHoldMs)
    );

    timers.push(
      window.setTimeout(() => {
        setVisible(false);
        notifyDoneOnce();
      }, totalHoldMs + EXIT_DURATION_MS)
    );

    return () => {
      for (const timerId of timers) {
        window.clearTimeout(timerId);
      }
    };
  }, [frames, prefersReducedMotion, visible]);

  if (!visible || prefersReducedMotion) {
    return null;
  }

  const activeFrames = frames.slice(0, MAX_PLATES);

  return (
    <div
      className={`v3-intro-splash${isExiting ? ' is-exiting' : ''}`}
      aria-hidden="true"
    >
      <div className="v3-intro-lockup">
        <span className="v3-intro-word">TRUC</span>
        <div className="v3-intro-plate">
          {activeFrames.map((src, idx) => (
            <img
              key={`${src}-${idx}`}
              src={src}
              alt=""
              decoding="async"
              loading="eager"
              className={`v3-intro-img${idx === frameIndex ? ' is-current' : ''}`}
            />
          ))}
        </div>
        <span className="v3-intro-word">LE</span>
      </div>
    </div>
  );
}

export default IntroSplash;
