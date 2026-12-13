export type BottleColorId = "black" | "yellow" | "green" | "pink" | "blue";

export type BottleShape = "stanley" | "home" | "kids" | "gym" | "teacup";

export type ProductCategory =
  | "Stanley-Style"
  | "Home & Everyday"
  | "Kids & School"
  | "Gym & Travel"
  | "Tea Cups";

export interface BottleColorOption {
  id: BottleColorId;
  name: string;
  hex: string;
  lightHex: string;
  darkHex: string;
  rimHex: string;
  crestFill: string;
  crestStroke: string;
  textFill: string;
  glowRgba: string;
}

export const BOTTLE_COLORS: readonly BottleColorOption[] = [
  {
    id: "black",
    name: "Black",
    hex: "#18181B",
    lightHex: "#3F3F46",
    darkHex: "#09090B",
    rimHex: "#00F0FF",
    crestFill: "#00F0FF",
    crestStroke: "#FFE600",
    textFill: "#F4F4F5",
    glowRgba: "rgba(0, 240, 255, 0.45)",
  },
  {
    id: "yellow",
    name: "Yellow",
    hex: "#FACC15",
    lightHex: "#FEF08A",
    darkHex: "#A16207",
    rimHex: "#18181B",
    crestFill: "#09090B",
    crestStroke: "#00F0FF",
    textFill: "#09090B",
    glowRgba: "rgba(250, 204, 21, 0.5)",
  },
  {
    id: "green",
    name: "Green",
    hex: "#22C55E",
    lightHex: "#86EFAC",
    darkHex: "#14532D",
    rimHex: "#39FF14",
    crestFill: "#09090B",
    crestStroke: "#FFE600",
    textFill: "#052E16",
    glowRgba: "rgba(34, 197, 94, 0.48)",
  },
  {
    id: "pink",
    name: "Pink",
    hex: "#EC4899",
    lightHex: "#F9A8D4",
    darkHex: "#831843",
    rimHex: "#FF2A85",
    crestFill: "#FFFFFF",
    crestStroke: "#FFE600",
    textFill: "#FFFFFF",
    glowRgba: "rgba(236, 72, 153, 0.5)",
  },
  {
    id: "blue",
    name: "Blue",
    hex: "#3B82F6",
    lightHex: "#93C5FD",
    darkHex: "#1E3A8A",
    rimHex: "#00F0FF",
    crestFill: "#FFFFFF",
    crestStroke: "#FFE600",
    textFill: "#FFFFFF",
    glowRgba: "rgba(59, 130, 246, 0.5)",
  },
] as const;

export const COLOR_MAP: Record<BottleColorId, BottleColorOption> = {
  black: BOTTLE_COLORS[0],
  yellow: BOTTLE_COLORS[1],
  green: BOTTLE_COLORS[2],
  pink: BOTTLE_COLORS[3],
  blue: BOTTLE_COLORS[4],
};

export interface ProductRecord {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  is_tea_cup: boolean;
  bottle_shape: BottleShape;
  rating: number;
  reviews_count: number;
  badge: string | null;
  description: string;
}

export interface Product extends ProductRecord {
  capacity: string;
  originalPrice: number;
  soldCount: number;
  defaultColor: BottleColorId;
  features: string[];
  sku: string;
}

const COLOR_SEQUENCE: BottleColorId[] = ["black", "blue", "yellow", "pink", "green"];

// Deterministic pseudo-random helper so catalog is 100% consistent across SSR, client, and SQL seed
function seededNumber(seed: number, min: number, max: number): number {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  const frac = x - Math.floor(x);
  return Math.floor(min + frac * (max - min + 1));
}

function seededRating(seed: number, baseMin = 45, baseMax = 50): number {
  const tenths = seededNumber(seed + 17, baseMin, baseMax);
  return Number((tenths / 10).toFixed(1));
}

