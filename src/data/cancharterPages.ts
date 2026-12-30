export type PageRoute =
  | '/'
  | '/about'
  | '/services'
  | '/aircraft'
  | '/locations'
  | '/luxury-vacations'
  | '/request-quote'
  | '/travel-agency-registration'
  | '/brokers-disclaimer';

export interface AircraftClassDetail {
  id: string;
  name: string;
  shortLabel: string;
  capacitySummary: string;
  description: string;
  models: string[];
  image: string;
  alt: string;
  originalUrl: string;
}

export interface ServiceDetail {
  id: string;
  title: string;
  summary: string;
  details: string[];
  image: string;
  alt: string;
  originalUrl: string;
}

export interface RegionCoverage {
  id: string;
  name: string;
  summary: string;
  highlights: string[];
  groups: { label: string; items: string[] }[];
  originalUrl: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string[];
}

export const ALL_AIRCRAFT_CLASSES: AircraftClassDetail[] = [
  {
    id: 'piston-aircraft',
    name: 'Piston Aircraft for Charter',
    shortLabel: 'Piston Aircraft',
    capacitySummary: '1 to 6 passengers',
    description:
      'The typical piston aircraft available for charter seats 1 to 6 passengers, configured similarly to the interior of a small car and flying below 15,000 feet. Single-engine, multi-engine, and water-landing floatplanes are available for direct access to remote lakes and airstrips.',
    models: [
      'Cessna 172 Skyhawk',
      'Cessna 182 Skylane',
      'Cessna 185 Skywagon',
      'Cessna 206 Stationaire',
      'Cessna 207 Skywagon',
      'Cessna 210',
      'DHC-2MKI Beaver',
      'DHC-3 Otter / DHC-3-T Turbo-Otter',
      'Helio Courier H-295',
      'Cessna 310 / 337 Super Skymaster / 340 / 401 / 402 / 404 Titan / 421 Golden Eagle',
      'BE-58 Beech Baron / BE-60 Beech Duke / BE-95 Beech Travelaire',
      'BN-2A Islander / GA-21A Goose',
      'PA-31 Piper Navajo / PA-31-350 Chieftain / PA-34 Seneca',
    ],
    image: '/assets/cancharter/type-piston.jpg',
    alt: 'Cessna piston charter aircraft on ramp',
    originalUrl: 'https://cancharter.ca/sample-aircraft-for-charter/piston-aircraft-for-charter/',
  },
  {
    id: 'turboprop-aircraft',
    name: 'Turboprop Aircraft for Charter',
    shortLabel: 'Turboprop Aircraft',
    capacitySummary: '6 to 12 passengers',
    description:
      'Turboprop aircraft carry more payload and passengers than piston aircraft and fly higher at altitudes up to 35,000 feet. Many charter turboprops are outfitted with gravel-kits for unpaved runways in small towns and remote regions, alongside float-equipped models.',
    models: [
      'BE-90 Beechcraft King Air 90',
      'BE-100 Beechcraft King Air 100',
      'BE-200 Beechcraft King Air 200',
      'BE-300 Beechcraft King Air 300',
      'BE-350 Beechcraft King Air 350',
      'Cessna 208 Caravan I / 208B Grand Caravan',
      'Cessna 425 Conquest I / 441 Conquest II',
      'DHC-2MKIII Turbo Beaver',
      'Jetstream 31 / Jetstream 32',
      'MU-2 / MU-2B-60 Marquis',
      'PA-31T Cheyenne II / PA-180 Piaggio Avanti',
      'Pilatus PC-12 / PC-12NG / PC-6 Porter',
      'SW-26AT Merlin IIB',
    ],
    image: '/assets/cancharter/king-air-350.jpg',
    alt: 'Beechcraft King Air 350 twin-turboprop charter aircraft',
    originalUrl: 'https://cancharter.ca/sample-aircraft-for-charter/turboprop-aircraft-for-charter/',
  },
  {
    id: 'turboprop-airliners',
    name: 'Turboprop Airliners for Charter',
    shortLabel: 'Turboprop Airliners',
    capacitySummary: '16 to 70 passengers',
    description:
      'Turboprop airliners operate on regional routes and land on shorter runways and remote locations in commuter configuration. Select turboprop airliners feature gravel-kits for northern mining camps, crew rotations, and large group transfers.',
    models: [
      'Jetstream 31 / Jetstream 32',
      'AS-ATR-42-300',
      'Beechcraft 1900 / BE-99 Beech 99',
      'BAE-748-2A / CV-580 Convair Liner',
      'DHC-6 Twin Otter / DHC-7 Dash 7',
      'DHC-8-100 / DHC-8-300 / DHC-8-400 Q400',
      'DO-228 Dornier 228 / DO-328 Dornier 328',
      'EMB-100 Embraer Bandeirante',
      'L-100 Hercules / L-382G',
      'SD3-60 / SF-340',
      'SW-226TC Metro IIA / SW-227 Metro / Metro III Expeditor',
    ],
    image: '/assets/cancharter/type-airliner.jpg',
    alt: 'Regional turboprop airliner charter aircraft',
    originalUrl: 'https://cancharter.ca/sample-aircraft-for-charter/turboprop-airliners-for-charter/',
  },
  {
    id: 'very-light-jets',
    name: 'Very Light Jets for Charter',
    shortLabel: 'Very Light Jets',
    capacitySummary: '4 to 6 passengers',
    description:
      'Very Light Jets (VLJs) offer the experience of a refined air taxi on short-haul routes. Able to land on shorter runways averaging 3,000 ft, VLJs open jet access to airports traditionally served only by turboprop aircraft.',
    models: [
      'CE-510 Cessna Citation Mustang',
      'EMB-500 Embraer Phenom 100',
      'EA-500 Eclipse 500',
    ],
    image: '/assets/cancharter/phenom-100.jpg',
    alt: 'Embraer Phenom 100 very light jet in flight',
    originalUrl: 'https://cancharter.ca/sample-aircraft-for-charter/very-light-jets-for-charter/',
  },
  {
    id: 'light-jets',
    name: 'Light Jets for Charter',
    shortLabel: 'Light Jets',
    capacitySummary: '5 to 8 passengers',
    description:
      'Light Jets accommodate 5 to 8 passengers and are tailored for agile regional business travel and travelers flying with standard baggage allocations.',
    models: [
      'DA-10 Falcon 10',
      'CE-501 Cessna Citation / CE-525 CJ1 / CE-525C CJ4',
      'CE-550 Citation II / CE-550-B Citation Bravo',
      'CE-560 Citation V / Encore / Ultra',
      'LR-25B Learjet 35B / LR-31A Learjet 31A / LR-35A Learjet 35A',
      'RA-390 Premier 1',
      'Westwind 1',
    ],
    image: '/assets/cancharter/type-vlj-full.webp',
    alt: 'Light private jet charter profile',
    originalUrl: 'https://cancharter.ca/sample-aircraft-for-charter/light-jets-for-charter/',
  },
  {
    id: 'mid-size-jets',
    name: 'Mid-Size Jets for Charter',
    shortLabel: 'Mid-Size Jets',
    capacitySummary: '5 to 10 passengers',
    description:
      'Mid-size jets provide expanded cabin volume, stand-up comfort, and longer range. Select mid-size aircraft include exterior baggage pods accommodating skis, golf bags, and oversized equipment.',
    models: [
      'BD-100 Bombardier Challenger 300',
      'CE-560-XL Cessna Citation Excel / CE-680 Sovereign / CE-750 Citation X',
      'CE-650 Citation III / IV / VII',
      'DA-20-5BR Falcon 20',
      'G-100 / G-150 / G-200 Gulfstream',
      'HS-125-700 / HS-125-800XP Hawker',
      'LR-45 / LR-55 / LR-60 Learjet',
    ],
    image: '/assets/cancharter/type-heavy-full.jpg',
    alt: 'Mid-size executive jet climbing over coastal waters',
    originalUrl: 'https://cancharter.ca/sample-aircraft-for-charter/mid-size-jets-for-charter/',
  },
  {
    id: 'heavy-jets',
    name: 'Heavy Jets for Charter',
    shortLabel: 'Heavy Jets',
    capacitySummary: '10 to 19 passengers',
    description:
      'Heavy jets deliver flagship long-range capability and spacious executive cabins for 10 to 19 passengers on intercontinental and transoceanic itineraries.',
    models: [
      'BD-700-1A10 Global Express / BD-5000 Global 5000',
      'CL-601 / CL-604 / CL-605 / CL-850 Challenger',
      'DA-50 Falcon 50 / DA-2000 Falcon 2000EX',
      'DA-7X Falcon 7X / DA-900 Falcon 900EX',
      'G-IV SP Gulfstream IV / G-500 Gulfstream 500',
    ],
    image: '/assets/cancharter/falcon-interior.jpg',
    alt: 'Dassault Falcon 2000LX heavy jet cabin interior',
    originalUrl: 'https://cancharter.ca/sample-aircraft-for-charter/heavy-jets-for-charter/',
  },
  {
    id: 'jet-airliners',
    name: 'Jet Airliners for Charter',
    shortLabel: 'Jet Airliners',
    capacitySummary: 'More than 70 passengers',
    description:
      'Full-size jet airliners are arranged for large groups exceeding 70 passengers, supporting corporate conventions, athletic charters, and large workforce movements.',
    models: ['Airbus A319', 'Airbus A320', 'Boeing 737 series', 'Boeing 767-200'],
    image: '/assets/cancharter/about-aircraft.jpg',
    alt: 'Commercial jet airliner charter aircraft',
    originalUrl: 'https://cancharter.ca/sample-aircraft-for-charter/jet-airliners-for-charters/',
  },
  {
    id: 'vip-jet-airliners',
    name: 'VIP Jet Airliners for Charter',
    shortLabel: 'VIP Jet Airliners',
    capacitySummary: '12 to 72 passengers',
    description:
      'VIP jet airliners feature spacious luxury-configured interiors seating 12 to 72 passengers for heads of state, executive delegations, touring artists, and private group journeys.',
    models: ['Airbus A320 VIP'],
    image: '/assets/cancharter/charter-cabin.jpg',
    alt: 'VIP jet airliner luxury cabin interior',
    originalUrl: 'https://cancharter.ca/sample-aircraft-for-charter/vip-jet-airliners-for-charter/',
  },
];

