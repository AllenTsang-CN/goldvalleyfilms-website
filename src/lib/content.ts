export const site = {
  name: "Gold Valley Films International",
  shortName: "GVF",
  tagline: "Stories worth the big screen.",
  description:
    "An independent animation studio and sales label representing theatrical-quality animated feature films for the global market — available for international sales, distribution and co-production.",
  email: "sales@goldvalleyfilms.com",
  press: "press@goldvalleyfilms.com",
  studio: "Los Angeles, California",
  futureHub: "Hong Kong (opening soon)",
  social: {
    instagram: "https://instagram.com/goldvalleyfilms",
    linkedin: "https://linkedin.com/company/goldvalleyfilms",
    vimeo: "https://vimeo.com/goldvalleyfilms",
  },
}

export const navLinks = [
  { label: "Films", href: "#films" },
  { label: "Studio", href: "#studio" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "News", href: "#news" },
  { label: "Contact", href: "#contact" },
]

export const hero = {
  eyebrow: "Animation Sales & Co-Productions",
  titleLines: ["Animated worlds,", "built to last."],
  subtitle:
    "Gold Valley Films International represents and produces theatrical-quality animated feature films — partnering with distributors, broadcasters and co-producers across the world. Browse our 2026 lineup, now available for international sales.",
  ctaPrimary: { label: "View the lineup", href: "#films" },
  ctaSecondary: { label: "Work with us", href: "#contact" },
  note: "2026 sales lineup · now available",
}

export const stats = [
  { value: "8", label: "Animated features in active sales" },
  { value: "80+", label: "Countries distributed to" },
  { value: "Worldwide", label: "Sales & co-production reach" },
  { value: "AFM '26", label: "Featured at the American Film Market" },
]

export type Territory = {
  /** Sold / licensed — no longer available in these territories. */
  sold?: string[]
  /** Currently available for sale, license or co-production. */
  available?: string[]
  /** Regions excluded from a worldwide availability (shown under the Available group). */
  excluded?: string[]
  /** Under negotiation or in discussion. */
  discussion?: string[]
}

export type Film = {
  /** URL-safe identifier used by the detail page route (#/film/:slug). */
  slug: string
  title: string
  genre: string
  director?: string | string[]
  runtime?: string
  year?: string
  language?: string
  status?: string
  logline: string
  /** Longer, paragraph-form description for the detail page. */
  synopsis?: string
  /** Short bullet highlights shown on the detail page. */
  highlights?: string[]
  territories?: Territory
  poster: string
  trailer: string | null
  availability: string
}

