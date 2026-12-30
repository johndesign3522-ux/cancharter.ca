import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { ALL_AIRCRAFT_CLASSES, type PageRoute } from '../data/cancharterPages';
import { useElementScrollProgress, useReducedMotion } from '../hooks/useScrollStory';
import {
  computeParallaxOffset,
  computeStaggeredItemTransform,
} from '../utils/scrollStory';
import {
  ScrollRevealText,
  ScrollRuleDivider,
  ScrollStaggerElement,
} from './ScrollMotionPrimitives';

interface FleetSectionProps {
  onSelectFleetCategory: (categoryId: string) => void;
  onRequestQuoteWithFleet: (fleetName: string) => void;
  onNavigate: (route: PageRoute) => void;
}

/**
 * Reference video 00:42–00:54 asymmetric 2-row + 3-col dark midnight fleet grid
 * with headline wipe, staggered card entrances, aperture zooms, and full-width airport reach banner.
 */
export function FleetSection({
  onSelectFleetCategory,
  onRequestQuoteWithFleet,
  onNavigate,
}: FleetSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const progress = useElementScrollProgress(sectionRef, 'viewport-pass');
  const reducedMotion = useReducedMotion();

  const heavyJet = ALL_AIRCRAFT_CLASSES[6]; // Heavy Jets
  const veryLightJet = ALL_AIRCRAFT_CLASSES[3]; // Very Light Jets
  const midSizeJet = ALL_AIRCRAFT_CLASSES[5]; // Mid-size Jets
  const turboprop = ALL_AIRCRAFT_CLASSES[1]; // Turboprop Aircraft
  const airliner = ALL_AIRCRAFT_CLASSES[2]; // Turboprop Airliners
  const vipAirliner = ALL_AIRCRAFT_CLASSES[8]; // VIP Jet Airliners

  const leftColY = computeParallaxOffset(progress, -22, reducedMotion);
  const rightColY = computeParallaxOffset(progress, 22, reducedMotion);
  const topShowcaseScale = reducedMotion ? 1 : Number((1.07 - progress * 0.07).toFixed(4));

  return (
    <section
      id="fleet"
      ref={sectionRef}
      aria-label="Specializing in Aircraft Charter Solutions"
      className="midnight-fleet-stage relative overflow-hidden py-24 text-white md:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-14">
        <div className="flex items-center justify-between pb-4 text-xs font-mono-tech text-white/75">
          <span>The Fleet</span>
          <span className="tabular-nums">09 Aircraft Classes</span>
        </div>
        <ScrollRuleDivider colorClass="bg-white/20" />

        <div className="mt-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <ScrollRevealText
              as="h2"
              text="Fleet Solutions"
              startAt={0.08}
              endAt={0.36}
              dimOpacity={0.22}
              risePx={6}
              className="font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl"
            />
            <ScrollRevealText
              as="p"
              text="Nine aircraft categories from piston floatplanes and turboprops to heavy jets and VIP airliners — matched through vetted charter operators."
              startAt={0.12}
              endAt={0.44}
              dimOpacity={0.24}
              risePx={4}
              className="mt-4 text-base leading-relaxed text-white/85"
            />
          </div>
          <ScrollStaggerElement index={0} total={1} startAt={0.12} endAt={0.4} risePx={16}>
            <button
              type="button"
              onClick={() => onNavigate('/aircraft')}
              className="btn-glass-light inline-flex min-h-[44px] items-center gap-2 px-5 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explore All 9 Aircraft Classes</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </ScrollStaggerElement>
        </div>

        {/* Asymmetric Top 2-Column Showcase (Ref 00:44–00:49: Tall Left + Stacked Right) */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <article
            className="parallax-layer card-glass-dark group relative flex flex-col justify-between overflow-hidden lg:col-span-6"
            style={{ transform: `translate3d(0, ${leftColY * 0.35}px, 0)` }}
          >
            <div className="relative h-full min-h-[420px] w-full overflow-hidden">
              <img
                src={heavyJet.image}
                alt={heavyJet.alt}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                style={{ transform: `scale(${topShowcaseScale})` }}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(3,10,29,0.5) 0%, rgba(3,10,29,0.12) 45%, rgba(3,10,29,0.92) 100%)',
                }}
              />
              <div className="absolute inset-x-0 top-0 p-7">
                <h3 className="font-display text-3xl font-semibold text-white">
                  {heavyJet.shortLabel}
                </h3>
              </div>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-7">
                <div className="max-w-md">
                  <p className="font-mono-tech text-xs text-[#70BFFF]">
                    {heavyJet.capacitySummary}
                  </p>
                  <ScrollRevealText
                    as="p"
                    text={heavyJet.description}
                    startAt={0.08}
                    endAt={0.42}
                    dimOpacity={0.3}
                    risePx={3}
                    className="mt-1.5 text-sm leading-relaxed text-white/90"
                  />
                  <button
                    type="button"
                    onClick={() => onRequestQuoteWithFleet(heavyJet.shortLabel)}
                    className="btn-primary-sky mt-4 inline-flex min-h-[40px] items-center px-4 py-2 text-xs font-semibold cursor-pointer"
                  >
                    Quote Heavy Jets
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectFleetCategory(heavyJet.id)}
                  aria-label={`Inspect ${heavyJet.shortLabel} aircraft class`}
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white text-[#061830] transition-transform hover:scale-105 cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>

          <div
            className="parallax-layer flex flex-col gap-6 lg:col-span-6"
            style={{ transform: `translate3d(0, ${rightColY * 0.35}px, 0)` }}
          >
            {[veryLightJet, midSizeJet].map((cat, idx) => {
              const cardStagger = computeStaggeredItemTransform(
                idx,
                2,
                progress,
                { startAt: 0.12, endAt: 0.44, risePx: 16, scaleFrom: 0.96, minOpacity: 0.28 },
                reducedMotion
              );
              return (
                <article
                  key={cat.id}
                  style={{
                    transform: `translate3d(0, ${cardStagger.translateY}px, 0) scale(${cardStagger.scale})`,
                    opacity: cardStagger.opacity,
                  }}
                  className="card-glass-dark group relative min-h-[220px] overflow-hidden"
                >
                  <img
                    src={cat.image}
                    alt={cat.alt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    style={{ transform: `scale(${topShowcaseScale})` }}
                    className="h-60 w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(3,10,29,0.45) 0%, rgba(3,10,29,0.18) 45%, rgba(3,10,29,0.92) 100%)',
                    }}
                  />
                  <div className="absolute inset-x-0 top-0 p-6">
                    <h3 className="font-display text-2xl font-semibold text-white">
                      {cat.shortLabel}
                    </h3>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                    <div className="max-w-md">
                      <p className="font-mono-tech text-xs text-[#70BFFF]">
                        {cat.capacitySummary}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-white/85">
                        {cat.models.slice(0, 2).join(' · ')}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectFleetCategory(cat.id)}
                      aria-label={`Inspect ${cat.shortLabel} aircraft class`}
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white text-[#061830] transition-transform hover:scale-105 cursor-pointer"
                    >
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Lower 3-Column Row (Ref 00:50–00:52: Three staggered atmospheric cards) */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[turboprop, airliner, vipAirliner].map((cat, idx) => {
            const colDepth = idx === 0 ? -18 : idx === 1 ? 12 : 28;
            const colY = computeParallaxOffset(progress, colDepth, reducedMotion);
            const imgScale = reducedMotion ? 1 : Number((1.07 - progress * 0.07).toFixed(4));
            const stagger = computeStaggeredItemTransform(
              idx,
              3,
              progress,
              { startAt: 0.22, endAt: 0.54, risePx: 18, scaleFrom: 0.96, minOpacity: 0.3 },
              reducedMotion
            );
            return (
              <article
                key={cat.id}
                className="parallax-layer card-glass-dark group relative min-h-[250px] overflow-hidden"
                style={{
                  transform: `translate3d(0, ${(colY * 0.35 + stagger.translateY).toFixed(2)}px, 0) scale(${stagger.scale})`,
                  opacity: stagger.opacity,
                }}
              >
                <img
                  src={cat.image}
                  alt={cat.alt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  style={{ transform: `scale(${imgScale})` }}
                  className="h-64 w-full object-cover transition-transform duration-150"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(3,10,29,0.5) 0%, rgba(3,10,29,0.18) 45%, rgba(3,10,29,0.92) 100%)',
                  }}
                />
                <div className="absolute inset-x-0 top-0 p-6">
                  <h3 className="font-display text-2xl font-semibold text-white">
                    {cat.shortLabel}
                  </h3>
                </div>
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                  <div>
                    <p className="font-mono-tech text-xs text-[#70BFFF]">
                      {cat.capacitySummary}
                    </p>
                    <p className="mt-1 text-xs text-white/80">
                      {cat.models.slice(0, 2).join(' · ')}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectFleetCategory(cat.id)}
                    aria-label={`Inspect ${cat.shortLabel} aircraft class`}
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white text-[#061830] transition-transform hover:scale-105 cursor-pointer"
                  >
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Full-Width Horizon Reach Banner (Ref 00:54) with scroll-scrubbed depth + word reveal */}
        <div className="relative mt-16 overflow-hidden rounded-[10px] border border-white/15">
          <img
            src="/assets/cancharter/about-aircraft.jpg"
            alt="CanCharter international business aircraft prepared for ramp departure"
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            style={{
              transform: `scale(${reducedMotion ? 1 : Number((1.09 - progress * 0.09).toFixed(4))})`,
            }}
            className="parallax-layer h-[300px] w-full object-cover transition-transform duration-150 sm:h-[360px]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(3,10,29,0.92) 0%, rgba(3,10,29,0.55) 55%, rgba(3,10,29,0.25) 100%)',
            }}
          />
          <div
            className="parallax-layer absolute inset-0 flex flex-col justify-end p-8 sm:p-12"
            style={{
              transform: `translate3d(${computeParallaxOffset(progress, -24, reducedMotion) * 0.4}px, 0, 0)`,
            }}
          >
            <p className="font-mono-tech text-xs text-[#70BFFF]">
              North American &amp; Worldwide Reach
            </p>
            <ScrollRevealText
              as="p"
              text="6,300+ Airports"
              startAt={0.08}
              endAt={0.36}
              dimOpacity={0.25}
              risePx={6}
              className="mt-2 font-display text-4xl font-semibold tabular-nums text-white sm:text-5xl"
            />
            <ScrollRevealText
              as="p"
              text="Around 5,200 airports across the United States and over 1,000 across Canada — plus international charter destinations around the globe."
              startAt={0.12}
              endAt={0.44}
              dimOpacity={0.28}
              risePx={4}
              className="mt-2 max-w-xl text-sm leading-relaxed text-white/90"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
