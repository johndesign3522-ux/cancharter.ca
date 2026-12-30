import type { PageRoute } from '../data/cancharterPages';
import type { StoryChapter } from '../data/charterData';

export interface StoryState {
  clampedProgress: number;
  activeChapterIndex: number;
  chapterLocalProgress: number;
  videoTargetTime: number;
}

export interface QuoteFormValues {
  name: string;
  phone: string;
  email: string;
  company?: string;
  from: string;
  to: string;
  passengers?: string;
  departureDate?: string;
  returnDate?: string;
  aircraft: string;
  message: string;
}

export interface QuoteValidationErrors {
  phone?: string;
  email?: string;
}

export interface SplitHorizonMotion {
  leftX: number;
  rightX: number;
  centerScale: number;
  opacity: number;
}

export interface StaggeredCardsMotion {
  cardOneY: number;
  cardTwoY: number;
}

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) {
    return 0;
  }
  return Math.min(1, Math.max(0, value));
}

export function computeStoryState(
  progress: number,
  chapters: StoryChapter[],
  durationSeconds: number
): StoryState {
  const clamped = clamp01(progress);
  const safeDuration = Math.max(0.1, durationSeconds);

  if (chapters.length === 0) {
    return {
      clampedProgress: clamped,
      activeChapterIndex: 0,
      chapterLocalProgress: clamped,
      videoTargetTime: clamped * safeDuration,
    };
  }

  let activeIndex = chapters.length - 1;
  for (let i = 0; i < chapters.length; i += 1) {
    const chapter = chapters[i];
    if (clamped >= chapter.startProgress && clamped < chapter.endProgress) {
      activeIndex = i;
      break;
    }
  }

  const active = chapters[activeIndex];
  const span = Math.max(0.0001, active.endProgress - active.startProgress);
  const local = clamp01((clamped - active.startProgress) / span);

  return {
    clampedProgress: clamped,
    activeChapterIndex: activeIndex,
    chapterLocalProgress: local,
    videoTargetTime: Number((clamped * (safeDuration - 0.08)).toFixed(3)),
  };
}

export function computeParallaxOffset(
  sectionProgress: number,
  depthSpeed: number,
  reducedMotion: boolean
): number {
  if (reducedMotion || !Number.isFinite(sectionProgress)) {
    return 0;
  }
  const centered = clamp01(sectionProgress) - 0.5;
  return Math.round(centered * depthSpeed * 100) / 100;
}

export interface ChapterLayerMotion {
  opacity: number;
  translateY: number;
  scale: number;
  isActive: boolean;
}

export function computeFrameIndex(progress: number, totalFrames: number): number {
  if (totalFrames <= 1) return 0;
  return Math.min(totalFrames - 1, Math.max(0, Math.round(clamp01(progress) * (totalFrames - 1))));
}

export function computeChapterLayerStyle(
  scrollProgress: number,
  chapter: StoryChapter,
  index: number,
  total: number,
  reducedMotion: boolean
): ChapterLayerMotion {
  const p = clamp01(scrollProgress);
  const span = Math.max(0.0001, chapter.endProgress - chapter.startProgress);
  const local = (p - chapter.startProgress) / span;
  const isFirst = index === 0;
  const isLast = index === total - 1;

  if (reducedMotion) {
    const active = p >= chapter.startProgress && (p < chapter.endProgress || isLast);
    return {
      opacity: active ? 1 : 0,
      translateY: 0,
      scale: 1,
      isActive: active,
    };
  }

  let opacity = 0;
  if (local >= 0 && local <= 1) {
    if (!isFirst && local < 0.18) {
      opacity = local / 0.18;
    } else if (!isLast && local > 0.82) {
      opacity = (1 - local) / 0.18;
    } else {
      opacity = 1;
    }
  } else if (isLast && p >= 1) {
    opacity = 1;
  }

  const clampedOpacity = Math.round(clamp01(opacity) * 1000) / 1000;
  const clampedLocal = clamp01(local);
  const translateY = isFirst && p <= 0.05
    ? 0
    : Math.round((0.45 - clampedLocal) * 44 * 100) / 100;
  const scale = Math.round((0.97 + clampedLocal * 0.05) * 1000) / 1000;

  return {
    opacity: clampedOpacity,
    translateY,
    scale,
    isActive: clampedOpacity > 0.02,
  };
}

export function computeSplitHorizonMotion(
  sectionProgress: number,
  reducedMotion: boolean
): SplitHorizonMotion {
  if (reducedMotion) {
    return { leftX: 0, rightX: 0, centerScale: 1, opacity: 1 };
  }
  const p = clamp01(sectionProgress);
  const spread = (p - 0.5) * 140;
  const centerScale = 0.92 + Math.sin(p * Math.PI) * 0.1;
  const opacity = p < 0.12 ? p / 0.12 : p > 0.92 ? (1 - p) / 0.08 : 1;
  return {
    leftX: Math.round(-spread * 100) / 100,
    rightX: Math.round(spread * 100) / 100,
    centerScale: Math.round(centerScale * 1000) / 1000,
    opacity: clamp01(opacity),
  };
}

