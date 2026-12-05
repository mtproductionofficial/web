import React, { useEffect, useRef, useState } from 'react';
import { HERO_VIDEOS } from '../config/heroVideos';

export interface HeroVideoBackgroundProps {
  selectedIndex: number;
  isPlaying: boolean;
  onPlayStateChange?: (playing: boolean) => void;
  prefersReducedMotion?: boolean;
}

export const HeroVideoBackground: React.FC<HeroVideoBackgroundProps> = ({
  selectedIndex,
  isPlaying,
  onPlayStateChange,
  prefersReducedMotion = false,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoLoaded, setVideoLoaded] = useState<boolean>(false);
  const [hasError, setHasError] = useState<boolean>(false);

  // Authoritative current video source directly mapped from HERO_VIDEOS
  const currentVideo = HERO_VIDEOS[selectedIndex] || HERO_VIDEOS[0];
  const currentSrc = currentVideo?.src || './videos/video1.mp4';

  /**
   * Synchronize video source selection and playback state.
   * Driven strictly by selectedIndex and isPlaying.
   */
  useEffect(() => {
    const el = videoRef.current;
    if (!el || prefersReducedMotion) return;

    el.muted = true;
    el.loop = true; // Selected video loops itself continuously; never changes automatically

    // Cleanly load the selected video file
    el.load();
    setHasError(false);

    if (isPlaying) {
      const playPromise = el.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setVideoLoaded(true);
          })
          .catch((err) => {
            console.warn(
              `[MT Hero Video] Play notice for ${currentVideo.id} (${currentSrc}):`,
              err?.message || err
            );
          });
      }
    } else {
      el.pause();
    }
  }, [selectedIndex, isPlaying, prefersReducedMotion, currentSrc, currentVideo.id]);

  /**
   * Handle document visibility change (pause playback when user switches tabs)
   */
  useEffect(() => {
    const handleVisibilityChange = () => {
      const el = videoRef.current;
      if (!el) return;
      if (document.hidden) {
        el.pause();
      } else if (isPlaying && !prefersReducedMotion) {
        el.muted = true;
        el.loop = true;
        el.play().catch(() => {});
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [isPlaying, prefersReducedMotion]);

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none select-none">
      {/* Single Authoritative Video Element */}
      <video
        ref={videoRef}
        src={currentSrc}
        muted
        playsInline
        loop={true}
        preload="auto"
        aria-hidden="true"
        tabIndex={-1}
        onLoadedData={() => {
          setVideoLoaded(true);
        }}
        onCanPlay={() => {
          setVideoLoaded(true);
          if (isPlaying && !prefersReducedMotion) {
            const el = videoRef.current;
            if (el && el.paused) {
              el.muted = true;
              el.loop = true;
              el.play().catch(() => {});
            }
          }
        }}
        onError={(e) => {
          const err = e.currentTarget.error;
          console.warn(
            `[MT Hero Video] Warning: Could not load source "${currentSrc}". Check that file exists in /public/videos/.`,
            { code: err?.code, message: err?.message }
          );
          setHasError(true);
        }}
        className={`w-full h-full object-cover will-change-transform transform-gpu transition-opacity duration-700 ${
          videoLoaded && !hasError && !prefersReducedMotion ? 'opacity-65' : 'opacity-0'
        }`}
      />

      {/* Cinematic Background Poster Fallback (if loading, error, or reduced motion) */}
      <div
        className={`absolute inset-0 bg-gradient-to-br from-[#1a0808] via-[#090909] to-black transition-opacity duration-700 pointer-events-none ${
          videoLoaded && !hasError && !prefersReducedMotion ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-950/20 via-black/60 to-black" />
      </div>
    </div>
  );
};