// ---------------------------------------------------------------------------
// 1. TOP 10 STANLEY-STYLE TUMBLERS — Exact 10 @ Rs. 500
// ---------------------------------------------------------------------------
const STANLEY_SPECS: Array<{
  name: string;
  badge: string;
  capacity: string;
  description: string;
}> = [
  {
    name: "TITAN HYDRA Apex Quencher 40oz Tumbler",
    badge: "TOP 10 #1",
    capacity: "1200ml",
    description:
      "Flagship heavy-duty Stanley-style insulated tumbler with ergonomic grip handle, rotating splash-guard lid, reusable steel straw, and laser-etched TITAN HYDRA superhero crest. Keeps water ice-cold for 24 hours.",
  },
  {
    name: "TITAN HYDRA Sovereign Steel Quencher Pro",
    badge: "BESTSELLER",
    capacity: "1200ml",
    description:
      "Cupholder-tapered triple-wall vacuum tumbler engineered for road trips and desk marathons. Features powder-coated matte armor finish and high-flow straw lid.",
  },
  {
    name: "TITAN HYDRA Valkyrie Mega-Handle Tumbler",
    badge: "FLASH DEAL",
    capacity: "1180ml",
    description:
      "Reinforced full-loop tactical handle paired with double-wall stainless steel insulation and leak-resistant silicone gasket for zero-spill commutes.",
  },
  {
    name: "TITAN HYDRA Krypton Frost Quencher",
    badge: "TOP 10",
    capacity: "1200ml",
    description:
      "Built for extreme summer heat with copper-lined thermal core that locks in sub-zero chill for up to 30 hours with ice.",
  },
  {
    name: "TITAN HYDRA Phantom Nightwing Tumbler",
    badge: "HERO EDITION",
    capacity: "1100ml",
    description:
      "Stealth-contoured heavy-duty quencher with soft-touch grip base, noise-dampening bumper, and metallic TITAN HYDRA winged shield emblem.",
  },
  {
    name: "TITAN HYDRA Hyperion Ice-Lock 40oz",
    badge: "TOP RATED",
    capacity: "1200ml",
    description:
      "Wide-mouth ice-cube friendly tumbler with 3-position flow-state lid: straw opening, direct drink spout, and full-cover travel seal.",
  },
  {
    name: "TITAN HYDRA Colossus All-Day Quencher",
    badge: "TOP 10",
    capacity: "1200ml",
    description:
      "Extra-durable 18/8 food-grade stainless steel body with sweat-free exterior coating and comfort-molded carry handle.",
  },
  {
    name: "TITAN HYDRA Voltstrike Road Tumbler",
    badge: "HOT DROP",
    capacity: "1150ml",
    description:
      "Designed for highway and office endurance with narrow tapered base that fits 99% of car cupholders while delivering mega capacity.",
  },
  {
    name: "TITAN HYDRA Aegis Armored Quencher",
    badge: "TOP 10",
    capacity: "1200ml",
    description:
      "Scratch-resistant armored powder finish with bold TITAN HYDRA shield crest, BPA-free tritan straw, and reinforced base ring.",
  },
  {
    name: "TITAN HYDRA Omega Summit 40oz Tumbler",
    badge: "LIMITED",
    capacity: "1200ml",
    description:
      "Collector-grade Stanley-style flagship tumbler combining superhero aesthetics with heavyweight thermal retention and lifetime durability.",
  },
];

// ---------------------------------------------------------------------------
// 2. HOME & EVERYDAY BOTTLES — Exact 50 @ Rs. 200
// ---------------------------------------------------------------------------
const HOME_PREFIXES = [
  "FrostLine",
  "PureDrop",
  "ChillGuard",
  "MatteCore",
  "CrystalFlow",
  "BreezeSlim",
  "DailyPulse",
  "AquaVault",
  "ZenSip",
  "CloudGrip",
];

