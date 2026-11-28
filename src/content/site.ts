export const site = {
  brand: {
    name: "NRV ENTERPRISES",
    short: "NRV",
    city: "Bengaluru",
    region: "Karnataka",
    country: "India",
    structure: "Proprietorship",
    tagline: "ONE TEAM. EVERY DETAIL. COMPLETE SPACES.",
    headline: "From foundation to the last detail.",
    support:
      "Integrated construction and interiors — civil, electrical, plumbing, fabrication, painting and finishing — coordinated as one.",
  },
  contact: {
    personName: "Roopendra V",
    phoneLabel: "+91 74115 72252",
    phone: "+917411572252",
    emailLabel: "vroopendra@gmail.com",
    email: "vroopendra@gmail.com",
    whatsapp: "+917411572252",
    whatsappLabel: "WhatsApp enquiry",
    addressLine: "Bengaluru, Karnataka, India",
    /**
     * Connect later: set to a form endpoint (Formspree, Getform, custom API).
     * Leave empty to keep honest frontend-only behaviour.
     */
    formEndpoint: "" as string,
  },
  nav: [
    { id: "intro", index: "01", label: "Practice" },
    { id: "services", index: "02", label: "Scope" },
    { id: "projects", index: "03", label: "Folio" },
    { id: "difference", index: "04", label: "One team" },
    { id: "process", index: "05", label: "Method" },
    { id: "about", index: "06", label: "Studio" },
    { id: "contact", index: "07", label: "Enquire" },
  ],
} as const;

export const images = {
  hero: {
    src: "/images/hero/hero-main.jpg",
    alt: "Modern white residential villa with glass balconies and landscaped courtyard",
    caption: "Hero — main photograph",
    slot: "hero-main.jpg",
  },
  intro: {
    src: "/images/about/about-company.jpg",
    alt: "Finished outdoor terrace with white perimeter walls and planting against a rocky landscape",
    caption: "Brand introduction",
    slot: "about-company.jpg",
  },
  aboutCompany: {
    src: "/images/about/about-company.jpg",
    alt: "Outdoor finishing and terrace works completed by NRV Enterprises",
    caption: "Company photograph",
    slot: "about-company.jpg",
  },
  leadership: {
    src: "/images/team/leadership.jpg",
    alt: "Leadership portrait — replace with photograph",
    caption: "Leadership",
    slot: "leadership.jpg",
  },
  team: {
    src: "/images/team/team-photo.jpg",
    alt: "NRV Enterprises team photograph",
    caption: "Team",
    slot: "team-photo.jpg",
  },
  hospital: {
    src: "/images/services/institutional/hospital-interiors.jpg",
    alt: "Bharathi Square commercial building housing Aarogya Hastha Hospital",
    caption: "Healthcare",
    slot: "hospital-interiors.jpg",
  },
  restaurant: {
    src: "/images/services/institutional/restaurant-interiors.jpg",
    alt: "Commercial office reception lounge with contemporary fit-out",
    caption: "Commercial interior",
    slot: "restaurant-interiors.jpg",
  },
} as const;

export type ServiceId =
  | "construction"
  | "interiors"
  | "institutional"
  | "allied";

