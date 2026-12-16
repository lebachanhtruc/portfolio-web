import { useCallback, useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../../hooks/useMotionEngine';

export type PageWipePhase = 'idle' | 'in' | 'out';

export interface PageWipeProps {
  phase: PageWipePhase;
}

export interface RunWithWipeOptions {
  /** Scroll immediately to top while the curtain covers the viewport. Defaults to true. */
  scrollTop?: boolean;
}

export interface UsePageWipeResult {
  wipePhase: PageWipePhase;
  runWithWipe: (action: () => void, options?: RunWithWipeOptions) => void;
}

const WIPE_IN_MS = 220;
const WIPE_OUT_MS = 260;

/**
 * Coordinates the monochrome route curtain wipe:
 * - Slides curtain in (220ms) -> executes navigation/state swap + instant scrollTo(0, 0) -> slides out (260ms).
 * - Under prefers-reduced-motion: reduce, executes the callback immediately with zero delay.
 */
export function usePageWipeTransition(): UsePageWipeResult {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [wipePhase, setWipePhase] = useState<PageWipePhase>('idle');

  const phaseRef = useRef<PageWipePhase>('idle');
  const timersRef = useRef<number[]>([]);
  const rafsRef = useRef<number[]>([]);

  const clearScheduled = useCallback(() => {
    for (const timerId of timersRef.current) {
      window.clearTimeout(timerId);
    }
    timersRef.current = [];

    for (const rafId of rafsRef.current) {
      window.cancelAnimationFrame(rafId);
    }
    rafsRef.current = [];
  }, []);

  const updatePhase = useCallback((next: PageWipePhase) => {
    phaseRef.current = next;
    setWipePhase(next);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      clearScheduled();
      updatePhase('idle');
    }
  }, [clearScheduled, prefersReducedMotion, updatePhase]);

  useEffect(() => {
    return () => {
      clearScheduled();
    };
  }, [clearScheduled]);

  const runWithWipe = useCallback(
    (action: () => void, options?: RunWithWipeOptions) => {
      const shouldScrollTop = options?.scrollTop !== false;

      if (prefersReducedMotion || typeof window === 'undefined') {
        clearScheduled();
        updatePhase('idle');
        action();
        if (shouldScrollTop && typeof window !== 'undefined') {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
        return;
      }

      clearScheduled();

      const beginWipeIn = () => {
        updatePhase('in');

        const inTimer = window.setTimeout(() => {
          action();
          if (shouldScrollTop) {
            window.scrollTo({ top: 0, behavior: 'auto' });
          }

          // Wait one animation frame after state/route swap so new DOM paints under the curtain.
          const outRaf = window.requestAnimationFrame(() => {
            updatePhase('out');

            const outTimer = window.setTimeout(() => {
              updatePhase('idle');
            }, WIPE_OUT_MS);
            timersRef.current.push(outTimer);
          });
          rafsRef.current.push(outRaf);
        }, WIPE_IN_MS);

        timersRef.current.push(inTimer);
      };

      // If previous curtain was exiting at -100%, reset cleanly to +100% idle for 1 frame before entering.
      if (phaseRef.current === 'out') {
        updatePhase('idle');
        const resetRaf = window.requestAnimationFrame(() => {
          beginWipeIn();
        });
        rafsRef.current.push(resetRaf);
      } else {
        beginWipeIn();
      }
    },
    [clearScheduled, prefersReducedMotion, updatePhase]
  );

  return { wipePhase, runWithWipe };
}

/**
 * Full-screen monochrome route transition curtain driven exclusively by GPU transform: translate3d.
 */
export function PageWipe({ phase }: PageWipeProps) {
  return <div className={`v3-page-wipe is-${phase}`} aria-hidden="true" />;
}

export default PageWipe;
