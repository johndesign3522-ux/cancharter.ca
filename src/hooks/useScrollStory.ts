import { useEffect, useState, type RefObject } from 'react';
import { clamp01 } from '../utils/scrollStory';

export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) {
      return false;
    }
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) {
      return;
    }
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = () => setReduced(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return reduced;
}

type MeasureCallback = () => void;

const scrollMeasureSubscribers = new Set<MeasureCallback>();
let sharedRafId = 0;
let listenersAttached = false;

function flushMeasurements() {
  sharedRafId = 0;
  scrollMeasureSubscribers.forEach((measure) => measure());
}

function scheduleAllMeasurements() {
  if (sharedRafId === 0 && typeof window !== 'undefined') {
    sharedRafId = window.requestAnimationFrame(flushMeasurements);
  }
}

function ensureGlobalScrollListeners() {
  if (listenersAttached || typeof window === 'undefined') return;
  listenersAttached = true;
  window.addEventListener('scroll', scheduleAllMeasurements, { passive: true });
  window.addEventListener('resize', scheduleAllMeasurements, { passive: true });
}

function cleanupGlobalScrollListenersIfEmpty() {
  if (!listenersAttached || scrollMeasureSubscribers.size > 0 || typeof window === 'undefined') {
    return;
  }
  listenersAttached = false;
  window.removeEventListener('scroll', scheduleAllMeasurements);
  window.removeEventListener('resize', scheduleAllMeasurements);
  if (sharedRafId !== 0) {
    window.cancelAnimationFrame(sharedRafId);
    sharedRafId = 0;
  }
}

function subscribeScrollMeasure(callback: MeasureCallback): () => void {
  ensureGlobalScrollListeners();
  scrollMeasureSubscribers.add(callback);
  return () => {
    scrollMeasureSubscribers.delete(callback);
    cleanupGlobalScrollListenersIfEmpty();
  };
}

export function useElementScrollProgress(
  containerRef: RefObject<HTMLElement | null>,
  mode: 'sticky-track' | 'viewport-pass' = 'viewport-pass',
  disabled = false
): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (disabled) return;

    const measure = () => {
      const el = containerRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 900;

      if (mode === 'sticky-track') {
        const scrollable = Math.max(1, el.offsetHeight - viewportHeight);
        const passed = -rect.top;
        const next = clamp01(passed / scrollable);
        setProgress((prev) =>
          next === prev || (Math.abs(next - prev) < 0.002 && next !== 0 && next !== 1)
            ? prev
            : next
        );
      } else {
        const totalTravel = viewportHeight + rect.height;
        const traveled = viewportHeight - rect.top;
        const next = clamp01(traveled / Math.max(1, totalTravel));
        setProgress((prev) =>
          next === prev || (Math.abs(next - prev) < 0.002 && next !== 0 && next !== 1)
            ? prev
            : next
        );
      }
    };

    measure();
    return subscribeScrollMeasure(measure);
  }, [containerRef, mode, disabled]);

  return progress;
}
