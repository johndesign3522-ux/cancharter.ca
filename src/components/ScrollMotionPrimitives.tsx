import { useRef, type ReactNode } from 'react';
import { ArrowDown } from 'lucide-react';
import { useElementScrollProgress, useReducedMotion } from '../hooks/useScrollStory';
import {
  computeParallaxOffset,
  computeScrollLineScale,
  computeScrollStageTransform,
  computeSplitHorizonMotion,
  computeStaggeredItemTransform,
  computeWordRevealStyle,
} from '../utils/scrollStory';
import { ScrubCabinBackdrop } from './ScrubCabinBackdrop';

interface ScrollRevealTextProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div';
  className?: string;
  progress?: number;
  startAt?: number;
  endAt?: number;
  dimOpacity?: number;
  risePx?: number;
  dataTestId?: string;
}

/**
 * Mirrors reference video 00:08 progressive word-by-word illumination as you scroll.
 * Scrubs each word from subtle muted ink into full high-contrast clarity via compositor properties only.
 */
export function ScrollRevealText({
  text,
  as: Tag = 'p',
  className = '',
  progress: externalProgress,
  startAt = 0.06,
  endAt = 0.38,
  dimOpacity = 0.22,
  risePx = 6,
  dataTestId,
}: ScrollRevealTextProps) {
  const elRef = useRef<HTMLElement>(null);
  const internalProgress = useElementScrollProgress(
    elRef,
    'viewport-pass',
    externalProgress !== undefined
  );
  const reducedMotion = useReducedMotion();
  const progress = externalProgress !== undefined ? externalProgress : internalProgress;
  const words = text.trim().split(/\s+/);

  return (
    <Tag
      ref={elRef as never}
      data-testid={dataTestId}
      data-scroll-progress={progress.toFixed(3)}
      className={className}
    >
      {words.map((word, idx) => {
        const style = computeWordRevealStyle(
          idx,
          words.length,
          progress,
          { startAt, endAt, dimOpacity, risePx },
          reducedMotion
        );
        return (
          <span key={`${idx}-${word}`}>
            <span
              className="inline-block"
              style={{
                opacity: style.opacity,
                transform:
                  style.translateY !== 0
                    ? `translate3d(0, ${style.translateY}px, 0)`
                    : 'translate3d(0, 0, 0)',
                willChange: 'transform, opacity',
              }}
            >
              {word}
            </span>
            {idx < words.length - 1 ? ' ' : ''}
          </span>
        );
      })}
    </Tag>
  );
}

interface ScrollStaggerElementProps {
  children: ReactNode;
  index: number;
  total: number;
  progress?: number;
  startAt?: number;
  endAt?: number;
  risePx?: number;
  driftX?: number;
  minOpacity?: number;
  scaleFrom?: number;
  className?: string;
}

/**
 * Animates individual cards, telemetry cells, headings, list items, and CTA rows sequentially on scroll.
 */
export function ScrollStaggerElement({
  children,
  index,
  total,
  progress: externalProgress,
  startAt = 0.04,
  endAt = 0.36,
  risePx = 22,
  driftX = 0,
  minOpacity = 0.22,
  scaleFrom = 0.97,
  className = '',
}: ScrollStaggerElementProps) {
  const elRef = useRef<HTMLDivElement>(null);
  const internalProgress = useElementScrollProgress(
    elRef,
    'viewport-pass',
    externalProgress !== undefined
  );
  const reducedMotion = useReducedMotion();
  const progress = externalProgress !== undefined ? externalProgress : internalProgress;

  const motion = computeStaggeredItemTransform(
    index,
    total,
    progress,
    { startAt, endAt, risePx, driftX, minOpacity, scaleFrom },
    reducedMotion
  );

  return (
    <div
      ref={elRef}
      className={`parallax-layer ${className}`}
      style={{
        opacity: motion.opacity,
        transform: `translate3d(${motion.translateX}px, ${motion.translateY}px, 0) scale(${motion.scale})`,
        willChange: 'transform, opacity',
      }}
    >
      {children}
    </div>
  );
}

