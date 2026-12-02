// Single source of truth for business facts.
// Anything marked `pending` is waiting on Sam's questionnaire answers and is
// shown on the site as a highlighted marker until filled in.

export const site = {
  name: "Sam's Services",
  fullName: "Sam's Services, Repairs & Installs",
  domain: "samservicesbelize.com",
  url: "https://samservicesbelize.com",
  trades: ["Electrical", "AC", "Plumbing", "Handyman"],
  base: "Placencia Village",
  region: "Southern Belize",
  country: "Belize",
  phones: [
    { display: "622-1813", tel: "+5016221813" },
    { display: "631-3560", tel: "+5016313560" },
  ],
  // Assumption until Sam confirms which number takes WhatsApp.
  whatsapp: { display: "622-1813", number: "5016221813" },
  email: null as string | null,
  hours: null as string | null,
  yearsInBusiness: null as number | null,
  owner: "Samuel Ack",
  facebookName: "Sam's Services & Repairs",
};


export function waLink(text?: string) {
  const base = `https://wa.me/${site.whatsapp.number}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export type Photo = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  trade: string;
};

export const photos = {
  generator: {
    src: "/images/generator.webp",
    width: 1050,
    height: 1400,
    alt: "Sam and a young technician standing beside a newly installed Generac standby generator, transfer switch and propane tank",
    caption: "Standby generator and transfer switch, installed and commissioned",
    trade: "Electrical",
  },
  iceMachine: {
    src: "/images/ice-machine.webp",
    width: 831,
    height: 1800,
    alt: "Sam working inside the open panel of a commercial ice machine",
    caption: "Commercial ice machine repair, on site",
    trade: "Refrigeration",
  },
  minisplit: {
    src: "/images/minisplit.webp",
    width: 819,
    height: 1800,
    alt: "Technician mounting a mini-split AC condenser on a blue clapboard house, gauges connected",
    caption: "Mini-split condenser mounted, lines run, gauges on",
    trade: "Air conditioning",
  },
  renovation: {
    src: "/images/renovation.webp",
    width: 1050,
    height: 1400,
    alt: "Sam framing a doorway while a technician wires an outlet in a bathroom renovation",
    caption: "Bathroom renovation: framing, drywall and new circuits",
    trade: "Renovation",
  },
  award: {
    src: "/images/award.webp",
    width: 821,
    height: 1800,
    alt: "Sam holding an Award of Appreciation presented to Sam's Services Repairs and Installs",
    caption: "Award of Appreciation to Sam's Services",
    trade: "Recognition",
  },
  awardCrop: {
    src: "/images/award-crop.webp",
    width: 900,
    height: 868,
    alt: "Sam holding an Award of Appreciation presented to Sam's Services Repairs and Installs",
    caption: "Award of Appreciation to Sam's Services",
    trade: "Recognition",
  },
  brownVanity: {
    src: "/images/brown-bath-vanity.webp",
    width: 1080,
    height: 816,
    alt: "Renovated bathroom with a wood vanity, black and white tile and a corner tub",
    caption: "Bathroom renovation: new vanity, tile and corner tub",
    trade: "Renovation",
  },
  brownTub: {
    src: "/images/brown-bath-tub.webp",
    width: 1013,
    height: 1800,
    alt: "Corner tub surrounded by black and white checkerboard tile and dark grey wall tile",
    caption: "Corner tub, tiled surround and fixtures",
    trade: "Plumbing & tiling",
  },
  brownLaundry: {
    src: "/images/brown-laundry-1.webp",
    width: 819,
    height: 1800,
    alt: "New laundry area with hardwood sink cabinet, tiled wall and washer hookups",
    caption: "Laundry corner: sink cabinet, plumbing and washer hookups",
    trade: "Plumbing",
  },
  brownClient: {
    src: "/images/brown-client.webp",
    width: 819,
    height: 1800,
    alt: "Homeowner Connie Brown smiling beside her new stacked washer and dryer",
    caption: "Connie Brown with her finished laundry room",
    trade: "Happy client",
  },
  brownCheck: {
    src: "/images/brown-sam-check.webp",
    width: 819,
    height: 1800,
    alt: "Sam checking a wall-mounted control beside the new stacked washer and dryer",
    caption: "Sam's final check before handover",
    trade: "Electrical",
  },
} satisfies Record<string, Photo>;

// Real reviews, copied word for word from public Facebook recommendations.
export type Review = { name: string; date: string; source: string; text: string; highlight: string };
export const reviews: Review[] = [
  {
    name: "Yumiko Sheppard",
    date: "June 2023",
    source: "Facebook recommendation",
    highlight: "Sam was very professional for the whole process.",
    text: "Sam was very professional for the whole process. I needed 2ACs to be replaced for my guests. Since I was not there, we did all the communication via WhatsApp chat. He explained the situation and my options in an easy-to-understand way and answered all the questions I asked quickly. Because of that and also with a good reference I received from a friend, I could hire him at ease. He gave me a clear estimate with work desctipton and payment information. The work was done as scheduled and in a quick and professional manner, then he sent me pictures. Good work! I highly recommend him!",
  },
  {
    name: "Christopher Aikman",
    date: "October 2025",
    source: "Facebook recommendation",
    highlight: "Definitely use them again. Great group of guys.",
    text: "they were on time and work consistently. Took care of all the details and made sure the AC was working efficiently. cleaned up afterwards. Definitely use them again. Great group of guys.",
  },
];

export const press = [
  {
    outlet: "Hot Off The Press - Belize",
    date: "July 2025",
    title: "Entrepreneur Spotlight: Sams Services & Repairs, Inspiring and Investing in the next Generation Through Hard Work and Self-Reliance",
    quote: "I've always believed entrepreneurship is the only true path to independence. And when I see Gary's skills and drive, I know he's capable of building something even bigger than what I've started.",
    quoteBy: "Samuel Ack",
  },
  {
    outlet: "Maya Culture-Belize",
    date: "July 2022",
    title: "Samuel Ack, the Maya youth who grew up knowing what hard-work means",
    quote: "Samuel a proud Maya elevating what being Maya means!",
    quoteBy: "Maya Culture-Belize",
  },
];

export type Service = {
  slug: string;
  number: string;
  name: string;
  short: string;
  lede: string;
  photo: Photo;
  jobs: string[];
  signs: string[];
};

export const services: Service[] = [
  {
    slug: "electrical",
    number: "01",
    name: "Electrical",
    short: "Wiring, panels, lighting and standby generators.",
    lede: "Safe, tidy electrical work for homes, rentals and businesses, from a single outlet to a full standby generator with transfer switch.",
    photo: photos.generator,
    jobs: [
      "Standby generator and transfer switch installs",
      "New circuits, outlets and switches",
      "Breaker panels and upgrades",
      "Indoor and outdoor lighting",
      "Fault finding: tripping breakers, dead outlets, flickering",
      "Wiring for renovations and additions",
    ],
    signs: [
      "A breaker that keeps tripping",
      "Outlets that are warm, buzzing or dead",
      "You want backup power before storm season",
    ],
  },
  {
    slug: "air-conditioning",
    number: "02",
    name: "Air conditioning & refrigeration",
    short: "Mini-split installs, servicing, repairs and ice machines.",
    lede: "In this heat, cooling is not a luxury. We install, service and repair split AC units and commercial refrigeration so rooms stay cool and kitchens keep running.",
    photo: photos.minisplit,
    jobs: [
      "Mini-split installation, indoor and outdoor units",
      "Routine cleaning and servicing",
      "Repairs, diagnostics and refrigerant checks",
      "Commercial ice machines and coolers",
      "Relocating or replacing old units",
    ],
    signs: [
      "The unit runs but the room never gets cold",
      "Water dripping from the indoor unit",
      "An ice machine that has slowed or stopped",
    ],
  },
  {
    slug: "plumbing",
    number: "03",
    name: "Plumbing",
    short: "Leaks, fixtures, water lines and drainage.",
    lede: "Installs, repairs and maintenance for the water side of a property, done cleanly and checked before we leave.",
    photo: photos.renovation,
    jobs: [
      "Leak repairs and pipe replacement",
      "Sinks, toilets, showers and fixtures",
      "Water heaters",
      "Water lines, pumps and tank connections",
      "Drain and blockage problems",
    ],
    signs: [
      "Low pressure or water where it should not be",
      "A running toilet or dripping tap",
      "A bathroom or kitchen being redone",
    ],
  },
  {
    slug: "handyman",
    number: "04",
    name: "Handyman & renovation",
    short: "Repairs, carpentry, upkeep and small builds.",
    lede: "The list of jobs every building collects: doors that stick, walls to patch, rooms to refit. One crew that also handles the wiring and plumbing behind them.",
    photo: photos.renovation,
    jobs: [
      "Interior renovations and refits",
      "Framing, drywall and doors",
      "General repairs and patching",
      "Property maintenance for rentals and hotels",
      "Pre-season checks for holiday homes",
    ],
    signs: [
      "A rental to get ready between guests",
      "A small renovation that needs several trades",
      "A list of fixes that keeps getting longer",
    ],
  },
];

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Our work" },
  { href: "/about", label: "About" },
  { href: "/testimonials", label: "Reviews" },
  { href: "/contact", label: "Contact" },
];
