import { useCallback, useEffect, useId, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import type { LocalizedString } from '../../data/v3Projects';
import type { V3Lang } from '../../locales/v3Copy';
import { encodeMediaPath } from '../../utils/media';

/**
 * Configuration contract for the 60-120fps Tactile Raking-Light Scrub Showcase ([G063]).
 * Encapsulates dual-mode progressive frame decoding, cached scroll geometry (zero reflow
 * inside requestAnimationFrame), horizontal pointer/touch scrubbing with vertical pan-y
 * preservation, native accessible range input keyboard control, and zero-byte sequence
 * suppression under prefers-reduced-motion.
 */
export interface V3LightScrubSpec {
  frameDir: string;
  frameCount: number;
  posterSrc: string;
  width: number;
  height: number;
  eyebrow: LocalizedString;
  title: LocalizedString;
  hint: LocalizedString;
  staticToggleOn: LocalizedString;
  staticToggleOff: LocalizedString;
  sliderLabel: LocalizedString;
  phases: [LocalizedString, LocalizedString, LocalizedString];
  caption: LocalizedString;
}

export interface TactileLightScrubProps {
  spec: V3LightScrubSpec;
  language: V3Lang;
}

function clamp01(value: number): number {
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

function buildFrameUrl(frameDir: string, index1Based: number): string {
  const padded = String(index1Based).padStart(2, '0');
  return encodeMediaPath(`${frameDir}/frame-${padded}.webp`);
}

export function TactileLightScrub({ spec, language }: TactileLightScrubProps) {
  const sliderId = useId();
  const hintId = useId();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sliderRef = useRef<HTMLInputElement | null>(null);

  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [manualStatic, setManualStatic] = useState<boolean>(false);
  const [shouldLoadSequence, setShouldLoadSequence] = useState<boolean>(false);
  const [activeFrameIdx, setActiveFrameIdx] = useState<number>(0);
  const [loadedCount, setLoadedCount] = useState<number>(0);

  const isStaticMode = reducedMotion || manualStatic;

  // Mutable animation & cache state kept off React render path for 60-120fps scrubbing
  const framesRef = useRef<Array<HTMLImageElement | null>>([]);
  const drawnFrameRef = useRef<number>(-1);
  const currentPRef = useRef<number>(0);
  const targetPRef = useRef<number>(0);
  const rafRef = useRef<number | null>(null);
  const manualOverrideUntilRef = useRef<number>(0);
  const isDraggingRef = useRef<boolean>(false);
  const dragStartXRef = useRef<number>(0);
  const dragStartPRef = useRef<number>(0);
  const isIntersectingRef = useRef<boolean>(false);
  const geometryRef = useRef<{ topDoc: number; height: number; vh: number }>({
    topDoc: 0,
    height: 1,
    vh: 800
  });

  // Sync CSS custom properties on native <input type="range"> per Modern Web Guidance
  const syncSliderCssVars = useCallback(
    (frameIdx: number) => {
      const el = sliderRef.current;
      if (!el) return;
      const maxIdx = Math.max(1, spec.frameCount - 1);
      el.style.setProperty('--attr-min', '0');
      el.style.setProperty('--attr-max', String(maxIdx));
      el.style.setProperty('--control-value', String(frameIdx));
    },
    [spec.frameCount]
  );

  // Draw a specific loaded frame onto the opaque 2D canvas with Retina DPR cap
  const drawFrame = useCallback(
    (desiredIdx: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const frames = framesRef.current;
      if (!frames.length) return;

      // Resolve nearest already-decoded frame so partial progressive loads never flash blank
      let resolvedIdx = desiredIdx;
      if (!frames[resolvedIdx]) {
        let bestDist = Infinity;
        let fallback = -1;
        for (let i = 0; i < frames.length; i += 1) {
          if (frames[i]) {
            const dist = Math.abs(i - desiredIdx);
            if (dist < bestDist) {
              bestDist = dist;
              fallback = i;
            }
          }
        }
        if (fallback === -1) return;
        resolvedIdx = fallback;
      }

      const img = frames[resolvedIdx];
      if (!img) return;

      const cssW = canvas.clientWidth || spec.width;
      const dprCap = cssW >= 1200 ? 1.25 : 1.5;
      const dpr = Math.min(typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1, dprCap);
      const targetW = Math.max(1, Math.round(cssW * dpr));
      const targetH = Math.max(1, Math.round((cssW * spec.height * dpr) / spec.width));

      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
        drawnFrameRef.current = -1;
      }

      if (drawnFrameRef.current === resolvedIdx) return;

      const ctx = canvas.getContext('2d', { alpha: false });
      if (!ctx) return;
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'medium';
      ctx.drawImage(img, 0, 0, targetW, targetH);
      drawnFrameRef.current = resolvedIdx;
    },
    [spec.height, spec.width]
  );

  // Event-driven rAF tick: terminates immediately once |targetP - p| < 0.0004 (0 idle loop)
  const scheduleTick = useCallback(() => {
    if (rafRef.current !== null) return;

    const step = () => {
      const target = targetPRef.current;
      const prev = currentPRef.current;
      const delta = target - prev;
      const next = Math.abs(delta) < 0.0004 ? target : prev + delta * 0.24;
      currentPRef.current = next;

      const maxIdx = Math.max(1, spec.frameCount - 1);
      const idx = Math.min(maxIdx, Math.max(0, Math.round(next * maxIdx)));
      drawFrame(idx);
      syncSliderCssVars(idx);
      setActiveFrameIdx((prevIdx) => (prevIdx === idx ? prevIdx : idx));

      if (Math.abs(target - next) >= 0.0004) {
        rafRef.current = window.requestAnimationFrame(step);
      } else {
        rafRef.current = null;
      }
    };

    rafRef.current = window.requestAnimationFrame(step);
  }, [drawFrame, spec.frameCount, syncSliderCssVars]);

  // Listen to OS prefers-reduced-motion live changes
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Gate 48-frame network preloading until user scrolls within 600px (prevents eager initial load P1)
  useEffect(() => {
    if (isStaticMode || shouldLoadSequence || typeof window === 'undefined') return undefined;
    const stageEl = stageRef.current;
    if (!stageEl || typeof IntersectionObserver === 'undefined') {
      setShouldLoadSequence(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadSequence(true);
          observer.disconnect();
        }
      },
      { rootMargin: '600px 0px 600px 0px', threshold: 0.01 }
    );

    observer.observe(stageEl);
    return () => observer.disconnect();
  }, [isStaticMode, shouldLoadSequence]);

  // Progressive 2-wave frame loader (Wave 1: 8 anchor keyframes; Wave 2: remaining 40 frames)
  // Fetches 0 sequence frames when in static / reduced-motion mode or far above viewport
  useEffect(() => {
    if (isStaticMode || !shouldLoadSequence) {
      if (isStaticMode && rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      return undefined;
    }

    let cancelled = false;
    const total = spec.frameCount;
    const slots: Array<HTMLImageElement | null> = new Array(total).fill(null);
    framesRef.current = slots;
    drawnFrameRef.current = -1;

    const loadOne = (idx0: number): Promise<void> =>
      new Promise((resolve) => {
        const img = new Image();
        img.decoding = 'async';
        img.src = buildFrameUrl(spec.frameDir, idx0 + 1);
        const finalize = (ok: boolean) => {
          if (!cancelled && ok) {
            slots[idx0] = img;
            setLoadedCount((c) => c + 1);
            if (idx0 === 0 || Math.abs(idx0 - Math.round(currentPRef.current * (total - 1))) <= 3) {
              drawFrame(Math.round(currentPRef.current * (total - 1)));
            }
          }
          resolve();
        };
        img.onload = () => finalize(true);
        img.onerror = () => finalize(false);
      });

    const wave1Indices: number[] = [];
    const wave2Indices: number[] = [];
    const stepStride = Math.max(1, Math.floor(total / 8));
    for (let i = 0; i < total; i += 1) {
      if (i === 0 || i === total - 1 || i % stepStride === 0) {
        wave1Indices.push(i);
      } else {
        wave2Indices.push(i);
      }
    }

    (async () => {
      await Promise.all(wave1Indices.map(loadOne));
      if (cancelled) return;
      // Load remaining frames in gentle batches of 8 so network bandwidth stays unblocked
      for (let offset = 0; offset < wave2Indices.length; offset += 8) {
        if (cancelled) return;
        await Promise.all(wave2Indices.slice(offset, offset + 8).map(loadOne));
      }
    })();

    return () => {
      cancelled = true;
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [drawFrame, isStaticMode, shouldLoadSequence, spec.frameCount, spec.frameDir]);

  // Cached layout geometry + IntersectionObserver-gated passive scroll listener (zero scroll-jacking)
  useEffect(() => {
    if (isStaticMode || typeof window === 'undefined') return undefined;
    const stageEl = stageRef.current;
    if (!stageEl) return undefined;

    const measureGeometry = () => {
      const rect = stageEl.getBoundingClientRect();
      geometryRef.current = {
        topDoc: rect.top + window.scrollY,
        height: Math.max(1, rect.height),
        vh: Math.max(1, window.innerHeight)
      };
      drawnFrameRef.current = -1;
      drawFrame(Math.round(currentPRef.current * Math.max(1, spec.frameCount - 1)));
    };

    const computeScrollProgress = () => {
      if (!isIntersectingRef.current || isDraggingRef.current) return;
      if (performance.now() < manualOverrideUntilRef.current) return;

      const { topDoc, height, vh } = geometryRef.current;
      const scrollY = window.scrollY;
      // Map progress 0..1 smoothly as element travels from entering lower viewport to leaving upper third
      const startScroll = topDoc - vh * 0.82;
      const endScroll = topDoc + height * 0.55 - vh * 0.22;
      const span = Math.max(120, endScroll - startScroll);
      targetPRef.current = clamp01((scrollY - startScroll) / span);
      scheduleTick();
    };

    measureGeometry();

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          isIntersectingRef.current = entry.isIntersecting;
          if (entry.isIntersecting) {
            measureGeometry();
            computeScrollProgress();
          }
        }
      },
      { rootMargin: '120px 0px 120px 0px', threshold: 0.01 }
    );
    io.observe(stageEl);

    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            measureGeometry();
          })
        : null;
    ro?.observe(stageEl);

    window.addEventListener('scroll', computeScrollProgress, { passive: true });
    window.addEventListener('resize', measureGeometry, { passive: true });

    return () => {
      io.disconnect();
      ro?.disconnect();
      window.removeEventListener('scroll', computeScrollProgress);
      window.removeEventListener('resize', measureGeometry);
    };
  }, [drawFrame, isStaticMode, scheduleTick, spec.frameCount]);

  useEffect(() => {
    syncSliderCssVars(activeFrameIdx);
  }, [activeFrameIdx, syncSliderCssVars]);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (isStaticMode) return;
    setShouldLoadSequence(true);
    isDraggingRef.current = true;
    dragStartXRef.current = event.clientX;
    dragStartPRef.current = targetPRef.current;
    manualOverrideUntilRef.current = performance.now() + 3200;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || isStaticMode) return;
    const width = Math.max(180, event.currentTarget.clientWidth);
    const deltaP = (event.clientX - dragStartXRef.current) / (width * 0.78);
    targetPRef.current = clamp01(dragStartPRef.current + deltaP);
    manualOverrideUntilRef.current = performance.now() + 3200;
    scheduleTick();
  };

  const handlePointerEnd = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const maxFrameIdx = Math.max(1, spec.frameCount - 1);
  const progressPct = Math.round((activeFrameIdx / maxFrameIdx) * 100);
  const phaseIndex: 0 | 1 | 2 = progressPct < 34 ? 0 : progressPct < 68 ? 1 : 2;
  const frameCounterText = `${String(activeFrameIdx + 1).padStart(2, '0')}/${spec.frameCount}`;
  const activePhaseText = `${spec.phases[phaseIndex][language]} · ${frameCounterText}`;

  return (
    <figure className="v3-plate v3-light-scrub">
      <div className="v3-light-scrub-card">
        <div className="v3-light-scrub-head">
          <div className="v3-light-scrub-titles">
            <span className="v3-light-scrub-eyebrow">{spec.eyebrow[language]}</span>
            <h2 className="v3-light-scrub-title">{spec.title[language]}</h2>
          </div>

          <button
            type="button"
            className="v3-cinema-pause-btn v3-light-scrub-toggle"
            onClick={() => setManualStatic((prev) => !prev)}
          >
            {isStaticMode ? spec.staticToggleOff[language] : spec.staticToggleOn[language]}
          </button>
        </div>

        <div
          ref={stageRef}
          className={`v3-light-scrub-stage${isStaticMode ? ' is-static' : ''}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
        >
          {isStaticMode ? (
            <img
              src={encodeMediaPath(spec.posterSrc)}
              alt={spec.caption[language]}
              width={spec.width}
              height={spec.height}
              loading="lazy"
              decoding="async"
              className="v3-plate-img v3-light-scrub-poster"
            />
          ) : (
            <>
              <img
                src={encodeMediaPath(spec.posterSrc)}
                alt=""
                aria-hidden="true"
                width={spec.width}
                height={spec.height}
                loading="lazy"
                decoding="async"
                className={`v3-light-scrub-fallback${loadedCount > 0 ? ' is-covered' : ''}`}
              />
              <canvas
                ref={canvasRef}
                role="img"
                aria-label={`${spec.title[language]} — ${activePhaseText}`}
                className="v3-light-scrub-canvas"
              />
            </>
          )}
        </div>

        {!isStaticMode && (
          <div className="v3-light-scrub-controls">
            <div className="v3-light-scrub-meta-row">
              <label htmlFor={sliderId} className="v3-light-scrub-label">
                {spec.sliderLabel[language]}
              </label>
              <span className="v3-light-scrub-phase">{activePhaseText}</span>
            </div>

            <p id={hintId} className="v3-light-scrub-hint">
              {spec.hint[language]}
            </p>

            <input
              ref={sliderRef}
              id={sliderId}
              type="range"
              min={0}
              max={maxFrameIdx}
              step={1}
              value={activeFrameIdx}
              aria-label={spec.sliderLabel[language]}
              aria-describedby={hintId}
              aria-valuetext={`${progressPct}% — ${activePhaseText}`}
              className="v3-light-scrub-range"
              onChange={(event) => {
                setShouldLoadSequence(true);
                const idx = Number(event.target.value);
                const nextP = clamp01(idx / maxFrameIdx);
                targetPRef.current = nextP;
                manualOverrideUntilRef.current = performance.now() + 4000;
                scheduleTick();
              }}
            />
          </div>
        )}
      </div>

      <figcaption className="v3-plate-caption">{spec.caption[language]}</figcaption>
    </figure>
  );
}

export default TactileLightScrub;
