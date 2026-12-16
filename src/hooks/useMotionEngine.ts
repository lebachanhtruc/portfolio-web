import { useCallback, useEffect, useState } from 'react';
import type { RefObject } from 'react';

export type V3Theme = 'dark' | 'light';

export const V3_THEME_STORAGE_KEY = 'tym_v3_theme';

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';
const FINE_POINTER_QUERY = '(pointer: fine)';
const DESKTOP_PARALLAX_QUERY = '(min-width: 900px)';

const MOTION_READY_CLASS = 'v3-motion-ready';

const DARK_THEME_COLOR = '#111110';
const LIGHT_THEME_COLOR = '#f1efea';

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function readStoredTheme(): V3Theme {
  if (typeof window === 'undefined') return 'dark';
  try {
    const raw = window.localStorage.getItem(V3_THEME_STORAGE_KEY);
    if (raw === 'light' || raw === 'dark') return raw;
  } catch {
    // Private browsing or blocked storage — fall back cleanly to dark default.
  }
  return 'dark';
}

function applyThemeToDocument(theme: V3Theme): void {
  if (typeof document === 'undefined') return;
  document.documentElement.dataset.v3Theme = theme;
  const metaThemeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (metaThemeColor) {
    metaThemeColor.content = theme === 'light' ? LIGHT_THEME_COLOR : DARK_THEME_COLOR;
  }
}

/**
 * Reactive media-query hook for prefers-reduced-motion with live change listener.
 */
export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia(REDUCED_MOTION_QUERY).matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mql = window.matchMedia(REDUCED_MOTION_QUERY);
    setReduced(mql.matches);

    const handleChange = (event: MediaQueryListEvent) => {
      setReduced(event.matches);
    };

    mql.addEventListener('change', handleChange);
    return () => {
      mql.removeEventListener('change', handleChange);
    };
  }, []);

  return reduced;
}

/**
 * Passive scroll threshold hook for solidifying the fixed Swiss header once scrolled.
 */
export function useScrolledHeader(threshold = 24): boolean {
  const [isScrolled, setIsScrolled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.scrollY > threshold;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const update = () => {
      const next = window.scrollY > threshold;
      setIsScrolled((prev) => (prev === next ? prev : next));
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
    };
  }, [threshold]);

  return isScrolled;
}

/**
 * Fine-pointer micro-parallax for the sticky matte preview stage.
 * - Runs strictly on (pointer: fine) and prefers-reduced-motion: no-preference.
 * - Caches zone bounding geometry outside rAF (pointerenter + scroll/resize invalidation).
 * - Damped GPU translate3d shift (+/- maxPx), terminating rAF immediately once settled (< 0.05px).
 */