export const ALL_SERVICES: ServiceDetail[] = [
  {
    id: 'corporate',
    title: 'Corporate Aircraft Charters',
    summary:
      'Productive point-to-point executive flights built around leadership calendars and multi-city client visits',
    details: [
      'For executives, investors, and businesspeople maintaining offices or client relationships across cities, private corporate aircraft charters eliminate terminal delays.',
      'Your team gains a quiet private cabin to refine presentations or hold confidential meetings en route while departing from FBO terminals minutes before takeoff.',
    ],
    image: '/assets/cancharter/charter-cabin.jpg',
    alt: 'Corporate executive aircraft charter cabin configured for confidential meetings',
    originalUrl: 'https://cancharter.ca/services-we-offer/corporate-aircraft-charters/',
  },
  {
    id: 'mining-exploration',
    title: 'Mining and Exploration Charters',
    summary:
      'Scheduled crew rotations, gravel-kit aircraft, and cargo transport for remote exploration camps',
    details: [
      'With over a decade of experience coordinating charters tailored for mining and exploration companies, CanCharter becomes an extension of your logistics team where downtime is not an option.',
      'We arrange investor site visits, helicopter fly-overs, work crew rotations, gravel-kit aircraft for unpaved runways, and oversized cargo charters for camp equipment and drill parts.',
    ],
    image: '/assets/cancharter/type-airliner.jpg',
    alt: 'Regional turboprop airliner supporting mining and exploration crew rotations',
    originalUrl: 'https://cancharter.ca/services-we-offer/mining-exploration-aircraft-charters/',
  },
  {
    id: 'event-planning',
    title: 'Event Planning and Group Charters',
    summary:
      'Coordinated group movements from multiple origin cities into conferences, trade shows, and incentive events',
    details: [
      'Whether moving employees from Montreal to Toronto or coordinating guests converging from multiple cities into a host convention, we source commuter aircraft through VIP airliners.',
      'We also provide on-the-ground and in-flight charter event planners to oversee every stage of your group departure and arrival.',
    ],
    image: '/assets/cancharter/about-aircraft.jpg',
    alt: 'Group charter jet wing above coastal waters',
    originalUrl: 'https://cancharter.ca/services-we-offer/event-planning-group-aircraft-charters/',
  },
  {
    id: 'private-vacation',
    title: 'Private Travel and Vacation Charters',
    summary:
      'Weekend escapes, golf retreats, and direct family charters bypassing commercial connections',
    details: [
      'Reach weekend destinations like New York, Boston, Toronto, or remote exclusive golf courses directly without sacrificing precious vacation hours in airport security lines.',
      'We match aircraft capacity to your family or group so luggage, golf bags, and skis travel seamlessly with you.',
    ],
    image: '/assets/cancharter/phenom-100.jpg',
    alt: 'Embraer Phenom 100 private leisure jet above sunset clouds',
    originalUrl: 'https://cancharter.ca/services-we-offer/private-aircraft-vacation/',
  },
  {
    id: 'film-entertainment',
    title: 'Film and Entertainment Charters',
    summary:
      'Production crew transport with gear, camera-mounted helicopters, and multi-city artist tours',
    details: [
      'Fly full film crews directly to location alongside sensitive camera and production equipment, or charter helicopters fitted with camera mounts for aerial cinematography.',
      'We also coordinate tight multi-city itineraries for music artists on tour, PR schedules, and celebrity travel requiring total discretion.',
    ],
    image: '/assets/cancharter/falcon-interior.jpg',
    alt: 'Discreet heavy-jet cabin configured for entertainment and tour travel',
    originalUrl: 'https://cancharter.ca/services-we-offer/film-entertainment/',
  },
  {
    id: 'destination-tours',
    title: 'Destination Tours and Scenic Fly-Overs',
    summary:
      'Private plane and helicopter sightseeing over iconic landmarks and Caribbean island-hopping',
    details: [
      'Experience destinations such as Niagara Falls, the Grand Canyon, Hawaii, or the Caribbean islands via custom private aircraft or helicopter fly-over itineraries.',
      'Combine commercial arrival with tailored regional aerial sightseeing or point-to-point island transfers.',
    ],
    image: '/assets/cancharter/type-heavy-full.jpg',
    alt: 'Scenic private aircraft flight tracing coastal islands',
    originalUrl: 'https://cancharter.ca/services-we-offer/destination-tours-aircraft-charters/',
  },
  {
    id: 'hunting-fishing',
    title: 'Hunting and Fishing Outpost Charters',
    summary:
      'Floatplane and backcountry charters flying directly to remote lakes and sporting lodges',
    details: [
      'Access remote hunting and fishing outposts directly by private aircraft or floatplane capable of landing straight on your destination lake.',
      'We select aircraft configurations with payload room for outdoor gear and bringing home your catches.',
    ],
    image: '/assets/cancharter/type-piston.jpg',
    alt: 'Backcountry piston charter aircraft for remote fishing and hunting lodges',
    originalUrl: 'https://cancharter.ca/services-we-offer/fishing-and-hunting-aircraft-charters/',
  },
];

