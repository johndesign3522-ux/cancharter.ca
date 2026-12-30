import { Suspense, lazy, useEffect, useState } from 'react';
import type { PageRoute } from './data/cancharterPages';
import { normalizeRoutePath, type QuoteFormValues } from './utils/scrollStory';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HeroVideoStory } from './components/HeroVideoStory';
import { BrokerageSection } from './components/BrokerageSection';
import { MissionsSection } from './components/MissionsSection';
import { FleetSection } from './components/FleetSection';
import { OfficeAndQuoteSection } from './components/OfficeAndQuoteSection';
import {
  BoardingPassDualBand,
  ManifestoSkyBand,
  PageTransitionShell,
  SplitHorizonBand,
  VerticalDestinationWheel,
} from './components/MotionTransitions';

import {
  loadAboutPage,
  loadAircraftPage,
  loadCompliancePages,
  loadLocationsPage,
  loadLuxuryVacationsPage,
  loadRequestQuotePage,
  loadServicesPage,
} from './utils/routeLoaders';

const AboutPage = lazy(() => loadAboutPage().then((m) => ({ default: m.AboutPage })));
const ServicesPage = lazy(() => loadServicesPage().then((m) => ({ default: m.ServicesPage })));
const AircraftPage = lazy(() => loadAircraftPage().then((m) => ({ default: m.AircraftPage })));
const LocationsPage = lazy(() => loadLocationsPage().then((m) => ({ default: m.LocationsPage })));
const LuxuryVacationsPage = lazy(() =>
  loadLuxuryVacationsPage().then((m) => ({ default: m.LuxuryVacationsPage }))
);
const RequestQuotePage = lazy(() =>
  loadRequestQuotePage().then((m) => ({ default: m.RequestQuotePage }))
);
const TravelAgencyRegistrationPage = lazy(() =>
  loadCompliancePages().then((m) => ({
    default: m.TravelAgencyRegistrationPage,
  }))
);
const BrokersDisclaimerPage = lazy(() =>
  loadCompliancePages().then((m) => ({
    default: m.BrokersDisclaimerPage,
  }))
);

function RouteLoadingFallback() {
  return (
    <div
      aria-busy="true"
      className="min-h-[82vh] bg-[#030A1D] pt-24"
    />
  );
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(() =>
    typeof window !== 'undefined'
      ? normalizeRoutePath(window.location.pathname)
      : '/'
  );
  const [selectedAircraftCategoryId, setSelectedAircraftCategoryId] =
    useState<string>('very-light-jets');

  const [quoteValues, setQuoteValues] = useState<QuoteFormValues>({
    name: '',
    phone: '',
    email: '',
    company: '',
    from: 'Montreal (Dorval)',
    to: '',
    passengers: '',
    departureDate: '',
    returnDate: '',
    aircraft: '',
    message: '',
  });

  useEffect(() => {
    const onPopState = () => {
      setCurrentRoute(normalizeRoutePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (route: PageRoute) => {
    if (typeof window !== 'undefined' && window.location.pathname !== route) {
      window.history.pushState({}, '', route);
    }
    setCurrentRoute(route);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const scrollToHomeQuote = () => {
    if (currentRoute !== '/') {
      navigate('/request-quote');
      return;
    }
    const el = document.getElementById('quote');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleRequestQuoteWithFleet = (fleetName: string) => {
    setQuoteValues((prev) => ({ ...prev, aircraft: fleetName }));
    navigate('/request-quote');
  };

  const handleSelectRouteForQuote = (from: string, to: string) => {
    setQuoteValues((prev) => ({ ...prev, from, to }));
    navigate('/request-quote');
  };

  const handleQuoteService = (serviceNote: string) => {
    setQuoteValues((prev) => ({ ...prev, message: serviceNote }));
    navigate('/request-quote');
  };

  const handleSelectFleetCategory = (categoryId: string) => {
    setSelectedAircraftCategoryId(categoryId);
    navigate('/aircraft');
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#030A1D] text-white">
      <Header currentRoute={currentRoute} onNavigate={navigate} />

      <main>
        <PageTransitionShell routeKey={currentRoute}>
          {currentRoute === '/' && (
            <>
              <HeroVideoStory onRequestQuote={scrollToHomeQuote} />
              <ManifestoSkyBand onNavigate={navigate} />
              <SplitHorizonBand
                leftWord="Custom Flights"
                rightWord="Made Simple"
                subtitle="At CanCharter, we make complex things simple"
                description="Need to reach a remote site or avoid airport lineups? Arrive minutes before departure and fly direct across vetted operators worldwide."
                imageSrc="/assets/cancharter/king-air-350.jpg"
                imageAlt="Beechcraft King Air 350 charter aircraft"
                actionLabel="About Our Brokerage"
                onAction={() => navigate('/about')}
                variant="sky"
              />
              <BrokerageSection />
              <MissionsSection />
              <VerticalDestinationWheel
                onSelectRouteForQuote={handleSelectRouteForQuote}
                onNavigate={navigate}
              />
              <BoardingPassDualBand onNavigate={navigate} />
              <FleetSection
                onSelectFleetCategory={handleSelectFleetCategory}
                onRequestQuoteWithFleet={handleRequestQuoteWithFleet}
                onNavigate={navigate}
              />
              <OfficeAndQuoteSection
                values={quoteValues}
                onChangeValues={setQuoteValues}
              />
            </>
          )}

          {currentRoute !== '/' && (
            <Suspense fallback={<RouteLoadingFallback />}>
              {currentRoute === '/about' && <AboutPage onNavigate={navigate} />}
              {currentRoute === '/services' && (
                <ServicesPage
                  onNavigate={navigate}
                  onQuoteService={handleQuoteService}
                />
              )}
              {currentRoute === '/aircraft' && (
                <AircraftPage
                  initialCategoryId={selectedAircraftCategoryId}
                  onRequestQuoteWithFleet={handleRequestQuoteWithFleet}
                />
              )}
              {currentRoute === '/locations' && (
                <LocationsPage onSelectRouteForQuote={handleSelectRouteForQuote} />
              )}
              {currentRoute === '/luxury-vacations' && (
                <LuxuryVacationsPage
                  onNavigate={navigate}
                  onQuotePackage={handleQuoteService}
                />
              )}
              {currentRoute === '/request-quote' && (
                <RequestQuotePage
                  values={quoteValues}
                  onChangeValues={setQuoteValues}
                />
              )}
              {currentRoute === '/travel-agency-registration' && (
                <TravelAgencyRegistrationPage onNavigate={navigate} />
              )}
              {currentRoute === '/brokers-disclaimer' && (
                <BrokersDisclaimerPage onNavigate={navigate} />
              )}
            </Suspense>
          )}
        </PageTransitionShell>
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
