import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, Plane, ShieldCheck } from 'lucide-react';
import { CHARTER_ROUTES, SITE_INFO, type CharterRoute } from '../data/charterData';
import type { PageRoute } from '../data/cancharterPages';
import { useElementScrollProgress, useReducedMotion } from '../hooks/useScrollStory';
import {
  computeOrbitalRotation,
  computeParallaxOffset,
  computeScrollStageTransform,
  computeSplitHorizonMotion,
  computeStaggeredCardParallax,
  computeTickerIndex,
  computeWheelRowFocus,
} from '../utils/scrollStory';
import {
  ScrollRevealText,
  ScrollRuleDivider,
  ScrollStaggerElement,
} from './ScrollMotionPrimitives';

interface PageTransitionShellProps {
  routeKey: string;
  children: ReactNode;
}

export function PageTransitionShell({ routeKey, children }: PageTransitionShellProps) {
  const reducedMotion = useReducedMotion();
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setEntered(true);
      return;
    }
    setEntered(false);
    const id = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => setEntered(true));
    });
    return () => window.cancelAnimationFrame(id);
  }, [routeKey, reducedMotion]);

  return (
    <div
      key={routeKey}
      data-testid="page-transition-shell"
      data-entered={entered ? 'true' : 'false'}
      className="transition-all duration-300 ease-out"
      style={{
        opacity: entered ? 1 : 0,
        transform: entered || reducedMotion ? 'translate3d(0, 0, 0)' : 'translate3d(0, 18px, 0)',
      }}
    >
      {children}
    </div>
  );
}

/**
 * Reference video 00:08 cerulean manifesto sky band with word-by-word scroll illumination.
 */