const HOME_STYLES = [
  {
    suffix: "Fridge Bottle",
    capacity: "1000ml",
    desc: "Slim refrigerator-door friendly daily water bottle with leak-proof twist cap, crystal-clean BPA-free build, and signature TITAN HYDRA crest.",
  },
  {
    suffix: "Minimalist Matte Flask",
    capacity: "900ml",
    desc: "Velvet matte-finish everyday hydration bottle engineered for dining tables, bedside nightstands, and effortless one-hand pouring.",
  },
  {
    suffix: "Daily Hydration Bottle",
    capacity: "1000ml",
    desc: "Lightweight, shatter-resistant daily water bottle with wide neck for quick refills and effortless cleaning.",
  },
  {
    suffix: "Cooler Door Bottle",
    capacity: "1100ml",
    desc: "Ergonomic ribbed-grip fridge bottle designed to chill fast and fit snugly inside standard home refrigerator racks.",
  },
  {
    suffix: "Family Desk Bottle",
    capacity: "850ml",
    desc: "Sleek modern silhouette with silicone sealing ring that keeps water fresh, odor-free, and crisp all day long.",
  },
];

const HOME_BADGES: Array<string | null> = [
  "BEST VALUE",
  "DAILY PICK",
  null,
  "FLASH DEAL",
  null,
  "FRIDGE FIT",
  null,
  "MATTE FINISH",
  "TOP SELLER",
  null,
];

