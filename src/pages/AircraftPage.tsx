import { useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ALL_AIRCRAFT_CLASSES } from '../data/cancharterPages';
import { useElementScrollProgress, useReducedMotion } from '../hooks/useScrollStory';
import { computeScrollStageTransform } from '../utils/scrollStory';
import { SplitHorizonBand } from '../components/MotionTransitions';
import {
  ScrollParallaxMedia,
  ScrollRevealText,
  ScrollRuleDivider,
  ScrollStaggerElement,
  SubpageScrollHero,
} from '../components/ScrollMotionPrimitives';

interface AircraftPageProps {
  initialCategoryId?: string;
  onRequestQuoteWithFleet: (fleetName: string) => void;
}

export function AircraftPage({
  initialCategoryId,
  onRequestQuoteWithFleet,
}: AircraftPageProps) {
  const [selectedId, setSelectedId] = useState<string>(
    initialCategoryId && ALL_AIRCRAFT_CLASSES.some((c) => c.id === initialCategoryId)
      ? initialCategoryId
      : ALL_AIRCRAFT_CLASSES[3].id
  );
  const gridRef = useRef<HTMLElement>(null);
  const progress = useElementScrollProgress(gridRef, 'viewport-pass');
  const reducedMotion = useReducedMotion();

  const activeCategory =
    ALL_AIRCRAFT_CLASSES.find((item) => item.id === selectedId) ??
    ALL_AIRCRAFT_CLASSES[0];

  const cardMotion = computeScrollStageTransform(
    progress,
    { depthY: -22, scaleFrom: 0.985, scaleTo: 1.01, fadeInEnd: 0.1 },
    reducedMotion
  );

  return (
    <div className="pt-16">
      <SubpageScrollHero
        kickerLeft="09 Aircraft Classes"
        kickerRight="Piston to VIP"
        eyebrow="Global Fleet Directory"
        title="Aircraft for Charter"
        description="From single-engine floatplanes and King Air turboprops to heavy jets and VIP airliners — if an aircraft exists, we can source it for your route."
        startFrame={42}
        endFrame={95}
        nextSectionId="aircraft-detail"
      >
        <div
          role="tablist"
          aria-label="All 9 aircraft charter categories"
          className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5"
        >
          {ALL_AIRCRAFT_CLASSES.map((category) => {
            const selected = category.id === activeCategory.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setSelectedId(category.id)}
                className={`min-h-[46px] rounded-[6px] border px-3.5 py-2.5 text-left text-xs font-medium transition-colors sm:text-sm cursor-pointer ${
                  selected
                    ? 'border-white bg-[#061830] text-white'
                    : 'border-white/20 bg-white/10 text-white/85 hover:bg-white/20 hover:text-white'
                }`}
              >
                <span className="block font-semibold">{category.shortLabel}</span>
                <span className="font-mono-tech mt-0.5 block text-[11px] text-[#70BFFF]">
                  {category.capacitySummary}
                </span>
              </button>
            );
          })}
        </div>
      </SubpageScrollHero>

      <section
        id="aircraft-detail"
        ref={gridRef}
        className="overflow-hidden bg-[#EEF2F6] py-20 text-[#061830] md:py-28"
      >
        <div className="mx-auto max-w-[1360px] px-6 md:px-14">
          <ScrollRuleDivider colorClass="bg-[#061830]/15" className="mb-12" />

          <div
            className="parallax-layer card-light-architectural grid grid-cols-1 items-start gap-12 p-7 md:p-12 lg:grid-cols-12"
            style={{
              transform: `translate3d(0, ${cardMotion.translateY * 0.45}px, 0) scale(${cardMotion.scale})`,
              opacity: cardMotion.opacity,
            }}
          >
            <ScrollParallaxMedia
              key={activeCategory.id}
              src={activeCategory.image}
              alt={activeCategory.alt}
              heightClass="h-[300px] sm:h-[380px]"
              className="border border-[#061830]/10 bg-[#061830] lg:col-span-6"
            />

            <div className="lg:col-span-6">
              <p className="font-mono-tech text-xs text-[#0076BA]">
                {activeCategory.capacitySummary}
              </p>
              <ScrollRevealText
                key={`heading-${activeCategory.id}`}
                as="h2"
                text={activeCategory.name}
                startAt={0.05}
                endAt={0.32}
                dimOpacity={0.25}
                risePx={5}
                className="mt-2 font-display text-3xl font-semibold text-[#061830]"
              />
              <ScrollRevealText
                key={`desc-${activeCategory.id}`}
                as="p"
                text={activeCategory.description}
                startAt={0.07}
                endAt={0.38}
                dimOpacity={0.28}
                risePx={3}
                className="mt-4 text-base leading-relaxed text-[#2C3B50]"
              />

              <ScrollRuleDivider colorClass="bg-[#061830]/15" className="mt-7" />
              <div className="pt-6">
                <h3 className="font-mono-tech text-xs text-[#0076BA]">
                  Sample Aircraft Available in This Class
                </h3>
                <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {activeCategory.models.map((model, idx) => (
                    <li key={model} className="text-sm text-[#3D4B5F]">
                      <ScrollStaggerElement
                        index={idx}
                        total={activeCategory.models.length}
                        startAt={0.05}
                        endAt={0.36}
                        risePx={10}
                      >
                        &bull; {model}
                      </ScrollStaggerElement>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onRequestQuoteWithFleet(activeCategory.shortLabel)}
                  className="btn-primary-sky inline-flex min-h-[44px] items-center gap-2 px-5 py-2.5 text-sm whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Charter {activeCategory.shortLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href={activeCategory.originalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#0076BA] underline underline-offset-4 hover:text-[#061830]"
                >
                  <span>CanCharter Specification Page</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SplitHorizonBand
        leftWord="Custom Sourcing"
        rightWord="Right Aircraft"
        subtitle="If you do not see a specific model listed, let us know"
        description="Not one carrier fits every charter mission. We evaluate runway length, baggage volume, range, and passenger count across our global operator database."
        imageSrc="/assets/cancharter/falcon-interior.jpg"
        imageAlt="Dassault Falcon executive cabin interior"
        actionLabel="Request Aircraft Availability"
        onAction={() => onRequestQuoteWithFleet(activeCategory.shortLabel)}
        variant="sky"
      />
    </div>
  );
}