export function ManifestoSkyBand({ onNavigate }: { onNavigate: (path: PageRoute) => void }) {
  const ref = useRef<HTMLElement>(null);
  const progress = useElementScrollProgress(ref, 'viewport-pass');
  const reducedMotion = useReducedMotion();
  const textMotion = computeScrollStageTransform(
    progress,
    { depthY: -34, scaleFrom: 0.97, scaleTo: 1.02, fadeInEnd: 0.1 },
    reducedMotion
  );
  const kickerX = computeParallaxOffset(progress, -24, reducedMotion);

  return (
    <section
      id="manifesto"
      ref={ref}
      aria-label="CanCharter Charter Brokerage Promise"
      className="relative overflow-hidden py-28 text-white md:py-36"
      style={{
        background: 'linear-gradient(180deg, #1E4D89 0%, #3E7CC1 58%, #8ABCE8 100%)',
      }}
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-14">
        <div
          className="parallax-layer max-w-5xl"
          style={{
            transform: `translate3d(0, ${textMotion.translateY}px, 0) scale(${textMotion.scale})`,
            opacity: textMotion.opacity,
          }}
        >
          <p
            className="parallax-layer font-mono-tech text-xs text-white/90"
            style={{ transform: `translate3d(${kickerX * 0.4}px, 0, 0)` }}
          >
            CanCharter Aviation Inc. &middot; Dorval, Montreal
          </p>
          <ScrollRevealText
            as="h2"
            text="We book everything from very light jets to airliners, matching hand-selected charter operators worldwide to your exact itinerary and schedule."
            progress={progress}
            startAt={0.08}
            endAt={0.45}
            dimOpacity={0.22}
            risePx={7}
            dataTestId="manifesto-word-reveal"
            className="mt-5 font-display text-3xl font-medium leading-tight tracking-tight text-white sm:text-5xl lg:text-[3.25rem]"
          />

          <ScrollRuleDivider colorClass="bg-white/35" className="mt-10" />

          <div className="mt-6 flex flex-wrap items-center justify-between gap-6 text-sm">
            <ScrollStaggerElement index={0} total={2} progress={progress} startAt={0.18} endAt={0.46}>
              <p className="max-w-xl text-white/95">
                Operating as Agent of the Customer under NBAA best practices and Quebec
                OPC Permit {SITE_INFO.opcPermitNumber}.
              </p>
            </ScrollStaggerElement>
            <ScrollStaggerElement index={1} total={2} progress={progress} startAt={0.22} endAt={0.48}>
              <div className="flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="inline-flex min-h-[40px] items-center gap-1.5 font-medium text-white underline underline-offset-4 hover:text-[#061830] cursor-pointer"
                >
                  <span>About Our Brokerage</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/brokers-disclaimer')}
                  className="inline-flex min-h-[40px] items-center gap-1.5 font-medium text-white/90 underline underline-offset-4 hover:text-white cursor-pointer"
                >
                  <span>Broker&rsquo;s Disclaimer</span>
                </button>
              </div>
            </ScrollStaggerElement>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Reference video 00:09–00:14 Split-Horizon band adapted for opposing scroll-scrubbing copy + word display + aircraft zoom.
 */
interface SplitHorizonBandProps {
  leftWord: string;
  rightWord: string;
  subtitle: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  actionLabel?: string;
  onAction?: () => void;
  variant?: 'sky' | 'light';
}

export function SplitHorizonBand({
  leftWord,
  rightWord,
  subtitle,
  description,
  imageSrc,
  imageAlt,
  actionLabel,
  onAction,
  variant = 'light',
}: SplitHorizonBandProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const progress = useElementScrollProgress(sectionRef, 'viewport-pass');
  const reducedMotion = useReducedMotion();
  const motion = computeSplitHorizonMotion(progress, reducedMotion);
  const imgZoom = reducedMotion ? 1 : Number((1.1 - progress * 0.1).toFixed(4));

  const isSky = variant === 'sky';

  return (
    <section
      ref={sectionRef}
      aria-label={`${leftWord} ${rightWord}`}
      className={`relative overflow-hidden pt-24 pb-20 md:pt-32 md:pb-28 ${
        isSky
          ? 'bg-[#8ABCE8] text-[#061830]'
          : 'bg-[#DCE7F1] text-[#061830]'
      }`}
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-14">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div
            className="parallax-layer lg:col-span-4 lg:pt-4"
            style={{
              transform: `translate3d(${motion.leftX * 0.25}px, 0, 0)`,
            }}
          >
            <ScrollRevealText
              as="h2"
              text={leftWord}
              progress={progress}
              startAt={0.05}
              endAt={0.34}
              dimOpacity={0.3}
              risePx={5}
              className="font-display text-4xl font-semibold tracking-tight text-[#061830] sm:text-5xl"
            />
            <ScrollRevealText
              as="p"
              text={subtitle}
              progress={progress}
              startAt={0.09}
              endAt={0.38}
              dimOpacity={0.32}
              risePx={4}
              className="mt-4 max-w-xs text-sm font-medium leading-relaxed text-[#061830]/85"
            />
          </div>

          <div
            className="parallax-layer overflow-hidden rounded-[10px] border border-[#061830]/15 bg-white shadow-sm lg:col-span-4"
            style={{
              transform: `scale(${motion.centerScale})`,
            }}
          >
            <img
              src={imageSrc}
              alt={imageAlt}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              style={{
                transform: `scale(${imgZoom})`,
                willChange: 'transform',
              }}
              className="h-[280px] w-full object-cover transition-transform duration-150 sm:h-[340px]"
            />
          </div>

          <div
            className="parallax-layer lg:col-span-4 lg:pt-4 lg:text-right"
            style={{
              transform: `translate3d(${motion.rightX * 0.25}px, 0, 0)`,
            }}
          >
            <ScrollRevealText
              as="h2"
              text={rightWord}
              progress={progress}
              startAt={0.06}
              endAt={0.36}
              dimOpacity={0.3}
              risePx={5}
              className="font-display text-4xl font-semibold tracking-tight text-[#061830] sm:text-5xl"
            />
            <ScrollRevealText
              as="p"
              text={description}
              progress={progress}
              startAt={0.11}
              endAt={0.42}
              dimOpacity={0.3}
              risePx={4}
              className="mt-4 text-base leading-relaxed text-[#2C3B50]"
            />
            {actionLabel && onAction && (
              <ScrollStaggerElement index={0} total={1} progress={progress} startAt={0.18} endAt={0.44}>
                <button
                  type="button"
                  onClick={onAction}
                  className="btn-navy-solid mt-6 inline-flex min-h-[44px] items-center gap-2 px-5 py-2.5 text-sm whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{actionLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </ScrollStaggerElement>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Reference video 00:22–00:32 ("FLY ANYWHERE ->" vertical scrolling destination wheel)
 * with word-by-word text display and scroll-driven destination focus luminance.
 */
interface VerticalDestinationWheelProps {
  onSelectRouteForQuote: (from: string, to: string) => void;
  onNavigate: (path: PageRoute) => void;
}

export function VerticalDestinationWheel({
  onSelectRouteForQuote,
  onNavigate,
}: VerticalDestinationWheelProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const progress = useElementScrollProgress(sectionRef, 'viewport-pass');
  const reducedMotion = useReducedMotion();
  const [manualIndex, setManualIndex] = useState<number | null>(null);

  const scrollIndex = computeTickerIndex(progress, CHARTER_ROUTES.length);
  const activeIndex = manualIndex !== null ? manualIndex : scrollIndex;
  const activeRoute: CharterRoute = CHARTER_ROUTES[activeIndex] ?? CHARTER_ROUTES[0];

  const wheelY = computeParallaxOffset(progress, -42, reducedMotion);
  const copyMotion = computeScrollStageTransform(
    progress,
    { depthX: -22, depthY: 18, fadeInEnd: 0.1 },
    reducedMotion
  );
  const codeMotion = computeScrollStageTransform(
    progress,
    { depthY: -22, scaleFrom: 0.94, scaleTo: 1.06, fadeInEnd: 0.1 },
    reducedMotion
  );

  return (
    <section
      id="destinations"
      ref={sectionRef}
      aria-label="Tell us where, we'll get you there"
      className="cobalt-altitude-stage relative overflow-hidden py-24 text-white md:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-14">
        <ScrollRuleDivider colorClass="bg-white/20" className="mb-12" />
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div
            className="parallax-layer lg:col-span-5"
            style={{
              transform: `translate3d(${copyMotion.translateX * 0.4}px, ${copyMotion.translateY * 0.45}px, 0)`,
              opacity: copyMotion.opacity,
            }}
          >
            <p className="font-mono-tech text-xs text-[#70BFFF]">
              Worldwide Coverage
            </p>
            <ScrollRevealText
              as="h2"
              text="Tell Us Where, We’ll Get You There"
              progress={progress}
              startAt={0.1}
              endAt={0.44}
              dimOpacity={0.24}
              risePx={6}
              className="mt-3 font-display text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl"
            />
            <ScrollRevealText
              as="p"
              text="Direct charter sourcing across North America, Central America, the Caribbean, South America, Europe, Africa, Asia, and Oceania."
              progress={progress}
              startAt={0.16}
              endAt={0.5}
              dimOpacity={0.26}
              risePx={4}
              className="mt-5 text-base leading-relaxed text-white/90 sm:text-lg"
            />
            <ScrollStaggerElement index={0} total={1} progress={progress} startAt={0.24} endAt={0.52}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    onSelectRouteForQuote(activeRoute.origin, activeRoute.destination)
                  }
                  className="btn-primary-sky inline-flex min-h-[44px] items-center gap-2 px-5 py-2.5 text-sm whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Quote {activeRoute.destination}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/locations')}
                  className="btn-glass-light inline-flex min-h-[44px] items-center gap-2 px-5 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>All Worldwide Regions</span>
                </button>
              </div>
            </ScrollStaggerElement>
          </div>

          <div
            className="parallax-layer flex items-center justify-center lg:col-span-2"
            style={{
              transform: `translate3d(0, ${codeMotion.translateY * 0.5}px, 0) scale(${codeMotion.scale})`,
            }}
          >
            <div className="font-mono-tech card-glass-dark flex items-center gap-3 px-4 py-3 text-sm font-semibold text-white">
              <span className="text-[#70BFFF]">YUL</span>
              <Plane className="h-4 w-4 text-white" aria-hidden="true" />
              <span>{activeRoute.destinationCode}</span>
            </div>
          </div>

          <div
            className="parallax-layer flex flex-col gap-2 lg:col-span-5"
            style={{ transform: `translate3d(0, ${wheelY * 0.4}px, 0)` }}
          >
            {CHARTER_ROUTES.map((route, idx) => {
              const rowFocus = computeWheelRowFocus(idx, activeIndex, reducedMotion);
              return (
                <button
                  key={route.id}
                  type="button"
                  onClick={() => setManualIndex(idx)}
                  style={{
                    opacity: rowFocus.opacity,
                    transform: `scale(${rowFocus.scale})`,
                  }}
                  className={`flex min-h-[54px] w-full items-center justify-between gap-4 rounded-[6px] border px-5 py-3 text-left transition-all duration-200 cursor-pointer ${
                    rowFocus.isFocused
                      ? 'border-white/50 bg-[#061830] text-white shadow-lg'
                      : 'border-white/15 bg-white/8 text-white/85 hover:border-white/35 hover:text-white'
                  }`}
                >
                  <span className="font-display text-lg font-medium">
                    {route.destination}
                  </span>
                  <span className="font-mono-tech tabular-nums text-xs text-[#70BFFF] whitespace-nowrap shrink-0">
                    {route.region}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Reference video 00:33–00:38 Staggered crisp white boarding-pass cards over rotating cobalt globe arc.
 */
interface BoardingPassDualBandProps {
  onNavigate: (path: PageRoute) => void;
}

export function BoardingPassDualBand({ onNavigate }: BoardingPassDualBandProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const progress = useElementScrollProgress(sectionRef, 'viewport-pass');
  const reducedMotion = useReducedMotion();
  const { cardOneY, cardTwoY } = computeStaggeredCardParallax(progress, reducedMotion);
  const globeRot = computeOrbitalRotation(progress, 36, reducedMotion);

  const coverageStats = [
    { label: 'United States', value: '~5,200' },
    { label: 'Canada', value: '1,000+' },
    { label: 'Fleet Classes', value: '9' },
    { label: 'Languages', value: 'EN · FR · IT' },
  ];

  return (
    <section
      ref={sectionRef}
      aria-label="Quebec Consumer Protection and Airport Coverage"
      className="relative overflow-hidden bg-[#0C295A] py-24 text-white md:py-32"
    >
      {/* Scroll-rotating architectural globe vector behind cards (ref 00:33–00:38) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 600"
        style={{
          transform: `translate(-50%, -50%) rotate(${globeRot}deg)`,
          willChange: 'transform',
        }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[540px] opacity-25 transition-transform duration-150"
        fill="none"
      >
        <circle cx="300" cy="300" r="240" stroke="white" strokeWidth="1" strokeDasharray="3 5" />
        <ellipse cx="300" cy="300" rx="240" ry="90" stroke="white" strokeWidth="1" strokeDasharray="3 5" />
        <ellipse cx="300" cy="300" rx="110" ry="240" stroke="white" strokeWidth="1" strokeDasharray="3 5" />
        <path d="M135 215 Q300 130 465 215" stroke="#70BFFF" strokeWidth="1.5" />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1360px] px-6 md:px-14">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Card 1: Physical White Boarding Pass — OPC Permit #703045 */}
          <div
            className="parallax-layer card-light-architectural p-8 text-[#061830] shadow-xl lg:col-span-6"
            style={{ transform: `translate3d(0, ${cardOneY * 0.42}px, 0)` }}
          >
            <div className="flex items-start justify-between gap-4 border-b border-dashed border-[#061830]/20 pb-6">
              <div>
                <p className="font-mono-tech text-xs text-[#0076BA]">
                  Quebec Travel Agency License
                </p>
                <span className="mt-1 block font-display text-4xl font-semibold tabular-nums text-[#061830] sm:text-5xl">
                  OPC #703045
                </span>
              </div>
              {/* Authentic boarding pass barcode SVG accent */}
              <svg width="56" height="44" viewBox="0 0 56 44" aria-hidden="true" className="shrink-0 opacity-85">
                <rect x="0" y="0" width="3" height="44" fill="#061830" />
                <rect x="6" y="0" width="1.5" height="44" fill="#061830" />
                <rect x="11" y="0" width="4" height="44" fill="#061830" />
                <rect x="18" y="0" width="2" height="44" fill="#061830" />
                <rect x="23" y="0" width="5" height="44" fill="#061830" />
                <rect x="31" y="0" width="1.5" height="44" fill="#061830" />
                <rect x="35" y="0" width="3" height="44" fill="#061830" />
                <rect x="41" y="0" width="2" height="44" fill="#061830" />
                <rect x="46" y="0" width="4" height="44" fill="#061830" />
                <rect x="53" y="0" width="3" height="44" fill="#061830" />
              </svg>
            </div>

            <div className="mt-6 flex items-center gap-2.5 text-sm font-medium text-[#061830]">
              <ShieldCheck className="h-5 w-5 text-[#0076BA]" aria-hidden="true" />
              <span>End-User Supplier Bankruptcy Protection (0.01% FICAV)</span>
            </div>

            <ScrollRevealText
              as="p"
              text="Every quote issued by CanCharter Aviation Inc includes supplier bankruptcy protection administered by the Office of Consumer Protection in Quebec — protection unavailable when booking directly with aircraft operators."
              progress={progress}
              startAt={0.14}
              endAt={0.46}
              dimOpacity={0.28}
              risePx={4}
              className="mt-4 text-base leading-relaxed text-[#3D4B5F]"
            />

            <div className="mt-6 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => onNavigate('/brokers-disclaimer')}
                className="btn-navy-solid inline-flex min-h-[44px] items-center gap-2 px-4 py-2 text-sm whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Read Broker&rsquo;s Disclaimer</span>
              </button>
              <a
                href={SITE_INFO.opcFicavUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1 text-sm font-medium text-[#0076BA] underline underline-offset-4 hover:text-[#061830]"
              >
                <span>Quebec OPC Details</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Card 2: Physical White Boarding Pass — 6,300+ Airports */}
          <div
            className="parallax-layer card-light-architectural p-8 text-[#061830] shadow-xl lg:col-span-6 lg:mt-16"
            style={{ transform: `translate3d(0, ${cardTwoY * 0.42}px, 0)` }}
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-dashed border-[#061830]/20 pb-6">
              <div>
                <p className="font-mono-tech text-xs text-[#CC4C26]">
                  Custom Charter Routing
                </p>
                <span className="mt-1 flex items-center gap-3 font-display text-3xl font-semibold tabular-nums text-[#061830] sm:text-4xl">
                  <span>YUL</span>
                  <Plane className="h-6 w-6 text-[#0076BA]" aria-hidden="true" />
                  <span>6,300+ Airports</span>
                </span>
              </div>
              <span className="font-mono-tech text-xs font-medium text-[#3D4B5F]">
                Dorval, QC
              </span>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {coverageStats.map((stat, idx) => (
                <ScrollStaggerElement
                  key={stat.label}
                  index={idx}
                  total={coverageStats.length}
                  progress={progress}
                  startAt={0.14}
                  endAt={0.44}
                  risePx={14}
                >
                  <p className="text-xs text-[#4F5D72]">{stat.label}</p>
                  <p className="mt-1 font-display text-xl font-semibold tabular-nums text-[#061830]">
                    {stat.value}
                  </p>
                </ScrollStaggerElement>
              ))}
            </div>

            <ScrollRevealText
              as="p"
              text="Operating from Dorval minutes from Montreal-Trudeau International Airport, we coordinate departures through private FBO terminals or main terminals to reach cities and remote airstrips alike."
              progress={progress}
              startAt={0.18}
              endAt={0.5}
              dimOpacity={0.28}
              risePx={4}
              className="mt-6 text-base leading-relaxed text-[#3D4B5F]"
            />

            <div className="mt-6">
              <button
                type="button"
                onClick={() => onNavigate('/request-quote')}
                className="btn-primary-sky inline-flex min-h-[44px] items-center gap-2 px-5 py-2.5 text-sm whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Open Full Charter Request Form</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
