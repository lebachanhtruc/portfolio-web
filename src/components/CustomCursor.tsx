import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export default function CustomCursor() {
  const { t } = useLanguage();
  const cursorRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const pointerQuery = window.matchMedia('(pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateEnabled = () => setEnabled(pointerQuery.matches && !motionQuery.matches);
    updateEnabled();

    pointerQuery.addEventListener('change', updateEnabled);
    motionQuery.addEventListener('change', updateEnabled);
    return () => {
      pointerQuery.removeEventListener('change', updateEnabled);
      motionQuery.removeEventListener('change', updateEnabled);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let rafId = 0;
    let latestX = -100;
    let latestY = -100;
    let hoveredState = false;

    const commitFrame = () => {
      rafId = 0;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${latestX}px, ${latestY}px, 0) translate(-50%, -50%)`;
      }
    };

    const moveCursor = (e: PointerEvent) => {
      latestX = e.clientX;
      latestY = e.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(commitFrame);
      }
    };

    const handlePointerOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      // Only activate View pill on visual artwork triggers — never override utility buttons or ew-resize sliders (P2-6)
      const isArtwork = Boolean(target?.closest('.hero-mosaic-tile, .project-media-trigger'));
      if (isArtwork !== hoveredState) {
        hoveredState = isArtwork;
        setHovered(isArtwork);
      }
    };

    window.addEventListener('pointermove', moveCursor, { passive: true });
    window.addEventListener('pointerover', handlePointerOver, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', moveCursor);
      window.removeEventListener('pointerover', handlePointerOver);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`custom-cursor ${hovered ? 'hovered' : ''}`}
      style={{ transform: 'translate3d(-100px, -100px, 0) translate(-50%, -50%)' }}
    >
      <span className="custom-cursor-pill">
        <span className="cursor-text">{t('a11y.cursorView')}</span>
      </span>
    </div>
  );
}