export const services: {
  id: ServiceId;
  index: string;
  title: string;
  short: string;
  description: string;
  items: string[];
  image: { src: string; alt: string; slot: string };
}[] = [
  {
    id: "construction",
    index: "A",
    title: "Building Construction",
    short: "Structure, envelope, civil.",
    description:
      "Residential, commercial and civil construction delivered with a single point of coordination — from groundwork through to a building ready for interiors and services.",
    items: ["Residential buildings", "Commercial buildings", "Civil construction"],
    image: {
      src: "/images/services/construction/building-construction.jpg",
      alt: "Multi-storey glazed commercial building during facade and finishing works",
      slot: "building-construction.jpg",
    },
  },
  {
    id: "interiors",
    index: "B",
    title: "Interior Solutions",
    short: "Spaces, finishes, fit-out.",
    description:
      "Interior design coordination and complete interior execution for homes, workplaces and institutions — planned against the same drawings as the structure.",
    items: [
      "Residential interiors",
      "Commercial interiors",
      "Institutional interiors",
      "Complete interior execution",
    ],
    image: {
      src: "/images/services/interiors/commercial-interiors.jpg",
      alt: "Modern commercial office lounge and workstation interiors",
      slot: "commercial-interiors.jpg",
    },
  },
  {
    id: "institutional",
    index: "C",
    title: "Institutional Infrastructure",
    short: "Schools, care, hospitality.",
    description:
      "Purpose-built environments for learning, healthcare and hospitality — where circulation, services and finish quality have to work as one system.",
    items: [
      "Educational establishments",
      "Schools",
      "Healthcare facilities",
      "Hospitals",
      "Restaurants and hospitality",
    ],
    image: {
      src: "/images/services/institutional/hospital-interiors.jpg",
      alt: "Healthcare facility exterior at Bharathi Square",
      slot: "hospital-interiors.jpg",
    },
  },
  {
    id: "allied",
    index: "D",
    title: "Allied Works",
    short: "Services that complete the space.",
    description:
      "Electrical installations, plumbing, fabrication, painting and finishing — sequenced with civil and interiors so the last detail is not an afterthought.",
    items: [
      "Electrical installations",
      "Plumbing",
      "Fabrication",
      "Painting",
      "Finishing works",
    ],
    image: {
      src: "/images/services/finishing/finishing-works.jpg",
      alt: "Exterior finishing on a white terrace with landscaping",
      slot: "finishing-works.jpg",
    },
  },
];

export const alliedTrades = [
  { id: "civil", label: "Civil construction", note: "Structure and envelope" },
  { id: "interior", label: "Interior execution", note: "Fit-out and spatial finish" },
  { id: "electrical", label: "Electrical", note: "Power, lighting, systems" },
  { id: "plumbing", label: "Plumbing", note: "Water, drainage, wet areas" },
  { id: "fabrication", label: "Fabrication", note: "Metal, joinery, custom work" },
  { id: "finishing", label: "Painting & finishing", note: "The last visible layer" },
] as const;

export const processSteps = [
  {
    index: "01",
    title: "Understanding requirements",
    body: "Site, programme, budget and the kind of space you need — school, clinic, restaurant, home or commercial floor — recorded before drawings move.",
  },
  {
    index: "02",
    title: "Planning and design coordination",
    body: "Civil, interiors and services are lined up against one set of decisions, so trades are not improvising against each other on site.",
  },
  {
    index: "03",
    title: "Project execution",
    body: "Construction proceeds with a single coordinating team. Sequence, access and quality are managed as one programme of work.",
  },
  {
    index: "04",
    title: "Integration of services",
    body: "Electrical, plumbing, fabrication and allied works are brought in on the same plan — not as separate contractors arriving late.",
  },
  {
    index: "05",
    title: "Finishing and handover",
    body: "Painting, finishing and snagging close the project so the space can be occupied as a complete environment, not a collection of unfinished trades.",
  },
] as const;

export const projectCategories = [
  { id: "all", label: "All" },
  { id: "buildings", label: "Buildings" },
  { id: "residential-interiors", label: "Residential interiors" },
  { id: "commercial-interiors", label: "Commercial interiors" },
  { id: "educational", label: "Educational institutions" },
  { id: "healthcare", label: "Healthcare facilities" },
  { id: "hospitality", label: "Restaurants and hospitality" },
  { id: "other", label: "Other projects" },
] as const;

export type ProjectCategoryId = (typeof projectCategories)[number]["id"];

export type Project = {
  id: string;
  placeholder: boolean;
  name: string;
  category: Exclude<ProjectCategoryId, "all">;
  location: string;
  description: string;
  cover: { src: string; alt: string; slot: string };
  gallery: { src: string; alt: string; slot: string }[];
  beforeAfter?: {
    before: { src: string; alt: string; slot: string };
    after: { src: string; alt: string; slot: string };
  };
};

/**
 * Project entries mapped from photographs in pictures/construction/.
 * Names and locations use only what is visible on the buildings or remain generic.
 * Refine titles and brief copy when you confirm exact project details.
 */
