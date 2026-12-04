export const BRAND = {
  name: "SWAMI TOURS & TRAVELS",
  shortName: "Swami Tours",
  tagline: "Your Journey. Our Responsibility.",
  address: "Shringartali, Guhagar, Ratnagiri, Maharashtra - 415721, India",
  shortAddress: "Shringartali, Guhagar, Ratnagiri",
  phoneDisplay: "+91 70838 08483",
  phoneHref: "tel:+917083808483",
  whatsappNumber: "917083808483",
  whatsappBase: "https://wa.me/917083808483",
  mapsDirectionsUrl:
    "https://www.google.com/maps/search/?api=1&query=Shringartali%2C+Guhagar%2C+Ratnagiri%2C+Maharashtra+415721%2C+India",
} as const;

export const NAV_LINKS = [
  { label: "Our Fleet", href: "/fleet" },
  { label: "Destinations", href: "/destinations" },
  { label: "Tour Packages", href: "/packages" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const FOOTER_LINKS = [
  { label: "Home", href: "/" },
  ...NAV_LINKS,
  { label: "Routes Directory", href: "/routes" },
] as const;

export interface FleetVehicle {
  id: string;
  name: string;
  edition: string;
  category: "SUV / MPV" | "City & Airport" | "Executive Coach" | "High-Deck Coach";
  capacity: string;
  maxPassengers: number;
  rate: string;
  rateNumeric: number;
  rateLabel: string;
  climateControl: string;
  luggageCapacity: string;
  seatingConfiguration: string;
  specs: string[];
  summary: string;
  image: string;
  imageAlt: string;
}

export const FLEET_VEHICLES: FleetVehicle[] = [
  {
    id: "ertiga",
    name: "Maruti Suzuki Ertiga",
    edition: "Pearl Midnight Black Edition",
    category: "SUV / MPV",
    capacity: "6+1 Seater",
    maxPassengers: 6,
    rate: "₹16/km",
    rateNumeric: 16,
    rateLabel: "Starting outstation rate",
    climateControl: "Dual roof AC vents",
    luggageCapacity: "3 large bags + carrier",
    seatingConfiguration: "Reclining pushback rows",
    specs: [
      "6+1 Seater",
      "Dual roof AC vents",
      "3 large bags + carrier",
      "Reclining pushback rows",
    ],
    summary:
      "Refined Pearl Midnight Black MPV tailored for families, highway cruising, and multi-day hill or heritage tours across Maharashtra and Goa.",
    image: "/images/fleet-ertiga-black.jpg",
    imageAlt:
      "Maruti Suzuki Ertiga Pearl Midnight Black Edition 6+1 seater parked at a Konkan coastal viewpoint",
  },
  {
    id: "wagonr",
    name: "Maruti Suzuki WagonR",
    edition: "Superior White Edition",
    category: "City & Airport",
    capacity: "4+1 Seater",
    maxPassengers: 4,
    rate: "₹14/km",
    rateNumeric: 14,
    rateLabel: "Starting rate",
    climateControl: "Powerful front AC",
    luggageCapacity: "2 suitcases + 2 handbags",
    seatingConfiguration: "4+1 Seater",
    specs: [
      "4+1 Seater",
      "Powerful front AC",
      "2 suitcases + 2 handbags",
      "Ideal for local city, airport and day trips",
    ],
    summary:
      "Crisp Superior White cabin with effortless urban agility — ideal for local city commutes, punctual airport transfers, and coastal day trips.",
    image: "/images/fleet-wagonr-white.jpg",
    imageAlt:
      "Maruti Suzuki WagonR Superior White Edition 4+1 seater outside a stone coastal portico",
  },
  {
    id: "traveller-20",
    name: "Force Tempo Traveller",
    edition: "White Executive Edition",
    category: "Executive Coach",
    capacity: "20+1 Seater",
    maxPassengers: 20,
    rate: "₹26/km",
    rateNumeric: 26,
    rateLabel: "Starting rate",
    climateControl: "Individual AC vents",
    luggageCapacity: "Roof luggage carrier",
    seatingConfiguration: "2x1 pushback seats",
    specs: [
      "20+1 Seater",
      "2x1 pushback seats",
      "Individual AC vents",
      "Bluetooth audio and mic system",
      "Roof luggage carrier",
    ],
    summary:
      "Spacious white executive edition with 2x1 aisle seating, individual AC vents, and onboard audio-mic system for cohesive group travel.",
    image: "/images/fleet-traveller-20.jpg",
    imageAlt:
      "Force Tempo Traveller 20+1 Seater White Executive Edition parked on a paved resort arrival drive",
  },
  {
    id: "traveller-26",
    name: "Force Tempo Traveller",
    edition: "White High-Deck Coach",
    category: "High-Deck Coach",
    capacity: "26+1 Seater",
    maxPassengers: 26,
    rate: "₹35/km",
    rateNumeric: 35,
    rateLabel: "Starting rate",
    climateControl: "High-roof interior",
    luggageCapacity: "Underfloor and roof storage",
    seatingConfiguration: "Pushback recliners",
    specs: [
      "26+1 Seater",
      "Pushback recliners",
      "High-roof interior",
      "Underfloor and roof storage",
    ],
    summary:
      "Commanding high-deck coach engineered for large family gatherings, pilgrimage groups, and extended intercity group expeditions.",
    image: "/images/fleet-traveller-26.jpg",
    imageAlt:
      "Force Tempo Traveller 26+1 Seater White High-Deck Coach overlooking a Sahyadri mountain pass",
  },
];

export const PICKUP_LOCATIONS = [
  "Guhagar",
  "Chiplun",
  "Ratnagiri",
  "Mumbai",
  "Navi Mumbai",
  "Thane",
  "Dombivli",
  "Kalyan",
  "Badlapur",
  "Mumbai International Airport",
  "Mumbai Domestic Airport",
  "Pune",
  "Pune Airport",
] as const;

export const EXTRA_DROP_LOCATIONS = [
  "Satara",
  "Kolhapur",
  "Pandharpur",
  "Solapur",
  "Goa",
  "Malvan",
  "Alibag",
  "Shirdi",
] as const;

export const DROP_LOCATIONS = [
  ...PICKUP_LOCATIONS,
  ...EXTRA_DROP_LOCATIONS,
] as const;

export type PickupLocation = (typeof PICKUP_LOCATIONS)[number];
export type DropLocation = (typeof DROP_LOCATIONS)[number];

export interface DestinationHighlight {
  id: string;
  name: string;
  region: "Konkan Coast" | "Mumbai & MMR" | "Pune & Highlands" | "Pilgrimage & Heritage" | "Goa Coast";
  serviceType: "Pickup & Drop" | "Drop Destination" | "Airport Hub";
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  routeNote: string;
}

export const DESTINATION_HIGHLIGHTS: DestinationHighlight[] = [
  {
    id: "konkan-guhagar",
    name: "Guhagar, Chiplun & Ratnagiri",
    region: "Konkan Coast",
    serviceType: "Pickup & Drop",
    tagline: "Headquarters & Coastal Konkan Heartland",
    description:
      "Home base at Shringartali, Guhagar — covering quiet Konkan beaches, Chiplun ghat corridors, and scenic Ratnagiri coastal drives.",
    image: "/images/dest-konkan-guhagar.jpg",
    imageAlt: "Golden sunset coastline of Guhagar beach with coconut palms along the Arabian Sea",
    routeNote: "Primary Pickup & Drop Zone",
  },
  {
    id: "mumbai-mmr",
    name: "Mumbai, Navi Mumbai, Thane & Beyond",
    region: "Mumbai & MMR",
    serviceType: "Pickup & Drop",
    tagline: "Doorstep Pickups Across MMR Belt",
    description:
      "Seamless intercity pickups and drops across Mumbai, Navi Mumbai, Thane, Dombivli, Kalyan, and Badlapur connecting directly to Konkan and Pune.",
    image: "/images/dest-mumbai-pune.jpg",
    imageAlt: "Scenic expressway corridor winding through emerald Sahyadri mountain passes at twilight",
    routeNote: "Covers Mumbai, Navi Mumbai, Thane, Dombivli, Kalyan & Badlapur",
  },
  {
    id: "airports",
    name: "Mumbai & Pune Airports",
    region: "Mumbai & MMR",
    serviceType: "Airport Hub",
    tagline: "International & Domestic Terminal Transfers",
    description:
      "Punctual chauffeur pickups and departures at Mumbai International Airport, Mumbai Domestic Airport, and Pune Airport.",
    image: "/images/airport-transfer.jpg",
    imageAlt: "Luxury black MPV arriving outside an illuminated modern airport arrivals portico at twilight",
    routeNote: "Mumbai T1/T2 & Pune Airport",
  },
  {
    id: "goa-malvan-alibag",
    name: "Goa, Malvan & Alibag",
    region: "Goa Coast",
    serviceType: "Drop Destination",
    tagline: "Arabian Sea Coastal Escapes",
    description:
      "Direct coastal drops and leisure transfers down the Konkan belt to Alibag, Malvan marine shores, and North & South Goa.",
    image: "/images/dest-goa.jpg",
    imageAlt: "Sunlit Indo-Portuguese coastal heritage architecture and palm-fringed Goa shoreline",
    routeNote: "Alibag · Malvan · Goa",
  },
  {
    id: "satara-mahabaleshwar",
    name: "Pune, Satara & Mahabaleshwar",
    region: "Pune & Highlands",
    serviceType: "Drop Destination",
    tagline: "Sahyadri Passes & Highland Retreats",
    description:
      "Comfortable hill-climb journeys linking Pune and Satara plateaus with misty escarpments and Pratapgad heritage trails.",
    image: "/images/dest-mahabaleshwar.jpg",
    imageAlt: "Misty emerald valleys and historic Pratapgad ramparts in the Sahyadri mountains at sunrise",
    routeNote: "Pune · Satara · Highlands",
  },
  {
    id: "pilgrimage-circuit",
    name: "Shirdi, Kolhapur, Pandharpur & Solapur",
    region: "Pilgrimage & Heritage",
    serviceType: "Drop Destination",
    tagline: "Sacred Maharashtra Circuits",
    description:
      "Dignified, restful family and group transportation to Maharashtra's most revered temple towns across Kolhapur, Pandharpur, Solapur, and Shirdi.",
    image: "/images/dest-shirdi.jpg",
    imageAlt: "Peaceful ivory marble temple courtyard in Maharashtra during golden twilight",
    routeNote: "Shirdi · Kolhapur · Pandharpur · Solapur",
  },
];

export interface AirportHub {
  id: string;
  name: string;
  code: string;
  corridor: string;
  highlight: string;
  pickupLocationValue: PickupLocation;
  dropLocationValue: DropLocation;
}

export const AIRPORT_HUBS: AirportHub[] = [
  {
    id: "bom-intl",
    name: "Mumbai International Airport",
    code: "BOM · Terminal 2",
    corridor: "Konkan, Guhagar, Chiplun, Ratnagiri, MMR & Pune",
    highlight:
      "Spacious luggage capacity and unhurried intercity comfort right from international arrivals.",
    pickupLocationValue: "Mumbai International Airport",
    dropLocationValue: "Mumbai International Airport",
  },
  {
    id: "bom-dom",
    name: "Mumbai Domestic Airport",
    code: "BOM · Terminal 1",
    corridor: "Mumbai Suburbs, Thane, Navi Mumbai, Kalyan & Konkan",
    highlight:
      "Prompt terminal-gate coordination designed around tight domestic flight schedules.",
    pickupLocationValue: "Mumbai Domestic Airport",
    dropLocationValue: "Mumbai Domestic Airport",
  },
  {
    id: "pnq",
    name: "Pune Airport",
    code: "PNQ · Lohegaon",
    corridor: "Pune, Satara, Mahabaleshwar, Chiplun & Ratnagiri",
    highlight:
      "Direct highway connection from Pune Airport to Western Ghats retreats and the Konkan coast.",
    pickupLocationValue: "Pune Airport",
    dropLocationValue: "Pune Airport",
  },
];

export interface ItineraryDay {
  day: string;
  title: string;
  detail: string;
}

export interface TourPackage {
  id: string;
  name: string;
  duration: string;
  pickup: string;
  destinations: string[];
  wagonrPrice: string;
  ertigaPrice: string;
  image: string;
  imageAlt: string;
  overview: string;
  itinerary: ItineraryDay[];
}

export const TOUR_PACKAGES: TourPackage[] = [
  {
    id: "mahabaleshwar-panchgani-pratapgad",
    name: "Mahabaleshwar, Panchgani & Pratapgad",
    duration: "2 Nights / 3 Days",
    pickup: "Guhagar / Chiplun / Ratnagiri",
    destinations: ["Mahabaleshwar", "Panchgani", "Pratapgad Fort", "Tapola / Venna Lake"],
    wagonrPrice: "₹8,500",
    ertigaPrice: "₹9,800",
    image: "/images/dest-mahabaleshwar.jpg",
    imageAlt:
      "Misty Sahyadri mountain cliffs and historic Pratapgad Fort overlooking emerald Mahabaleshwar valleys",
    overview:
      "An elevated Sahyadri hill retreat ascending from the Konkan valley across Panchgani's volcanic tablelands, strawberry farms, and Maratha hill fort history.",
    itinerary: [
      {
        day: "Day 01",
        title: "Konkan Departure & Panchgani Tableland",
        detail:
          "Morning pickup from Guhagar, Chiplun, or Ratnagiri via scenic Ambenali / Poladpur ghat corridor. Arrive at Panchgani to visit Parsi Point, Sydney Point, and Table Land before evening check-in.",
      },
      {
        day: "Day 02",
        title: "Pratapgad Fort & Old Mahabaleshwar",
        detail:
          "Morning drive to historic Pratapgad Fort for panoramic Sahyadri views, followed by Mahabaleshwar Temple, Arthur's Seat, Elephant's Head Point, and sunset boating at Venna Lake.",
      },
      {
        day: "Day 03",
        title: "Mapro Garden & Return Journey",
        detail:
          "Unhurried breakfast, visit Mapro Garden and Lingmala Waterfall viewpoint, then comfortable afternoon descent back to Ratnagiri, Chiplun, or Guhagar.",
      },
    ],
  },
  {
    id: "goa-beach-heritage",
    name: "Goa Beach & Heritage Tour",
    duration: "3 Nights / 4 Days",
    pickup: "Guhagar / Chiplun / Ratnagiri",
    destinations: ["North Goa Beaches", "Old Goa Churches", "Panjim Heritage", "South Goa Coast"],
    wagonrPrice: "₹14,500",
    ertigaPrice: "₹16,800",
    image: "/images/dest-goa.jpg",
    imageAlt:
      "Sunlit Indo-Portuguese coastal heritage architecture and palm-lined Goa shoreline at golden hour",
    overview:
      "A unhurried four-day coastal drive down NH-66 into the palm-fringed coves, baroque cathedrals, and sunlit promenades of North and South Goa.",
    itinerary: [
      {
        day: "Day 01",
        title: "Coastal Highway Drive to North Goa",
        detail:
          "Early departure from Guhagar, Chiplun, or Ratnagiri through the lush Konkan route. Check in at North Goa and unwind at Calangute, Candolim, or Baga shoreline by sunset.",
      },
      {
        day: "Day 02",
        title: "Fort Aguada, Chapora & Vagator",
        detail:
          "Explore 17th-century Fort Aguada lighthouse, Anjuna cliffs, Chapora Fort ramparts, and Vagator Beach with flexible evening leisure time.",
      },
      {
        day: "Day 03",
        title: "Old Goa Heritage, Panjim & South Goa",
        detail:
          "Visit Basilica of Bom Jesus, Se Cathedral, Fontainhas Latin Quarter in Panjim, Dona Paula jetty, and serene South Goa beaches like Colva or Benaulim.",
      },
      {
        day: "Day 04",
        title: "Morning Shore Walk & Konkan Return",
        detail:
          "Final coastal morning and local spice/feni market stop before a smooth drive back to Ratnagiri, Chiplun, or Guhagar.",
      },
    ],
  },
  {
    id: "complete-ashtavinayak-yatra",
    name: "Complete Ashtavinayak Yatra",
    duration: "2 Nights / 3 Days",
    pickup: "Guhagar / Chiplun / Ratnagiri",
    destinations: [
      "Morgaon",
      "Siddhatek",
      "Pali",
      "Mahad",
      "Theur",
      "Lenyadri",
      "Ozar",
      "Ranjangaon",
    ],
    wagonrPrice: "₹13,500",
    ertigaPrice: "₹15,500",
    image: "/images/dest-ashtavinayak.jpg",
    imageAlt:
      "Traditional carved stone Maharashtrian Ganpati temple courtyard bathed in warm early-morning sunlight",
    overview:
      "A thoughtfully paced sacred pilgrimage connecting all eight revered Swayambhu Ganpati temples across Pune, Raigad, and Ahmednagar districts.",
    itinerary: [
      {
        day: "Day 01",
        title: "Mahad, Pali, Ranjangaon & Theur",
        detail:
          "Early start from Guhagar, Chiplun, or Ratnagiri toward Raigad for Varadvinayak (Mahad) and Ballaleshwar (Pali), continuing across Pune plains for Chintamani (Theur) and Mahaganapati (Ranjangaon).",
      },
      {
        day: "Day 02",
        title: "Ozar, Lenyadri & Siddhatek",
        detail:
          "Morning darshan at Vighnahar (Ozar) and hilltop Girijatmaj (Lenyadri Caves), followed by afternoon drive to Siddhivinayak (Siddhatek) along the Bhima river.",
      },
      {
        day: "Day 03",
        title: "Morgaon Finale & Homeward Return",
        detail:
          "Visit Mayureshwar (Morgaon) to complete the sacred Ashtavinayak mandala, then return smoothly along the Sahyadri ghat route to Konkan.",
      },
    ],
  },
  {
    id: "shirdi-shani-shingnapur",
    name: "Shirdi Sai Baba & Shani Shingnapur",
    duration: "2 Nights / 3 Days",
    pickup: "Guhagar / Chiplun / Ratnagiri",
    destinations: ["Shirdi Sai Baba Temple", "Dwarkamai & Chavadi", "Shani Shingnapur"],
    wagonrPrice: "₹12,800",
    ertigaPrice: "₹14,800",
    image: "/images/dest-shirdi.jpg",
    imageAlt:
      "Tranquil warm ivory marble temple complex pavilion in Maharashtra bathed in calm golden twilight",
    overview:
      "Restful doorstep family pilgrimage from the Konkan coast to Shirdi's tranquil sanctuaries and the renowned open-sky shrine at Shani Shingnapur.",
    itinerary: [
      {
        day: "Day 01",
        title: "Konkan Pickup & Highway Transit to Shirdi",
        detail:
          "Comfortable morning departure from Guhagar, Chiplun, or Ratnagiri across the Western Ghats and Pune highway corridor, arriving in Shirdi by evening for hotel check-in and Dhoop Aarti surroundings.",
      },
      {
        day: "Day 02",
        title: "Shirdi Darshan & Shani Shingnapur",
        detail:
          "Early Sai Baba Samadhi Mandir darshan along with Dwarkamai, Chavadi, and Lendi Baug. Afternoon excursion to Shani Shingnapur Temple before returning for evening rest.",
      },
      {
        day: "Day 03",
        title: "Morning Prayer & Return to Konkan",
        detail:
          "Optional morning temple visit and prasad shopping followed by a calm highway return to Ratnagiri, Chiplun, or Guhagar.",
      },
    ],
  },
  {
    id: "lonavala-khandala-karla",
    name: "Lonavala, Khandala & Karla Caves",
    duration: "1 Night / 2 Days",
    pickup: "Guhagar / Chiplun / Ratnagiri",
    destinations: ["Lonavala", "Khandala", "Karla Caves", "Bhushi Dam", "Tiger's Leap"],
    wagonrPrice: "₹7,500",
    ertigaPrice: "₹8,800",
    image: "/images/dest-lonavala.jpg",
    imageAlt:
      "Dramatic misty Sahyadri mountain cliffs and ancient carved stone arch of Karla Caves in Lonavala",
    overview:
      "A crisp two-day Sahyadri weekend escape pairing ancient rock-cut Buddhist Chaitya heritage at Karla Caves with misty ridge viewpoints.",
    itinerary: [
      {
        day: "Day 01",
        title: "Arrival, Bhushi Dam & Sunset Points",
        detail:
          "Morning pickup from Guhagar, Chiplun, or Ratnagiri. Reach Lonavala to visit Tiger's Leap, Lion's Point, Rajmachi Garden in Khandala, and Bhushi Dam surroundings.",
      },
      {
        day: "Day 02",
        title: "Karla Caves & Return Drive",
        detail:
          "Morning climb to the 2nd-century BCE rock-cut Karla Caves and Ekvira Devi shrine, local chikki market stop, and afternoon return to Konkan.",
      },
    ],
  },
  {
    id: "ajanta-ellora-grishneshwar",
    name: "Ajanta, Ellora & Grishneshwar",
    duration: "3 Nights / 4 Days",
    pickup: "Guhagar / Chiplun / Ratnagiri",
    destinations: [
      "Ellora Caves",
      "Grishneshwar Jyotirlinga",
      "Ajanta Caves",
      "Daulatabad / Chhatrapati Sambhajinagar",
    ],
    wagonrPrice: "₹16,500",
    ertigaPrice: "₹18,800",
    image: "/images/dest-ajanta-ellora.jpg",
    imageAlt:
      "Monumental monolithic rock-cut Kailasa Temple courtyard at Ellora Caves glowing in afternoon sun",
    overview:
      "An extraordinary four-day heritage expedition bridging Maharashtra's UNESCO World Heritage rock-cut masterpieces with Grishneshwar Jyotirlinga.",
    itinerary: [
      {
        day: "Day 01",
        title: "Konkan Departure to Chhatrapati Sambhajinagar",
        detail:
          "Early morning pickup from Guhagar, Chiplun, or Ratnagiri with scenic highway transit toward Marathwada and evening arrival for restful overnight stay.",
      },
      {
        day: "Day 02",
        title: "Ellora Caves & Grishneshwar Jyotirlinga",
        detail:
          "Full exploration of the monolithic Kailasa Temple and rock-cut shrines at Ellora Caves, paired with darshan at adjacent Grishneshwar Jyotirlinga and Daulatabad Fort viewpoint.",
      },
      {
        day: "Day 03",
        title: "Ajanta Caves Full-Day Heritage Visit",
        detail:
          "Scenic drive to the horseshoe basalt gorge of Ajanta Caves to admire ancient frescoes and sculpted viharas before returning for your final night.",
      },
      {
        day: "Day 04",
        title: "Return Drive Across Maharashtra",
        detail:
          "Morning departure after breakfast for a comfortable, unhurried full-day return back to Ratnagiri, Chiplun, or Guhagar.",
      },
    ],
  },
];
