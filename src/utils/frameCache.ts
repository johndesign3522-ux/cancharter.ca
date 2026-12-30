import { HERO_VIDEO } from '../data/charterData';

const sharedFrameCache = new Map<number, HTMLImageElement>();
const inflightRequests = new Map<number, Promise<HTMLImageElement | null>>();
const frameListeners = new Set<(frameIndex: number) => void>();

let hasScheduledBackgroundFill = false;

export const HERO_KEYFRAME_INDICES = [0, 24, 48, 74, 95] as const;

export function getCachedHeroFrame(index: number): HTMLImageElement | undefined {
  return sharedFrameCache.get(index);
}

export function hasAnyCachedHeroFrame(): boolean {
  return sharedFrameCache.size > 0;
}

export function getNearestCachedHeroFrame(desiredFrame: number): HTMLImageElement | undefined {
  const exact = sharedFrameCache.get(desiredFrame);
  if (exact) return exact;
  for (let offset = 1; offset < HERO_VIDEO.frameCount; offset += 1) {
    const fwd = sharedFrameCache.get(desiredFrame + offset);
    if (fwd) return fwd;
    const bwd = sharedFrameCache.get(desiredFrame - offset);
    if (bwd) return bwd;
  }
  return undefined;
}

export function subscribeHeroFrameLoaded(listener: (frameIndex: number) => void): () => void {
  frameListeners.add(listener);
  return () => {
    frameListeners.delete(listener);
  };
}

export function loadHeroFrame(index: number): Promise<HTMLImageElement | null> {
  if (index < 0 || index >= HERO_VIDEO.frameCount) {
    return Promise.resolve(null);
  }
  const existing = sharedFrameCache.get(index);
  if (existing) {
    return Promise.resolve(existing);
  }
  const inflight = inflightRequests.get(index);
  if (inflight) {
    return inflight;
  }

  const promise = new Promise<HTMLImageElement | null>((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      sharedFrameCache.set(index, img);
      inflightRequests.delete(index);
      frameListeners.forEach((cb) => cb(index));
      resolve(img);
    };
    img.onerror = () => {
      inflightRequests.delete(index);
      resolve(null);
    };
    img.src = HERO_VIDEO.getFrameUrl(index);
  });

  inflightRequests.set(index, promise);
  return promise;
}

export function buildProgressiveFrameOrder(minFrame: number, maxFrame: number): number[] {
  const minF = Math.max(0, Math.min(HERO_VIDEO.frameCount - 1, minFrame));
  const maxF = Math.max(minF, Math.min(HERO_VIDEO.frameCount - 1, maxFrame));
  const order: number[] = [];
  const seen = new Set<number>();

  for (let step = 8; step >= 1; step = Math.floor(step / 2)) {
    for (let i = minF; i <= maxF; i += step) {
      if (!seen.has(i)) {
        seen.add(i);
        order.push(i);
      }
    }
    if (step === 1) break;
  }

  return order;
}

export function preloadHeroSpan(
  minFrame: number,
  maxFrame: number,
  options: { essentialOnly?: boolean; concurrency?: number } = {}
): () => void {
  let cancelled = false;
  const minF = Math.max(0, Math.min(HERO_VIDEO.frameCount - 1, minFrame));
  const maxF = Math.max(minF, Math.min(HERO_VIDEO.frameCount - 1, maxFrame));
  const { essentialOnly = false, concurrency = 3 } = options;

  const indices = essentialOnly
    ? Array.from(
        new Set([
          minF,
          Math.round(minF + (maxF - minF) * 0.25),
          Math.round(minF + (maxF - minF) * 0.5),
          Math.round(minF + (maxF - minF) * 0.75),
          maxF,
        ])
      )
    : buildProgressiveFrameOrder(minF, maxF);

  let cursor = 0;
  const pump = () => {
    while (!cancelled && cursor < indices.length) {
      const idx = indices[cursor++];
      if (sharedFrameCache.has(idx)) continue;
      void loadHeroFrame(idx).then(() => {
        if (!cancelled) pump();
      });
      return;
    }
  };

  for (let c = 0; c < concurrency; c += 1) {
    pump();
  }

  return () => {
    cancelled = true;
  };
}

export function warmRemainingFramesWhenIdle(minFrame: number, maxFrame: number): () => void {
  if (hasScheduledBackgroundFill) {
    return () => {};
  }
  hasScheduledBackgroundFill = true;

  let cancelPreload: (() => void) | undefined;
  let timerId: ReturnType<typeof setTimeout> | undefined;
  let idleId = 0;

  const startWarmup = () => {
    const idleWindow = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
    };
    const run = () => {
      cancelPreload = preloadHeroSpan(minFrame, maxFrame, {
        essentialOnly: false,
        concurrency: 3,
      });
    };
    if (typeof idleWindow.requestIdleCallback === 'function') {
      idleId = idleWindow.requestIdleCallback(run, { timeout: 1500 });
    } else {
      run();
    }
  };

  const scheduleAfterDelay = () => {
    timerId = setTimeout(startWarmup, 1600);
  };

  if (typeof window !== 'undefined') {
    if (document.readyState === 'complete') {
      scheduleAfterDelay();
    } else {
      window.addEventListener('load', scheduleAfterDelay, { once: true });
    }
  }

  return () => {
    if (typeof window !== 'undefined') {
      window.removeEventListener('load', scheduleAfterDelay);
      if (idleId) {
        const idleWindow = window as Window & { cancelIdleCallback?: (id: number) => void };
        idleWindow.cancelIdleCallback?.(idleId);
      }
    }
    if (timerId !== undefined) {
      clearTimeout(timerId);
    }
    cancelPreload?.();
  };
}
