import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface CuteCharacterVideoProps {
  src?: string;
  fallbackImage?: string;
  alt?: string;
  className?: string;
  style?: CSSProperties;
  playing?: boolean;
}

const DEFAULT_VIDEO = '/assets/characters/niki-cute-anim.mp4';
const MAX_PROCESS_WIDTH = 360;

/**
 * Renders the character MP4 animation on a transparent canvas by flood-filling
 * the exterior white background from the frame borders, preserving white details
 * inside the character (sneakers, eyes, highlights).
 */
export function CuteCharacterVideo({
  src = DEFAULT_VIDEO,
  fallbackImage,
  alt = 'Animated character',
  className = '',
  style,
  playing = true,
}: CuteCharacterVideoProps) {
  const reducedMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [hasFrame, setHasFrame] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    let rafId = 0;
    let cancelled = false;
    let queue = new Int32Array(0);
    let visited = new Uint8Array(0);

    const processFrame = () => {
      if (cancelled) return;

      if (video.readyState >= 2 && video.videoWidth > 0 && video.videoHeight > 0) {
        const scale = Math.min(1, MAX_PROCESS_WIDTH / video.videoWidth);
        const w = Math.max(1, Math.round(video.videoWidth * scale));
        const h = Math.max(1, Math.round(video.videoHeight * scale));

        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }

        const total = w * h;
        if (queue.length < total) {
          queue = new Int32Array(total);
          visited = new Uint8Array(total);
        } else {
          visited.fill(0, 0, total);
        }

        ctx.drawImage(video, 0, 0, w, h);
        const frame = ctx.getImageData(0, 0, w, h);
        const data = frame.data;

        const isBackgroundWhite = (idx: number) => {
          const p = idx * 4;
          const r = data[p];
          const g = data[p + 1];
          const b = data[p + 2];
          const max = r > g ? (r > b ? r : b) : g > b ? g : b;
          const min = r < g ? (r < b ? r : b) : g < b ? g : b;
          return min > 218 && max - min < 28 && r + g + b > 680;
        };

        let head = 0;
        let tail = 0;

        const enqueue = (idx: number) => {
          if (visited[idx]) return;
          if (!isBackgroundWhite(idx)) return;
          visited[idx] = 1;
          queue[tail++] = idx;
        };

        // Seed flood fill from all 4 borders
        for (let x = 0; x < w; x++) {
          enqueue(x);
          enqueue((h - 1) * w + x);
        }
        for (let y = 1; y < h - 1; y++) {
          enqueue(y * w);
          enqueue(y * w + (w - 1));
        }

        while (head < tail) {
          const idx = queue[head++];
          data[idx * 4 + 3] = 0;

          const x = idx % w;
          const y = (idx - x) / w;

          if (x > 0) enqueue(idx - 1);
          if (x < w - 1) enqueue(idx + 1);
          if (y > 0) enqueue(idx - w);
          if (y < h - 1) enqueue(idx + w);
        }

        // Soft 1px edge feathering for anti-aliased silhouettes
        for (let y = 1; y < h - 1; y++) {
          const row = y * w;
          for (let x = 1; x < w - 1; x++) {
            const idx = row + x;
            if (visited[idx]) continue;
            if (
              visited[idx - 1] ||
              visited[idx + 1] ||
              visited[idx - w] ||
              visited[idx + w]
            ) {
              const p = idx * 4;
              const r = data[p];
              const g = data[p + 1];
              const b = data[p + 2];
              const max = r > g ? (r > b ? r : b) : g > b ? g : b;
              const min = r < g ? (r < b ? r : b) : g < b ? g : b;
              if (min > 180 && max - min < 36) {
                const factor = Math.max(0, Math.min(1, (240 - min) / 60));
                data[p + 3] = Math.round(data[p + 3] * factor);
              }
            }
          }
        }

        ctx.putImageData(frame, 0, 0);
        setHasFrame(true);
      }

      if (!video.paused && !video.ended) {
        rafId = requestAnimationFrame(processFrame);
      }
    };

    const startPlayback = () => {
      if (playing) {
        video.play().catch(() => {});
        rafId = requestAnimationFrame(processFrame);
      } else {
        video.pause();
      }
    };

    const onPlay = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(processFrame);
    };

    video.addEventListener('loadeddata', processFrame);
    video.addEventListener('play', onPlay);
    startPlayback();

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      video.removeEventListener('loadeddata', processFrame);
      video.removeEventListener('play', onPlay);
    };
  }, [playing, reducedMotion, src]);

  if (reducedMotion && fallbackImage) {
    return (
      <img
        src={fallbackImage}
        alt={alt}
        draggable={false}
        className={className}
        style={style}
      />
    );
  }

  return (
    <div className={`relative flex items-end justify-center ${className}`} style={style}>
      {fallbackImage && !hasFrame && (
        <img
          src={fallbackImage}
          alt={alt}
          draggable={false}
          className="h-full w-auto object-contain pointer-events-none select-none"
        />
      )}
      <video
        ref={videoRef}
        src={src}
        muted
        loop
        playsInline
        autoPlay
        preload="auto"
        className="hidden"
        aria-hidden="true"
      />
      <canvas
        ref={canvasRef}
        aria-label={alt}
        role="img"
        className={`h-full w-auto object-contain pointer-events-none select-none transition-opacity duration-300 ${
          hasFrame ? 'opacity-100' : 'opacity-0 absolute inset-0 m-auto'
        }`}
      />
    </div>
  );
}
