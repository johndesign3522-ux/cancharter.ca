import type { PageRoute } from '../data/cancharterPages';

export const loadAboutPage = () => import('../pages/AboutPage');
export const loadServicesPage = () => import('../pages/ServicesPage');
export const loadAircraftPage = () => import('../pages/AircraftPage');
export const loadLocationsPage = () => import('../pages/LocationsPage');
export const loadLuxuryVacationsPage = () => import('../pages/LuxuryVacationsPage');
export const loadRequestQuotePage = () => import('../pages/RequestQuotePage');
export const loadCompliancePages = () => import('../pages/CompliancePages');

const prefetchedRoutes = new Set<PageRoute>();

export function prefetchRouteChunk(route: PageRoute): void {
  if (prefetchedRoutes.has(route)) return;
  prefetchedRoutes.add(route);

  switch (route) {
    case '/about':
      void loadAboutPage();
      break;
    case '/services':
      void loadServicesPage();
      break;
    case '/aircraft':
      void loadAircraftPage();
      break;
    case '/locations':
      void loadLocationsPage();
      break;
    case '/luxury-vacations':
      void loadLuxuryVacationsPage();
      break;
    case '/request-quote':
      void loadRequestQuotePage();
      break;
    case '/travel-agency-registration':
    case '/brokers-disclaimer':
      void loadCompliancePages();
      break;
    default:
      break;
  }
}
