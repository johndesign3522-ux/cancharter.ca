import { useState } from 'react';
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { SITE_INFO } from '../data/charterData';
import { REGION_COVERAGES } from '../data/cancharterPages';
import { VerticalDestinationWheel } from '../components/MotionTransitions';
import {
  ScrollParallaxCard,
  ScrollRevealText,
  ScrollRuleDivider,
  ScrollStaggerElement,
  SubpageScrollHero,
} from '../components/ScrollMotionPrimitives';

interface LocationsPageProps {
  onSelectRouteForQuote: (from: string, to: string) => void;
}

export function LocationsPage({ onSelectRouteForQuote }: LocationsPageProps) {
  const [activeRegionId, setActiveRegionId] = useState(REGION_COVERAGES[0].id);
  const activeRegion =
    REGION_COVERAGES.find((r) => r.id === activeRegionId) ?? REGION_COVERAGES[0];

  return (
    <div className="pt-16">
      <SubpageScrollHero
        kickerLeft="6,300+ Airports"
        kickerRight="Global Corridors"
        eyebrow="6,300+ North American Airports & Global Corridors"
        title="Locations We Serve Worldwide"
        description="Aircraft of all sizes sourced from an extensive database of hand-selected charter operators across Canada, North and South America, the Caribbean, Europe, Africa, Asia, and Oceania."
        startFrame={14}
        endFrame={84}
        nextSectionId="region-coverage"
      >
        <a
          href={SITE_INFO.googleMapsDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary-sky inline-flex min-h-[44px] items-center gap-2 px-5 py-2.5 text-sm whitespace-nowrap shrink-0"
        >
          <MapPin className="h-4 w-4" aria-hidden="true" />
          <span>Open Google Maps Directions</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </SubpageScrollHero>

      <section
        id="region-coverage"
        className="overflow-hidden bg-[#EEF2F6] py-20 text-[#061830] md:py-24"
      >
        <div className="mx-auto max-w-[1360px] px-6 md:px-14">
          <ScrollRuleDivider colorClass="bg-[#061830]/15" className="mb-10" />

          <div
            role="tablist"
            aria-label="Global regions covered by CanCharter"
            className="flex flex-wrap gap-2.5"
          >
            {REGION_COVERAGES.map((region) => {
              const selected = region.id === activeRegion.id;
              return (
                <button
                  key={region.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveRegionId(region.id)}
                  className={`min-h-[44px] rounded-[4px] border px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                    selected
                      ? 'border-[#061830] bg-[#061830] text-white'
                      : 'border-[#061830]/15 bg-white text-[#061830] hover:border-[#0076BA]/40'
                  }`}
                >
                  {region.name}
                </button>
              );
            })}
          </div>

          <ScrollParallaxCard
            depthY={22}
            className="card-light-architectural mt-8 p-8 md:p-12"
          >
            <ScrollRevealText
              key={`reg-title-${activeRegion.id}`}
              as="h2"
              text={`Aircraft Charters: ${activeRegion.name}`}
              startAt={0.05}
              endAt={0.32}
              dimOpacity={0.25}
              risePx={5}
              className="font-display text-3xl font-semibold text-[#061830]"
            />
            <ScrollRevealText
              key={`reg-sum-${activeRegion.id}`}
              as="p"
              text={activeRegion.summary}
              startAt={0.07}
              endAt={0.38}
              dimOpacity={0.28}
              risePx={3}
              className="mt-4 max-w-3xl text-base leading-relaxed text-[#2C3B50]"
            />

            <ul className="font-mono-tech mt-6 space-y-2 text-xs text-[#0076BA]">
              {activeRegion.highlights.map((item, idx) => (
                <li key={item}>
                  <ScrollStaggerElement
                    index={idx}
                    total={activeRegion.highlights.length}
                    startAt={0.05}
                    endAt={0.36}
                    risePx={10}
                  >
                    &bull; {item}
                  </ScrollStaggerElement>
                </li>
              ))}
            </ul>

            <ScrollRuleDivider colorClass="bg-[#061830]/15" className="mt-8" />
            <div className="grid grid-cols-1 gap-8 pt-8 md:grid-cols-2">
              {activeRegion.groups.map((group, idx) => (
                <ScrollStaggerElement
                  key={group.label}
                  index={idx}
                  total={activeRegion.groups.length}
                  startAt={0.05}
                  endAt={0.38}
                  risePx={14}
                >
                  <h3 className="font-display text-lg font-semibold text-[#061830]">
                    {group.label}
                  </h3>
                  <ScrollRevealText
                    key={`grp-${activeRegion.id}-${group.label}`}
                    as="p"
                    text={group.items.join(' · ')}
                    startAt={0.06}
                    endAt={0.38}
                    dimOpacity={0.3}
                    risePx={3}
                    className="mt-3 text-sm leading-relaxed text-[#3D4B5F]"
                  />
                </ScrollStaggerElement>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() =>
                  onSelectRouteForQuote('Montreal (Dorval)', activeRegion.name)
                }
                className="btn-primary-sky inline-flex min-h-[44px] items-center gap-2 px-5 py-2.5 text-sm whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Quote a Charter to {activeRegion.name}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href={activeRegion.originalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#0076BA] underline underline-offset-4 hover:text-[#061830]"
              >
                <span>CanCharter Region Page</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </ScrollParallaxCard>
        </div>
      </section>

      <VerticalDestinationWheel
        onSelectRouteForQuote={onSelectRouteForQuote}
        onNavigate={() => {}}
      />
    </div>
  );
}