// ---------------------------------------------------------------------------
// 3. KIDS & SCHOOL BOTTLES — Exact 25 @ Rs. 300
// ---------------------------------------------------------------------------
const KIDS_NAMES: Array<{
  name: string;
  capacity: string;
  badge: string | null;
  description: string;
}> = [
  {
    name: "TITAN HYDRA Junior Hero Flip-Top Flask",
    capacity: "550ml",
    badge: "KIDS FAVORITE",
    description:
      "One-click spring flip-top school bottle with safety lock, soft silicone sip spout, and bright TITAN HYDRA superhero emblem.",
  },
  {
    name: "TITAN HYDRA Robo-Shield Straw Bottle",
    capacity: "500ml",
    badge: "LEAK-PROOF",
    description:
      "Drop-tested BPA-free school bottle with pop-up hygienic straw and detachable shoulder carry strap.",
  },
  {
    name: "TITAN HYDRA Starbolt Classroom Flask",
    capacity: "600ml",
    badge: "SCHOOL READY",
    description:
      "Fits effortlessly in backpack side pockets with zero-drip silicone valve so notebooks stay 100% dry.",
  },
  {
    name: "TITAN HYDRA Mini-Titan Lock-Lid Bottle",
    capacity: "500ml",
    badge: "BESTSELLER",
    description:
      "Child-safe push-button lid with double-latch leak lock and durable anti-slip grip contour for small hands.",
  },
  {
    name: "TITAN HYDRA Turbo Kidz Sipper",
    capacity: "550ml",
    badge: "FLASH DEAL",
    description:
      "High-energy superhero crest school sipper crafted from food-grade Tritan with built-in carry loop.",
  },
  {
    name: "TITAN HYDRA Comet Flip-Straw Flask",
    capacity: "500ml",
    badge: null,
    description:
      "Dust-proof flip cover keeps the bite-resistant silicone straw clean through recess and playground adventures.",
  },
  {
    name: "TITAN HYDRA Nova Cadet School Bottle",
    capacity: "600ml",
    badge: "TOP RATED",
    description:
      "Impact-resistant school water flask with hydration time markers that turn drinking water into a superhero mission.",
  },
  {
    name: "TITAN HYDRA SparkWing Kid Flask",
    capacity: "520ml",
    badge: null,
    description:
      "Lightweight ergonomic school bottle with wide ice-cube mouth and quick-clip lanyard ring.",
  },
  {
    name: "TITAN HYDRA Astro-Pop Straw Bottle",
    capacity: "550ml",
    badge: "LEAK-PROOF",
    description:
      "Spill-proof gravity straw lets kids sip upright without tilting; dishwasher-safe and odor-free.",
  },
  {
    name: "TITAN HYDRA ThunderCub School Tumbler",
    capacity: "600ml",
    badge: "NEW DROP",
    description:
      "Double-wall cool-touch school bottle keeping lunchbox water refreshing from morning bell to bus ride home.",
  },
  {
    name: "TITAN HYDRA PixelShield Flip Bottle",
    capacity: "500ml",
    badge: null,
    description:
      "Gamer-inspired dark-neon aesthetics in a rugged kid-sized bottle with finger-loop lid.",
  },
  {
    name: "TITAN HYDRA RocketSip Hero Bottle",
    capacity: "550ml",
    badge: "SCHOOL READY",
    description:
      "Streamlined rocket-nose spout cap with snap lock for effortless one-handed opening during sports period.",
  },
  {
    name: "TITAN HYDRA MightyMini Thermal Flask",
    capacity: "500ml",
    badge: "KIDS FAVORITE",
    description:
      "Compact insulated kids flask keeping drinks cool for 12 hours without heavy bulk in school bags.",
  },
  {
    name: "TITAN HYDRA SkyWing Junior Straw",
    capacity: "580ml",
    badge: null,
    description:
      "Winged TITAN HYDRA badge printed in fade-proof UV ink with soft-bite food-grade straw.",
  },
  {
    name: "TITAN HYDRA BlazeScout Flip-Top",
    capacity: "600ml",
    badge: "FLASH DEAL",
    description:
      "Built for field trips and playground sprints with shock-absorbing base boot and secure clasp.",
  },
  {
    name: "TITAN HYDRA CyberKid Hydration Pod",
    capacity: "500ml",
    badge: null,
    description:
      "Sleek rounded pocket-pack flask featuring quick-release strap and smooth-flow vent spout.",
  },
  {
    name: "TITAN HYDRA PulseJr School Canteen",
    capacity: "620ml",
    badge: "BESTSELLER",
    description:
      "Generous school-day volume with anti-leak silicone O-ring and easy-wash wide opening.",
  },
  {
    name: "TITAN HYDRA FlashDash Kids Bottle",
    capacity: "550ml",
    badge: null,
    description:
      "Speed-styled superhero water flask built for young athletes, soccer practice, and daily classes.",
  },
  {
    name: "TITAN HYDRA ShieldBuddy Straw Sipper",
    capacity: "500ml",
    badge: "LEAK-PROOF",
    description:
      "Extra-thick shatterproof wall construction paired with easy-clean detachable straw assembly.",
  },
  {
    name: "TITAN HYDRA NeonSpark Academy Flask",
    capacity: "600ml",
    badge: null,
    description:
      "Vibrant neon-accent trim and crisp TITAN HYDRA wordmark that stands out on every classroom desk.",
  },
  {
    name: "TITAN HYDRA GlideSip Junior Bottle",
    capacity: "520ml",
    badge: "TOP RATED",
    description:
      "Smooth contoured waist designed for kids ages 5–13 with zero-spill lock button.",
  },
  {
    name: "TITAN HYDRA OrbitKid Flip Flask",
    capacity: "550ml",
    badge: null,
    description:
      "Space-age flip-cap hydration with breathable air vent for glug-free drinking.",
  },
  {
    name: "TITAN HYDRA PowerPack School Bottle",
    capacity: "600ml",
    badge: "SCHOOL READY",
    description:
      "Ultra-tough everyday school companion with integrated name-tag zone and carry handle.",
  },
  {
    name: "TITAN HYDRA HeroCub Insulated Sipper",
    capacity: "500ml",
    badge: null,
    description:
      "Sweat-free exterior keeps homework dry while maintaining cold water through hot afternoons.",
  },
  {
    name: "TITAN HYDRA ZenithJr Superhero Flask",
    capacity: "580ml",
    badge: "NEW DROP",
    description:
      "Flagship kids edition boasting the bold TITAN HYDRA winged shield crest and snap-tight straw cap.",
  },
];