export const films: Film[] = [
  {
    slug: "nils-the-new-adventure",
    title: "NILS, THE NEW ADVENTURE",
    genre: "Kids & Family · Animation",
    director: [
      "Jason Reisig (Known for Smallfoot)",
      "Leo Liao (Known for Little Emma)",
    ],
    runtime: "85 min",
    year: "2026",
    language: "English",
    status: "Post Production · Footage on request",
    logline:
      "A heartwarming story about a young boy's magical journey and the power of imagination.",
    synopsis:
      "A fresh reimagining of the beloved classic. When mischievous Nils is shrunk by a magical gnome and carried off by a flock of wild geese, he begins a soaring journey across mountains, forests and fjords — learning kindness, courage and what it means to be part of something bigger than himself. A new adventure built for a new generation of families.",
    highlights: [
      "Modern reboot of a timeless children's classic",
      "Co-directed by Jason Reisig (Smallfoot) and Leo Liao (Little Emma)",
      "Footage available on request for qualified buyers",
    ],
    territories: {
      available: ["Worldwide"],
      excluded: ["Middle East", "Russia", "Ukraine", "Baltics", "Turkey", "Greece", "Switzerland"],
      discussion: ["Germany", "Nordics", "United Kingdom"],
    },
    poster: "/posters/nils.jpg",
    trailer: "https://vimeo.com/1191389835",
    availability: "Footage on request",
  },
  {
    slug: "my-grandfather-is-a-nihonjin",
    title: "My Grandfather is A Nihonjin",
    genre: "Animation · 2D · Family",
    director: "Celia Catunda",
    runtime: "84 min",
    year: "2024",
    language: "Portuguese / Japanese",
    status: "Completed · Available",
    logline:
      "A stunning, hand-drawn animated feature about family, identity, and the search for belonging — told through the eyes of a young boy tracing his Japanese roots across Brazil and Japan.",
    synopsis:
      "Young Roberto has always felt caught between two worlds. When he discovers the diary of the grandfather he never met — a Japanese immigrant who settled in Brazil — he sets out on a journey that takes him from the busy streets of São Paulo to the quiet coastal towns of Japan. Told in luminous hand-drawn 2D, the film is a tender meditation on heritage, belonging and the stories that connect generations.",
    highlights: [
      "Hand-drawn 2D feature from award-winning Brazilian animation house",
      "Cross-cultural coming-of-age story with festival pedigree",
      "Immediate delivery across territories",
    ],
    territories: {
      sold: ["Brazil", "Japan", "France", "Spain"],
      available: ["North America", "Latin America", "Europe (ex-France, ex-Spain)", "Asia-Pacific (ex-Japan)", "Middle East"],
      discussion: ["Germany"],
    },
    poster: "/posters/nhj.jpg",
    trailer: "https://vimeo.com/1117878548/8acceb41ad",
    availability: "Available now",
  },
  {
    slug: "i-am-what-i-am-2",
    title: "I AM WHAT I AM 2",
    genre: "Animation · Martial Arts · Family",
    director: "Sun Haipeng",
    runtime: "133 min",
    year: "2025",
    language: "Mandarin",
    status: "Completed · Available",
    logline: "An underdog fights for survival and the honor of martial arts.",
    synopsis:
      "The acclaimed martial-arts animated saga returns. Picking up after the events of the first film, a small-town lion-dance troupe must once again fight for its survival — and for the honor of a tradition that refuses to fade. Bigger, bolder and more visually spectacular than before, the sequel pairs breathtaking fight choreography with a heartfelt story about community and perseverance.",
    highlights: [
      "Sequel to the critically celebrated original feature",
      "Spectacular lion-dance & martial-arts animation set pieces",
      "Strong box-office and audience track record in Asia",
    ],
    territories: {
      sold: ["China", "North America", "Southeast Asia", "Spain", "Germany"],
      available: ["Europe (ex-Spain, ex-Germany)", "Australia / NZ"],
      discussion: ["South Korea", "India", "UK", "Middle East"],
    },
    poster: "/posters/iam2.jpg",
    trailer: "https://vimeo.com/1079100531",
    availability: "Available now",
  },
  {
    slug: "emmas-big-adventure",
    title: "Emma's Big Adventure",
    genre: "Kids & Family · Animation",
    director: "Leo Liao",
    runtime: "85 min",
    year: "2025",
    language: "English",
    status: "Completed · Available",
    logline: "Join Emma on an epic journey filled with friendship, courage, and discovery.",
    synopsis:
      "Curious and brave, Emma has always dreamed of what lies beyond her little town. When a chance encounter sends her off on an unexpected journey, she discovers that the biggest adventures are the ones that teach you about yourself — and the friends you make along the way. A warm, funny family film built for broad theatrical and platform appeal.",
    highlights: [
      "Broad-audience kids & family adventure",
      "English-language production, easy localization",
      "Designed for theatrical + SVOD release",
    ],
    territories: {
      available: ["Worldwide"],
      excluded: ["Middle East", "CIS", "Turkey", "Ex-Yugoslavia", "Korea", "Vietnam", "Taiwan", "Mongolia", "Poland", "Spain"],
    },
    poster: "/posters/emmas.jpg",
    trailer: "https://vimeo.com/911810042",
    availability: "Available now",
  },
  {
    slug: "cinderella-and-the-little-sorcerer",
    title: "Cinderella and The Little Sorcerer",
    genre: "Kids & Family · Animation",
    runtime: "80 min",
    year: "2024",
    language: "English",
    status: "Completed · Available",
    logline:
      "When her friendship is put to the ultimate test, the courageous Ella must team up with her estranged friend to defeat dark forces and save the prince in this enchanting sequel.",
    synopsis:
      "The enchanting sequel expands the Cinderella universe. When a new threat looms over the kingdom, Ella must set aside old rivalries and team up with the Little Sorcerer — a former foe turned unlikely ally — to defeat dark forces and save the prince. A sparkling fantasy adventure with music, magic and heart.",
    highlights: [
      "Established fairy-tale brand with built-in awareness",
      "Music-driven family fantasy",
      "Proven evergreen seller across territories",
    ],
    territories: {
      sold: ["France", "North America", "Middle East", "CIS", "Poland", "Ex-Yugoslavia"],
      available: ["UK / Ireland", "Latin America", "Asia-Pacific", "Africa"],
      discussion: ["Italy", "Spain"],
    },
    poster: "/posters/cinderella-sorcerer.jpg",
    trailer: "https://vimeo.com/698089031",
    availability: "Available now",
  },
  {
    slug: "the-academy-of-magic",
    title: "The Academy of Magic",
    genre: "Kids & Family · Animation",
    runtime: "80 min",
    year: "2024",
    language: "English",
    status: "Completed · Available",
    logline:
      "An enchanting adventure following young students as they discover the mysteries of magic in a prestigious academy.",
    synopsis:
      "Hidden behind an ordinary door lies a school where the gifted learn to master the impossible. As a new class of students arrives at the Academy of Magic, friendships form, rivalries spark, and a long-buried secret begins to surface. A magical coming-of-age adventure with strong series potential.",
    highlights: [
      "Fantasy world with strong franchise & series potential",
      "Ensemble cast appealing to tweens and families",
      "Recurring brand, multiple titles in the slate",
    ],
    territories: {
      sold: ["Spain"],
      available: ["North America", "UK / Ireland", "Latin America", "Asia-Pacific", "Eastern Europe"],
      discussion: ["Brazil", "Mexico"],
    },
    poster: "/posters/aom2.jpg",
    trailer: "https://vimeo.com/239040972",
    availability: "Available now",
  },
  {
    slug: "cinderella-and-the-secret-prince",
    title: "Cinderella and The Secret Prince",
    genre: "Kids & Family · Animation",
    runtime: "80 min",
    year: "2024",
    language: "English",
    status: "Completed · Available",
    logline:
      "A fresh take on the classic fairy tale with a magical twist and an unexpected royal secret.",
    synopsis:
      "What if the prince had a secret of his own? This fresh take on the classic fairy tale turns the familiar story on its head, weaving a magical twist and an unexpected royal secret into a fast-moving adventure. Charming, funny and full of surprises for first-time and repeat viewers alike.",
    highlights: [
      "Clever twist on a globally known property",
      "Self-contained feature with sequel hooks",
      "Broad all-ages family appeal",
    ],
    territories: {
      sold: ["Italy"],
      available: ["North America", "UK / Ireland", "Latin America", "Asia-Pacific", "Middle East"],
      discussion: ["Germany", "Turkey"],
    },
    poster: "/posters/cinderella-secret.jpg",
    trailer: "https://vimeo.com/238451637",
    availability: "Available now",
  },
  {
    slug: "mulan-princess-warrior",
    title: "Mulan, Princess Warrior",
    genre: "Kids & Family · Animation",
    runtime: "85 min",
    year: "2025",
    language: "English",
    status: "Completed · Available",
    logline: "The legendary tale of a brave young woman who becomes China's greatest warrior.",
    synopsis:
      "The legendary tale reimagined for a new generation. When invasion threatens her homeland, a brave young woman disguises herself to take her father's place — and rises to become China's greatest warrior. A sweeping animated epic of honor, sacrifice and self-discovery, blending spectacle with a timeless story of courage.",
    highlights: [
      "Iconic legend with universal recognition",
      "Epic-scale animated action adventure",
      "Strong female-lead title for family audiences",
    ],
    territories: {
      sold: ["China"],
      available: ["North America", "Southeast Asia", "Europe", "Latin America", "Middle East", "Australia / NZ"],
      discussion: ["Japan", "South Korea"],
    },
    poster: "/posters/mulan2.jpg",
    trailer: "https://vimeo.com/458867270",
    availability: "Available now",
  },
]

