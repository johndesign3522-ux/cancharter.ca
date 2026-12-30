export interface StoryChapter {
  id: string;
  label: string;
  splitLeft: string;
  splitRight: string;
  title: string;
  subtitle: string;
  startProgress: number;
  endProgress: number;
  videoSeconds: number;
  alignment: 'left' | 'right' | 'center';
}

export interface FleetCategory {
  id: string;
  name: string;
  shortLabel: string;
  summary: string;
  missionFit: string;
  image: string;
  alt: string;
  href: string;
}

export interface CharterRoute {
  id: string;
  origin: string;
  originCode: string;
  destination: string;
  destinationCode: string;
  region: string;
  note: string;
  arcFrom: { x: number; y: number };
  arcTo: { x: number; y: number };
}

export interface MissionProfile {
  id: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

export const SITE_INFO = {
  brandName: 'CanCharter Aviation',
  legalName: 'CanCharter Aviation Inc.',
  tagline: "Tell us where, we'll get you there",
  phoneDisplay: '514-538-6226',
  phoneHref: 'tel:+15145386226',
  tollFreeDisplay: '1-888-978-0028',
  tollFreeHref: 'tel:+18889780028',
  email: 'charters@cancharter.ca',
  emailHref: 'mailto:charters@cancharter.ca',
  addressLines: [
    '575 Avenue Marshall, Suite 202',
    'Dorval (Montreal), Quebec, H9P 1E1',
    'Canada',
  ],
  googleMapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=575+Avenue+Marshall,+Suite+202,+Dorval,+Quebec,+H9P+1E1,+Canada',
  opcPermitNumber: '#703045',
  opcPermitUrl:
    'http://www.opc.gouv.qc.ca/consommateur/se-renseigner/liste-des-resultats-de-recherche/details/commercant/637925/',
  opcFicavUrl: 'https://www.opc.gouv.qc.ca/en/ficav/',
  officialLinks: {
    home: 'https://cancharter.ca/',
    about: 'https://cancharter.ca/about-us-aircraft-charter-brokers/',
    services: 'https://cancharter.ca/services-we-offer/',
    requestQuote: 'https://cancharter.ca/request-an-aircraft-charter-quote/',
    registration: 'https://cancharter.ca/travel-agency-registration-page/',
    disclaimer: 'https://cancharter.ca/brokers-disclaimer/',
    french: 'https://cancharter.ca/fr/',
  },
};

export const HERO_VIDEO = {
  src: '/assets/hero/cancharter-cabin-1080p.mp4',
  poster: '/assets/hero/frames/frame_001.webp',
  durationSeconds: 10,
  frameCount: 96,
  getFrameUrl: (index: number) =>
    `/assets/hero/frames/frame_${String(index + 1).padStart(3, '0')}.webp`,
};

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'boarding',
    label: 'Boarding',
    splitLeft: 'Montreal · Dorval',
    splitRight: 'Worldwide Sourcing',
    title: "We're the Source for Custom-Made Flights",
    subtitle: "Tell us where, we'll get you there with turn-key private aviation",
    startProgress: 0,
    endProgress: 0.25,
    videoSeconds: 0.4,
    alignment: 'left',
  },
  {
    id: 'galley',
    label: 'Galley',
    splitLeft: 'Private Terminals',
    splitRight: 'Zero Lineups',
    title: 'At CanCharter, We Make Complex Things Simple',
    subtitle: 'Avoid airport lineups and depart from private FBO terminals minutes before takeoff',
    startProgress: 0.25,
    endProgress: 0.5,
    videoSeconds: 3.1,
    alignment: 'right',
  },
  {
    id: 'cabin',
    label: 'Main Cabin',
    splitLeft: '9 Aircraft Classes',
    splitRight: 'Light Jets to VIP',
    title: 'The Right Aircraft for Every Task',
    subtitle: 'Nine aircraft categories sourced from hand-selected charter operators worldwide',
    startProgress: 0.5,
    endProgress: 0.78,
    videoSeconds: 5.5,
    alignment: 'left',
  },
  {
    id: 'stateroom',
    label: 'Stateroom',
    splitLeft: 'OPC Permit #703045',
    splitRight: 'FICAV Protection',
    title: 'Licensed Protection on Every Charter',
    subtitle: 'Quebec OPC consumer bankruptcy protection included in every custom quote',
    startProgress: 0.78,
    endProgress: 1.0,
    videoSeconds: 9.2,
    alignment: 'center',
  },
];

