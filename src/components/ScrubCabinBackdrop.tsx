import { useEffect, useRef, useState } from 'react';
import { HERO_VIDEO } from '../data/charterData';
import { useReducedMotion } from '../hooks/useScrollStory';
import {
  getNearestCachedHeroFrame,
  hasAnyCachedHeroFrame,
  preloadHeroSpan,
  subscribeHeroFrameLoaded,
  warmRemainingFramesWhenIdle,
} from '../utils/frameCache';
import { clamp01 } from '../utils/scrollStory';

function drawCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  width: number,
  height: number
) {
  const imgRatio = img.naturalWidth / Math.max(1, img.naturalHeight);
  const canvasRatio = width / Math.max(1, height);
  let drawW = width;
  let drawH = height;
  let offsetX = 0;
  let offsetY = 0;

  if (canvasRatio > imgRatio) {
    drawH = width / imgRatio;
    offsetY = (height - drawH) * 0.5;
  } else {
    drawW = height * imgRatio;
    offsetX = (width - drawW) * 0.5;
  }

  ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
}

interface ScrubCabinBackdropProps {
  progress: number;
  startFrame?: number;
  endFrame?: number;
  overlayGradient?: string;
}

/**
 * Shared paused-on-load 96-frame 1080p cabin walkthrough canvas backdrop.
 * Scrubs cleanly across any frame sub-range using shared cached WebP keyframes.
 */
export function ScrubCabinBackdrop({
  progress,
  startFrame = 0,
  endFrame = HERO_VIDEO.frameCount - 1,
  overlayGradient = 'linear-gradient(180deg, rgba(22, 65, 122, 0.84) 0%, rgba(16, 48, 95, 0.78) 52%, rgba(8, 28, 66, 0.92) 100%)',
}: ScrubCabinBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const targetProgressRef = useRef(0);
  const smoothProgressRef = useRef(0);
  const lastFrameRef = useRef(-1);
  const kickDrawRef = useRef<(() => void) | null>(null);
  const [hasFrame, setHasFrame] = useState(() => hasAnyCachedHeroFrame());
  const reducedMotion = useReducedMotion();

  targetProgressRef.current = clamp01(progress);

  useEffect(() => {
    const cancelEssential = preloadHeroSpan(startFrame, endFrame, {
      essentialOnly: true,
      concurrency: 3,
    });
    const cancelIdle = warmRemainingFramesWhenIdle(startFrame, endFrame);

    if (hasAnyCachedHeroFrame()) {
      setHasFrame(true);
    }

    const unsubscribe = subscribeHeroFrameLoaded(() => {
      setHasFrame(true);
      kickDrawRef.current?.();
    });

    return () => {
      cancelEssential();
      cancelIdle();
      unsubscribe();
    };
  }, [startFrame, endFrame]);

  useEffect(() => {
    let rafId = 0;
    const minF = Math.max(0, Math.min(HERO_VIDEO.frameCount - 1, startFrame));
    const maxF = Math.max(minF, Math.min(HERO_VIDEO.frameCount - 1, endFrame));

    const drawTick = () => {
      rafId = 0;
      const target = reducedMotion ? 0 : targetProgressRef.current;
      const diff = target - smoothProgressRef.current;
      const stillSettling = !reducedMotion && Math.abs(diff) > 0.0005;

      if (stillSettling) {
        smoothProgressRef.current += diff * 0.25;
      } else {
        smoothProgressRef.current = target;
      }

      const canvas = canvasRef.current;
      if (canvas) {
        const rect = canvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, Math.round(rect.width * dpr));
        const h = Math.max(1, Math.round(rect.height * dpr));
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
          lastFrameRef.current = -1;
        }

        const frameIdx =
          minF + Math.round(clamp01(smoothProgressRef.current) * (maxF - minF));

        if (frameIdx !== lastFrameRef.current || lastFrameRef.current === -1) {
          const img = getNearestCachedHeroFrame(frameIdx);
          if (img) {
            const ctx = canvas.getContext('2d');
            if (ctx) {
              drawCover(ctx, img, canvas.width, canvas.height);
              lastFrameRef.current = frameIdx;
            }
          }
        }
      }

      if (stillSettling) {
        rafId = window.requestAnimationFrame(drawTick);
      }
    };

    const scheduleTick = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(drawTick);
      }
    };

    kickDrawRef.current = scheduleTick;
    scheduleTick();

    return () => {
      kickDrawRef.current = null;
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, [startFrame, endFrame, reducedMotion]);

  useEffect(() => {
    kickDrawRef.current?.();
  }, [progress, hasFrame]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <canvas
        ref={canvasRef}
        data-testid="subpage-scrub-canvas"
        className={`h-full w-full object-cover transition-opacity duration-200 ${
          hasFrame ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <div
        className="absolute inset-0"
        style={{ background: overlayGradient }}
      />
    </div>
  );
}