/** Legacy slugs kept working for links already in circulation. */
const legacySlugAliases: Record<string, string> = {
  "nils-holgersson-the-new-adventure": "nils-the-new-adventure",
}

export function getFilmBySlug(slug: string): Film | undefined {
  const canonical = legacySlugAliases[slug] ?? slug
  return films.find((f) => f.slug === canonical)
}

export const about = {
  eyebrow: "The Studio",
  title: "We bring animated films to the world.",
  paragraphs: [
    "Gold Valley Films International is an independent animation studio and sales label representing theatrical-quality animated feature films. We work with producers and distributors across Asia, Europe and the Americas to bring distinctive stories to audiences everywhere.",
    "Our team operates between Los Angeles and Asia, blending strong relationships with buyers and platforms with a modern, pipeline-driven production approach — so we can move fast, keep quality high, and slot cleanly into the workflows of broadcasters, distributors and fellow studios.",
    "We partner with financiers, sales agents and platforms from the first pitch to the final delivery — and we treat every partner's audience as our own.",
  ],
  values: [
    {
      title: "Distinctive titles",
      desc: "We represent films with a point of view and real craft — not just marketable tropes.",
    },
    {
      title: "Built for the world",
      desc: "From day one we design for localization, ratings and release across territories.",
    },
    {
      title: "A partner, not a vendor",
      desc: "We sit on your side of the table through sales, financing, production and delivery.",
    },
  ],
}

