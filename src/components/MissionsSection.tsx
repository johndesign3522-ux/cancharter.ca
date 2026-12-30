import { useRef } from 'react';
import { MISSION_PROFILES } from '../data/charterData';
import { useElementScrollProgress, useReducedMotion } from '../hooks/useScrollStory';
import {
  computeParallaxOffset,
  computeScrollStageTransform,
  computeStaggeredItemTransform,
} from '../utils/scrollStory';
import { ScrollRevealText, ScrollRuleDivider } from './ScrollMotionPrimitives';

/**
 * Reference video 00:15–00:21 Asymmetric staggered left/right charter mission photo cards
 * with progressive word display, expanding hairlines, and aperture zoom.
 */
export function MissionsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const progress = useElementScrollProgress(sectionRef, 'viewport-pass');
  const reducedMotion = useReducedMotion();

  const headerMotion = computeScrollStageTransform(
    progress,
    { depthY: -24, fadeInEnd: 0.1 },
    reducedMotion
  );
  const imgZoom = reducedMotion ? 1 : Number((1.09 - progress * 0.09).toFixed(4));

  const cards = [
    ...MISSION_PROFILES,
    {
      id: 'heavy-vip',
      title: 'Heavy Jets & VIP Airliners',
      description:
        'Long-range international executive and delegation cabins seating 10 to 72 passengers across vetted operators worldwide.',
      image: '/assets/cancharter/falcon-interior.jpg',
      alt: 'Dassault Falcon 2000LX executive cabin interior',
    },
  ];

  return (
    <section
      id="missions"
      ref={sectionRef}
      aria-label="Aircraft Charter Services Made Simple"
      className="relative overflow-hidden bg-[#F1F4F8] py-24 text-[#061830] md:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-14">
        <div
          className="parallax-layer max-w-3xl"
          style={{
            transform: `translate3d(0, ${headerMotion.translateY}px, 0)`,
            opacity: headerMotion.opacity,
          }}
        >
          <p className="font-mono-tech text-xs text-[#0076BA]">
            Operator Independent Sourcing
          </p>
          <ScrollRevealText
            as="h2"
            text="Aircraft Charter Services Made Simple"
            progress={progress}
            startAt={0.08}
            endAt={0.38}
            dimOpacity={0.25}
            risePx={6}
            className="mt-2 font-display text-3xl font-semibold leading-tight text-[#061830] sm:text-4xl"
          />
          <ScrollRevealText
            as="p"
            text="Not one carrier fits every charter mission. Because we source independently across vetted fleets, your flight plan selects the aircraft."
            progress={progress}
            startAt={0.12}
            endAt={0.44}
            dimOpacity={0.28}
            risePx={4}
            className="mt-4 text-base leading-relaxed text-[#3D4B5F] sm:text-lg"
          />
        </div>

        <ScrollRuleDivider colorClass="bg-[#061830]/15" className="mt-10" />

        {/* Staggered asymmetric 2-column gallery matching reference video 00:16–00:21 */}
        <div className="mt-12 grid grid-cols-1 gap-x-16 gap-y-12 md:grid-cols-2">
          {cards.map((card, index) => {
            const isRightColumn = index % 2 === 1;
            const depth = isRightColumn ? 34 : -22;
            const offsetY = computeParallaxOffset(progress, depth, reducedMotion);
            const stagger = computeStaggeredItemTransform(
              index,
              cards.length,
              progress,
              { startAt: 0.1, endAt: 0.48, risePx: 18, scaleFrom: 0.96, minOpacity: 0.25 },
              reducedMotion
            );

            return (
              <article
                key={card.id}
                className={`parallax-layer flex flex-col ${
                  isRightColumn ? 'md:mt-14' : ''
                }`}
                style={{
                  transform: `translate3d(0, ${(offsetY * 0.45 + stagger.translateY).toFixed(2)}px, 0) scale(${stagger.scale})`,
                  opacity: stagger.opacity,
                }}
              >
                <div className="card-light-architectural overflow-hidden shadow-sm">
                  <img
                    src={card.image}
                    alt={card.alt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    style={{
                      transform: `scale(${imgZoom})`,
                      willChange: 'transform',
                    }}
                    className="h-64 w-full object-cover transition-transform duration-150 sm:h-72"
                  />
                </div>
                <ScrollRuleDivider colorClass="bg-[#061830]/15" className="mt-5" />
                <div className="flex items-baseline justify-between gap-4 pt-4">
                  <h3 className="font-display text-lg font-semibold text-[#061830]">
                    0{index + 1}. {card.title}
                  </h3>
                  <span className="font-mono-tech text-xs text-[#0076BA] whitespace-nowrap shrink-0">
                    Tailored Charter
                  </span>
                </div>
                <ScrollRevealText
                  as="p"
                  text={card.description}
                  startAt={0.08}
                  endAt={0.42}
                  dimOpacity={0.3}
                  risePx={4}
                  className="mt-2 text-sm leading-relaxed text-[#3D4B5F]"
                />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