export const REGION_COVERAGES: RegionCoverage[] = [
  {
    id: 'canada',
    name: 'Canada',
    summary:
      'Coverage across all ten Canadian provinces and three northern territories, connecting remote communities and hubs beyond commercial routes',
    highlights: [
      'Office minutes from Montreal-Trudeau International Airport (Dorval, QC)',
      'Over 1,000 Canadian airports accessible via private charter',
      'Floatplane and gravel-strip capability for Nunavik and northern territories',
    ],
    groups: [
      {
        label: 'Provinces',
        items: [
          'Alberta',
          'British Columbia',
          'Manitoba',
          'New Brunswick',
          'Newfoundland and Labrador',
          'Nova Scotia',
          'Ontario',
          'Prince Edward Island',
          'Quebec (including Nunavik)',
          'Saskatchewan',
        ],
      },
      {
        label: 'Territories',
        items: ['Northwest Territories', 'Nunavut', 'Yukon'],
      },
    ],
    originalUrl: 'https://cancharter.ca/aircraft-charters-canada',
  },
  {
    id: 'north-central-caribbean',
    name: 'North America, Central America & Caribbean',
    summary:
      'Complete charter coverage across North America, Central America, and Caribbean island destinations with access to over 6,300 airports',
    highlights: [
      'Around 5,200 airports accessible across the United States',
      'Over 1,000 airports across Canada plus Greenland and Mexico',
      'Island-hopping and direct villa transfers across the Caribbean',
    ],
    groups: [
      {
        label: 'North America',
        items: ['Canada', 'Greenland', 'Mexico', 'United States of America'],
      },
      {
        label: 'Central America & Caribbean',
        items: [
          'Anguilla',
          'Antigua and Barbuda',
          'Aruba',
          'Bahamas',
          'Barbados',
          'Belize',
          'British Virgin Islands',
          'Cayman Islands',
          'Costa Rica',
          'Cuba',
          'Dominica',
          'Dominican Republic',
          'El Salvador',
          'Grenada',
          'Guadeloupe',
          'Guatemala',
          'Haiti',
          'Honduras',
          'Jamaica',
          'Martinique',
          'Montserrat',
          'Netherlands Antilles',
          'Nicaragua',
          'Panama',
          'Puerto Rico',
          'Saint Barthélemy',
          'Saint Kitts-and-Nevis',
          'Saint Lucia',
          'Saint Martin',
          'Saint Vincent-and-the-Grenadines',
          'Trinidad-and-Tobago',
          'Turks-and-Caicos Islands',
          'United States Virgin Islands',
        ],
      },
    ],
    originalUrl: 'https://cancharter.ca/aircraft-charters-north-america-central-caribbean',
  },
  {
    id: 'south-america',
    name: 'South America',
    summary:
      'Complete charter aircraft brokerage coverage across every South American nation for executive, resource, and private itineraries',
    highlights: [
      'Direct operator sourcing across major capitals and regional strips',
      'End-to-end itinerary coordination through one Dorval contact',
    ],
    groups: [
      {
        label: 'Countries Served',
        items: [
          'Argentina',
          'Bolivia',
          'Brazil',
          'Chile',
          'Colombia',
          'Ecuador',
          'Falkland Islands',
          'French Guiana',
          'Guyana',
          'Paraguay',
          'Peru',
          'Suriname',
          'Uruguay',
          'Venezuela',
        ],
      },
    ],
    originalUrl: 'https://cancharter.ca/aircraft-charters-south-america',
  },
  {
    id: 'europe',
    name: 'Europe',
    summary:
      'Full European private jet and airliner charter coverage spanning 46 countries and city-pairs from London and Paris to Geneva and Monaco',
    highlights: [
      'Seamless transatlantic heavy jet and VIP airliner coordination',
      'Trilingual service in English, French, and Italian',
    ],
    groups: [
      {
        label: 'Countries Served',
        items: [
          'Albania',
          'Andorra',
          'Armenia',
          'Austria',
          'Belarus',
          'Belgium',
          'Bosnia & Herzegovina',
          'Bulgaria',
          'Croatia',
          'Cyprus',
          'Czech Republic',
          'Denmark',
          'Estonia',
          'Finland',
          'France',
          'Georgia',
          'Germany',
          'Greece',
          'Hungary',
          'Iceland',
          'Ireland',
          'Italy',
          'Kosovo',
          'Latvia',
          'Liechtenstein',
          'Lithuania',
          'Luxembourg',
          'Macedonia',
          'Malta',
          'Moldova',
          'Monaco',
          'Montenegro',
          'The Netherlands',
          'Norway',
          'Poland',
          'Portugal',
          'Romania',
          'San Marino',
          'Slovakia',
          'Slovenia',
          'Spain',
          'Sweden',
          'Switzerland',
          'Turkey',
          'Ukraine',
          'United Kingdom',
          'Vatican City (Holy See)',
        ],
      },
    ],
    originalUrl: 'https://cancharter.ca/aircraft-charters-europe',
  },
  {
    id: 'global-other',
    name: 'Africa, Asia & Oceania',
    summary:
      'Worldwide brokerage access through an extensive database of hand-selected charter operators across Africa, Asia, and Oceania',
    highlights: [
      'Global coverage coordinated from Montreal with partner carriers worldwide',
      'Custom routing across corporate, mining, and diplomatic corridors',
    ],
    groups: [
      {
        label: 'Continents Covered',
        items: ['Africa', 'Asia', 'Oceania'],
      },
    ],
    originalUrl: 'https://cancharter.ca/services-we-offer/locations-serve-worldwide-aircraft-charters/',
  },
];

