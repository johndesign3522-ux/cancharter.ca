import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react';
import { HERO_VIDEO, SITE_INFO, STORY_CHAPTERS } from '../data/charterData';
import { useElementScrollProgress, useReducedMotion } from '../hooks/useScrollStory';
import {
  getNearestCachedHeroFrame,
  hasAnyCachedHeroFrame,
  preloadHeroSpan,
  subscribeHeroFrameLoaded,
  warmRemainingFramesWhenIdle,
} from '../utils/frameCache';
import {
  computeChapterLayerStyle,
  computeFrameIndex,
  computeParallaxOffset,
  computeSplitHorizonMotion,
  computeStaggeredItemTransform,
  computeStoryState,
} from '../utils/scrollStory';
import { ScrollRevealText } from './ScrollMotionPrimitives';

interface HeroVideoStoryProps {
  onRequestQuote: () => void;
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  canvasWidth: number,
  canvasHeight: number
) {
  const imgRatio = img.naturalWidth / Math.max(1, img.naturalHeight);
  const canvasRatio = canvasWidth / Math.max(1, canvasHeight);
  let drawW = canvasWidth;
  let drawH = canvasHeight;
  let offsetX = 0;
  let offsetY = 0;

  if (canvasRatio > imgRatio) {
    drawH = canvasWidth / imgRatio;
    offsetY = (canvasHeight - drawH) * 0.5;
  } else {
    drawW = canvasHeight * imgRatio;
    offsetX = (canvasWidth - drawW) * 0.5;
  }

  ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
}

