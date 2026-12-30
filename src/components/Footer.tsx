import { useRef, type MouseEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SITE_INFO } from '../data/charterData';
import type { PageRoute } from '../data/cancharterPages';
import { useElementScrollProgress } from '../hooks/useScrollStory';
import { BrandMark } from './BrandMark';
import { ScrollRuleDivider, ScrollStaggerElement } from './ScrollMotionPrimitives';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const footerRef = useRef<HTMLElement>(null);
  const progress = useElementScrollProgress(footerRef, 'viewport-pass');

  const handleLink = (e: MouseEvent<HTMLAnchorElement>, route: PageRoute) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer
      ref={footerRef}
      className="overflow-hidden border-t border-white/10 bg-[#020714] py-16 text-white"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <ScrollStaggerElement
            index={0}
            total={3}
            progress={progress}
            startAt={0.04}
            endAt={0.38}
            risePx={16}
            className="md:col-span-4"
          >
            <BrandMark light />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
              {SITE_INFO.tagline} — International aircraft charter brokerage
              licensed under Quebec OPC permit{' '}
              <a
                href={SITE_INFO.opcPermitUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white underline underline-offset-4 hover:text-[#38A3E8]"
              >
                {SITE_INFO.opcPermitNumber}
              </a>
              .
            </p>
          </ScrollStaggerElement>

          <ScrollStaggerElement
            index={1}
            total={3}
            progress={progress}
            startAt={0.06}
            endAt={0.4}
            risePx={16}
            className="md:col-span-3"
          >
            <nav aria-label="Company pages">
              <p className="font-mono-tech text-xs text-[#38A3E8]">
                CanCharter Pages
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                <li>
                  <a href="/about" onClick={(e) => handleLink(e, '/about')} className="hover:text-white">
                    About Us &amp; Bio
                  </a>
                </li>
                <li>
                  <a href="/services" onClick={(e) => handleLink(e, '/services')} className="hover:text-white">
                    Services We Offer
                  </a>
                </li>
                <li>
                  <a href="/aircraft" onClick={(e) => handleLink(e, '/aircraft')} className="hover:text-white">
                    All 9 Aircraft Categories
                  </a>
                </li>
                <li>
                  <a
                    href="/luxury-vacations"
                    onClick={(e) => handleLink(e, '/luxury-vacations')}
                    className="hover:text-white"
                  >
                    Luxury Vacation Packages
                  </a>
                </li>
                <li>
                  <a
                    href="/locations"
                    onClick={(e) => handleLink(e, '/locations')}
                    className="hover:text-white"
                  >
                    Worldwide Locations
                  </a>
                </li>
              </ul>
            </nav>
          </ScrollStaggerElement>

          <ScrollStaggerElement
            index={2}
            total={3}
            progress={progress}
            startAt={0.08}
            endAt={0.42}
            risePx={16}
            className="md:col-span-5"
          >
            <nav aria-label="Compliance and agency pages">
              <p className="font-mono-tech text-xs text-[#38A3E8]">
                Requests, Compliance &amp; Location
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                <li>
                  <a
                    href="/request-quote"
                    onClick={(e) => handleLink(e, '/request-quote')}
                    className="hover:text-white"
                  >
                    Aircraft Charter Request Form
                  </a>
                </li>
                <li>
                  <a
                    href="/travel-agency-registration"
                    onClick={(e) => handleLink(e, '/travel-agency-registration')}
                    className="hover:text-white"
                  >
                    Travel Agency Registration
                  </a>
                </li>
                <li>
                  <a
                    href="/brokers-disclaimer"
                    onClick={(e) => handleLink(e, '/brokers-disclaimer')}
                    className="hover:text-white"
                  >
                    Broker&rsquo;s Disclaimer
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_INFO.officialLinks.french}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white"
                  >
                    <span>Version Française (cancharter.ca/fr)</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_INFO.googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#38A3E8] hover:text-white"
                  >
                    <span>Open Google Maps Directions</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </nav>
          </ScrollStaggerElement>
        </div>

        <ScrollRuleDivider colorClass="bg-white/15" className="mt-14" />

        <div className="flex flex-col justify-between gap-4 pt-8 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>
            &copy; {SITE_INFO.legalName} Dorval (Montreal), Quebec, Canada
          </p>
          <p className="font-mono-tech tabular-nums">
            Tel {SITE_INFO.phoneDisplay} &middot; Toll-free {SITE_INFO.tollFreeDisplay} &middot; {SITE_INFO.email}
          </p>
        </div>
      </div>
    </footer>
  );
}