// ---------------------------------------------------------------------------
// 4. GYM & TRAVEL BOTTLES — Exact 15 @ Rs. 400
// ---------------------------------------------------------------------------
const GYM_NAMES: Array<{
  name: string;
  capacity: string;
  badge: string | null;
  description: string;
}> = [
  {
    name: "TITAN HYDRA IronPulse Insulated Steel Bottle",
    capacity: "1000ml",
    badge: "PRO GYM",
    description:
      "Double-wall vacuum-insulated 18/8 stainless steel gym bottle with rapid-flow chug cap and sweat-free matte grip.",
  },
  {
    name: "TITAN HYDRA ApexChug Wide-Mouth Sports",
    capacity: "1100ml",
    badge: "BESTSELLER",
    description:
      "High-volume wide-mouth workout bottle built for rapid mid-set hydration, ice cubes, and protein mixes.",
  },
  {
    name: "TITAN HYDRA NitroGrip Travel Flask",
    capacity: "950ml",
    badge: "FLASH DEAL",
    description:
      "Carabiner-ready tactical carry loop with 24-hour cold / 12-hour hot vacuum thermal shield.",
  },
  {
    name: "TITAN HYDRA Overdrive Chug-Cap Pro",
    capacity: "1000ml",
    badge: "TOP RATED",
    description:
      "Twist-lock leakproof chug spout engineered for deadlift sessions, HIIT sprints, and trail runs.",
  },
  {
    name: "TITAN HYDRA Vortex Steel Trail Bottle",
    capacity: "1000ml",
    badge: "TRAVEL READY",
    description:
      "Rugged impact-resistant steel shell with powder coat grip that won't slip even with sweaty gym hands.",
  },
  {
    name: "TITAN HYDRA Kinetics Thermal Canteen",
    capacity: "900ml",
    badge: null,
    description:
      "Sleek athletic contour that slides smoothly into bike cages, treadmill holders, and travel backpacks.",
  },
  {
    name: "TITAN HYDRA Striker Wide-Mouth 1L",
    capacity: "1000ml",
    badge: "PRO GYM",
    description:
      "Engineered with tethered screw cap so you never misplace the lid between gym stations or flights.",
  },
  {
    name: "TITAN HYDRA AeroStride Marathon Flask",
    capacity: "850ml",
    badge: null,
    description:
      "Featherweight vacuum steel construction delivering cold hydration without weighing down your kit bag.",
  },
  {
    name: "TITAN HYDRA Rampage Shaker-Ready Bottle",
    capacity: "1000ml",
    badge: "HOT DROP",
    description:
      "Wide-mouth insulated sports vessel with smooth interior walls for clump-free electrolytes and quick rinsing.",
  },
  {
    name: "TITAN HYDRA SummitTrek Adventure Steel",
    capacity: "1200ml",
    badge: "TRAVEL READY",
    description:
      "Built for mountain trails and long commutes with reinforced base guard and laser-printed TITAN HYDRA crest.",
  },
  {
    name: "TITAN HYDRA FlexCore Chug-Lid Bottle",
    capacity: "950ml",
    badge: null,
    description:
      "High-torque leakproof thread seal and dual-stage lid: small chug spout or full wide opening for ice.",
  },
  {
    name: "TITAN HYDRA VoltRunner Sport Thermal",
    capacity: "900ml",
    badge: "FLASH DEAL",
    description:
      "Sweat-proof neon-trimmed insulated flask designed to keep water crisp through 2-hour training blocks.",
  },
  {
    name: "TITAN HYDRA ForgeSteel Gym Jug",
    capacity: "1150ml",
    badge: "BESTSELLER",
    description:
      "Heavy-gauge stainless steel hydration weapon with ergonomic side finger grooves and steel loop cap.",
  },
  {
    name: "TITAN HYDRA NomadX Commuter Flask",
    capacity: "950ml",
    badge: null,
    description:
      "Airport-security friendly refillable steel flask with silent silicone bottom pad and airtight vacuum seal.",
  },
  {
    name: "TITAN HYDRA TitanFlex Pro Athletic 1L",
    capacity: "1000ml",
    badge: "HERO EDITION",
    description:
      "Signature superhero gym bottle uniting elite thermal performance with the unmistakable TITAN HYDRA shield emblem.",
  },
];