export const projects: Project[] = [
  {
    id: "project-01",
    placeholder: false,
    name: "White villa residence",
    category: "buildings",
    location: "Bengaluru",
    description:
      "Contemporary residential villa with white exterior finishes, glass balcony railings, stone steps and courtyard landscaping.",
    cover: {
      src: "/images/projects/project-01/cover.jpg",
      alt: "Front elevation of a modern white residential villa",
      slot: "project-01/cover.jpg",
    },
    gallery: [
      {
        src: "/images/projects/project-01/01.jpg",
        alt: "Multi-storey residential facade with brick cladding during finishing",
        slot: "project-01/01.jpg",
      },
      {
        src: "/images/projects/project-01/02.jpg",
        alt: "White terrace walls and outdoor finishing with landscaping",
        slot: "project-01/02.jpg",
      },
    ],
  },
  {
    id: "project-02",
    placeholder: false,
    name: "Residential apartment block",
    category: "buildings",
    location: "Bengaluru",
    description:
      "Multi-storey residential building with cream and terracotta facade treatment, balcony stacks and stilt parking.",
    cover: {
      src: "/images/projects/project-02/cover.jpg",
      alt: "Low-angle view of a multi-storey residential apartment building",
      slot: "project-02/cover.jpg",
    },
    gallery: [
      {
        src: "/images/projects/project-02/01.jpg",
        alt: "R K Residency apartment building exterior",
        slot: "project-02/01.jpg",
      },
      {
        src: "/images/projects/project-02/02.jpg",
        alt: "Residential building with brick and stone cladding near completion",
        slot: "project-02/02.jpg",
      },
    ],
  },
  {
    id: "project-03",
    placeholder: false,
    name: "Corporate office interiors",
    category: "commercial-interiors",
    location: "Bengaluru",
    description:
      "Commercial office fit-out with lounge seating, reception counter, glass partitions, workstations and finishing throughout the floor.",
    cover: {
      src: "/images/projects/project-03/cover.jpg",
      alt: "Office lounge seating and reception area with AGNAY branding",
      slot: "project-03/cover.jpg",
    },
    gallery: [
      {
        src: "/images/projects/project-03/01.jpg",
        alt: "Office reception lounge with white seating and glass partitions",
        slot: "project-03/01.jpg",
      },
      {
        src: "/images/projects/project-03/02.jpg",
        alt: "Open-plan office with living wall and workstation benches",
        slot: "project-03/02.jpg",
      },
    ],
  },
  {
    id: "project-04",
    placeholder: false,
    name: "R K Residency",
    category: "buildings",
    location: "Kachamaranahalli, Bengaluru",
    description:
      "Residential apartment building with orange and cream facade blocks, balcony railings and ground-level gated parking.",
    cover: {
      src: "/images/projects/project-04/cover.jpg",
      alt: "R K Residency building exterior with orange and cream facade",
      slot: "project-04/cover.jpg",
    },
    gallery: [
      {
        src: "/images/projects/project-04/01.jpg",
        alt: "Related residential apartment elevation with balcony stacks",
        slot: "project-04/01.jpg",
      },
    ],
  },
  {
    id: "project-05",
    placeholder: false,
    name: "Aarogya Hastha Hospital · Bharathi Square",
    category: "healthcare",
    location: "Bengaluru",
    description:
      "Healthcare facility within the Bharathi Square commercial building — glazed facade, cladding and street-facing institutional frontage.",
    cover: {
      src: "/images/projects/project-05/cover.jpg",
      alt: "Bharathi Square building exterior with Aarogya Hastha Hospital signage",
      slot: "project-05/cover.jpg",
    },
    gallery: [
      {
        src: "/images/projects/project-05/01.jpg",
        alt: "Glazed multi-storey commercial facade during construction",
        slot: "project-05/01.jpg",
      },
    ],
  },
  {
    id: "project-06",
    placeholder: false,
    name: "Residential block under finish",
    category: "buildings",
    location: "Bengaluru",
    description:
      "Multi-storey residential construction with brick cladding, stone textures and rooftop framing during the finishing stage.",
    cover: {
      src: "/images/projects/project-06/cover.jpg",
      alt: "Residential building with brick cladding nearing completion",
      slot: "project-06/cover.jpg",
    },
    gallery: [
      {
        src: "/images/projects/project-06/01.jpg",
        alt: "Commercial glazed building with scaffolding on the side elevation",
        slot: "project-06/01.jpg",
      },
    ],
  },
];

export const projectTypes = [
  "Residential building",
  "Commercial building",
  "Residential interiors",
  "Commercial interiors",
  "School / education",
  "Hospital / healthcare",
  "Restaurant / hospitality",
  "Institutional",
  "Other",
] as const;
