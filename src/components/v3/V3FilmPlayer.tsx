import { useEffect, useRef, useState } from 'react';
import type { ChangeEvent } from 'react';
import type { V3Lang } from '../../locales/v3Copy';

export interface V3FilmPlayerProps {
  src: string;
  poster: string;
  vertical?: boolean;
  label: string;
  language: V3Lang;
}

const LABELS: Record<
  V3Lang,
  { play: string; pause: string; mute: string; unmute: string; seek: string; fullscreen: string }
> = {
  en: {
    play: 'Play film',
    pause: 'Pause film',
    mute: 'Mute audio',
    unmute: 'Unmute audio',
    seek: 'Film timeline',
    fullscreen: 'Toggle fullscreen'
  },
  fr: {
    play: 'Lire le film',
    pause: 'Mettre en pause',
    mute: 'Couper le son',
    unmute: 'Activer le son',
    seek: 'Progression du film',
    fullscreen: 'Plein écran'
  },
  vi: {
    play: 'Phát phim',
    pause: 'Tạm dừng phim',
    mute: 'Tắt tiếng',
    unmute: 'Bật tiếng',
    seek: 'Thanh thời gian phim',
    fullscreen: 'Toàn màn hình'
  }
};

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const total = Math.floor(sec);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function V3FilmPlayer({
  src,
  poster,
  vertical = false,
  label,
  language
}: V3FilmPlayerProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const hideTimerRef = useRef<number | null>(null);

  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [controlsVisible, setControlsVisible] = useState(false);

  const t = LABELS[language];

  const scheduleHide = () => {
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
    if (isPlaying) {
      hideTimerRef.current = window.setTimeout(() => {
        setControlsVisible(false);
      }, 2400);
    }
  };

  useEffect(() => {
    return () => {
      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current);
      }
    };
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    setHasStarted(true);
    setControlsVisible(true);
    if (video.paused || video.ended) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
    setControlsVisible(true);
    scheduleHide();
  };

  const handleSeek = (event: ChangeEvent<HTMLInputElement>) => {
    const video = videoRef.current;
    if (!video || !Number.isFinite(duration) || duration <= 0) return;
    const next = Number(event.target.value);
    video.currentTime = next;
    setCurrentTime(next);
    setControlsVisible(true);
    scheduleHide();
  };

  const toggleFullscreen = () => {
    const el = wrapRef.current;
    const video = videoRef.current;
    if (typeof document === 'undefined') return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (el?.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    } else if (video && 'webkitEnterFullscreen' in video) {
      (video as HTMLVideoElement & { webkitEnterFullscreen: () => void }).webkitEnterFullscreen();
    }
  };

  return (
    <div
      ref={wrapRef}
      className={`v3-film-player${hasStarted ? ' has-started' : ''}${isPlaying ? ' is-playing' : ''}${controlsVisible ? ' show-controls' : ''}`}
      onMouseMove={() => {
        if (!hasStarted) return;
        setControlsVisible(true);
        scheduleHide();
      }}
      onMouseLeave={() => {
        if (isPlaying) setControlsVisible(false);
      }}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        playsInline
        preload="metadata"
        aria-label={label}
        onClick={togglePlay}
        onPlay={() => {
          setHasStarted(true);
          setIsPlaying(true);
          scheduleHide();
        }}
        onPause={() => {
          setIsPlaying(false);
          setControlsVisible(true);
          if (hideTimerRef.current !== null) {
            window.clearTimeout(hideTimerRef.current);
            hideTimerRef.current = null;
          }
        }}
        onEnded={() => {
          setIsPlaying(false);
          setControlsVisible(true);
        }}
        onLoadedMetadata={(event) => {
          const v = event.currentTarget;
          setDuration(Number.isFinite(v.duration) ? v.duration : 0);
          setIsMuted(v.muted);
        }}
        onTimeUpdate={(event) => {
          setCurrentTime(event.currentTarget.currentTime);
        }}
        className={
          vertical ? 'v3-plate-video v3-plate-video--vertical' : 'v3-plate-video'
        }
      />

      {!hasStarted && (
        <button
          type="button"
          className="v3-film-idle-play"
          onClick={togglePlay}
          aria-label={t.play}
        >
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path d="M8 5.5v13l10.5-6.5L8 5.5z" fill="currentColor" />
          </svg>
        </button>
      )}

      {hasStarted && (
        <div className="v3-film-bar">
          <button
            type="button"
            className="v3-film-btn"
            onClick={togglePlay}
            aria-label={isPlaying ? t.pause : t.play}
          >
            {isPlaying ? (
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                <rect x="6" y="5" width="4" height="14" fill="currentColor" />
                <rect x="14" y="5" width="4" height="14" fill="currentColor" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                <path d="M8 5.5v13l10.5-6.5L8 5.5z" fill="currentColor" />
              </svg>
            )}
          </button>

          <input
            type="range"
            className="v3-film-range"
            min={0}
            max={duration > 0 ? duration : 1}
            step={0.1}
            value={Math.min(currentTime, duration > 0 ? duration : 1)}
            onChange={handleSeek}
            aria-label={t.seek}
          />

          <span className="v3-film-time">
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>

          <button
            type="button"
            className="v3-film-btn"
            onClick={toggleMute}
            aria-label={isMuted ? t.unmute : t.mute}
          >
            {isMuted ? (
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                <path d="M5 9v6h4l5 4V5L9 9H5z" fill="currentColor" />
                <path d="M17.5 9.5l4 5m0-5l-4 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                <path d="M5 9v6h4l5 4V5L9 9H5z" fill="currentColor" />
                <path d="M16.5 8.5a5 5 0 010 7m2.5-9.5a8.5 8.5 0 010 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            )}
          </button>

          <button
            type="button"
            className="v3-film-btn"
            onClick={toggleFullscreen}
            aria-label={t.fullscreen}
          >
            <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
              <path
                d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}

export default V3FilmPlayer;
