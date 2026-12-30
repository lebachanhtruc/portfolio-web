import { useEffect, useId, useRef, useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { usePrefersReducedMotion } from '../../hooks/useMotionEngine';
import { V3_COPY } from '../../locales/v3Copy';

export interface V3ReelDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

const SHOWREEL_SRC = '/Media/showreel-60s.mp4?v=20261230';
const SHOWREEL_POSTER = '/Media/v3/hero-reel-clean-poster.webp';
const CHAPTER_TIMES = [0, 11.0, 19.0, 27.0, 34.5] as const;

export function V3ReelDialog({ isOpen, onClose }: V3ReelDialogProps) {
  const { language } = useLanguage();
  const prefersReducedMotion = usePrefersReducedMotion();
  const copy = V3_COPY[language];

  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      setActiveChapterIdx(0);
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Light-dismiss fallback for browsers without native <dialog closedby="any"> (e.g. Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (event: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const handlePointerDown = (event: PointerEvent) => {
      pressedOutside = isOutside(event);
    };
    const handlePointerUp = (event: PointerEvent) => {
      if (pressedOutside && isOutside(event)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', handlePointerDown);
    dialog.addEventListener('pointerup', handlePointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', handlePointerDown);
      dialog.removeEventListener('pointerup', handlePointerUp);
    };
  }, []);

  const handleDialogClose = () => {
    const dialog = dialogRef.current;
    if (dialog) {
      dialog.returnValue = '';
    }
    if (videoRef.current) {
      videoRef.current.pause();
    }
    onClose();
  };

  const jumpToChapter = (chapterIndex: number) => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = CHAPTER_TIMES[chapterIndex] ?? 0;
    setActiveChapterIdx(chapterIndex);
    video.play().catch(() => {});
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;
    const current = video.currentTime;
    let nextIdx = 0;
    for (let i = CHAPTER_TIMES.length - 1; i >= 0; i -= 1) {
      if (current >= CHAPTER_TIMES[i] - 0.15) {
        nextIdx = i;
        break;
      }
    }
    setActiveChapterIdx((prev) => (prev !== nextIdx ? nextIdx : prev));
  };

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      onClose={handleDialogClose}
      aria-labelledby={titleId}
      className="v3-reel-dialog"
    >
      <div className="v3-reel-dialog-inner">
        <div className="v3-reel-dialog-head">
          <h2 id={titleId} className="v3-reel-dialog-title">
            {copy.reel.title}
          </h2>
          <form method="dialog">
            <button
              type="submit"
              value="close"
              autoFocus
              className="v3-reel-close-btn"
            >
              {copy.reel.close}
            </button>
          </form>
        </div>

        <div className="v3-reel-dialog-stage">
          {isOpen && (
            <video
              ref={videoRef}
              src={SHOWREEL_SRC}
              poster={SHOWREEL_POSTER}
              controls
              autoPlay={!prefersReducedMotion}
              playsInline
              preload="metadata"
              onTimeUpdate={handleTimeUpdate}
              className="v3-reel-video"
            />
          )}
        </div>

        <div
          className="v3-reel-chapters"
          role="group"
          aria-label={copy.reel.chaptersAria}
        >
          {copy.reel.chapters.map((label, idx) => (
            <button
              key={label}
              type="button"
              className={`v3-reel-chapter-btn${activeChapterIdx === idx ? ' is-active' : ''}`}
              aria-current={activeChapterIdx === idx ? 'true' : undefined}
              onClick={() => jumpToChapter(idx)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </dialog>
  );
}

export default V3ReelDialog;