// ---------------------------------------------------------------------------
// 5. TEA CUPS — Exact 10 @ Rs. 150–250 (or FREE with any bottle!)
// ---------------------------------------------------------------------------
const TEACUP_SPECS: Array<{
  name: string;
  price: number;
  badge: string;
  capacity: string;
  defaultColor: BottleColorId;
  description: string;
}> = [
  {
    name: "TITAN HYDRA Cyber-Rim Obsidian Mug",
    price: 250,
    badge: "FREE WITH BOTTLE",
    capacity: "350ml",
    defaultColor: "black",
    description:
      "Matte black heavy-fired ceramic hero tea cup with glowing cyber-cyan rim accent and TITAN HYDRA shield emblem.",
  },
  {
    name: "TITAN HYDRA Volt-Edge Ceramic Tea Cup",
    price: 220,
    badge: "FREE WITH BOTTLE",
    capacity: "320ml",
    defaultColor: "yellow",
    description:
      "High-gloss electric yellow hero mug engineered for steaming chai, espresso, and late-night study fuel.",
  },
  {
    name: "TITAN HYDRA Neon-Pulse Insulated Mug",
    price: 250,
    badge: "TOP PICK",
    capacity: "380ml",
    defaultColor: "blue",
    description:
      "Double-wall thermal hero mug that keeps tea piping hot while staying comfortable to grip.",
  },
  {
    name: "TITAN HYDRA Emerald Shield Chai Cup",
    price: 180,
    badge: "FREE WITH BOTTLE",
    capacity: "300ml",
    defaultColor: "green",
    description:
      "Classic comfort-handle ceramic tea cup finished in deep emerald neon glaze with crisp superhero crest.",
  },
  {
    name: "TITAN HYDRA Magenta Nova Hero Mug",
    price: 200,
    badge: "FAN FAVORITE",
    capacity: "340ml",
    defaultColor: "pink",
    description:
      "Bold neon-pink glazed stoneware tea cup with heat-retaining thick walls and ergonomic thumb rest.",
  },
  {
    name: "TITAN HYDRA Midnight Crest Porcelain Cup",
    price: 150,
    badge: "FREE WITH BOTTLE",
    capacity: "280ml",
    defaultColor: "black",
    description:
      "Sleek everyday obsidian porcelain tea cup with metallic TITAN HYDRA wordmark; microwave and dishwasher safe.",
  },
  {
    name: "TITAN HYDRA Solar-Flare Morning Mug",
    price: 190,
    badge: "FREE WITH BOTTLE",
    capacity: "330ml",
    defaultColor: "yellow",
    description:
      "Energize morning routines with this vibrant volt-yellow hero tea mug and heat-lock ceramic lip.",
  },
  {
    name: "TITAN HYDRA Cobalt Armor Insulated Cup",
    price: 240,
    badge: "THERMAL",
    capacity: "360ml",
    defaultColor: "blue",
    description:
      "Brushed cobalt insulated hero cup built for desk warriors who hate lukewarm tea.",
  },
  {
    name: "TITAN HYDRA Bio-Glow Matte Tea Mug",
    price: 170,
    badge: "FREE WITH BOTTLE",
    capacity: "310ml",
    defaultColor: "green",
    description:
      "Tactile matte-green ceramic mug featuring a vivid neon rim and balanced C-curve handle.",
  },
  {
    name: "TITAN HYDRA Starlight Crimson Hero Cup",
    price: 230,
    badge: "LIMITED",
    capacity: "350ml",
    defaultColor: "pink",
    description:
      "Collector-edition neon-magenta glazed mug displaying the full winged TITAN HYDRA emblem.",
  },
];

