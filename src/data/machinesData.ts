import heroManualScrubberImg from '../assets/images/hero_manual_scrubber_1793855411173.jpg';
import rideOnScrubberImg from '../assets/images/ride_on_scrubber_1793855412666.jpg';
import singleDiscScrubberImg from '../assets/images/single_disc_scrubber_1793855411427.jpg';
import roadSweeperImg from '../assets/images/road_sweeping_machine_1793859655220.jpg';

export interface Subsystem {
  id: string;
  name: string;
  description: string;
  specs: { label: string; value: string }[];
  locationHint: string;
}

export interface CleaningMachine {
  id: string;
  name: string;
  tagline: string;
  category: 'walk-behind' | 'ride-on' | 'single-disc' | 'road-sweeper';
  categoryLabel: string;
  image: string;
  priceEstimate: string;
  basePriceInr: number;
  cleaningRate: number; // sq ft / hr
  runtimeHours: number; // continuous hours or cable
  cleanTankGallons: number;
  recoveryTankGallons: number;
  noiseLevelDba: number;
  scrubWidthInches: number;
  downPressureLbs: number;
  brushRpm: number;
  driveType: string;
  dimensions: string;
  weightLbs: number;
  bestFor: string[];
  subsystems: Subsystem[];
}

export const CLEANING_MACHINES: CleaningMachine[] = [
  {
    id: 'srs-pro-50b',
    name: 'SRS Pro-50B Walk-Behind Scrubber Dryer',
    tagline: 'Heavy-duty manual walk-behind scrubber dryer built for Indian manufacturing plants, industrial premises, and commercial hubs.',
    category: 'walk-behind',
    categoryLabel: 'Manual Walk-Behind Scrubber',
    image: heroManualScrubberImg,
    priceEstimate: '₹1,85,000 (Rent: ₹16,500/mo)',
    basePriceInr: 185000,
    cleaningRate: 24000,
    runtimeHours: 4.5,
    cleanTankGallons: 14, // ~50 Litres
    recoveryTankGallons: 15, // ~55 Litres
    noiseLevelDba: 64,
    scrubWidthInches: 20, // 500 mm
    downPressureLbs: 75,
    brushRpm: 180,
    driveType: 'Operator-Guided Manual Walk-Behind (Traction Drive)',
    dimensions: '48" L × 22" W × 41" H',
    weightLbs: 320,
    bestFor: [
      'Engineering & Auto Ancillary Workshops',
      'Pharmaceutical GMP Cleanrooms & Packaging',
      'Textile Mills & Garment Export Units',
      'IT Park Food Courts & Supermarkets'
    ],
    subsystems: [
      {
        id: 'operator-handle',
        name: 'Ergonomic Operator Control Handle',
        description: 'Heavy-duty insulated steering handle with safety dead-man trigger, intuitive brush engagement levers, water metering valves, and emergency stop designed for easy Indian staff operation.',
        specs: [
          { label: 'Control Layout', value: 'One-touch rocker switches' },
          { label: 'Handle Height', value: '3-position adjustable' },
          { label: 'Safety Cut-Off', value: 'Dead-man release lever' }
        ],
        locationHint: 'Upper operator handle assembly'
      },
      {
        id: 'disc-brush',
        name: 'Heavy-Duty 500mm Scrubbing Disc Deck',
        description: 'Cast aluminium brush deck with splash-guard skirt. Accommodates nylon scrubbing brushes, tynex abrasive pads for oil stains, or red buffer pads for epoxy shine.',
        specs: [
          { label: 'Working Width', value: '500 mm (20 inches)' },
          { label: 'Brush Motor', value: '750W Heavy Copper Wound' },
          { label: 'Pad Pressure', value: '35 kg active contact' }
        ],
        locationHint: 'Front under-chassis deck'
      },
      {
        id: 'parabolic-squeegee',
        name: 'V-Type Oil-Resistant Parabolic Squeegee',
        description: 'Heavy polyurethane suction blade with tool-less adjustment. Leaves high-gloss kota stone, epoxy, or granite dry and slip-free in a single pass.',
        specs: [
          { label: 'Suction Width', value: '780 mm curved blade' },
          { label: 'Vacuum Motor', value: '550W 2-Stage Italian motor' },
          { label: 'Water Lift', value: '1,800 mm H2O suction' }
        ],
        locationHint: 'Rear trailing chassis'
      },
      {
        id: 'battery-bank',
        name: 'Traction Deep-Cycle Battery Pack',
        description: 'Industrial maintenance-free 24V deep-cycle battery bank engineered for fluctuating Indian electrical conditions with heavy-duty smart onboard charger.',
        specs: [
          { label: 'Battery Capacity', value: '2 × 12V 105Ah Tubular' },
          { label: 'Backup Runtime', value: '4 to 5 continuous hours' },
          { label: 'Charging Cycle', value: 'Overnight 6-8 hrs' }
        ],
        locationHint: 'Central battery bay beneath recovery tank'
      }
    ]
  },
  {
    id: 'srs-titan-850',
    name: 'SRS Titan-850 Ride-On Scrubber Sweeper',
    tagline: 'High-productivity driver-operated ride-on scrubber sweeper for expansive Indian logistics hubs, airports, and industrial estates.',
    category: 'ride-on',
    categoryLabel: 'Driver-Operated Ride-On Scrubber',
    image: rideOnScrubberImg,
    priceEstimate: '₹4,95,000 (Rent: ₹38,000/mo)',
    basePriceInr: 495000,
    cleaningRate: 58000,
    runtimeHours: 6.0,
    cleanTankGallons: 32, // ~120 Litres
    recoveryTankGallons: 35, // ~130 Litres
    noiseLevelDba: 68,
    scrubWidthInches: 34, // 850 mm twin disc
    downPressureLbs: 160,
    brushRpm: 240,
    driveType: 'Steering Wheel Ride-On with Electronic Foot Pedal',
    dimensions: '60" L × 38" W × 52" H',
    weightLbs: 860,
    bestFor: [
      'Large Logistics Distribution Centers (Bhiwandi, Hosur, Chakan)',
      'Automobile OEM Assembly Lines',
      'Commercial Malls & Shopping Complexes',
      'Railway Terminals, Metro Stations & Airports'
    ],
    subsystems: [
      {
        id: 'driver-cockpit',
        name: 'Automotive Driver Cockpit & Steering Column',
        description: 'Full-comfort suspension driver seat with automotive steering wheel, LCD battery level indicator, reverse alarm buzzer, LED headlamps, and variable speed foot pedal.',
        specs: [
          { label: 'Steering Angle', value: '90° tight turning radius' },
          { label: 'Max Speed', value: '6.5 km/hr forward' },
          { label: 'Braking System', value: 'Electro-magnetic fail-safe' }
        ],
        locationHint: 'Central driver cabin'
      },
      {
        id: 'twin-scrub-discs',
        name: 'Dual Counter-Rotating Twin Brushes',
        description: 'Twin 430mm heavy-duty disc brushes generating 70 kg of scrubbing force to strip grease, tyre tread marks, and industrial residue effortlessly.',
        specs: [
          { label: 'Scrub Swath', value: '850 mm (34 inches)' },
          { label: 'Motors', value: '2 × 550W geared drive' },
          { label: 'Down-Force', value: 'Adjustable 40 to 75 kg' }
        ],
        locationHint: 'Forward scrub housing'
      },
      {
        id: 'high-capacity-tanks',
        name: 'Heavy Roto-Molded High-Capacity Poly Tanks',
        description: '120L clean solution and 130L recovery tanks built from chemical-resistant polyethylene, allowing over 2 hours of continuous scrubbing without stopping to refill.',
        specs: [
          { label: 'Solution Tank', value: '120 Litres' },
          { label: 'Recovery Tank', value: '130 Litres' },
          { label: 'Drain System', value: 'Flexible high-bore drain hose' }
        ],
        locationHint: 'Upper chassis roto-molded shell'
      },
      {
        id: 'heavy-transaxle',
        name: 'Rear Heavy-Duty Drive Transaxle',
        description: 'High-torque differential gearbox capable of climbing 18% loading dock ramps and managing speed over expansion joints smoothly.',
        specs: [
          { label: 'Climbing Grade', value: 'Up to 18% slope' },
          { label: 'Motor Rating', value: '650W Brushless Drive' },
          { label: 'Wheels', value: 'Non-marking polyurethane' }
        ],
        locationHint: 'Rear axle drive base'
      }
    ]
  },
  {
    id: 'srs-masterdisc-430',
    name: 'SRS MasterDisc 430 Polisher & Wet-Dry Vacuum Combo',
    tagline: 'Versatile manual single-disc floor scrubber and heavy-duty 80L stainless steel industrial vacuum cleaner.',
    category: 'single-disc',
    categoryLabel: 'Single Disc Polisher & Wet-Dry Vacuum',
    image: singleDiscScrubberImg,
    priceEstimate: '₹82,000 (Rent: ₹8,500/mo)',
    basePriceInr: 82000,
    cleaningRate: 12000,
    runtimeHours: 8.0, // continuous AC mains power
    cleanTankGallons: 4, // 15L solution tank
    recoveryTankGallons: 21, // 80L vacuum drum
    noiseLevelDba: 58,
    scrubWidthInches: 17, // 430 mm
    downPressureLbs: 90,
    brushRpm: 165,
    driveType: 'Manual Hand-Guided Single Disc with AC Mains Supply',
    dimensions: '22" L × 18" W × 45" H',
    weightLbs: 110,
    bestFor: [
      'Marble, Granite & Kota Stone Crystallization',
      'Hospital Wards, Clinics & Laboratories',
      'Hotel Lobbies & Commercial Offices',
      'Post-Construction Deep Cleaning & Spill Recovery'
    ],
    subsystems: [
      {
        id: 'single-disc-gearbox',
        name: 'Planetary Steel Gearbox & 2 HP Motor',
        description: 'All-metal planetary gearbox running a heavy 2.0 HP copper motor for vibration-free scrubbing, diamond disc honing, and high-gloss floor crystallization.',
        specs: [
          { label: 'Motor Power', value: '1,500W (2.0 HP) AC 230V' },
          { label: 'Disc Diameter', value: '17 inches (430 mm)' },
          { label: 'Transmission', value: 'Triple planetary steel gears' }
        ],
        locationHint: 'Motor housing directly above brush disc'
      },
      {
        id: 'industrial-vacuum-drum',
        name: '80-Litre Stainless Steel Wet & Dry Vacuum',
        description: 'Double 1,200W bypass suction motors mounted on a tilt-capable stainless steel container with drain hose and complete accessory kit for sludge, water, and dry dust.',
        specs: [
          { label: 'Drum Capacity', value: '80 Litres Stainless Steel' },
          { label: 'Suction Motors', value: '2 × 1,200W (2,400W total)' },
          { label: 'Air Flow', value: '106 Litres / second' }
        ],
        locationHint: 'Companion vacuum mobile trolley'
      },
      {
        id: 'solution-dispenser',
        name: '15-Litre Gravity Chemical Dispensing Tank',
        description: 'Handle-mounted solution tank with operator finger-lever trigger for measured release of floor cleaning chemicals, degreasers, or crystallization compounds.',
        specs: [
          { label: 'Tank Volume', value: '15 Litres' },
          { label: 'Dispense Control', value: 'Handle finger-trigger lever' },
          { label: 'Chemical Grade', value: 'Acid and alkali resistant' }
        ],
        locationHint: 'Mounted on handle stem'
      }
    ]
  },
  {
    id: 'srs-roadsweep-1400',
    name: 'SRS RoadSweep 1400 Heavy-Duty Road Sweeper',
    tagline: 'High-productivity ride-on industrial road sweeper with dual side gutter brooms, wide roller broom, and dust suppression mist for Indian industrial roads, plant perimeters, and estates.',
    category: 'road-sweeper',
    categoryLabel: 'Heavy-Duty Road Sweeper',
    image: roadSweeperImg,
    priceEstimate: '₹7,45,000 (Rent: ₹52,000/mo)',
    basePriceInr: 745000,
    cleaningRate: 88000, // sq ft / hr
    runtimeHours: 7.5,
    cleanTankGallons: 40, // ~150 Litre water mist dust suppression tank
    recoveryTankGallons: 120, // ~450 Litre high-lift dumping waste hopper
    noiseLevelDba: 74,
    scrubWidthInches: 55, // 1,400 mm sweeping path with dual extended side brooms
    downPressureLbs: 220,
    brushRpm: 320,
    driveType: 'Operator-Driven Cabin Ride-On with Steering Wheel & Hydraulic High-Dump Hopper',
    dimensions: '84" L × 55" W × 62" H',
    weightLbs: 1850,
    bestFor: [
      'Industrial Plant Perimeter Roads & Steel Yards',
      'Cement, Mining & Bulk Goods Handling Corridors',
      'Gated Industrial Estates, SEZs & Tech Campuses',
      'Township Arterial Roads & Logistics Truck Bays'
    ],
    subsystems: [
      {
        id: 'road-cabin',
        name: 'Heavy-Duty Driver Cabin with Safety Overhead Guard',
        description: 'Suspended operator seat with automotive steering wheel, dual side mirrors, LED high-power work lamps, flashing hazard beacon, and foot pedal hydrostatic drive.',
        specs: [
          { label: 'Drive Mechanism', value: 'Hydrostatic variable foot-pedal' },
          { label: 'Turning Radius', value: 'Tight 1.8m turning circle' },
          { label: 'Max Road Speed', value: '9.0 km/hr forward' }
        ],
        locationHint: 'Front-central operator cabin'
      },
      {
        id: 'dual-gutter-brooms',
        name: 'Dual Hydraulic Side Gutter Brooms with Dust Mist Nozzles',
        description: 'Independently retractable front circular gutter brooms that sweep curbs and road edges into the central heavy-duty cylindrical main roller brush. Equipped with water mist sprayers for 100% dust suppression.',
        specs: [
          { label: 'Total Sweep Path', value: '1,400 mm (55 inches)' },
          { label: 'Side Broom Diameter', value: '2 × 500 mm polypropylene steel-wire' },
          { label: 'Dust Suppression', value: 'Multi-jet water atomizing nozzles' }
        ],
        locationHint: 'Front left and right corners'
      },
      {
        id: 'hydraulic-hopper',
        name: '450-Litre High-Lift Hydraulic Waste Hopper',
        description: 'Heavy gauge steel debris hopper that lifts hydraulically to 1.3 meters for direct tipping into standard facility waste skips, roll-off dumpsters, or tractor trolleys.',
        specs: [
          { label: 'Hopper Volume', value: '450 Litres heavy debris capacity' },
          { label: 'Lift Height', value: '1.30 meters tipping clearance' },
          { label: 'Filter Shaker', value: 'Electric motorized cartridge shaker' }
        ],
        locationHint: 'Rear chassis section'
      }
    ]
  }
];

