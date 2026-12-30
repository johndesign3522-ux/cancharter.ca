import { useRef } from 'react';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import { SITE_INFO } from '../data/charterData';
import { useElementScrollProgress, useReducedMotion } from '../hooks/useScrollStory';
import {
  computeBlueprintZoneIndex,
  computeParallaxOffset,
  computeScrollStageTransform,
} from '../utils/scrollStory';
import {
  ScrollRevealText,
  ScrollRuleDivider,
  ScrollStaggerElement,
} from './ScrollMotionPrimitives';

/**
 * Reference video 00:12–00:15 Top-down aircraft blueprint & vital brokerage specifications panel
 * on alabaster-ice surface (#EEF2F6) paired strictly with CanCharter Aviation real data.
 */
export function BrokerageSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const progress = useElementScrollProgress(sectionRef, 'viewport-pass');
  const reducedMotion = useReducedMotion();

  const svgMotion = computeScrollStageTransform(
    progress,
    { depthY: -44, scaleFrom: 0.94, scaleTo: 1.05, fadeInEnd: 0.1 },
    reducedMotion
  );
  const leftColMotion = computeScrollStageTransform(
    progress,
    { depthX: -24, depthY: 22, fadeInEnd: 0.1 },
    reducedMotion
  );
  const rightColMotion = computeScrollStageTransform(
    progress,
    { depthX: 24, depthY: 22, fadeInEnd: 0.1 },
    reducedMotion
  );
  const activeZone = computeBlueprintZoneIndex(progress, 4);
  const badgeDrift = computeParallaxOffset(progress, 12, reducedMotion);

  const metrics = [
    { label: 'North America Airports', value: '6,300+', tabular: true },
    { label: 'Quebec Permit', value: 'OPC #703045', tabular: true },
    { label: 'Fleet Categories', value: '9 Classes', tabular: true },
    { label: 'Global Coverage', value: 'Worldwide', tabular: false },
  ];

  return (
    <section
      id="brokerage"
      ref={sectionRef}
      aria-label="International Aircraft Charter Brokers"
      className="relative overflow-hidden bg-[#EEF2F6] py-24 text-[#061830] md:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-14">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left column: Vital Brokerage Telemetry Metrics (Zero invented figures) */}
          <div
            className="parallax-layer space-y-8 lg:col-span-4"
            style={{
              transform: `translate3d(${leftColMotion.translateX * 0.4}px, ${leftColMotion.translateY * 0.6}px, 0)`,
              opacity: leftColMotion.opacity,
            }}
          >
            <div>
              <p className="font-mono-tech text-xs text-[#0076BA]">
                CanCharter Aviation Inc.
              </p>
              <ScrollRevealText
                as="h2"
                text="Brokerage"
                progress={progress}
                startAt={0.08}
                endAt={0.34}
                dimOpacity={0.25}
                risePx={5}
                className="mt-2 font-display text-4xl font-semibold tracking-tight text-[#061830] sm:text-5xl"
              />
            </div>

            <ScrollRuleDivider colorClass="bg-[#061830]/20" />

            <div className="grid grid-cols-2 gap-x-6 gap-y-6">
              {metrics.map((item, idx) => (
                <ScrollStaggerElement
                  key={item.label}
                  index={idx}
                  total={metrics.length}
                  progress={progress}
                  startAt={0.12}
                  endAt={0.44}
                  risePx={16}
                >
                  <p className="text-xs font-medium text-[#4F5D72]">{item.label}</p>
                  <p
                    className={`mt-1 font-display text-2xl font-semibold text-[#061830] ${
                      item.tabular ? 'tabular-nums' : ''
                    }`}
                  >
                    {item.value}
                  </p>
                </ScrollStaggerElement>
              ))}
            </div>

            <ScrollRuleDivider colorClass="bg-[#061830]/20" />

            <ScrollStaggerElement index={0} total={1} progress={progress} startAt={0.24} endAt={0.5} risePx={14}>
              <p className="text-xs font-medium text-[#4F5D72]">Dorval Flight Desk</p>
              <p className="mt-2 font-mono-tech text-sm font-medium text-[#061830]">
                {SITE_INFO.phoneDisplay} &middot; {SITE_INFO.tollFreeDisplay}
              </p>
              <p className="mt-1 text-xs text-[#4F5D72]">
                Minutes from Montreal-Trudeau International Airport (YUL)
              </p>
            </ScrollStaggerElement>
          </div>

          {/* Center column: Scroll-linked top-down aircraft blueprint */}
          <div
            className="parallax-layer flex flex-col items-center justify-center lg:col-span-4"
            style={{
              transform: `translate3d(0, ${svgMotion.translateY}px, 0) scale(${svgMotion.scale})`,
              opacity: svgMotion.opacity,
            }}
          >
            <svg
              viewBox="0 0 280 420"
              aria-label="Top-down architectural schematic of a custom private charter jet"
              className="h-[360px] w-auto text-[#061830] sm:h-[420px]"
              fill="none"
            >
              {/* Fuselage outline */}
              <path
                d="M140 16 C152 16 158 46 158 84 L158 296 L150 374 L140 402 L130 374 L122 296 L122 84 C122 46 128 16 140 16 Z"
                fill="white"
                stroke="#061830"
                strokeWidth="1.5"
              />
              {/* Cockpit glazing */}
              <path
                d="M127 52 L140 40 L153 52"
                stroke={activeZone === 0 ? '#CC4C26' : '#0076BA'}
                strokeWidth={activeZone === 0 ? '2.2' : '1.5'}
              />
              {/* Swept wings */}
              <path
                d="M122 152 L18 258 L26 276 L122 222"
                fill="white"
                stroke="#061830"
                strokeWidth="1.5"
              />
              <path
                d="M158 152 L262 258 L254 276 L158 222"
                fill="white"
                stroke="#061830"
                strokeWidth="1.5"
              />
              {/* Engines */}
              <rect
                x="103"
                y="268"
                width="16"
                height="44"
                rx="8"
                fill="white"
                stroke={activeZone === 3 ? '#CC4C26' : '#061830'}
                strokeWidth={activeZone === 3 ? '2' : '1.4'}
              />
              <rect
                x="161"
                y="268"
                width="16"
                height="44"
                rx="8"
                fill="white"
                stroke={activeZone === 3 ? '#CC4C26' : '#061830'}
                strokeWidth={activeZone === 3 ? '2' : '1.4'}
              />
              {/* Tailplane */}
              <path
                d="M132 346 L82 392 L88 400 L135 376"
                fill="white"
                stroke="#061830"
                strokeWidth="1.4"
              />
              <path
                d="M148 346 L198 392 L192 400 L145 376"
                fill="white"
                stroke="#061830"
                strokeWidth="1.4"
              />
              {/* Scroll-illuminated cabin zone markers */}
              <line
                x1="128"
                y1="108"
                x2="152"
                y2="108"
                stroke={activeZone >= 1 ? '#CC4C26' : '#0076BA'}
                strokeWidth={activeZone === 1 ? '2' : '1'}
                strokeDasharray="3 3"
              />
              <line
                x1="128"
                y1="176"
                x2="152"
                y2="176"
                stroke={activeZone >= 2 ? '#CC4C26' : '#0076BA'}
                strokeWidth={activeZone === 2 ? '2' : '1'}
                strokeDasharray="3 3"
              />
              <line
                x1="128"
                y1="246"
                x2="152"
                y2="246"
                stroke={activeZone >= 3 ? '#CC4C26' : '#0076BA'}
                strokeWidth={activeZone === 3 ? '2' : '1'}
                strokeDasharray="3 3"
              />
              <circle
                cx="140"
                cy={108 + activeZone * 52}
                r="4.5"
                stroke="#CC4C26"
                strokeWidth="1.75"
              />
            </svg>
            <p
              className="font-mono-tech mt-3 text-[11px] text-[#4F5D72]"
              style={{ transform: `translate3d(0, ${badgeDrift * 0.3}px, 0)` }}
            >
              Zone 0{activeZone + 1} &middot;{' '}
              {['Flight Deck', 'Galley', 'Main Cabin', 'Vetted Propulsion'][activeZone]}
            </p>
          </div>

          {/* Right column: Core brokerage narrative + OPC protection card */}
          <div
            className="parallax-layer flex flex-col justify-center lg:col-span-4"
            style={{
              transform: `translate3d(${rightColMotion.translateX * 0.4}px, ${rightColMotion.translateY * 0.6}px, 0)`,
              opacity: rightColMotion.opacity,
            }}
          >
            <ScrollRevealText
              as="h3"
              text="International Aircraft Charter Brokers"
              progress={progress}
              startAt={0.1}
              endAt={0.38}
              dimOpacity={0.26}
              risePx={5}
              className="font-display text-2xl font-semibold text-[#061830]"
            />

            <ScrollRevealText
              as="p"
              text="At CanCharter Aviation, we work closely with hand-selected charter operators across vetted fleets — acting as Agent of the Customer so you receive the right aircraft for the task."
              progress={progress}
              startAt={0.14}
              endAt={0.46}
              dimOpacity={0.26}
              risePx={4}
              className="mt-4 text-base leading-relaxed text-[#2C3B50]"
            />

            <ScrollStaggerElement index={0} total={2} progress={progress} startAt={0.2} endAt={0.48} risePx={18}>
              <div className="card-light-architectural mt-6 p-5">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#0076BA]" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-[#061830]">
                      Supplier Bankruptcy Protection Included
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4F5D72]">
                      All quotes include Quebec OPC #703045 FICAV protection (0.01%
                      contribution) — protection unavailable when booking directly with
                      aircraft operators.
                    </p>
                    <a
                      href={SITE_INFO.opcPermitUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-flex items-center gap-1 text-xs font-medium text-[#0076BA] underline underline-offset-4 hover:text-[#061830]"
                    >
                      <span>Verify OPC Permit {SITE_INFO.opcPermitNumber}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </ScrollStaggerElement>

            <ScrollStaggerElement index={1} total={2} progress={progress} startAt={0.24} endAt={0.52} risePx={14}>
              <div className="mt-6 flex flex-wrap gap-5">
                <a
                  href={SITE_INFO.officialLinks.about}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#061830] underline underline-offset-4 hover:text-[#0076BA]"
                >
                  <span>Who We Are</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={SITE_INFO.officialLinks.services}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#0076BA] underline underline-offset-4 hover:text-[#061830]"
                >
                  <span>Services We Offer</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </ScrollStaggerElement>
          </div>
        </div>
      </div>
    </section>
  );
}