export function computeTickerIndex(sectionProgress: number, itemCount: number): number {
  if (itemCount <= 1) return 0;
  const p = clamp01(sectionProgress);
  const activeSpan = clamp01((p - 0.15) / 0.7);
  return Math.min(itemCount - 1, Math.floor(activeSpan * itemCount));
}

export function computeStaggeredCardParallax(
  sectionProgress: number,
  reducedMotion: boolean
): StaggeredCardsMotion {
  if (reducedMotion) {
    return { cardOneY: 0, cardTwoY: 0 };
  }
  const p = clamp01(sectionProgress);
  return {
    cardOneY: Math.round((0.5 - p) * 90 * 100) / 100,
    cardTwoY: Math.round((0.5 - p) * 150 * 100) / 100,
  };
}

export interface ScrollStageTransform {
  translateX: number;
  translateY: number;
  scale: number;
  opacity: number;
}

export interface ScrollStageOptions {
  depthX?: number;
  depthY?: number;
  scaleFrom?: number;
  scaleTo?: number;
  fadeInEnd?: number;
}

export function computeScrollStageTransform(
  sectionProgress: number,
  options: ScrollStageOptions,
  reducedMotion: boolean
): ScrollStageTransform {
  if (reducedMotion || !Number.isFinite(sectionProgress)) {
    return { translateX: 0, translateY: 0, scale: 1, opacity: 1 };
  }

  const p = clamp01(sectionProgress);
  const depthX = options.depthX ?? 0;
  const depthY = options.depthY ?? 0;
  const scaleFrom = options.scaleFrom ?? 1;
  const scaleTo = options.scaleTo ?? 1;
  const fadeInEnd = options.fadeInEnd ?? 0.16;

  const centered = p - 0.5;
  const translateX = Math.round(centered * depthX * 100) / 100 || 0;
  const translateY = Math.round(centered * depthY * 100) / 100 || 0;
  const scale = Math.round((scaleFrom + (scaleTo - scaleFrom) * p) * 1000) / 1000;

  let opacity = 1;
  if (fadeInEnd > 0 && p < fadeInEnd) {
    opacity = 0.25 + (p / fadeInEnd) * 0.75;
  }

  return {
    translateX,
    translateY,
    scale,
    opacity: Math.round(clamp01(opacity) * 1000) / 1000,
  };
}

export function computeOrbitalRotation(
  sectionProgress: number,
  degreesRange: number,
  reducedMotion: boolean
): number {
  if (reducedMotion || !Number.isFinite(sectionProgress)) {
    return 0;
  }
  const centered = clamp01(sectionProgress) - 0.5;
  return Math.round(centered * degreesRange * 100) / 100 || 0;
}

export function computeScrollLineScale(
  sectionProgress: number,
  reducedMotion: boolean
): number {
  if (reducedMotion || !Number.isFinite(sectionProgress)) {
    return 1;
  }
  const p = clamp01(sectionProgress);
  const active = clamp01((p - 0.08) / 0.5);
  return Math.round((0.18 + active * 0.82) * 1000) / 1000;
}

export function computeBlueprintZoneIndex(
  sectionProgress: number,
  zoneCount: number
): number {
  if (zoneCount <= 1) return 0;
  const p = clamp01(sectionProgress);
  const span = clamp01((p - 0.18) / 0.64);
  return Math.min(zoneCount - 1, Math.floor(span * zoneCount));
}

export interface WordRevealOptions {
  startAt?: number;
  endAt?: number;
  dimOpacity?: number;
  risePx?: number;
}

export interface WordRevealStyle {
  opacity: number;
  translateY: number;
}

/**
 * Mirrors reference video 00:08 progressive word-by-word illumination on scroll:
 * upcoming words start dimmed and light up smoothly to opacity 1 as progress crosses [startAt, endAt].
 */
export function computeWordRevealStyle(
  wordIndex: number,
  totalWords: number,
  progress: number,
  options: WordRevealOptions,
  reducedMotion: boolean
): WordRevealStyle {
  if (reducedMotion || !Number.isFinite(progress) || totalWords <= 0) {
    return { opacity: 1, translateY: 0 };
  }

  const startAt = options.startAt ?? 0.06;
  const endAt = options.endAt ?? 0.44;
  const dimOpacity = options.dimOpacity ?? 0.22;
  const risePx = options.risePx ?? 6;
  const p = clamp01(progress);

  if (p >= endAt) {
    return { opacity: 1, translateY: 0 };
  }

  const windowSpan = Math.max(0.05, endAt - startAt);
  const slotSpan = windowSpan / Math.max(1, totalWords);
  const wordWindow = Math.max(slotSpan * 2.2, windowSpan * 0.22);
  const wordStart = startAt + Math.max(0, wordIndex) * slotSpan * ((windowSpan - wordWindow) / Math.max(0.0001, windowSpan));
  const local = clamp01((p - wordStart) / Math.max(0.0001, wordWindow));

  const opacity = Math.round((dimOpacity + (1 - dimOpacity) * local) * 1000) / 1000;
  const translateY = Math.round((1 - local) * risePx * 100) / 100 || 0;

  return { opacity, translateY };
}

