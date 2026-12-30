import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { BoardingPassDualBand, SplitHorizonBand } from '../components/MotionTransitions';
import {
  ScrollParallaxMedia,
  SubpageScrollHero,
} from '../components/ScrollMotionPrimitives';
import type { PageRoute } from '../data/cancharterPages';

interface LuxuryVacationsPageProps {
  onNavigate: (route: PageRoute) => void;
  onQuotePackage: (note: string) => void;
}

export function LuxuryVacationsPage({
  onNavigate,
  onQuotePackage,
}: LuxuryVacationsPageProps) {
  return (
    <div className="pt-16">
      <SubpageScrollHero
        kickerLeft="Private Jet"
        kickerRight="Private Villa"
        eyebrow="Licensed Quebec Travel Agency · OPC #703045"
        title="Luxury Vacation Packages"
        description="Fly on a private jet and enjoy your stay in a private villa. Packages include air transfer by private flight, offering you the comfort of arriving at your private villa already relaxed."
        startFrame={52}
        endFrame={95}
        nextSectionId="villa-split"
        rightSlot={
          <ScrollParallaxMedia
            priority
            src="/assets/cancharter/falcon-interior.jpg"
            alt="Luxury private jet cabin configured for villa vacation charter flights"
            heightClass="h-[260px] sm:h-[340px]"
            className="border border-white/20 bg-[#061830]"
          />
        }
      >
        <div className="flex flex-wrap gap-4">
          <button
            type="button"
            onClick={() =>
              onQuotePackage('Luxury Vacation Package — Private Jet & Villa Transfer')
            }
            className="btn-primary-sky inline-flex min-h-[44px] items-center gap-2 px-5 py-2.5 text-sm whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Inquire About Villa &amp; Jet Packages</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <a
            href="https://cancharter.ca/services-we-offer/luxury-vacation-packages/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#70BFFF] underline underline-offset-4 hover:text-white"
          >
            <span>CanCharter Original Page</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </SubpageScrollHero>

      <div id="villa-split">
        <SplitHorizonBand
          leftWord="Private Jet"
          rightWord="Private Villa"
          subtitle="Quebec OPC Permit #703045 licensed travel agency coordination"
          description="As a licensed travel agency in Quebec, CanCharter Aviation arranges private flights together with ground transport and villa accommodations."
          imageSrc="/assets/cancharter/phenom-100.jpg"
          imageAlt="Embraer Phenom 100 above sunset clouds"
          actionLabel="Explore All Services"
          onAction={() => onNavigate('/services')}
          variant="light"
        />
      </div>

      <BoardingPassDualBand onNavigate={onNavigate} />
    </div>
  );
}