export const EXECUTIVE_BIO = {
  name: 'Patricia Micheletti',
  role: 'President — International Aircraft Charter Broker',
  image: '/assets/cancharter/bio-patricia.jpg',
  alt: 'Patricia Micheletti, President of CanCharter Aviation Inc',
  paragraphs: [
    'Patricia Micheletti has more than 20 years of experience in the aviation industry and has worked across all aspects of the aviation world, from baggage-handling to commercial airline operations.',
    'She is a well-respected international aircraft charter broker who has earned the loyalty of clients and suppliers alike. For her, brokering aircraft is a passion rather than just a job.',
    'Known for taking the extra time to listen and delivering personalized turn-key service, Patricia is fluent in English, French, and Italian.',
  ],
};

export const CHARTER_FAQS: FaqItem[] = [
  {
    id: 'what-is-charter',
    question: 'What is an aircraft charter?',
    answer: [
      'An aircraft charter is the rental of an airplane for the exclusive use of the client, rather than purchasing an individual seat on a pre-determined commercial airline schedule.',
      'We tailor every flight to depart and arrive when and where you choose, matched to the right aircraft for your requirements.',
    ],
  },
  {
    id: 'advantages',
    question: 'What advantages are there to flying via private aircraft charter?',
    answer: [
      'Departures and arrivals are set around your schedule, and aircraft selection is tailored to your exact mission so no two flights need to be alike.',
      'You avoid commercial check-in lines and long airport security queues—arriving minutes before departure and getting back faster.',
    ],
  },
  {
    id: 'why-book',
    question: 'What are some of the reasons to book a private aircraft charter?',
    answer: [
      'Clients travel by private charter for productivity and time savings, privacy, schedule flexibility, and direct access to remote locations served only by private landing strips or regional airfields.',
    ],
  },
  {
    id: 'why-broker',
    question: 'Why use a licensed aircraft charter broker?',
    answer: [
      'Navigating regulatory requirements, fleet availability, and operator vetting can be complex. As a licensed broker acting as Agent of the Customer under NBAA best practices, we work directly for you across vetted carriers.',
      'Because CanCharter Aviation is licensed under the Office of Consumer Protection in Quebec (OPC Permit #703045), all quotes include end-user supplier bankruptcy protection administered by the OPC (0.01% FICAV contribution)—protection unavailable when booking directly with operators.',
    ],
  },
  {
    id: 'who-uses',
    question: 'Who uses private aircraft charters?',
    answer: [
      'Corporate travel planners and executive assistants moving executives with minimal downtime, exploration and mining companies scheduling crew rotations, event organizers, film crews, and families traveling straight to vacation destinations.',
    ],
  },
];

export const BROKER_DISCLAIMER_COPY = {
  title: "Broker's Disclaimer",
  permit: 'Office of Consumer Protection in Quebec — Permit #703045',
  body: [
    'This is to advise clients that CanCharter Aviation Inc. does not own or operate aircraft. We are a licensed travel agency specializing in aircraft charters under the Office of Consumer Protection in Quebec (OPC Permit #703045).',
    'Acting as Agent of the Customer, CanCharter Aviation matches your itinerary with available charter flights operated by hand-selected, properly licensed air carriers. All quotes include end-user supplier bankruptcy protection under the Quebec FICAV framework.',
    'Because we operate as a licensed travel agency in Quebec, we can also coordinate complementary travel logistics including private ground transport, car rentals, and hotel accommodations.',
  ],
};
