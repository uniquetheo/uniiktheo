export interface Project {
  slug: string;
  name: string;
  client: string;
  status: string;
  /** One line for cards and search results. */
  description: string;
  problem: string;
  solution: string;
  /** What the finished product does, one item per line. */
  features: string[];
  technologies: string[];
  imgSrc: string;
  imgAlt: string;
  link?: string;
}

export interface SmallProject {
  name: string;
  description: string;
  link?: string;
}

export const projects: Project[] = [
  {
    slug: "kiddie-kasa-care",
    name: "Kiddie Kasa Care",
    client: "Care company, Georgia, USA",
    status: "Live",
    description:
      "A booking platform that takes a family from first price estimate to a booked, paid caregiver.",
    problem:
      "A care company needed more than a website. Families wanted a price quickly, caregivers needed a clear schedule, and the office had to manage leads, contracts, bookings and pay in one place.",
    solution:
      "I built one platform with three separate portals, so families, caregivers and office staff each see only what they need. New families answer a few short questions and get an estimate. The office takes it from there.",
    features: [
      "Guided request form with an instant price estimate",
      "Quotes, contracts and signatures handled online",
      "Booking, scheduling and a caregiver time clock",
      "Card payments, invoices and weekly caregiver payouts",
      "Office dashboard for leads, clients, billing and reports",
    ],
    technologies: ["Next.js", "TypeScript", "Supabase", "Stripe", "Docker"],
    imgSrc: "/images/work-kiddie-kasa-home.webp",
    imgAlt:
      "Kiddie Kasa Care home page with the headline Premium Care For Your Peace Of Mind",
    link: "https://kiddiekasacare.com",
  },
  {
    slug: "englishbuy",
    name: "EnglishBuy",
    client: "Fashion retailer and wholesaler, Ghana",
    status: "Built, preparing for launch",
    description:
      "An online store that serves everyday shoppers and wholesale buyers from the same stock.",
    problem:
      "The business supplied shops through phone calls and orders coordinated by hand. That made it hard to reach new customers, keep stock accurate or follow a delivery.",
    solution:
      "I built a store where shoppers and approved wholesale buyers each get their own prices, backed by an admin area that runs stock, orders, deliveries and refunds.",
    features: [
      "Mobile money, card and cash on delivery",
      "Wholesale accounts with bulk pricing and minimum orders",
      "Stock held during checkout and released if payment fails",
      "Order tracking, returns, reviews and flash sales",
      "Staff roles, reports and a record of every admin action",
    ],
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle", "Paystack"],
    imgSrc: "/images/work-englishbuy.webp",
    imgAlt: "EnglishBuy shop page with product filters and sample products",
  },
  {
    slug: "sika-press",
    name: "Sika Press",
    client: "My own product, for print shops",
    status: "Working prototype",
    description:
      "A print shop website where customers design a shirt, mug or banner in 3D and ask for a price.",
    problem:
      "Ordering custom print often means a long chat to explain an idea, and the customer still can't see the result before paying.",
    solution:
      "Customers design the item themselves on a 3D model and send the finished design with their request. The shop owner prices and tracks every order on one page.",
    features: [
      "3D studio for shirts, banners, fliers, tote bags and mugs",
      "Flat ink, metal foil and embroidery finishes",
      "Quote requests that can continue on WhatsApp",
      "One order board for the shop owner",
    ],
    technologies: ["Next.js", "TypeScript", "Three.js", "PostgreSQL"],
    imgSrc: "/images/work-sika-press.webp",
    imgAlt: "Sika Press design studio showing a 3D T-shirt with custom lettering",
  },
  {
    slug: "paint-with-mingle",
    name: "Paint with Mingle",
    client: "Event business, Accra",
    status: "Live",
    description:
      "A booking site for group painting events, laid out as a walk through a gallery.",
    problem:
      "A new events business had to show people what a painting session feels like, then make booking one easy.",
    solution:
      "Scrolling walks visitors sideways through a gallery, room by room, and ends at the booking desk. The team adds events, photos and videos without touching code.",
    features: [
      "Scroll-led gallery with original artwork",
      "Booking requests saved to a private team page",
      "Team page for events, photos, videos and contact details",
      "Print-ready QR code for posters",
    ],
    technologies: ["Next.js", "TypeScript", "GSAP", "PostgreSQL"],
    imgSrc: "/images/work-paint-with-mingle.webp",
    imgAlt: "Paint with Mingle home page with a framed still life painting",
    link: "https://paintwithmingle.vercel.app",
  },
];

export const smallProjects: SmallProject[] = [
  {
    name: "Events platform for a non-profit",
    description:
      "Event registration, QR code check-in, feedback forms and publications, managed by the organisation's own team.",
  },
  {
    name: "WanderPress",
    description:
      "A travel blog run by a chain of AI agents that research, write and publish articles, with a dashboard to review their work.",
  },
  {
    name: "Mercy Foundation",
    description:
      "A charity website with programmes, a blog, donations and volunteer sign-up, and an admin area to update it.",
    link: "https://mercyfoundation.vercel.app",
  },
  {
    name: "Brapurple",
    description: "A musician's official site, with music, tour and press pages.",
    link: "https://brapurple.me",
  },
];

export const getProject = (slug: string) =>
  projects.find((project) => project.slug === slug);
