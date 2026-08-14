export const site = {
  name: "Gold Valley Films International",
  shortName: "GVF",
  tagline: "Stories worth the big screen.",
  description:
    "An independent animation studio and sales label representing theatrical-quality animated feature films for the global market — available for international sales, distribution and co-production.",
  email: "sales@goldvalleyfilms.com",
  press: "press@goldvalleyfilms.com",
  phone: "+1 (310) 555-0142",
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

export type Film = {
  title: string
  genre: string
  director?: string
  runtime?: string
  logline: string
  poster: string
  trailer: string | null
  availability: string
}

export const films: Film[] = [
  {
    title: "My Grandfather is A Nihonjin",
    genre: "Animation · 2D · Family",
    director: "Celia Catunda",
    runtime: "84 min",
    logline:
      "A stunning, hand-drawn animated feature about family, identity, and the search for belonging — told through the eyes of a young boy tracing his Japanese roots across Brazil and Japan.",
    poster: "/posters/nhj.jpg",
    trailer: "https://vimeo.com/1117878548/8acceb41ad",
    availability: "Available now",
  },
  {
    title: "I AM WHAT I AM 2",
    genre: "Animation · Martial Arts · Family",
    director: "Sun Haipeng",
    runtime: "133 min",
    logline: "An underdog fights for survival and the honor of martial arts.",
    poster: "/posters/iam2.jpg",
    trailer: "https://vimeo.com/1079100531",
    availability: "Available now",
  },
  {
    title: "Emma's Big Adventure",
    genre: "Kids & Family · Animation",
    runtime: "85 min",
    logline: "Join Emma on an epic journey filled with friendship, courage, and discovery.",
    poster: "/posters/emmas.jpg",
    trailer: "https://vimeo.com/911810042",
    availability: "Available now",
  },
  {
    title: "Nils Holgersson, The New Adventure",
    genre: "Kids & Family · Animation",
    director: "Jason Reisig",
    runtime: "85 min",
    logline:
      "A heartwarming story about a young boy's magical journey and the power of imagination.",
    poster: "/posters/nils.jpg",
    trailer: null,
    availability: "Footage on request",
  },
  {
    title: "Cinderella and The Little Sorcerer",
    genre: "Kids & Family · Animation",
    runtime: "80 min",
    logline:
      "When her friendship is put to the ultimate test, the courageous Ella must team up with her estranged friend to defeat dark forces and save the prince in this enchanting sequel.",
    poster: "/posters/cinderella-sorcerer.jpg",
    trailer: "https://vimeo.com/698089031",
    availability: "Available now",
  },
  {
    title: "The Academy of Magic",
    genre: "Kids & Family · Animation",
    director: "Jorgen Klubien",
    runtime: "80 min",
    logline:
      "An enchanting adventure following young students as they discover the mysteries of magic in a prestigious academy.",
    poster: "/posters/aom2.jpg",
    trailer: "https://vimeo.com/239040972",
    availability: "Available now",
  },
  {
    title: "Cinderella and The Secret Prince",
    genre: "Kids & Family · Animation",
    runtime: "80 min",
    logline:
      "A fresh take on the classic fairy tale with a magical twist and an unexpected royal secret.",
    poster: "/posters/cinderella-secret.jpg",
    trailer: "https://vimeo.com/238451637",
    availability: "Available now",
  },
  {
    title: "Mulan, Princess Warrior",
    genre: "Kids & Family · Animation",
    runtime: "85 min",
    logline: "The legendary tale of a brave young woman who becomes China's greatest warrior.",
    poster: "/posters/mulan2.jpg",
    trailer: "https://vimeo.com/458867270",
    availability: "Available now",
  },
]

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
  phone: site.phone,
  studio: site.studio,
}
