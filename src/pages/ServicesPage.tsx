import { useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ALL_SERVICES, type PageRoute } from '../data/cancharterPages';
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

interface ServicesPageProps {
  onNavigate: (route: PageRoute) => void;
  onQuoteService: (note: string) => void;
}

export function ServicesPage({ onNavigate, onQuoteService }: ServicesPageProps) {
  const [selectedServiceId, setSelectedServiceId] = useState(ALL_SERVICES[0].id);
  const gridRef = useRef<HTMLElement>(null);
  const progress = useElementScrollProgress(gridRef, 'viewport-pass');
  const reducedMotion = useReducedMotion();

  const activeService =
    ALL_SERVICES.find((s) => s.id === selectedServiceId) ?? ALL_SERVICES[0];

  const listMotion = computeScrollStageTransform(
    progress,
    { depthX: -20, depthY: 22, fadeInEnd: 0.1 },
    reducedMotion
  );
  const detailMotion = computeScrollStageTransform(
    progress,
    { depthX: 20, depthY: -22, fadeInEnd: 0.1 },
    reducedMotion
  );

  return (
    <div className="pt-16">
      <SubpageScrollHero
        kickerLeft="7 Sectors"
        kickerRight="Turn-Key Sourcing"
        eyebrow="Dedicated Sector Brokerage"
        title="Services We Offer"
        description="Aircraft charters tailored for executive travel, mining crew rotations, conferences, film productions, remote lodges, and private family vacations."
        startFrame={20}
        endFrame={70}
        nextSectionId="services-catalog"
      >
        <div className="flex flex-wrap gap-4">
          <button
            type="button"
            onClick={() => onNavigate('/luxury-vacations')}
            className="btn-glass-light inline-flex min-h-[44px] items-center gap-2 px-5 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Luxury Vacation Packages</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/request-quote')}
            className="btn-primary-sky inline-flex min-h-[44px] items-center gap-2 px-5 py-2.5 text-sm whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Request a Quote</span>
          </button>
        </div>
      </SubpageScrollHero>

      <section
        id="services-catalog"
        ref={gridRef}
        className="overflow-hidden bg-[#EEF2F6] py-20 text-[#061830] md:py-28"
      >
        <div className="mx-auto max-w-[1360px] px-6 md:px-14">
          <ScrollRuleDivider colorClass="bg-[#061830]/15" className="mb-12" />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div
              className="parallax-layer flex flex-col gap-2.5 lg:col-span-5"
              style={{
                transform: `translate3d(${listMotion.translateX * 0.4}px, ${listMotion.translateY * 0.45}px, 0)`,
                opacity: listMotion.opacity,
              }}
            >
              {ALL_SERVICES.map((service, idx) => {
                const isSelected = service.id === activeService.id;
                return (
                  <ScrollStaggerElement
                    key={service.id}
                    index={idx}
                    total={ALL_SERVICES.length}
                    progress={progress}
                    startAt={0.05}
                    endAt={0.38}
                    risePx={14}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedServiceId(service.id)}
                      className={`flex min-h-[56px] w-full items-center justify-between gap-4 rounded-[6px] border px-5 py-3.5 text-left text-base font-medium transition-colors cursor-pointer ${
                        isSelected
                          ? 'border-[#061830] bg-[#061830] text-white'
                          : 'border-[#061830]/10 bg-white text-[#061830] hover:border-[#0076BA]/40'
                      }`}
                    >
                      <span>{service.title}</span>
                      <ArrowRight
                        className={`h-4 w-4 shrink-0 ${
                          isSelected ? 'text-[#70BFFF]' : 'text-[#4F5D72]'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </ScrollStaggerElement>
                );
              })}
            </div>

            <div
              className="parallax-layer card-light-architectural p-7 md:p-10 lg:col-span-7"
              style={{
                transform: `translate3d(${detailMotion.translateX * 0.4}px, ${detailMotion.translateY * 0.45}px, 0)`,
                opacity: detailMotion.opacity,
              }}
            >
              <ScrollParallaxMedia
                key={activeService.id}
                src={activeService.image}
                alt={activeService.alt}
                heightClass="h-[280px] sm:h-[360px]"
                className="border border-[#061830]/10 bg-[#061830]"
              />

              <ScrollRevealText
                key={`title-${activeService.id}`}
                as="h2"
                text={activeService.title}
                startAt={0.05}
                endAt={0.32}
                dimOpacity={0.25}
                risePx={5}
                className="mt-7 font-display text-2xl font-semibold text-[#061830] sm:text-3xl"
              />
              <p className="font-mono-tech mt-3 text-xs text-[#0076BA]">
                {activeService.summary}
              </p>

              <div className="mt-4 space-y-3">
                {activeService.details.map((paragraph) => (
                  <ScrollRevealText
                    key={paragraph}
                    as="p"
                    text={paragraph}
                    startAt={0.06}
                    endAt={0.38}
                    dimOpacity={0.28}
                    risePx={3}
                    className="text-base leading-relaxed text-[#2C3B50]"
                  />
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onQuoteService(activeService.title)}
                  className="btn-primary-sky inline-flex min-h-[44px] items-center gap-2 px-5 py-2.5 text-sm whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Request a Quote for This Service</span>
                </button>
                <a
                  href={activeService.originalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#0076BA] underline underline-offset-4 hover:text-[#061830]"
                >
                  <span>CanCharter Original Page</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SplitHorizonBand
        leftWord="Private Villas"
        rightWord="Private Jets"
        subtitle="Luxury Vacation Packages — seamless air transfer to private villas"
        description="Travel directly by private flight and arrive at your destination already relaxed, with every leg coordinated by CanCharter Aviation."
        imageSrc="/assets/cancharter/charter-cabin.jpg"
        imageAlt="Private jet luxury interior for villa getaway"
        actionLabel="Explore Luxury Vacations"
        onAction={() => onNavigate('/luxury-vacations')}
        variant="sky"
      />
    </div>
  );
}