export function HeroVideoStory({ onRequestQuote }: HeroVideoStoryProps) {
  const trackRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scrollProgressRef = useRef(0);
  const smoothProgressRef = useRef(0);
  const lastDrawnFrameRef = useRef(-1);
  const kickDrawRef = useRef<(() => void) | null>(null);
  const hasStartedFullWarmupRef = useRef(false);

  const [manualChapterIndex, setManualChapterIndex] = useState<number | null>(null);
  const [videoDuration, setVideoDuration] = useState(HERO_VIDEO.durationSeconds);
  const [hasScrubFrame, setHasScrubFrame] = useState(() => hasAnyCachedHeroFrame());

  const reducedMotion = useReducedMotion();
  const scrollProgress = useElementScrollProgress(trackRef, 'sticky-track');
  scrollProgressRef.current = scrollProgress;

  const storyState = computeStoryState(scrollProgress, STORY_CHAPTERS, videoDuration);

  const activeChapterIndex =
    reducedMotion && manualChapterIndex !== null
      ? manualChapterIndex
      : storyState.activeChapterIndex;

  const activeChapter = STORY_CHAPTERS[activeChapterIndex] ?? STORY_CHAPTERS[0];

  // Wave 1: Load only the 5 chapter keyframes immediately (~220 KB total) so FCP/load stays crisp.
  // Wave 2: Defer the remaining 91 intermediate scrub frames until browser idle or user scroll.
  useEffect(() => {
    if (reducedMotion) return;

    const cancelEssential = preloadHeroSpan(0, HERO_VIDEO.frameCount - 1, {
      essentialOnly: true,
      concurrency: 3,
    });
    const cancelIdle = warmRemainingFramesWhenIdle(0, HERO_VIDEO.frameCount - 1);

    if (hasAnyCachedHeroFrame()) {
      setHasScrubFrame(true);
    }

    const unsubscribe = subscribeHeroFrameLoaded(() => {
      setHasScrubFrame(true);
      kickDrawRef.current?.();
    });

    return () => {
      cancelEssential();
      cancelIdle();
      unsubscribe();
    };
  }, [reducedMotion]);

  // If the user starts scrolling before idle warmup fires, accelerate intermediate frame loading immediately.
  useEffect(() => {
    if (reducedMotion || hasStartedFullWarmupRef.current || scrollProgress <= 0.005) {
      return;
    }
    hasStartedFullWarmupRef.current = true;
    return preloadHeroSpan(0, HERO_VIDEO.frameCount - 1, {
      essentialOnly: false,
      concurrency: 4,
    });
  }, [scrollProgress, reducedMotion]);

  // Demand-driven 60fps canvas scrub loop: settles cleanly and stops burning CPU when idle.
  useEffect(() => {
    if (reducedMotion) return;
    let rafId = 0;

    const renderTick = () => {
      rafId = 0;
      const targetProgress = scrollProgressRef.current;
      const diff = targetProgress - smoothProgressRef.current;
      const stillSettling = Math.abs(diff) > 0.0005;

      if (stillSettling) {
        smoothProgressRef.current += diff * 0.28;
      } else {
        smoothProgressRef.current = targetProgress;
      }

      const p = smoothProgressRef.current;
      const video = videoRef.current;
      const canvas = canvasRef.current;

      if (video && !video.paused) {
        video.pause();
      }
      if (video && video.readyState >= 1 && !video.seeking) {
        const desiredVideoTime = Math.min(
          Math.max(0, p * (videoDuration - 0.06)),
          videoDuration - 0.06
        );
        if (Math.abs(video.currentTime - desiredVideoTime) > 0.14) {
          video.currentTime = desiredVideoTime;
        }
      }

      if (canvas) {
        const rect = canvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const targetW = Math.max(1, Math.round(rect.width * dpr));
        const targetH = Math.max(1, Math.round(rect.height * dpr));
        if (canvas.width !== targetW || canvas.height !== targetH) {
          canvas.width = targetW;
          canvas.height = targetH;
          lastDrawnFrameRef.current = -1;
        }

        const desiredFrame = computeFrameIndex(p, HERO_VIDEO.frameCount);
        if (desiredFrame !== lastDrawnFrameRef.current || lastDrawnFrameRef.current === -1) {
          const bestImg = getNearestCachedHeroFrame(desiredFrame);
          if (bestImg) {
            const ctx = canvas.getContext('2d');
            if (ctx) {
              drawCoverImage(ctx, bestImg, canvas.width, canvas.height);
              lastDrawnFrameRef.current = desiredFrame;
            }
          }
        }
      }

      if (stillSettling) {
        rafId = window.requestAnimationFrame(renderTick);
      }
    };

    const scheduleTick = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(renderTick);
      }
    };

    kickDrawRef.current = scheduleTick;
    scheduleTick();

    return () => {
      kickDrawRef.current = null;
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion, videoDuration]);

  useEffect(() => {
    if (!reducedMotion) {
      kickDrawRef.current?.();
    }
  }, [scrollProgress, hasScrubFrame, reducedMotion]);

  useEffect(() => {
    if (!reducedMotion) return;
    const video = videoRef.current;
    if (video && !video.paused) {
      video.pause();
    }
  }, [reducedMotion]);

  const jumpToChapter = (index: number) => {
    const chapter = STORY_CHAPTERS[index];
    if (!chapter) return;

    if (reducedMotion) {
      setManualChapterIndex(index);
      const video = videoRef.current;
      if (video && video.readyState >= 1) {
        video.currentTime = chapter.videoSeconds;
      }
      return;
    }

    const track = trackRef.current;
    if (!track) return;
    const viewportHeight = window.innerHeight || 900;
    const scrollable = Math.max(1, track.offsetHeight - viewportHeight);
    const midpoint = (chapter.startProgress + chapter.endProgress) / 2;
    const targetScrollY = track.offsetTop + scrollable * midpoint;
    window.scrollTo({ top: targetScrollY, behavior: 'smooth' });
  };

  const videoParallaxY = computeParallaxOffset(scrollProgress, -36, reducedMotion);
  const videoScale = reducedMotion ? 1 : 1 + scrollProgress * 0.14;
  const splitMotion = computeSplitHorizonMotion(storyState.chapterLocalProgress, reducedMotion);
  const showCanvasScrub = !reducedMotion && hasScrubFrame;

  return (
    <section
      id="story"
      ref={trackRef}
      aria-label="Private jet cabin scroll-through story"
      data-testid="hero-story-section"
      data-active-chapter={activeChapter.id}
      data-scroll-progress={storyState.clampedProgress.toFixed(3)}
      className={`relative bg-[#1E4D89] text-white ${
        reducedMotion ? 'min-h-[92vh]' : 'min-h-[420vh]'
      }`}
    >
      <div
        className={`${
          reducedMotion ? 'relative min-h-[92vh]' : 'sticky top-0 h-screen'
        } w-full overflow-hidden bg-[#1E4D89]`}
      >
        {/* Depth Layer 1: Paused 1080p Poster/Video + Demand-Driven Canvas Scroll Scrubbing */}
        <div
          className="parallax-layer absolute inset-0 h-full w-full"
          style={{
            transform: `translate3d(0, ${videoParallaxY}px, 0) scale(${videoScale.toFixed(4)})`,
          }}
        >
          <video
            ref={videoRef}
            src={HERO_VIDEO.src}
            poster={HERO_VIDEO.poster}
            muted
            loop
            playsInline
            preload="none"
            onLoadedMetadata={(e) => {
              const dur = e.currentTarget.duration;
              if (Number.isFinite(dur) && dur > 0) {
                setVideoDuration(dur);
              }
            }}
            data-testid="hero-video"
            aria-label="Scroll-through walkthrough of private charter jet boarding, galley, main cabin, and aft stateroom"
            className="h-full w-full object-cover"
          />
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            data-testid="hero-scrub-canvas"
            className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-150 ${
              showCanvasScrub ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </div>

        {/* Reference Atmospheric Sky Tint & Contrast Veil */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(22, 60, 112, 0.55) 0%, rgba(16, 42, 82, 0.25) 48%, rgba(6, 20, 44, 0.82) 100%)',
          }}
        />

        {/* Foreground: Reference Split Typography + Scrubbing Cabin Chapters */}
        <div className="relative z-10 mx-auto flex h-full max-w-[1360px] flex-col justify-between px-6 pb-6 pt-20 md:px-14 md:pb-8 md:pt-24">
          {/* Top Reference Split Display Words */}
          <div className="flex items-center justify-between gap-3 border-b border-white/20 pb-3">
            <span
              className="parallax-layer font-display text-[11px] font-semibold tracking-wider uppercase text-white sm:text-base whitespace-nowrap"
              style={{
                transform: `translate3d(${Math.min(0, splitMotion.leftX * 0.16)}px, 0, 0)`,
              }}
            >
              {activeChapter.splitLeft}
            </span>
            <span className="font-mono-tech hidden text-xs text-white/90 lg:inline">
              Quebec OPC {SITE_INFO.opcPermitNumber} &middot; 6,300+ North American Airports
            </span>
            <span
              className="parallax-layer font-display text-[11px] font-semibold tracking-wider uppercase text-white sm:text-base whitespace-nowrap text-right"
              style={{
                transform: `translate3d(${Math.max(0, splitMotion.rightX * 0.16)}px, 0, 0)`,
              }}
            >
              {activeChapter.splitRight}
            </span>
          </div>

          {/* Center-Left / Center-Right Floating Editorial Chapter Narrative */}
          <div className="relative min-h-[250px] sm:min-h-[280px]">
            {STORY_CHAPTERS.map((chapter, idx) => {
              const motion = computeChapterLayerStyle(
                reducedMotion ? activeChapter.startProgress + 0.05 : scrollProgress,
                chapter,
                idx,
                STORY_CHAPTERS.length,
                reducedMotion
              );
              const isCurrent = idx === activeChapterIndex;
              const alignClass =
                chapter.alignment === 'right'
                  ? 'ml-auto text-right items-end'
                  : chapter.alignment === 'center'
                    ? 'mx-auto text-center items-center'
                    : 'mr-auto text-left items-start';

              return (
                <div
                  key={chapter.id}
                  aria-hidden={!isCurrent}
                  className={`absolute inset-x-0 top-1/2 -translate-y-1/2 ${
                    isCurrent ? 'pointer-events-auto z-20' : 'pointer-events-none z-10'
                  }`}
                >
                  <div
                    className={`card-glass-dark flex max-w-2xl flex-col px-6 py-6 md:px-8 md:py-7 ${alignClass}`}
                    style={{
                      opacity: motion.opacity,
                      transform: `translate3d(0, ${motion.translateY}px, 0) scale(${motion.scale})`,
                      willChange: 'transform, opacity',
                    }}
                  >
                    <p className="font-mono-tech text-xs font-medium text-[#70BFFF]">
                      0{idx + 1}. {chapter.label}
                    </p>

                    {isCurrent ? (
                      <h1
                        data-testid="hero-chapter-title"
                        className="mt-2 font-display text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl"
                      >
                        {chapter.title}
                      </h1>
                    ) : (
                      <p className="mt-2 font-display text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
                        {chapter.title}
                      </p>
                    )}

                    <ScrollRevealText
                      as="p"
                      text={chapter.subtitle}
                      progress={storyState.chapterLocalProgress}
                      startAt={-0.18}
                      endAt={0.55}
                      dimOpacity={0.72}
                      risePx={3}
                      className="mt-3 max-w-xl text-base leading-relaxed text-white/95 sm:text-lg"
                    />

                    <div
                      className={`mt-6 flex flex-wrap items-center gap-4 ${
                        chapter.alignment === 'right'
                          ? 'justify-end'
                          : chapter.alignment === 'center'
                            ? 'justify-center'
                            : 'justify-start'
                      }`}
                    >
                      <button
                        type="button"
                        tabIndex={isCurrent ? 0 : -1}
                        onClick={onRequestQuote}
                        className="btn-primary-sky inline-flex min-h-[44px] items-center gap-2 px-5 py-2.5 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Request a Charter Quote
                      </button>
                      <a
                        href={SITE_INFO.googleMapsDirectionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        tabIndex={isCurrent ? 0 : -1}
                        className="btn-glass-light inline-flex min-h-[44px] items-center gap-2 px-4 py-2.5 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap shrink-0"
                      >
                        <MapPin className="h-4 w-4 text-[#70BFFF]" aria-hidden="true" />
                        <span>Open Google Maps Directions</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Reference Vital Spec Strip + Scroll Chapters */}
          <div className="space-y-3 border-t border-white/20 pt-3">
            {/* Reference lower-third key data band (staggered kinetic readiness on scroll) */}
            <div className="hidden grid-cols-4 gap-4 pb-1 text-xs md:grid">
              {[
                { label: 'Brokerage', value: SITE_INFO.brandName, tabular: false },
                { label: 'North America Reach', value: '6,300+ Airports', tabular: true },
                { label: 'Fleet Spectrum', value: 'Piston to VIP Airliners', tabular: false },
                {
                  label: 'Consumer Protection',
                  value: `OPC ${SITE_INFO.opcPermitNumber} (FICAV)`,
                  tabular: false,
                },
              ].map((spec, idx) => {
                const specMotion = computeStaggeredItemTransform(
                  idx,
                  4,
                  scrollProgress,
                  { startAt: 0, endAt: 0.25, risePx: 8, minOpacity: 0.8, scaleFrom: 0.985 },
                  reducedMotion
                );
                return (
                  <div
                    key={spec.label}
                    className="parallax-layer"
                    style={{
                      opacity: specMotion.opacity,
                      transform: `translate3d(0, ${specMotion.translateY}px, 0) scale(${specMotion.scale})`,
                    }}
                  >
                    <p className="text-white/70">{spec.label}</p>
                    <p
                      className={`font-mono-tech mt-0.5 font-medium text-white ${
                        spec.tabular ? 'tabular-nums' : ''
                      }`}
                    >
                      {spec.value}
                    </p>
                  </div>
                );
              })}
            </div>

            {!reducedMotion && (
              <div
                aria-hidden="true"
                className="h-[2px] w-full overflow-hidden bg-white/25"
              >
                <div
                  className="h-full w-full origin-left bg-[#70BFFF]"
                  style={{
                    transform: `scaleX(${Math.max(0.02, storyState.clampedProgress)})`,
                    willChange: 'transform',
                  }}
                />
              </div>
            )}

            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div
                role="tablist"
                aria-label="Cabin walkthrough chapters"
                className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-2"
              >
                {STORY_CHAPTERS.map((chapter, idx) => {
                  const isActive = idx === activeChapterIndex;
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => jumpToChapter(idx)}
                      className={`font-mono-tech min-h-[42px] rounded-[4px] border px-3.5 py-2 text-left text-xs transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'border-[#38A3E8] bg-[#0076BA] text-white'
                          : 'border-white/20 bg-[#061830]/75 text-white/80 hover:border-white/45 hover:text-white'
                      }`}
                    >
                      0{idx + 1}. {chapter.label}
                    </button>
                  );
                })}
              </div>

              {!reducedMotion && (
                <a
                  href="#manifesto"
                  className="font-mono-tech inline-flex min-h-[40px] items-center gap-2 self-start text-xs text-white/90 transition-colors hover:text-[#70BFFF] md:self-auto whitespace-nowrap shrink-0"
                >
                  <span>Scroll to explore</span>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
