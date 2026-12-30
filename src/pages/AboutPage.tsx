import { useState } from 'react';
import { ArrowRight, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { SITE_INFO } from '../data/charterData';
import { CHARTER_FAQS, EXECUTIVE_BIO, type PageRoute } from '../data/cancharterPages';
import { BoardingPassDualBand, SplitHorizonBand } from '../components/MotionTransitions';
import {
  ScrollParallaxCard,
  ScrollParallaxMedia,
  ScrollRevealText,
  ScrollRuleDivider,
  ScrollStaggerElement,
  SubpageScrollHero,
} from '../components/ScrollMotionPrimitives';

type AboutTab = 'overview' | 'mission' | 'bio' | 'faq';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const [activeTab, setActiveTab] = useState<AboutTab>('overview');

  return (
    <div className="pt-16">
      <SubpageScrollHero
        kickerLeft="Dorval · YUL"
        kickerRight="OPC #703045"
        eyebrow={`OPC Permit ${SITE_INFO.opcPermitNumber} · Dorval, Montreal`}
        title="About Us: Aircraft Charter Brokers"
        description={`Licensed under the Office of Consumer Protection in Quebec (OPC permit ${SITE_INFO.opcPermitNumber}), CanCharter Aviation is a full-service international aircraft charter brokerage minutes from Montreal’s Trudeau International Airport.`}
        startFrame={0}
        endFrame={45}
        nextSectionId="about-details"
        rightSlot={
          <ScrollParallaxMedia
            priority
            src="/assets/cancharter/about-aircraft.jpg"
            alt="CanCharter Aviation international charter aircraft on ramp"
            heightClass="h-[260px] sm:h-[320px]"
            className="border border-white/20 bg-[#061830]"
          />
        }
      >
        <div
          role="tablist"
          aria-label="About CanCharter sections"
          className="flex flex-wrap gap-2.5"
        >
          {[
            { id: 'overview', label: 'Brokerage Overview' },
            { id: 'mission', label: 'Mission Statement' },
            { id: 'bio', label: 'Executive Bio' },
            { id: 'faq', label: 'Charter FAQ' },
          ].map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(tab.id as AboutTab)}
                className={`min-h-[44px] rounded-[4px] border px-4 py-2.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selected
                    ? 'border-white bg-[#061830] text-white'
                    : 'border-white/25 bg-white/10 text-white/85 hover:bg-white/20 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </SubpageScrollHero>

      <section
        id="about-details"
        className="overflow-hidden bg-[#EEF2F6] py-20 text-[#061830] md:py-24"
      >
        <div className="mx-auto max-w-[1360px] px-6 md:px-14">
          <ScrollRuleDivider colorClass="bg-[#061830]/15" className="mb-12" />

          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <ScrollParallaxCard
                depthX={-20}
                depthY={22}
                className="space-y-6 lg:col-span-7"
              >
                <ScrollRevealText
                  as="h2"
                  text="Aircraft Charter Brokerage Explained"
                  startAt={0.06}
                  endAt={0.32}
                  dimOpacity={0.25}
                  risePx={5}
                  className="font-display text-3xl font-semibold text-[#061830]"
                />
                {[
                  'Whether your departure is from a private Fixed Based Operator (FBO) terminal or the main terminal, CanCharter Aviation is positioned to serve your needs with aircraft of all sizes available from an extensive database of hand-selected charter operators.',
                  'Following NBAA “Best Practices for Air Charter Brokering”, we operate as an Agent of the Customer—matching your travel needs with licensed air carriers and working directly for you to navigate fleets and fleet movements for the best operational value.',
                  'As a licensed Travel Agency in Quebec, we can also coordinate all supporting travel arrangements including car rentals, private ground transport, and hotel accommodations.',
                ].map((para, idx) => (
                  <ScrollStaggerElement
                    key={para}
                    index={idx}
                    total={3}
                    startAt={0.06}
                    endAt={0.36}
                    risePx={14}
                  >
                    <ScrollRevealText
                      as="p"
                      text={para}
                      startAt={0.06}
                      endAt={0.38}
                      dimOpacity={0.28}
                      risePx={3}
                      className="text-base leading-relaxed text-[#2C3B50]"
                    />
                  </ScrollStaggerElement>
                ))}
              </ScrollParallaxCard>

              <ScrollParallaxCard
                depthX={20}
                depthY={-20}
                className="card-light-architectural p-8 lg:col-span-5"
              >
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-[#0076BA]" aria-hidden="true" />
                  <div>
                    <ScrollRevealText
                      as="h3"
                      text="Quebec Consumer Bankruptcy Protection"
                      startAt={0.06}
                      endAt={0.34}
                      dimOpacity={0.26}
                      risePx={4}
                      className="font-display text-xl font-semibold text-[#061830]"
                    />
                    <ScrollRevealText
                      as="p"
                      text={`Licensed under OPC Permit ${SITE_INFO.opcPermitNumber}, we include end-user supplier bankruptcy protection in all quotes (0.01% of tourist services purchased). This government-administered protection is not available when booking directly with aircraft operators.`}
                      startAt={0.08}
                      endAt={0.4}
                      dimOpacity={0.3}
                      risePx={3}
                      className="mt-3 text-sm leading-relaxed text-[#3D4B5F]"
                    />
                    <a
                      href={SITE_INFO.opcFicavUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#0076BA] underline underline-offset-4 hover:text-[#061830]"
                    >
                      <span>View Quebec FICAV Details</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </ScrollParallaxCard>
            </div>
          )}

          {activeTab === 'mission' && (
            <ScrollParallaxCard
              depthY={28}
              scaleFrom={0.97}
              scaleTo={1.01}
              className="card-light-architectural mx-auto max-w-3xl p-8 md:p-12"
            >
              <p className="font-mono-tech text-xs text-[#0076BA]">
                Our Promise
              </p>
              <ScrollRevealText
                as="h2"
                text="Our Mission Statement"
                startAt={0.06}
                endAt={0.32}
                dimOpacity={0.25}
                risePx={5}
                className="mt-2 font-display text-3xl font-semibold text-[#061830]"
              />
              <ScrollRevealText
                as="p"
                text="At CanCharter Aviation, we believe chartering aircraft should be simple and hassle-free, with safety and efficiency as top priorities."
                startAt={0.08}
                endAt={0.36}
                dimOpacity={0.26}
                risePx={4}
                className="mt-6 text-lg leading-relaxed text-[#061830]"
              />
              <ScrollRevealText
                as="p"
                text="We believe that as a discerning client, your private flight should cater to your specific needs. By working closely with our suppliers’ operations teams and drawing on our extensive database of hand-selected charter operators worldwide, all of your aircraft charter needs are fulfilled through one dedicated point of contact."
                startAt={0.1}
                endAt={0.4}
                dimOpacity={0.3}
                risePx={4}
                className="mt-5 text-base leading-relaxed text-[#3D4B5F]"
              />
              <div className="mt-8 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/request-quote')}
                  className="btn-primary-sky inline-flex min-h-[44px] items-center gap-2 px-5 py-2.5 text-sm cursor-pointer"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href={SITE_INFO.tollFreeHref}
                  className="btn-navy-solid inline-flex min-h-[44px] items-center px-5 py-2.5 text-sm font-medium"
                >
                  Call {SITE_INFO.tollFreeDisplay}
                </a>
              </div>
            </ScrollParallaxCard>
          )}

          {activeTab === 'bio' && (
            <ScrollParallaxCard
              depthY={26}
              className="card-light-architectural grid grid-cols-1 items-center gap-10 p-8 md:p-12 lg:grid-cols-12"
            >
              <ScrollParallaxMedia
                src={EXECUTIVE_BIO.image}
                alt={EXECUTIVE_BIO.alt}
                heightClass="h-[360px]"
                imgClassName="object-top"
                className="border border-[#061830]/10 bg-[#061830] lg:col-span-4"
              />
              <div className="lg:col-span-8">
                <ScrollRevealText
                  as="h2"
                  text={EXECUTIVE_BIO.name}
                  startAt={0.06}
                  endAt={0.32}
                  dimOpacity={0.25}
                  risePx={5}
                  className="font-display text-3xl font-semibold text-[#061830]"
                />
                <p className="font-mono-tech mt-2 text-xs text-[#0076BA]">
                  {EXECUTIVE_BIO.role}
                </p>
                <div className="mt-6 space-y-4">
                  {EXECUTIVE_BIO.paragraphs.map((para, idx) => (
                    <ScrollStaggerElement
                      key={para}
                      index={idx}
                      total={EXECUTIVE_BIO.paragraphs.length}
                      startAt={0.06}
                      endAt={0.36}
                      risePx={12}
                    >
                      <ScrollRevealText
                        as="p"
                        text={para}
                        startAt={0.06}
                        endAt={0.38}
                        dimOpacity={0.28}
                        risePx={3}
                        className="text-base leading-relaxed text-[#2C3B50]"
                      />
                    </ScrollStaggerElement>
                  ))}
                </div>
              </div>
            </ScrollParallaxCard>
          )}

          {activeTab === 'faq' && (
            <div className="space-y-6">
              <ScrollRevealText
                as="h2"
                text="Frequently Asked Questions"
                startAt={0.06}
                endAt={0.32}
                dimOpacity={0.25}
                risePx={5}
                className="font-display text-3xl font-semibold text-[#061830]"
              />
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {CHARTER_FAQS.map((item, idx) => (
                  <ScrollParallaxCard
                    key={item.id}
                    depthY={idx % 2 === 0 ? -18 : 24}
                    className="card-light-architectural p-7"
                  >
                    <ScrollRevealText
                      as="h3"
                      text={item.question}
                      startAt={0.06}
                      endAt={0.34}
                      dimOpacity={0.26}
                      risePx={4}
                      className="font-display text-xl font-semibold text-[#061830]"
                    />
                    <div className="mt-3 space-y-3">
                      {item.answer.map((p) => (
                        <ScrollRevealText
                          key={p}
                          as="p"
                          text={p}
                          startAt={0.08}
                          endAt={0.38}
                          dimOpacity={0.3}
                          risePx={3}
                          className="text-sm leading-relaxed text-[#3D4B5F]"
                        />
                      ))}
                    </div>
                  </ScrollParallaxCard>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <SplitHorizonBand
        leftWord="Agent of the Customer"
        rightWord="Turn-Key Flight Planning"
        subtitle="More than 20 years of airline and charter operational insight"
        description="From private FBO terminal departures in Dorval to international multi-leg itineraries, one broker coordinates every flight detail."
        imageSrc="/assets/cancharter/king-air-350.jpg"
        imageAlt="Beechcraft King Air 350 charter aircraft"
        actionLabel="Explore Charter Services"
        onAction={() => onNavigate('/services')}
        variant="sky"
      />

      <BoardingPassDualBand onNavigate={onNavigate} />
    </div>
  );
}