function buildCatalog(): Product[] {
  const products: Product[] = [];

  // 1) 10 Stanley-Style @ Rs. 500
  STANLEY_SPECS.forEach((spec, idx) => {
    const num = idx + 1;
    const seed = 100 + num;
    products.push({
      id: `th-stanley-${String(num).padStart(2, "0")}`,
      name: spec.name,
      category: "Stanley-Style",
      price: 500,
      is_tea_cup: false,
      bottle_shape: "stanley",
      rating: seededRating(seed, 47, 50),
      reviews_count: seededNumber(seed, 180, 940),
      badge: spec.badge,
      description: spec.description,
      capacity: spec.capacity,
      originalPrice: 850,
      soldCount: seededNumber(seed + 5, 620, 2900),
      defaultColor: COLOR_SEQUENCE[idx % COLOR_SEQUENCE.length],
      features: [
        "Heavy-duty ergonomic side handle",
        "Reusable wide-flow straw + 3-way lid",
        "24hr Ice-Cold vacuum insulation",
        "FREE Tea Cup unlocked in cart",
      ],
      sku: `TH-STN-${String(num).padStart(3, "0")}`,
    });
  });

  // 2) 50 Home & Everyday @ Rs. 200
  for (let i = 0; i < 50; i++) {
    const num = i + 1;
    const seed = 200 + num;
    const prefix = HOME_PREFIXES[i % HOME_PREFIXES.length];
    const style = HOME_STYLES[Math.floor(i / HOME_PREFIXES.length) % HOME_STYLES.length];
    const editionNum = Math.floor(i / 5) + 1;
    const seriesCode = ["S1", "S2", "Lite", "Max", "Pure"][i % 5];
    products.push({
      id: `th-home-${String(num).padStart(2, "0")}`,
      name: `TITAN HYDRA ${prefix} ${style.suffix} ${seriesCode}-${editionNum}`,
      category: "Home & Everyday",
      price: 200,
      is_tea_cup: false,
      bottle_shape: "home",
      rating: seededRating(seed, 44, 50),
      reviews_count: seededNumber(seed, 45, 520),
      badge: HOME_BADGES[i % HOME_BADGES.length],
      description: style.desc,
      capacity: style.capacity,
      originalPrice: 350,
      soldCount: seededNumber(seed + 9, 140, 1850),
      defaultColor: COLOR_SEQUENCE[i % COLOR_SEQUENCE.length],
      features: [
        "100% BPA-Free food-grade build",
        "Slim fridge-door compatible profile",
        "Leak-proof silicone seal twist cap",
        "FREE Tea Cup unlocked in cart",
      ],
      sku: `TH-HOM-${String(num).padStart(3, "0")}`,
    });
  }

  // 3) 25 Kids & School @ Rs. 300
  KIDS_NAMES.forEach((spec, idx) => {
    const num = idx + 1;
    const seed = 300 + num;
    products.push({
      id: `th-kids-${String(num).padStart(2, "0")}`,
      name: spec.name,
      category: "Kids & School",
      price: 300,
      is_tea_cup: false,
      bottle_shape: "kids",
      rating: seededRating(seed, 45, 50),
      reviews_count: seededNumber(seed, 70, 640),
      badge: spec.badge,
      description: spec.description,
      capacity: spec.capacity,
      originalPrice: 480,
      soldCount: seededNumber(seed + 11, 210, 1650),
      defaultColor: COLOR_SEQUENCE[(idx + 1) % COLOR_SEQUENCE.length],
      features: [
        "One-button pop-up leak-proof flip lid",
        "Drop-tested shatterproof hero casing",
        "Fits every standard school backpack",
        "FREE Tea Cup unlocked in cart",
      ],
      sku: `TH-KID-${String(num).padStart(3, "0")}`,
    });
  });

  // 4) 15 Gym & Travel @ Rs. 400
  GYM_NAMES.forEach((spec, idx) => {
    const num = idx + 1;
    const seed = 400 + num;
    products.push({
      id: `th-gym-${String(num).padStart(2, "0")}`,
      name: spec.name,
      category: "Gym & Travel",
      price: 400,
      is_tea_cup: false,
      bottle_shape: "gym",
      rating: seededRating(seed, 46, 50),
      reviews_count: seededNumber(seed, 110, 780),
      badge: spec.badge,
      description: spec.description,
      capacity: spec.capacity,
      originalPrice: 650,
      soldCount: seededNumber(seed + 13, 310, 2100),
      defaultColor: COLOR_SEQUENCE[(idx + 2) % COLOR_SEQUENCE.length],
      features: [
        "Insulated 18/8 stainless steel core",
        "Wide-mouth chug cap + carry loop",
        "Sweat-free powder-coated grip",
        "FREE Tea Cup unlocked in cart",
      ],
      sku: `TH-GYM-${String(num).padStart(3, "0")}`,
    });
  });

  // 5) 10 Tea Cups @ Rs. 150–250 (or FREE with any bottle)
  TEACUP_SPECS.forEach((spec, idx) => {
    const num = idx + 1;
    const seed = 500 + num;
    products.push({
      id: `th-teacup-${String(num).padStart(2, "0")}`,
      name: spec.name,
      category: "Tea Cups",
      price: spec.price,
      is_tea_cup: true,
      bottle_shape: "teacup",
      rating: seededRating(seed, 46, 50),
      reviews_count: seededNumber(seed, 90, 560),
      badge: spec.badge,
      description: spec.description,
      capacity: spec.capacity,
      originalPrice: spec.price + 100,
      soldCount: seededNumber(seed + 19, 340, 1450),
      defaultColor: spec.defaultColor,
      features: [
        "FREE (Rs. 0) with ANY water bottle!",
        "Heat-retaining ceramic / thermal glaze",
        "Neon-accent rim + TITAN HYDRA crest",
        "Comfortable C-curve hero handle",
      ],
      sku: `TH-CUP-${String(num).padStart(3, "0")}`,
    });
  });

  return products;
}