export type Service = {
  title: string
  desc: string
  items: string[]
}

export const services: Service[] = [
  {
    title: "International Sales",
    desc: "We bring completed and in-production animated features to buyers across every territory.",
    items: ["Territory sales", "Pre-sales strategy", "Festival & market strategy", "Platform & SVOD deals"],
  },
  {
    title: "Co-Productions",
    desc: "A reliable, flexible co-production partner for studios and broadcasters worldwide.",
    items: ["IP & format adaptation", "Service production", "Tax-credit & treaty structuring", "Shared deliverables"],
  },
  {
    title: "Production",
    desc: "End-to-end development and production of animated features under the Gold Valley banner.",
    items: ["Story & script development", "Art direction & design", "Full CG & 2D production", "Post & final delivery"],
  },
  {
    title: "IP & Franchise",
    desc: "We grow single films into worlds — sequels, series and consumer products, planned early.",
    items: ["Franchise planning", "Series spin-offs", "Brand & style guides", "Licensing readiness"],
  },
]

export const process = [
  {
    step: "01",
    title: "Acquire",
    desc: "We select distinctive animated features and develop the commercial thesis with the producer.",
  },
  {
    step: "02",
    title: "Package",
    desc: "We structure the deal — co-pro partners, pre-sales, tax credits and gap financing, mapped to delivery.",
  },
  {
    step: "03",
    title: "Produce",
    desc: "A modern pipeline keeps art direction and schedule honest, with transparent milestones for partners.",
  },
  {
    step: "04",
    title: "Deliver & Sell",
    desc: "Final masters, localized deliverables and a sales strategy built for the buyers you're targeting.",
  },
]

export const awards = [
  "Official Selection — Annecy International Animation Film Festival",
  "Best Feature — Asia Pacific Animation Awards",
  "Audience Award — Busan Content Market",
  "Nominee — International Emmy Kids: Animation",
]

export type NewsItem = {
  date: string
  category: string
  title: string
  excerpt: string
}

export const news: NewsItem[] = [
  {
    date: "Nov 2025",
    category: "Sales",
    title: "Gold Valley Films International unveils 2026 animation lineup at AFM",
    excerpt:
      "Eight animated features — from a hand-drawn family drama to a martial-arts adventure — are now available for international sales and co-production.",
  },
  {
    date: "Oct 2025",
    category: "Acquisition",
    title: "My Grandfather is A Nihonjin opens to buyers",
    excerpt:
      "The hand-drawn feature leads the slate with immediate delivery across territories.",
  },
  {
    date: "Sep 2025",
    category: "Co-Production",
    title: "New co-production titles enter development",
    excerpt:
      "GVF expands its original development slate with partners across Asia, Europe and the Americas.",
  },
]

export const contact = {
  eyebrow: "Let's talk",
  title: "Bring us your title, your slate, or your gap.",
  subtitle:
    "We represent finished films, develop co-productions, and structure sales across territories. Tell us what you're building — we'll tell you how we can help.",
  email: site.email,
  studio: site.studio,
}