export interface StaggerItemOptions {
  startAt?: number;
  endAt?: number;
  risePx?: number;
  driftX?: number;
  minOpacity?: number;
  scaleFrom?: number;
}

export interface StaggerItemStyle {
  opacity: number;
  translateX: number;
  translateY: number;
  scale: number;
}

/**
 * Sequential element reveal for telemetry specs, section paragraphs, cards, list rows, and buttons.
 */
export function computeStaggeredItemTransform(
  index: number,
  totalItems: number,
  progress: number,
  options: StaggerItemOptions,
  reducedMotion: boolean
): StaggerItemStyle {
  if (reducedMotion || !Number.isFinite(progress)) {
    return { opacity: 1, translateX: 0, translateY: 0, scale: 1 };
  }

  const startAt = options.startAt ?? 0.04;
  const endAt = options.endAt ?? 0.42;
  const risePx = options.risePx ?? 22;
  const driftX = options.driftX ?? 0;
  const minOpacity = options.minOpacity ?? 0.18;
  const scaleFrom = options.scaleFrom ?? 0.96;

  const p = clamp01(progress);
  const count = Math.max(1, totalItems);
  const span = Math.max(0.05, endAt - startAt);
  const itemDuration = count === 1 ? span : Math.max(span * 0.42, 0.08);
  const staggerRange = Math.max(0, span - itemDuration);
  const itemStart = startAt + (count > 1 ? (index / (count - 1)) * staggerRange : 0);
  const local = clamp01((p - itemStart) / Math.max(0.0001, itemDuration));

  const eased = 1 - Math.pow(1 - local, 2);
  const opacity = Math.round((minOpacity + (1 - minOpacity) * eased) * 1000) / 1000;
  const translateY = Math.round((1 - eased) * risePx * 100) / 100 || 0;
  const translateX = Math.round((1 - eased) * driftX * 100) / 100 || 0;
  const scale = Math.round((scaleFrom + (1 - scaleFrom) * eased) * 1000) / 1000;

  return { opacity, translateX, translateY, scale };
}

export interface WheelRowFocusStyle {
  opacity: number;
  scale: number;
  isFocused: boolean;
}

/**
 * Mirrors reference video 00:22–00:32 smooth row luminance & scale falloff around active item.
 */
export function computeWheelRowFocus(
  index: number,
  activeIndex: number,
  reducedMotion: boolean
): WheelRowFocusStyle {
  const isFocused = index === activeIndex;
  if (reducedMotion) {
    return { opacity: 1, scale: 1, isFocused };
  }
  const dist = Math.abs(index - activeIndex);
  if (dist === 0) {
    return { opacity: 1, scale: 1, isFocused: true };
  }
  if (dist === 1) {
    return { opacity: 0.72, scale: 0.985, isFocused: false };
  }
  if (dist === 2) {
    return { opacity: 0.5, scale: 0.97, isFocused: false };
  }
  return { opacity: 0.36, scale: 0.96, isFocused: false };
}

const VALID_ROUTES: PageRoute[] = [
  '/',
  '/about',
  '/services',
  '/aircraft',
  '/locations',
  '/luxury-vacations',
  '/request-quote',
  '/travel-agency-registration',
  '/brokers-disclaimer',
];

export function normalizeRoutePath(rawPath: string): PageRoute {
  const cleaned = rawPath.split('?')[0].split('#')[0].replace(/\/+$/, '') || '/';
  return VALID_ROUTES.includes(cleaned as PageRoute) ? (cleaned as PageRoute) : '/';
}

export function validateQuoteForm(values: QuoteFormValues): QuoteValidationErrors {
  const errors: QuoteValidationErrors = {};
  const trimmedPhone = values.phone.trim();
  const trimmedEmail = values.email.trim();

  if (trimmedPhone.length < 7) {
    errors.phone = 'Please provide a valid phone number so our flight desk can reach you';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address';
  }

  return errors;
}

export function buildMailtoHref(values: QuoteFormValues): string {
  const subject = encodeURIComponent(
    `Charter Quote Request${values.from || values.to ? `: ${values.from || 'TBD'} to ${values.to || 'TBD'}` : ''}`
  );
  const lines = [
    `Name: ${values.name || 'Not provided'}`,
    `Company: ${values.company || 'Not specified'}`,
    `Phone: ${values.phone}`,
    `Email: ${values.email}`,
    `Departure: ${values.from || 'Not specified'}`,
    `Destination: ${values.to || 'Not specified'}`,
    `Passengers: ${values.passengers || 'Not specified'}`,
    `Departure Date: ${values.departureDate || 'Flexible'}`,
    `Return Date: ${values.returnDate || 'One-way / TBD'}`,
    `Aircraft Category: ${values.aircraft || 'Best recommendation'}`,
    `Notes: ${values.message || 'None'}`,
  ];
  return `mailto:charters@cancharter.ca?subject=${subject}&body=${encodeURIComponent(lines.join('\n'))}`;
}