interface ScrollParallaxMediaProps {
  src: string;
  alt: string;
  heightClass?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

/**
 * Architectural media frame with GPU scroll-scrubbed aperture zoom and vertical counter-drift.
 */
export function ScrollParallaxMedia({
  src,
  alt,
  heightClass = 'h-[300px] sm:h-[360px]',
  className = '',
  imgClassName = '',
  priority = false,
}: ScrollParallaxMediaProps) {
  const ref = useRef<HTMLDivElement>(null);
  const progress = useElementScrollProgress(ref, 'viewport-pass');
  const reducedMotion = useReducedMotion();

  const imgY = computeParallaxOffset(progress, -26, reducedMotion);
  const zoom = reducedMotion ? 1 : Number((1.09 - progress * 0.09).toFixed(4));

  return (
    <div
      ref={ref}
      className={`overflow-hidden rounded-[10px] ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        referrerPolicy="no-referrer"
        style={{
          transform: `translate3d(0, ${imgY * 0.45}px, 0) scale(${zoom})`,
          willChange: 'transform',
        }}
        className={`parallax-layer w-full object-cover transition-transform duration-150 ${heightClass} ${imgClassName}`}
      />
    </div>
  );
}

interface ScrollParallaxCardProps {
  children: ReactNode;
  depthY?: number;
  depthX?: number;
  scaleFrom?: number;
  scaleTo?: number;
  className?: string;
}

/**
 * Wraps cards or editorial columns with GPU-composited scroll-linked entrance & parallax motion.
 */
export function ScrollParallaxCard({
  children,
  depthY = 24,
  depthX = 0,
  scaleFrom = 0.985,
  scaleTo = 1,
  className = '',
}: ScrollParallaxCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const progress = useElementScrollProgress(ref, 'viewport-pass');
  const reducedMotion = useReducedMotion();

  const motion = computeScrollStageTransform(
    progress,
    { depthX, depthY, scaleFrom, scaleTo, fadeInEnd: 0.12 },
    reducedMotion
  );

  return (
    <div
      ref={ref}
      className={`parallax-layer ${className}`}
      style={{
        transform: `translate3d(${motion.translateX}px, ${motion.translateY * 0.45}px, 0) scale(${motion.scale})`,
        opacity: motion.opacity,
        willChange: 'transform, opacity',
      }}
    >
      {children}
    </div>
  );
}

interface ScrollRuleDividerProps {
  colorClass?: string;
  className?: string;
}

/**
 * Compositor-only scroll-scrubbed horizontal rule matching the reference video transitions.
 */
export function ScrollRuleDivider({
  colorClass = 'bg-white/25',
  className = '',
}: ScrollRuleDividerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const progress = useElementScrollProgress(ref, 'viewport-pass');
  const reducedMotion = useReducedMotion();
  const scaleX = computeScrollLineScale(progress, reducedMotion);

  return (
    <div ref={ref} aria-hidden="true" className={`h-px w-full overflow-hidden ${className}`}>
      <div
        className={`h-full w-full origin-left ${colorClass}`}
        style={{
          transform: `scaleX(${scaleX})`,
          willChange: 'transform',
        }}
      />
    </div>
  );
}

interface SubpageScrollHeroProps {
  kickerLeft: string;
  kickerRight: string;
  eyebrow: string;
  title: string;
  description: string;
  startFrame?: number;
  endFrame?: number;
  children?: ReactNode;
  rightSlot?: ReactNode;
  nextSectionId?: string;
}

/**
 * Sticky scroll-controlled hero stage for every subpage:
 * pairs paused-on-load 1080p cabin frame scrubbing, opposing split top words,
 * word-scrubbed hero lead display, GPU hairline scroll progress rail, and immediate interactive controls.
 */
export function SubpageScrollHero({
  kickerLeft,
  kickerRight,
  eyebrow,
  title,
  description,
  startFrame = 18,
  endFrame = 88,
  children,
  rightSlot,
  nextSectionId,
}: SubpageScrollHeroProps) {
  const trackRef = useRef<HTMLElement>(null);
  const progress = useElementScrollProgress(trackRef, 'sticky-track');
  const reducedMotion = useReducedMotion();

  const splitMotion = computeSplitHorizonMotion(progress, reducedMotion);
  const contentY = computeParallaxOffset(progress, -18, reducedMotion);
  const headlineScale = reducedMotion ? 1 : Number((1 + progress * 0.025).toFixed(4));

  return (
    <section
      ref={trackRef}
      data-testid="subpage-scroll-hero"
      data-scroll-progress={progress.toFixed(3)}
      className={`cobalt-altitude-stage relative text-white ${
        reducedMotion ? 'min-h-[60vh]' : 'min-h-[125vh] md:min-h-[138vh]'
      }`}
    >
      <div
        className={`${
          reducedMotion ? 'relative' : 'sticky top-16'
        } flex min-h-[calc(100vh-4rem)] w-full flex-col justify-between overflow-hidden py-10 md:py-14`}
      >
        <ScrubCabinBackdrop
          progress={progress}
          startFrame={startFrame}
          endFrame={endFrame}
        />

        <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-between px-6 md:px-14">
          {/* Reference Split Telemetry Top Bar */}
          <div className="flex items-center justify-between gap-3 border-b border-white/20 pb-3">
            <span
              className="parallax-layer font-display text-[11px] font-semibold tracking-wider uppercase text-white sm:text-sm whitespace-nowrap"
              style={{
                transform: `translate3d(${Math.min(0, splitMotion.leftX * 0.14)}px, 0, 0)`,
              }}
            >
              {kickerLeft}
            </span>
            <span
              className="parallax-layer font-display text-[11px] font-semibold tracking-wider uppercase text-white/90 sm:text-sm whitespace-nowrap text-right"
              style={{
                transform: `translate3d(${Math.max(0, splitMotion.rightX * 0.14)}px, 0, 0)`,
              }}
            >
              {kickerRight}
            </span>
          </div>

          {/* Main Subpage Hero Content */}
          <div
            className="parallax-layer my-auto grid grid-cols-1 items-center gap-10 py-8 lg:grid-cols-12"
            style={{
              transform: `translate3d(0, ${contentY * 0.35}px, 0)`,
            }}
          >
            <div className={rightSlot ? 'lg:col-span-7' : 'lg:col-span-10'}>
              <p
                className="parallax-layer font-mono-tech text-xs text-[#70BFFF]"
                style={{
                  transform: `translate3d(${reducedMotion ? 0 : Math.round(progress * 14)}px, 0, 0)`,
                }}
              >
                {eyebrow}
              </p>
              <h1
                className="parallax-layer mt-3 origin-left font-display text-4xl font-semibold leading-tight text-white sm:text-5xl"
                style={{
                  transform: `scale(${headlineScale})`,
                }}
              >
                {title}
              </h1>
              <ScrollRevealText
                as="p"
                text={description}
                progress={progress}
                startAt={-0.12}
                endAt={0.55}
                dimOpacity={0.72}
                risePx={3}
                className="mt-4 max-w-2xl text-base leading-relaxed text-white/95 sm:text-lg"
              />
              {children && (
                <div
                  className="parallax-layer mt-7"
                  style={{
                    transform: `translate3d(0, ${reducedMotion ? 0 : Math.round(-progress * 8)}px, 0)`,
                  }}
                >
                  {children}
                </div>
              )}
            </div>

            {rightSlot && (
              <div className="lg:col-span-5">{rightSlot}</div>
            )}
          </div>

          {/* Bottom Compositor Scrub Rail */}
          <div className="space-y-2.5 pt-2">
            {!reducedMotion && (
              <div
                aria-hidden="true"
                className="h-[2px] w-full overflow-hidden bg-white/20"
              >
                <div
                  className="h-full w-full origin-left bg-[#70BFFF]"
                  style={{
                    transform: `scaleX(${Math.max(0.06, progress)})`,
                    willChange: 'transform',
                  }}
                />
              </div>
            )}

            <div className="flex items-center justify-between gap-3 text-xs font-mono-tech text-white/75">
              <span className="whitespace-nowrap">
                <span className="hidden sm:inline">CanCharter Aviation Inc. &middot; </span>
                OPC #703045
              </span>
              {nextSectionId && !reducedMotion && (
                <a
                  href={`#${nextSectionId}`}
                  className="inline-flex min-h-[36px] items-center gap-1.5 text-white/90 transition-colors hover:text-[#70BFFF] whitespace-nowrap shrink-0"
                >
                  <span>Scroll to explore</span>
                  <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