export const ALL_PRODUCTS: Product[] = buildCatalog();

export const WATER_BOTTLES: Product[] = ALL_PRODUCTS.filter((p) => !p.is_tea_cup);
export const TEA_CUPS: Product[] = ALL_PRODUCTS.filter((p) => p.is_tea_cup);

const LOCAL_PRODUCT_MAP = new Map<string, Product>(
  ALL_PRODUCTS.map((p) => [p.id, p])
);

/**
 * Hydrates a raw Supabase product row with rich UI metadata while preserving
 * live database values (price, name, rating, badge, description, etc.).
 */
export function hydrateProductRecord(record: ProductRecord): Product {
  const fallback = LOCAL_PRODUCT_MAP.get(record.id);
  if (fallback) {
    return {
      ...fallback,
      ...record,
      rating: Number(record.rating),
      price: Number(record.price),
      reviews_count: Number(record.reviews_count),
    };
  }

  const shapeCapacity: Record<BottleShape, string> = {
    stanley: "1200ml",
    home: "1000ml",
    kids: "550ml",
    gym: "1000ml",
    teacup: "330ml",
  };

  return {
    ...record,
    rating: Number(record.rating),
    price: Number(record.price),
    reviews_count: Number(record.reviews_count),
    capacity: shapeCapacity[record.bottle_shape] ?? "1000ml",
    originalPrice: Math.round(Number(record.price) * 1.5),
    soldCount: 420,
    defaultColor: "black",
    features: record.is_tea_cup
      ? [
          "FREE (Rs. 0) with ANY water bottle!",
          "TITAN HYDRA superhero crest",
          "Heat-retaining premium finish",
        ]
      : [
          "5 live selectable superhero colors",
          "TITAN HYDRA winged shield emblem",
          "FREE Tea Cup unlocked in cart",
        ],
    sku: record.id.toUpperCase(),
  };
}
