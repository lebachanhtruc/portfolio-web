import { useCallback, useEffect, useState } from 'react';
import type { RefObject } from 'react';

export type V3Theme = 'dark' | 'light';

export const V3_THEME_STORAGE_KEY = 'tym_v3_theme';

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';
const FINE_POINTER_QUERY = '(pointer: fine)';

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

export function supportsNativeViewTimeline(): boolean {
  return (
    typeof CSS !== 'undefined' &&
    typeof CSS.supports === 'function' &&
    CSS.supports(
      '(animation-timeline: view()) and (animation-range: entry) and (animation-range: 0% 100%)'
    )
  );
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
 * Progressive-enhancement JS fallback for the scroll-expanding cinema stage.
 * - Completely skips when native CSS animation-timeline: view() is supported or reduced motion is on.
 * - Caches layout geometry strictly outside rAF (init, load, debounced resize).
 * - Updates only compositor CSS custom properties (--v3-stage-scale, --v3-stage-opacity).
 * - Terminates rAF immediately once settled (|target - current| < 0.0004).
 */
export function useScrollExpandStage(stageRef: RefObject<HTMLElement | null>): void {
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof window === 'undefined') return;

    if (prefersReducedMotion || supportsNativeViewTimeline()) {
      el.style.removeProperty('--v3-stage-scale');
      el.style.removeProperty('--v3-stage-opacity');
      el.style.willChange = 'auto';
      return;
    }

    let stageTop = 0;
    let stageHeight = 1;
    let viewportHeight = window.innerHeight || 1;

    let currentP = 0;
    let targetP = 0;
    let rafId: number | null = null;
    let lastTs = 0;
    let resizeTimer: number | null = null;

    const applyProgress = (p: number) => {
      const scale = 0.88 + p * 0.12;
      const opacity = 0.72 + p * 0.28;
      el.style.setProperty('--v3-stage-scale', scale.toFixed(4));
      el.style.setProperty('--v3-stage-opacity', opacity.toFixed(4));
    };

    const computeTargetProgress = (): number => {
      const scrollY = window.scrollY;
      // Mirrors CSS `animation-range: entry 0% cover 42%`
      const startScroll = stageTop - viewportHeight;
      const span = Math.max(1, (viewportHeight + stageHeight) * 0.42);
      return clamp((scrollY - startScroll) / span, 0, 1);
    };

    const tick = (now: number) => {
      const dt = lastTs > 0 ? Math.min((now - lastTs) / 1000, 0.05) : 1 / 60;
      lastTs = now;

      const delta = targetP - currentP;
      if (Math.abs(delta) < 0.0004) {
        currentP = targetP;
        applyProgress(currentP);
        el.style.willChange = 'auto';
        rafId = null;
        lastTs = 0;
        return;
      }

      const alpha = 1 - Math.exp(-12 * dt);
      currentP += delta * alpha;
      applyProgress(currentP);
      rafId = window.requestAnimationFrame(tick);
    };

    const scheduleTick = () => {
      targetP = computeTargetProgress();
      if (Math.abs(targetP - currentP) < 0.0004) {
        return;
      }
      if (rafId === null) {
        el.style.willChange = 'transform, opacity';
        lastTs = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const measureGeometry = (snapImmediate: boolean) => {
      const rect = el.getBoundingClientRect();
      stageTop = rect.top + window.scrollY;
      stageHeight = Math.max(1, rect.height);
      viewportHeight = Math.max(1, window.innerHeight);

      targetP = computeTargetProgress();
      if (snapImmediate) {
        currentP = targetP;
        applyProgress(currentP);
        el.style.willChange = 'auto';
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

    measureGeometry(true);

    window.addEventListener('scroll', scheduleTick, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('load', handleLoad);

    return () => {
      window.removeEventListener('scroll', scheduleTick);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('load', handleLoad);
      if (resizeTimer !== null) {
        window.clearTimeout(resizeTimer);
      }
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      el.style.removeProperty('--v3-stage-scale');
      el.style.removeProperty('--v3-stage-opacity');
      el.style.willChange = 'auto';
    };
  }, [prefersReducedMotion, stageRef]);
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
  maxPx = 10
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
