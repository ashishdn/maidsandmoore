export type ServiceId = 'routine' | 'deep' | 'makeready' | 'commercial';

export interface CleaningService {
  id: ServiceId;
  number: string;
  title: string;
  subtitle: string;
  summary: string;
  startingPrice: number;
  unitLabel: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export interface ChecklistRoom {
  id: 'kitchen' | 'bathrooms' | 'living' | 'extras';
  label: string;
  summary: string;
  routineTasks: string[];
  deepTasks: string[];
}

export interface MetroArea {
  id: 'austin' | 'houston';
  city: string;
  regionLabel: string;
  phone: string;
  email: string;
  hours: string;
  addressNote: string;
  neighborhoods: string[];
  dispatchNote: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  neighborhood: string;
  metro: 'Austin' | 'Houston';
  service: string;
  quote: string;
  outcome: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface AddOnOption {
  id: string;
  label: string;
  price: number;
  minutes: number;
}

export const HERO_IMAGE = '/src/assets/images/hero_clean_living_room_1796194537330.jpg';

export const SERVICES: CleaningService[] = [
  {
    id: 'routine',
    number: '01.',
    title: 'Routine Residential Cleaning',
    subtitle: 'Weekly · Bi-Weekly · Monthly',
    summary:
      'Consistent, checklist-driven home care performed by background-checked teams who arrive with eco-conscious supplies and commercial-grade HEPA filtration.',
    startingPrice: 145,
    unitLabel: 'per visit',
    highlights: [
      'Same dedicated crew whenever possible',
      'All hospital-grade & green supplies included',
      '100% 24-hour satisfaction re-clean guarantee',
    ],
    image: '/src/assets/images/kitchen_sparkling_detail_1796194537664.jpg',
    imageAlt: 'Spotless modern marble kitchen island with gleaming brass fixtures after a routine Maids and Moore clean',
    featured: true,
  },
  {
    id: 'deep',
    number: '02.',
    title: 'Top-to-Bottom Deep Cleaning',
    subtitle: 'Seasonal Reset · First-Time Visits',
    summary:
      'A restorative, detail-first service tackling hand-wiped baseboards, ceiling fans, tile grout buildup, window sills, and hard-to-reach corners.',
    startingPrice: 240,
    unitLabel: 'starting',
    highlights: [
      'Hand-washed baseboards, door frames & vents',
      'Descaled shower glass, tile & chrome fixtures',
      'Cabinet exterior detailing & switch plates',
    ],
    image: '/src/assets/images/bathroom_spa_finish_1796194537806.jpg',
    imageAlt: 'Sanitized limestone bathroom vanity, rolled white cotton towels, and spotless frameless glass shower',
  },
  {
    id: 'makeready',
    number: '03.',
    title: 'Move-In, Move-Out & Make-Ready',
    subtitle: 'Tenants · Landlords · Real Estate',
    summary:
      'Built around inspection checklists for Texas leases and home closings—leaving empty cabinets, appliances, blinds, and floors immaculate.',
    startingPrice: 295,
    unitLabel: 'starting',
    highlights: [
      'Inside cabinets, drawers & pantry shelves',
      'Blinds, tracks, closets & utility rooms',
      'Deposit-ready documentation upon request',
    ],
    image: '/src/assets/images/move_ready_sunlit_foyer_1796194538220.jpg',
    imageAlt: 'Sunlit empty Texas home interior with gleaming wide-plank oak floors ready for move-in',
  },
  {
    id: 'commercial',
    number: '04.',
    title: 'Commercial & Office Care',
    subtitle: 'Studios · Medical · Executive Suites',
    summary:
      'Reliable after-hours or daytime janitorial maintenance for Austin and Houston offices, client reception lounges, conference rooms, and restrooms.',
    startingPrice: 190,
    unitLabel: 'per visit',
    highlights: [
      'Disinfected breakrooms, conference tables & glass',
      'Flexible evenings or weekend scheduling',
      'Fully bonded, insured W-2 cleaning staff',
    ],
    image: '/src/assets/images/commercial_office_clean_1796194538347.jpg',
    imageAlt: 'Clean modern Houston office conference room with polished walnut table and glass partitions',
    featured: true,
  },
];

export const ADD_ONS: AddOnOption[] = [
  { id: 'oven', label: 'Inside Oven Deep Degrease', price: 45, minutes: 35 },
  { id: 'fridge', label: 'Inside Refrigerator & Seals', price: 45, minutes: 35 },
  { id: 'windows', label: 'Interior Window Panes & Tracks', price: 65, minutes: 45 },
  { id: 'carpet', label: 'Carpet Steam Spot Treatment', price: 75, minutes: 40 },
  { id: 'post_con', label: 'Post-Remodel Fine Dust Detail', price: 95, minutes: 60 },
];

export const CHECKLIST_ROOMS: ChecklistRoom[] = [
  {
    id: 'kitchen',
    label: 'Kitchen & Dining',
    summary: 'Sanitized food-prep surfaces, grease-free cooktops, and gleaming stainless steel.',
    routineTasks: [
      'Sanitize and buff countertops, backsplash, and island edges',
      'Scrub sink basin, polish gooseneck faucet, and clear drain area',
      'Clean stovetop grates, control knobs, and microwave interior',
      'Wipe refrigerator, dishwasher, and range hood exteriors',
      'Spot-clean cabinet fronts and high-touch handles',
      'Vacuum and damp-mop hardwood, tile, or stone flooring',
    ],
    deepTasks: [
      'Hand-wipe all upper and lower cabinet faces, hinges, and trim',
      'Descale faucet aerators and polish stainless steel grain-by-grain',
      'Clean under movable countertop appliances and toaster trays',
      'Degrease range hood filters and upper backsplash grout lines',
      'Detail kitchen baseboards, chair rails, and pantry door louvers',
    ],
  },
  {
    id: 'bathrooms',
    label: 'Bathrooms & Spa',
    summary: 'Hospital-grade disinfection with streak-free glass and polished stonework.',
    routineTasks: [
      'Scrub and disinfect tubs, tile surrounds, and shower pans',
      'Clean glass shower enclosures and wipe chrome hardware',
      'Sanitize toilets inside and out, including base and hinges',
      'Disinfect vanity counters, sinks, and soap dispensers',
      'Polish mirrors streak-free and fold/hang fresh towels neatly',
      'Sweep and sanitize bathroom tile floors and bathmat zones',
    ],
    deepTasks: [
      'Remove hard-water mineral scale from glass doors and showerheads',
      'Detail tile grout lines, caulk seams, and exhaust fan covers',
      'Hand-wipe vanity cabinet doors, drawers, and towel bars',
      'Sanitize baseboards, light sconces, and door trim thoroughly',
    ],
  },
  {
    id: 'living',
    label: 'Living & Bedrooms',
    summary: 'Low-allergen dusting, crisp bed-making, and careful floor transitions.',
    routineTasks: [
      'Microfiber-dust ceiling fans, shelves, frames, and lampshades',
      'Wipe glass coffee tables, media consoles, and stair railings',
      'Make beds neatly (linens changed if fresh set is left out)',
      'Vacuum upholstered cushions, area rugs, and under accessible beds',
      'Edge-vacuum carpeted rooms and damp-mop hardwood/LVT floors',
      'Empty wastebaskets and replace liners across all rooms',
    ],
    deepTasks: [
      'Hand-wash baseboards, crown molding corners, and door panels',
      'Dust and wipe individual window blinds, sills, and sash locks',
      'Vacuum beneath couch cushions, heavy drapes, and bed frames',
      'Clean air return vents, wall switches, and outlet plates',
    ],
  },
  {
    id: 'extras',
    label: 'Make-Ready & Add-Ons',
    summary: 'Inspection-ready detailing for move-ins, leases, listings, and post-remodel homes.',
    routineTasks: [
      'Sweep and mop laundry room, mudroom, and entryway foyers',
      'Wipe washer/dryer tops, utility sinks, and closet rods',
      'Clean glass storm doors and interior patio door glass',
      'Perform final walkthrough against supervisor quality checklist',
    ],
    deepTasks: [
      'Wipe interior of all empty kitchen and bathroom cabinets & drawers',
      'Deep-clean inside oven cavity, racks, and broiler drawer',
      'Sanitize inside empty refrigerator, crispers, and freezer bins',
      'Wash interior window glass, mullions, and sliding door tracks',
      'Remove fine drywall/sawdust residue after renovation work',
    ],
  },
];

export const METRO_AREAS: MetroArea[] = [
  {
    id: 'austin',
    city: 'Austin Metro',
    regionLabel: 'Central Texas & Hill Country',
    phone: '(512) 555-0148',
    email: 'austin@maidsandmoore.com',
    hours: 'Mon – Sat · 8:00 AM – 6:00 PM',
    addressNote: 'Serving Greater Austin since 2008',
    dispatchNote: 'Same-day estimate turnaround across Travis and Williamson counties.',
    neighborhoods: [
      'Austin Central',
      'Round Rock',
      'Pflugerville',
      'Cedar Park',
      'Georgetown',
      'Brushy Creek',
      'Wells Branch',
      'Westlake Hills',
      'Lakeway',
      'Leander',
    ],
  },
  {
    id: 'houston',
    city: 'Houston Metro',
    regionLabel: 'Greater Houston & Woodlands',
    phone: '(713) 555-0192',
    email: 'houston@maidsandmoore.com',
    hours: 'Mon – Sat · 8:00 AM – 6:00 PM',
    addressNote: 'Serving Greater Houston & surrounding suburbs',
    dispatchNote: 'Dedicated local teams covering North, West, and Central Houston.',
    neighborhoods: [
      'Houston Heights',
      'Memorial',
      'The Woodlands',
      'Spring',
      'Cypress',
      'Katy',
      'Sugar Land',
      'Conroe',
      'Tomball',
      'River Oaks',
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Claire Henderson',
    neighborhood: 'Brushy Creek · Bi-Weekly Routine',
    metro: 'Austin',
    service: 'Bi-Weekly Residential',
    quote:
      'Before switching to Maids & Moore, we cycled through three services that missed baseboards and left streaks on our limestone. Their two-person crew has visited every other Thursday for two years—the kitchen and baths look showroom-fresh every single time.',
    outcome: '24 consecutive visits · 0 missed details',
  },
  {
    id: 't2',
    name: 'Marcus & Elena Alvarez',
    neighborhood: 'Cypress · Move-Out Make-Ready',
    metro: 'Houston',
    service: 'Make-Ready Clean',
    quote:
      'We booked a full move-out clean including inside the oven, fridge, and blinds two days before our landlord walkthrough. Our property manager signed off in ten minutes and returned 100% of our security deposit.',
    outcome: '100% deposit returned · 4-hour turnaround',
  },
  {
    id: 't3',
    name: 'Dr. Priya Nair',
    neighborhood: 'Austin Central · Boutique Clinic Office',
    metro: 'Austin',
    service: 'Commercial Care',
    quote:
      'Our pediatric therapy suite needs quiet, scent-conscious sanitization after clinic hours. Their vetted staff follows our closing protocol reliably, and their quality supervisor checks in monthly without us having to chase anyone.',
    outcome: '3x weekly after-hours · Zero disruptions',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'f1',
    question: 'Do I need to provide cleaning supplies or equipment?',
    answer:
      'No. Every Maids & Moore team arrives fully equipped with eco-conscious solutions, commercial-grade HEPA vacuums, color-coded microfiber cloths to prevent cross-contamination, and specialty stone/wood care products.',
  },
  {
    id: 'f2',
    question: 'How does your 100% Satisfaction Guarantee work?',
    answer:
      'If any area of your home or office falls short of your expectations, let our local Austin or Houston office know within 24 hours. We will return promptly to re-clean the area at zero additional cost.',
  },
  {
    id: 'f3',
    question: 'Are your cleaners employees or independent contractors?',
    answer:
      'Every cleaner is a trained, W-2 employee—never an unvetted gig contractor. Each team member passes multi-step background checks, hands-on checklist training, and is covered by our full general liability and bonding insurance.',
  },
  {
    id: 'f4',
    question: 'What is your partnership with Cleaning for a Reason?',
    answer:
      'Since our founding in 2008 by Holly Moore, Maids & Moore has proudly partnered with Cleaning for a Reason to provide free home cleanings to individuals undergoing cancer treatment across our Texas communities.',
  },
  {
    id: 'f5',
    question: 'Do I have to be home during my scheduled cleaning?',
    answer:
      'Not at all. Most recurring clients provide a smart lock code, garage pin, or secure lockbox instructions. Our teams lock up carefully and confirm completion upon departure.',
  },
];