export interface CaseStudy {
  id: string;
  clientName: string;
  industry: string;
  facilitySize: string;
  headline: string;
  summary: string;
  metrics: { value: string; label: string }[];
  machineDeployed: string;
  quote: { text: string; author: string; role: string };
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'chennai-auto',
    clientName: 'Southern Auto Components (Sriperumbudur, Chennai)',
    industry: 'Automotive & Precision Stamping, Chennai',
    facilitySize: '1,40,000 sq ft',
    headline: '76% reduction in manual mopping expenditure with spotless oil-free shop floors',
    summary: 'Before Sri Raghavendra Service, the factory employed 8 cleaners using manual mops who struggled with cutting-oil puddles. Deploying two SRS Titan-850 ride-on scrubbers and walk-behind units reduced cleaning time from 6 hours to 45 minutes.',
    metrics: [
      { value: '₹9.4 Lakhs', label: 'Annual Net Cost Saved' },
      { value: '76%', label: 'Housekeeping Hours Cut' },
      { value: '3.8 Mo', label: 'Equipment Payback' },
      { value: '100%', label: 'Dry & Anti-Skid Pass' }
    ],
    machineDeployed: '2 × SRS Titan-850 Ride-On + 2 × SRS Pro-50B Walk-Behind',
    quote: {
      text: 'Sri Raghavendra Service provided prompt machine delivery from their Chennai head office and gave our operators complete hands-on training. Their service team in Chennai responds within 2 hours whenever we need fresh blades or routine service.',
      author: 'S. Ravichandran',
      role: 'Head of Plant Engineering, Sriperumbudur Industrial Corridor, Chennai'
    }
  },
  {
    id: 'genome-pharma',
    clientName: 'BioHealth Formulations (Genome Valley)',
    industry: 'Pharmaceutical Formulations & Cleanrooms, Hyderabad',
    facilitySize: '85,000 sq ft',
    headline: 'US-FDA audit ready cleanroom floors with zero water residue',
    summary: 'Pharma cleanrooms require strict microbiological compliance and non-marking equipment. Sri Raghavendra Service supplied stainless steel wet-dry vacuums and compact walk-behind scrubbers with customized soft pads.',
    metrics: [
      { value: 'Zero', label: 'Moisture Residue Incidents' },
      { value: '₹6.2 Lakhs', label: 'Annual Labor Reallocation' },
      { value: '100%', label: 'Audit Compliance Record' },
      { value: '4-Hour', label: 'AMC Service SLA' }
    ],
    machineDeployed: '3 × SRS Pro-50B + 2 × SRS MasterDisc 430 Combos',
    quote: {
      text: 'Finding reliable commercial cleaning machinery and dependable spare parts in India used to be a hassle. Sri Raghavendra Service has been our AMC partner for 3 years, and their machines never break down.',
      author: 'R. Sreenivasulu',
      role: 'Head of Quality Assurance & Facility Sanitation'
    }
  },
  {
    id: 'bhiwandi-logistics',
    clientName: 'Mahalaxmi Omnichannel Warehousing Hub',
    industry: 'E-Commerce Logistics & 3PL, Bhiwandi (Maharashtra)',
    facilitySize: '3,20,000 sq ft',
    headline: 'Dust-free high-gloss concrete across 3.2 Lakh sq ft of daily dispatch bays',
    summary: 'With constant forklift movement creating tyre soot and packaging dust, manual sweeping was impossible. Two SRS Titan-850 ride-on scrubber sweepers keep all dispatch docks clean in 2 swift daily sweeps.',
    metrics: [
      { value: '₹14.8 Lakhs', label: 'Annual Manpower Savings' },
      { value: '55,000', label: 'Sq Ft / Hour Scrubber Rate' },
      { value: '2 Hours', label: 'Total Daily Facility Sweep' },
      { value: '100%', label: 'Forklift Traction Restored' }
    ],
    machineDeployed: '3 × SRS Titan-850 Heavy Ride-On Scrubber Sweepers',
    quote: {
      text: 'Our forklift drivers report significantly better grip on the epoxy floors since we started using Sri Raghavendra Service ride-on machines. The on-site free demonstration convinced our management immediately.',
      author: 'Pravin Deshmukh',
      role: 'Regional Logistics Director, Western Hub'
    }
  }
];