export function usePointerMicroParallax(
  zoneRef: RefObject<HTMLElement | null>,
  targetRef: RefObject<HTMLElement | null>,
  maxPx = 8
): void {
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const zone = zoneRef.current;
    const target = targetRef.current;
    if (!zone || !target || typeof window === 'undefined') return;

    const resetTransform = () => {
      target.style.transform = '';
      target.style.willChange = 'auto';
    };

    if (
      prefersReducedMotion ||
      typeof window.matchMedia !== 'function' ||
      !window.matchMedia(FINE_POINTER_QUERY).matches
    ) {
      resetTransform();
      return;
    }

    let rectLeft = 0;
    let rectTop = 0;
    let rectWidth = 1;
    let rectHeight = 1;
    let rectDirty = true;

    let currentX = 0;
    let currentY = 0;
    let targetX = 0;
    let targetY = 0;
    let rafId: number | null = null;
    let lastTs = 0;

    const refreshRect = () => {
      const rect = zone.getBoundingClientRect();
      rectLeft = rect.left;
      rectTop = rect.top;
      rectWidth = Math.max(1, rect.width);
      rectHeight = Math.max(1, rect.height);
      rectDirty = false;
    };

    const tick = (now: number) => {
      const dt = lastTs > 0 ? Math.min((now - lastTs) / 1000, 0.05) : 1 / 60;
      lastTs = now;

      const dx = targetX - currentX;
      const dy = targetY - currentY;

      if (Math.abs(dx) < 0.05 && Math.abs(dy) < 0.05) {
        currentX = targetX;
        currentY = targetY;
        target.style.transform =
          currentX === 0 && currentY === 0
            ? 'translate3d(0, 0, 0)'
            : `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
        target.style.willChange = 'auto';
        rafId = null;
        lastTs = 0;
        return;
      }

      const alpha = 1 - Math.exp(-12 * dt);
      currentX += dx * alpha;
      currentY += dy * alpha;
      target.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
      rafId = window.requestAnimationFrame(tick);
    };

    const wakeLoop = () => {
      if (rafId === null) {
        target.style.willChange = 'transform';
        lastTs = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerEnter = () => {
      refreshRect();
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType && event.pointerType !== 'mouse' && event.pointerType !== 'pen') {
        return;
      }
      if (rectDirty) {
        refreshRect();
      }
      const nx = clamp(((event.clientX - rectLeft) / rectWidth) * 2 - 1, -1, 1);
      const ny = clamp(((event.clientY - rectTop) / rectHeight) * 2 - 1, -1, 1);
      targetX = nx * maxPx;
      targetY = ny * maxPx;
      wakeLoop();
    };

    const handlePointerLeave = () => {
      targetX = 0;
      targetY = 0;
      wakeLoop();
    };

    const markRectDirty = () => {
      rectDirty = true;
    };

    zone.addEventListener('pointerenter', handlePointerEnter, { passive: true });
    zone.addEventListener('pointermove', handlePointerMove, { passive: true });
    zone.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    zone.addEventListener('pointercancel', handlePointerLeave, { passive: true });
    window.addEventListener('scroll', markRectDirty, { passive: true });
    window.addEventListener('resize', markRectDirty, { passive: true });

    return () => {
      zone.removeEventListener('pointerenter', handlePointerEnter);
      zone.removeEventListener('pointermove', handlePointerMove);
      zone.removeEventListener('pointerleave', handlePointerLeave);
      zone.removeEventListener('pointercancel', handlePointerLeave);
      window.removeEventListener('scroll', markRectDirty);
      window.removeEventListener('resize', markRectDirty);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      resetTransform();
    };
  }, [maxPx, prefersReducedMotion, targetRef, zoneRef]);
}

export interface UseV3ThemeResult {
  theme: V3Theme;
  setTheme: (next: V3Theme) => void;
  toggleTheme: () => void;
}

/**
 * Manages Monochrome Dark (#111110 default) and Lights Light (#F1EFEA) mode,
 * synced to html[data-v3-theme] and try/catch-wrapped localStorage.
 */
export function useV3Theme(): UseV3ThemeResult {
  const [theme, setThemeState] = useState<V3Theme>(() => readStoredTheme());

  useEffect(() => {
    applyThemeToDocument(theme);
  }, [theme]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleStorage = (event: StorageEvent) => {
      if (event.key !== V3_THEME_STORAGE_KEY) return;
      if (event.newValue === 'light' || event.newValue === 'dark') {
        setThemeState(event.newValue);
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const setTheme = useCallback((next: V3Theme) => {
    setThemeState(next);
    applyThemeToDocument(next);
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(V3_THEME_STORAGE_KEY, next);
      } catch {
        // Ignore storage write errors (e.g. private browsing).
      }
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next: V3Theme = prev === 'dark' ? 'light' : 'dark';
      applyThemeToDocument(next);
      if (typeof window !== 'undefined') {
        try {
          window.localStorage.setItem(V3_THEME_STORAGE_KEY, next);
        } catch {
          // Ignore storage write errors.
        }
      }
      return next;
    });
  }, []);

  return { theme, setTheme, toggleTheme };
}

/**
 * Adds `v3-motion-ready` on <html> only when JS has mounted AND reduced motion is off.
 * Guarantees pre-reveal CSS never hides content for no-JS, crawlers, or reduced-motion users.
 */
export function useMotionReadyFlag(): void {
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;

    if (prefersReducedMotion) {
      root.classList.remove(MOTION_READY_CLASS);
      return;
    }

    root.classList.add(MOTION_READY_CLASS);
    return () => {
      root.classList.remove(MOTION_READY_CLASS);
    };
  }, [prefersReducedMotion]);
}

export interface UseScrollRevealOptions {
  threshold?: number;
  rootMargin?: string;
}

/**
 * One-shot IntersectionObserver scroll reveal hook.
 * Returns `true` immediately under prefers-reduced-motion, without IntersectionObserver,
 * or when the target element is already inside/above the viewport on mount.
 */
export function useScrollReveal(
  ref: RefObject<HTMLElement | null>,
  options?: UseScrollRevealOptions
): boolean {
  const prefersReducedMotion = usePrefersReducedMotion();
  const threshold = options?.threshold ?? 0.12;
  const rootMargin = options?.rootMargin ?? '0px 0px -8% 0px';

  const [isRevealed, setIsRevealed] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return true;
    }
    return false;
  });

  useEffect(() => {
    if (prefersReducedMotion || isRevealed) return;
    const el = ref.current;
    if (!el || typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      setIsRevealed(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.96) {
      setIsRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
          setIsRevealed(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
    };
  }, [isRevealed, prefersReducedMotion, ref, rootMargin, threshold]);

  return prefersReducedMotion || isRevealed;
}

/* ==========================================================================
   OPTICAL DARKROOM & SWISS PRINT FOLIO — 5 ORIGINAL GPU MOTION HOOKS
   Strictly compositor-only (transform & opacity), geometry cached outside rAF,
   zero idle rAF loops at rest, full prefers-reduced-motion parity.
   ========================================================================== */

/**
 * Beat 1 — Print Folio Reading Hairline.
 * Drives a razor-thin top scroll progress bar via `transform: scaleX(p)`.
 * Caches document scrollable span outside rAF and terminates rAF once settled (< 0.0003).
 */
export function useScrollReadingProgress(barRef: RefObject<HTMLElement | null>): void {
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const barEl = barRef.current;
    if (!barEl || typeof window === 'undefined') return;

    let maxScroll = 1;
    let curP = 0;
    let targetP = 0;
    let rafId: number | null = null;
    let lastTs = 0;
    let resizeTimer: number | null = null;

    const computeTargetP = (): number => {
      if (maxScroll <= 1) return 0;
      return clamp(window.scrollY / maxScroll, 0, 1);
    };

    const applyProgress = (p: number) => {
      barEl.style.transform = `scaleX(${p.toFixed(4)})`;
    };

    const measureDocument = (snapImmediate: boolean) => {
      const docHeight = document.documentElement.scrollHeight;
      maxScroll = Math.max(1, docHeight - window.innerHeight);
      targetP = computeTargetP();
      if (snapImmediate || prefersReducedMotion) {
        curP = targetP;
        applyProgress(curP);
        barEl.style.willChange = 'auto';
      } else {
        scheduleTick();
      }
    };

    const tick = (now: number) => {
      const dt = lastTs > 0 ? Math.min((now - lastTs) / 1000, 0.05) : 1 / 60;
      lastTs = now;

      const delta = targetP - curP;
      if (Math.abs(delta) < 0.0003) {
        curP = targetP;
        applyProgress(curP);
        barEl.style.willChange = 'auto';
        rafId = null;
        lastTs = 0;
        return;
      }

      const alpha = 1 - Math.exp(-16 * dt);
      curP += delta * alpha;
      applyProgress(curP);
      rafId = window.requestAnimationFrame(tick);
    };

    const scheduleTick = () => {
      targetP = computeTargetP();
      if (prefersReducedMotion) {
        curP = targetP;
        applyProgress(curP);
        barEl.style.willChange = 'auto';
        return;
      }
      if (Math.abs(targetP - curP) < 0.0003) {
        return;
      }
      if (rafId === null) {
        barEl.style.willChange = 'transform';
        lastTs = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const scheduleResizeMeasure = () => {
      if (resizeTimer !== null) {
        window.clearTimeout(resizeTimer);
      }
      resizeTimer = window.setTimeout(() => {
        resizeTimer = null;
        measureDocument(false);
      }, 140);
    };

    const handleLoad = () => {
      measureDocument(false);
    };

    measureDocument(true);

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(scheduleResizeMeasure);
      resizeObserver.observe(document.documentElement);
    }

    window.addEventListener('scroll', scheduleTick, { passive: true });
    window.addEventListener('resize', scheduleResizeMeasure, { passive: true });
    window.addEventListener('load', handleLoad);

    return () => {
      window.removeEventListener('scroll', scheduleTick);
      window.removeEventListener('resize', scheduleResizeMeasure);
      window.removeEventListener('load', handleLoad);
      resizeObserver?.disconnect();
      if (resizeTimer !== null) {
        window.clearTimeout(resizeTimer);
      }
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      barEl.style.transform = '';
      barEl.style.willChange = 'auto';
    };
  }, [barRef, prefersReducedMotion]);
}

/**
 * Beat 2 — Opposing Architectural Typographic Doors (`TRUC` <-> `LE`).
 * At rest (scrollY = 0) both halves anchor the Hero floor calmly.
 * As the user scrolls across [0, heroHeight * 0.9], left glides -11vw and right glides +11vw
 * while softening opacity from 1 -> 0.35. Zero idle rAF; clears completely under reduced motion.
 */
export function useTypographicApertureSplit(
  heroRef: RefObject<HTMLElement | null>,
  leftWordRef: RefObject<HTMLElement | null>,
  rightWordRef: RefObject<HTMLElement | null>
): void {
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const heroEl = heroRef.current;
    const leftEl = leftWordRef.current;
    const rightEl = rightWordRef.current;
    if (!heroEl || !leftEl || !rightEl || typeof window === 'undefined') return;

    const resetWords = () => {
      leftEl.style.transform = '';
      leftEl.style.opacity = '';
      leftEl.style.willChange = 'auto';
      rightEl.style.transform = '';
      rightEl.style.opacity = '';
      rightEl.style.willChange = 'auto';
    };

    if (prefersReducedMotion) {
      resetWords();
      return;
    }

    let scrollSpan = 1;
    let curP = 0;
    let targetP = 0;
    let rafId: number | null = null;
    let lastTs = 0;
    let resizeTimer: number | null = null;

    const applyProgress = (p: number) => {
      if (p <= 0.0003) {
        leftEl.style.transform = 'translate3d(0, 0, 0)';
        leftEl.style.opacity = '1';
        rightEl.style.transform = 'translate3d(0, 0, 0)';
        rightEl.style.opacity = '1';
        return;
      }
      const shiftVw = p * 11;
      const opacity = (1 - p * 0.65).toFixed(4);
      leftEl.style.transform = `translate3d(${(-shiftVw).toFixed(3)}vw, 0, 0)`;
      leftEl.style.opacity = opacity;
      rightEl.style.transform = `translate3d(${shiftVw.toFixed(3)}vw, 0, 0)`;
      rightEl.style.opacity = opacity;
    };

    const computeTargetP = (): number => {
      return clamp(window.scrollY / scrollSpan, 0, 1);
    };

    const tick = (now: number) => {
      const dt = lastTs > 0 ? Math.min((now - lastTs) / 1000, 0.05) : 1 / 60;
      lastTs = now;

      const delta = targetP - curP;
      if (Math.abs(delta) < 0.0003) {
        curP = targetP;
        applyProgress(curP);
        leftEl.style.willChange = 'auto';
        rightEl.style.willChange = 'auto';
        rafId = null;
        lastTs = 0;
        return;
      }

      const alpha = 1 - Math.exp(-16 * dt);
      curP += delta * alpha;
      applyProgress(curP);
      rafId = window.requestAnimationFrame(tick);
    };

    const scheduleTick = () => {
      targetP = computeTargetP();
      if (Math.abs(targetP - curP) < 0.0003) {
        return;
      }
      if (rafId === null) {
        leftEl.style.willChange = 'transform, opacity';
        rightEl.style.willChange = 'transform, opacity';
        lastTs = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const measureGeometry = (snapImmediate: boolean) => {
      const heroHeight = Math.max(1, heroEl.offsetHeight);
      scrollSpan = Math.max(1, heroHeight * 0.9);
      targetP = computeTargetP();

      if (snapImmediate) {
        curP = targetP;
        applyProgress(curP);
        leftEl.style.willChange = 'auto';
        rightEl.style.willChange = 'auto';
      } else {
        scheduleTick();
      }
    };

    const handleResize = () => {
      if (resizeTimer !== null) {
        window.clearTimeout(resizeTimer);
      }
      resizeTimer = window.setTimeout(() => {
        resizeTimer = null;
        measureGeometry(false);
      }, 140);
    };

    const handleLoad = () => {
      measureGeometry(false);
    };

    let cancelled = false;
    measureGeometry(true);

    if (typeof document !== 'undefined' && document.fonts?.ready) {
      void document.fonts.ready.then(() => {
        if (!cancelled) {
          measureGeometry(false);
        }
      });
    }

    window.addEventListener('scroll', scheduleTick, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('load', handleLoad);

    return () => {
      cancelled = true;
      window.removeEventListener('scroll', scheduleTick);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('load', handleLoad);
      if (resizeTimer !== null) {
        window.clearTimeout(resizeTimer);
      }
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      resetWords();
    };
  }, [heroRef, leftWordRef, prefersReducedMotion, rightWordRef]);
}

/**
 * Beat 3 — Medium-Format Optical Shutter Aperture Gate.
 * Uses two GPU-composited matte background blades (`scaleX: 0.20 -> 0`) instead of expensive
 * full-screen `clip-path`, pulling back the cinema media (`scale3d: 1.14 -> 1.0`) and fading
 * 4-corner viewfinder crop marks (`opacity: 1 -> 0`) as the stage enters the viewport.
 */
export function useOpticalShutterGate(
  sectionRef: RefObject<HTMLElement | null>,
  leftBladeRef: RefObject<HTMLElement | null>,
  rightBladeRef: RefObject<HTMLElement | null>,
  mediaRef: RefObject<HTMLElement | null>,
  marksRef: RefObject<HTMLElement | null>
): void {
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const leftBladeEl = leftBladeRef.current;
    const rightBladeEl = rightBladeRef.current;
    const mediaEl = mediaRef.current;
    const marksEl = marksRef.current;

    if (!sectionEl || !leftBladeEl || !rightBladeEl || !mediaEl || typeof window === 'undefined') {
      return;
    }

    const setOpenState = () => {
      leftBladeEl.style.transform = 'scaleX(0)';
      leftBladeEl.style.willChange = 'auto';
      rightBladeEl.style.transform = 'scaleX(0)';
      rightBladeEl.style.willChange = 'auto';
      mediaEl.style.transform = 'scale3d(1, 1, 1)';
      mediaEl.style.willChange = 'auto';
      if (marksEl) {
        marksEl.style.opacity = '0';
        marksEl.style.willChange = 'auto';
      }
    };

    const clearStyles = () => {
      leftBladeEl.style.transform = '';
      leftBladeEl.style.willChange = 'auto';
      rightBladeEl.style.transform = '';
      rightBladeEl.style.willChange = 'auto';
      mediaEl.style.transform = '';
      mediaEl.style.willChange = 'auto';
      if (marksEl) {
        marksEl.style.opacity = '';
        marksEl.style.willChange = 'auto';
      }
    };

    if (prefersReducedMotion) {
      setOpenState();
      return;
    }

    let sectionTop = 0;
    let viewportHeight = window.innerHeight || 1;
    let curP = 0;
    let targetP = 0;
    let rafId: number | null = null;
    let lastTs = 0;
    let resizeTimer: number | null = null;

    const applyProgress = (p: number) => {
      const bladeScale = 0.2 * (1 - p);
      const mediaScale = 1.14 - p * 0.14;
      const marksOpacity = 1 - p;

      leftBladeEl.style.transform = `scaleX(${bladeScale.toFixed(4)})`;
      rightBladeEl.style.transform = `scaleX(${bladeScale.toFixed(4)})`;
      mediaEl.style.transform = `scale3d(${mediaScale.toFixed(4)}, ${mediaScale.toFixed(4)}, 1)`;
      if (marksEl) {
        marksEl.style.opacity = marksOpacity.toFixed(4);
      }
    };

    const computeTargetP = (): number => {
      const startScroll = sectionTop - viewportHeight * 0.95;
      const endScroll = sectionTop - viewportHeight * 0.18;
      const span = Math.max(1, endScroll - startScroll);
      return clamp((window.scrollY - startScroll) / span, 0, 1);
    };

    const setActiveWillChange = (active: boolean) => {
      leftBladeEl.style.willChange = active ? 'transform' : 'auto';
      rightBladeEl.style.willChange = active ? 'transform' : 'auto';
      mediaEl.style.willChange = active ? 'transform' : 'auto';
      if (marksEl) {
        marksEl.style.willChange = active ? 'opacity' : 'auto';
      }
    };

    const tick = (now: number) => {
      const dt = lastTs > 0 ? Math.min((now - lastTs) / 1000, 0.05) : 1 / 60;
      lastTs = now;

      const delta = targetP - curP;
      if (Math.abs(delta) < 0.0003) {
        curP = targetP;
        applyProgress(curP);
        setActiveWillChange(false);
        rafId = null;
        lastTs = 0;
        return;
      }

      const alpha = 1 - Math.exp(-15 * dt);
      curP += delta * alpha;
      applyProgress(curP);
      rafId = window.requestAnimationFrame(tick);
    };

    const scheduleTick = () => {
      targetP = computeTargetP();
      if (Math.abs(targetP - curP) < 0.0003) {
        return;
      }
      if (rafId === null) {
        setActiveWillChange(true);
        lastTs = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const measureGeometry = (snapImmediate: boolean) => {
      const rect = sectionEl.getBoundingClientRect();
      sectionTop = rect.top + window.scrollY;
      viewportHeight = Math.max(1, window.innerHeight);
      targetP = computeTargetP();

      if (snapImmediate) {
        curP = targetP;
        applyProgress(curP);
        setActiveWillChange(false);
      } else {
        scheduleTick();
      }
    };

    const handleResize = () => {
      if (resizeTimer !== null) {
        window.clearTimeout(resizeTimer);
      }
      resizeTimer = window.setTimeout(() => {
        resizeTimer = null;
        measureGeometry(false);
      }, 140);
    };

    const handleLoad = () => {
      measureGeometry(false);
    };

    let cancelled = false;
    measureGeometry(true);

    if (typeof document !== 'undefined' && document.fonts?.ready) {
      void document.fonts.ready.then(() => {
        if (!cancelled) {
          measureGeometry(false);
        }
      });
    }

    window.addEventListener('scroll', scheduleTick, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('load', handleLoad);

    return () => {
      cancelled = true;
      window.removeEventListener('scroll', scheduleTick);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('load', handleLoad);
      if (resizeTimer !== null) {
        window.clearTimeout(resizeTimer);
      }
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      clearStyles();
    };
  }, [leftBladeRef, marksRef, mediaRef, prefersReducedMotion, rightBladeRef, sectionRef]);
}

/**
 * Beat 4 — 3D Gallery Stand Perspective Rise for the Selected Work preview frame.
 * Rises from a tactile print-proof tabletop angle (rotateX 9deg, translateY 28px, scale 0.94)
 * into a crisp upright gallery presentation (0deg, 0px, 1.0) as the stage enters viewport center.
 * Resets transform to `none` once upright so Retina subpixel sharpness stays pristine.
 */
export function useGalleryStandRise(stageRef: RefObject<HTMLElement | null>): void {
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl || typeof window === 'undefined') return;

    const resetTransform = () => {
      stageEl.style.transform = '';
      stageEl.style.willChange = 'auto';
    };

    if (prefersReducedMotion) {
      resetTransform();
      return;
    }

    let stageTop = 0;
    let viewportHeight = window.innerHeight || 1;
    let curP = 1;
    let targetP = 1;
    let rafId: number | null = null;
    let lastTs = 0;
    let resizeTimer: number | null = null;

    const applyProgress = (p: number) => {
      if (p >= 0.9997) {
        stageEl.style.transform = 'none';
        return;
      }
      const rotX = (1 - p) * 9;
      const ty = (1 - p) * 28;
      const scale = 0.94 + p * 0.06;
      stageEl.style.transform = `perspective(1200px) rotateX(${rotX.toFixed(3)}deg) translate3d(0, ${ty.toFixed(2)}px, 0) scale3d(${scale.toFixed(4)}, ${scale.toFixed(4)}, 1)`;
    };

    const computeTargetP = (): number => {
      const startScroll = stageTop - viewportHeight * 0.98;
      const endScroll = stageTop - viewportHeight * 0.38;
      const span = Math.max(1, endScroll - startScroll);
      return clamp((window.scrollY - startScroll) / span, 0, 1);
    };

    const tick = (now: number) => {
      const dt = lastTs > 0 ? Math.min((now - lastTs) / 1000, 0.05) : 1 / 60;
      lastTs = now;

      const delta = targetP - curP;
      if (Math.abs(delta) < 0.0003) {
        curP = targetP;
        applyProgress(curP);
        stageEl.style.willChange = 'auto';
        rafId = null;
        lastTs = 0;
        return;
      }

      const alpha = 1 - Math.exp(-14 * dt);
      curP += delta * alpha;
      applyProgress(curP);
      rafId = window.requestAnimationFrame(tick);
    };

    const scheduleTick = () => {
      targetP = computeTargetP();
      if (Math.abs(targetP - curP) < 0.0003) {
        return;
      }
      if (rafId === null) {
        stageEl.style.willChange = 'transform';
        lastTs = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const measureGeometry = (snapImmediate: boolean) => {
      // Temporarily read un-tilted layout anchor relative to viewport without breaking layout
      const prevTransform = stageEl.style.transform;
      stageEl.style.transform = 'none';
      const rect = stageEl.getBoundingClientRect();
      stageTop = rect.top + window.scrollY;
      viewportHeight = Math.max(1, window.innerHeight);
      stageEl.style.transform = prevTransform;

      targetP = computeTargetP();
      if (snapImmediate) {
        curP = targetP;
        applyProgress(curP);
        stageEl.style.willChange = 'auto';
      } else {
        scheduleTick();
      }
    };

    const handleResize = () => {
      if (resizeTimer !== null) {
        window.clearTimeout(resizeTimer);
      }
      resizeTimer = window.setTimeout(() => {
        resizeTimer = null;
        measureGeometry(false);
      }, 140);
    };

    const handleLoad = () => {
      measureGeometry(false);
    };

    let cancelled = false;
    measureGeometry(true);

    if (typeof document !== 'undefined' && document.fonts?.ready) {
      void document.fonts.ready.then(() => {
        if (!cancelled) {
          measureGeometry(false);
        }
      });
    }

    window.addEventListener('scroll', scheduleTick, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('load', handleLoad);

    return () => {
      cancelled = true;
      window.removeEventListener('scroll', scheduleTick);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('load', handleLoad);
      if (resizeTimer !== null) {
        window.clearTimeout(resizeTimer);
      }
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      resetTransform();
    };
  }, [prefersReducedMotion, stageRef]);
}

/**
 * Beat 5 — Editorial Print Counter-Parallax on Profile.
 * - Portrait image glides inside its 4:5 matte frame: scale3d(1.14, 1.14, 1) + Y (-6% -> +6%).
 * - Typography column drifts gently counter to scroll (+18px -> -18px).
 * - Desktop (>= 900px) + non-reduced-motion only; clears completely on < 900px and reduced motion.
 */
export function useCounterParallax(
  sectionRef: RefObject<HTMLElement | null>,
  textColRef: RefObject<HTMLElement | null>,
  frameRef: RefObject<HTMLElement | null>,
  portraitImgRef: RefObject<HTMLElement | null>
): void {
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const textColEl = textColRef.current;
    const frameEl = frameRef.current;
    const portraitImgEl = portraitImgRef.current;

    if (!sectionEl || !textColEl || !frameEl || !portraitImgEl || typeof window === 'undefined') {
      return;
    }

    const resetStyles = () => {
      textColEl.style.transform = '';
      textColEl.style.willChange = 'auto';
      portraitImgEl.style.transform = '';
      portraitImgEl.style.willChange = 'auto';
    };

    if (prefersReducedMotion || typeof window.matchMedia !== 'function') {
      resetStyles();
      return;
    }

    const mql = window.matchMedia(DESKTOP_PARALLAX_QUERY);
    let isDesktop = mql.matches;

    let rangeStart = 0;
    let rangeSpan = 1;
    let curP = 0.5;
    let targetP = 0.5;
    let rafId: number | null = null;
    let lastTs = 0;
    let resizeTimer: number | null = null;

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      lastTs = 0;
    };

    const applyProgress = (p: number) => {
      const yImg = -6 + p * 12;
      const yText = 18 - p * 36;
      portraitImgEl.style.transform = `scale3d(1.14, 1.14, 1) translate3d(0, ${yImg.toFixed(3)}%, 0)`;
      textColEl.style.transform = `translate3d(0, ${yText.toFixed(2)}px, 0)`;
    };

    const computeTargetP = (): number => {
      return clamp((window.scrollY - rangeStart) / rangeSpan, 0, 1);
    };

    const tick = (now: number) => {
      const dt = lastTs > 0 ? Math.min((now - lastTs) / 1000, 0.05) : 1 / 60;
      lastTs = now;

      const delta = targetP - curP;
      if (Math.abs(delta) < 0.0004) {
        curP = targetP;
        applyProgress(curP);
        portraitImgEl.style.willChange = 'auto';
        textColEl.style.willChange = 'auto';
        rafId = null;
        lastTs = 0;
        return;
      }

      const alpha = 1 - Math.exp(-14 * dt);
      curP += delta * alpha;
      applyProgress(curP);
      rafId = window.requestAnimationFrame(tick);
    };

    const scheduleTick = () => {
      if (!isDesktop) return;
      targetP = computeTargetP();
      if (Math.abs(targetP - curP) < 0.0004) {
        return;
      }
      if (rafId === null) {
        portraitImgEl.style.willChange = 'transform';
        textColEl.style.willChange = 'transform';
        lastTs = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const measureGeometry = (snapImmediate: boolean) => {
      if (!isDesktop) {
        stopLoop();
        resetStyles();
        return;
      }

      const sectionRect = sectionEl.getBoundingClientRect();
      const frameRect = frameEl.getBoundingClientRect();
      const scrollY = window.scrollY;
      const vh = Math.max(1, window.innerHeight);

      const topEdge = Math.min(sectionRect.top + scrollY, frameRect.top + scrollY);
      const bottomEdge = Math.max(
        sectionRect.bottom + scrollY,
        frameRect.bottom + scrollY
      );

      rangeStart = topEdge - vh;
      rangeSpan = Math.max(1, bottomEdge - topEdge + vh);
      targetP = computeTargetP();

      if (snapImmediate) {
        stopLoop();
        curP = targetP;
        applyProgress(curP);
        portraitImgEl.style.willChange = 'auto';
        textColEl.style.willChange = 'auto';
      } else {
        scheduleTick();
      }
    };

    const handleResize = () => {
      if (resizeTimer !== null) {
        window.clearTimeout(resizeTimer);
      }
      resizeTimer = window.setTimeout(() => {
        resizeTimer = null;
        isDesktop = mql.matches;
        measureGeometry(true);
      }, 140);
    };

    const handleMediaChange = (event: MediaQueryListEvent) => {
      isDesktop = event.matches;
      measureGeometry(true);
    };

    const handleLoad = () => {
      measureGeometry(false);
    };

    let cancelled = false;
    measureGeometry(true);

    if (typeof document !== 'undefined' && document.fonts?.ready) {
      void document.fonts.ready.then(() => {
        if (!cancelled) {
          measureGeometry(false);
        }
      });
    }

    window.addEventListener('scroll', scheduleTick, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('load', handleLoad);
    mql.addEventListener('change', handleMediaChange);

    return () => {
      cancelled = true;
      window.removeEventListener('scroll', scheduleTick);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('load', handleLoad);
      mql.removeEventListener('change', handleMediaChange);
      if (resizeTimer !== null) {
        window.clearTimeout(resizeTimer);
      }
      stopLoop();
      resetStyles();
    };
  }, [frameRef, portraitImgRef, prefersReducedMotion, sectionRef, textColRef]);
}