export const FLEET_CATEGORIES: FleetCategory[] = [
  {
    id: 'turboprop-aircraft',
    name: 'Turboprop Aircraft for Charter',
    shortLabel: 'Turboprop Aircraft',
    summary:
      'Versatile regional aircraft suited for shorter runways, executive hops, and crew access into remote airfields',
    missionFit: 'Regional routes, remote airstrips, and direct point-to-point charters',
    image: '/assets/cancharter/king-air-350.jpg',
    alt: 'Beechcraft King Air 350 twin-turboprop charter aircraft',
    href: 'https://cancharter.ca/sample-aircraft-for-charter/turboprop-aircraft-for-charter/',
  },
  {
    id: 'turboprop-airliners',
    name: 'Turboprop Airliners for Charter',
    shortLabel: 'Turboprop Airliners',
    summary:
      'Higher-capacity regional airliners arranged for exploration crew rotations, workforce shuttles, and group travel',
    missionFit: 'Crew rotations, mining and exploration logistics, and large group charters',
    image: '/assets/cancharter/type-airliner.jpg',
    alt: 'Regional turboprop airliner charter aircraft on ramp',
    href: 'https://cancharter.ca/sample-aircraft-for-charter/turboprop-airliners-for-charter/',
  },
  {
    id: 'very-light-jets',
    name: 'Very Light Jets for Charter',
    shortLabel: 'Very Light Jets',
    summary:
      'Agile jet aircraft built for fast executive departures without connecting flights or terminal queues',
    missionFit: 'Executive day trips, regional business hubs, and rapid family getaways',
    image: '/assets/cancharter/phenom-100.jpg',
    alt: 'Embraer Phenom 100 very light jet soaring above sunset clouds',
    href: 'https://cancharter.ca/sample-aircraft-for-charter/very-light-jets-for-charter/',
  },
  {
    id: 'heavy-jets',
    name: 'Heavy Jets for Charter',
    shortLabel: 'Heavy Jets',
    summary:
      'Spacious long-range cabins curated for transcontinental executives, international delegations, and private family travel',
    missionFit: 'Long-haul international itineraries and full-cabin executive comfort',
    image: '/assets/cancharter/falcon-interior.jpg',
    alt: 'Dassault Falcon 2000LX heavy jet executive cabin interior',
    href: 'https://cancharter.ca/sample-aircraft-for-charter/heavy-jets-for-charter/',
  },
];

export const MISSION_PROFILES: MissionProfile[] = [
  {
    id: 'corporate',
    title: 'Corporate Executive Travel',
    description:
      'Move leadership teams between meetings with minimal downtime through direct charter routing and operator coordination.',
    image: '/assets/cancharter/charter-cabin.jpg',
    alt: 'Private charter aircraft cabin configured for executive travel',
  },
  {
    id: 'exploration',
    title: 'Crew Rotations and Field Operations',
    description:
      'Coordinate scheduled crew rotations and group transport for exploration and industrial operations on your timeline.',
    image: '/assets/cancharter/type-airliner.jpg',
    alt: 'Regional turboprop airliner ready on an unpaved runway for crew rotation charter',
  },
  {
    id: 'family',
    title: 'Private Family Getaways',
    description:
      'Travel straight to your destination without connecting flights or crowded airport security lines.',
    image: '/assets/cancharter/phenom-100.jpg',
    alt: 'Private jet climbing smoothly above golden clouds',
  },
];

export const CHARTER_ROUTES: CharterRoute[] = [
  {
    id: 'yul-nyc',
    origin: 'Montreal (Dorval)',
    originCode: 'YUL',
    destination: 'New York',
    destinationCode: 'TEB',
    region: 'North America',
    note: 'Direct executive corridor from Quebec to the tri-state area',
    arcFrom: { x: 285, y: 152 },
    arcTo: { x: 288, y: 175 },
  },
  {
    id: 'yul-lhr',
    origin: 'Montreal (Dorval)',
    originCode: 'YUL',
    destination: 'London',
    destinationCode: 'FAB',
    region: 'Transatlantic',
    note: 'International heavy-jet charter coordination between Canada and the UK',
    arcFrom: { x: 285, y: 152 },
    arcTo: { x: 472, y: 132 },
  },
  {
    id: 'yul-cdg',
    origin: 'Montreal (Dorval)',
    originCode: 'YUL',
    destination: 'Paris',
    destinationCode: 'LBG',
    region: 'Europe',
    note: 'Turn-key transatlantic service connecting Quebec and continental Europe',
    arcFrom: { x: 285, y: 152 },
    arcTo: { x: 486, y: 146 },
  },
  {
    id: 'yul-mia',
    origin: 'Montreal (Dorval)',
    originCode: 'YUL',
    destination: 'South Florida',
    destinationCode: 'OPF',
    region: 'North America',
    note: 'Nonstop private family and executive departures from Dorval south',
    arcFrom: { x: 285, y: 152 },
    arcTo: { x: 268, y: 222 },
  },
  {
    id: 'yul-yvo',
    origin: 'Montreal (Dorval)',
    originCode: 'YUL',
    destination: 'Northern Quebec & Mining Hubs',
    destinationCode: 'YVO',
    region: 'Regional Canada',
    note: 'Turboprop and regional airliner crew rotations tailored to operational schedules',
    arcFrom: { x: 285, y: 152 },
    arcTo: { x: 262, y: 120 },
  },
  {
    id: 'yul-gva',
    origin: 'Montreal (Dorval)',
    originCode: 'YUL',
    destination: 'Geneva',
    destinationCode: 'GVA',
    region: 'Europe',
    note: 'Bespoke international routing through our vetted global operator database',
    arcFrom: { x: 285, y: 152 },
    arcTo: { x: 500, y: 156 },
  },
];
