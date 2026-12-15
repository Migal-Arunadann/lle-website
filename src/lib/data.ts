export const IMG = {
  hero: "https://image.qwenlm.ai/generated-images/2d06bd5a-a3ac-41cd-8bc0-8ec6093c5418/_result.png",
  ecom: "https://image.qwenlm.ai/generated-images/c3cd909f-402a-4f97-9a2f-2542a677eac2/_result.png",
  medical:
    "https://image.qwenlm.ai/generated-images/c2ed5f2c-423e-4916-a118-863190a47b45/_result.png",
  app: "https://image.qwenlm.ai/generated-images/109d4291-3514-4b81-8d19-ab49944d168a/_result.png",
  shopify:
    "https://image.qwenlm.ai/generated-images/3329f776-5e3f-4b86-99fd-681fe2aed016/_result.png",
  web: "https://image.qwenlm.ai/generated-images/c8483764-e3c7-463d-a283-5c2ebb78995e/_result.png",
};

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Work", href: "#work" },
  { label: "FAQ", href: "#faq" },
];

export type Service = {
  id: string;
  num: string;
  title: string;
  tag: string;
  accent: "coral" | "aqua" | "amber";
  description: string;
  deliverables: string[];
  icon: "web" | "cart" | "store" | "pulse" | "phone" | "agent";
};

export const SERVICES: Service[] = [
  {
    id: "website-designing",
    num: "01",
    title: "Website Designing",
    tag: "Design + Build",
    accent: "coral",
    icon: "web",
    description:
      "Our websites are designed and engineered around your brand voice, taking you from wireframe to launch. Every layout is built to load fast, rank well and turn visitors into enquiries. The motive is not just to look good in the screens.",
    deliverables: [
      "UI/UX & wireframes",
      "Custom front-end build",
      "CMS integration",
      "SEO-ready architecture",
      "Speed optimisation",
      "Analytics & heatmaps",
    ],
  },
  {
    id: "ecommerce",
    num: "02",
    title: "E-Commerce Websites",
    tag: "Sell 24×7",
    accent: "aqua",
    icon: "cart",
    description:
      "WordPress online stores integrated with WooCommerce, Payment Gateways, Inventory Logic and Checkout Flows tuned for Indian and Global buyers. We design carts people actually finish and then optimise them until the numbers sing.",
    deliverables: [
      "WooCommerce / custom carts",
      "Payment gateway setup",
      "Catalogue & inventory logic",
      "Checkout CRO",
      "Abandoned-cart flows",
      "Order & CRM dashboards",
    ],
  },
  {
    id: "shopify",
    num: "03",
    title: "Shopify Websites",
    tag: "DTC Machine",
    accent: "amber",
    icon: "store",
    description:
      "Shopify stores built for scale, with theme customisation, app stacks, migrations and headless builds. Whether you are launching your first product, redoing a messy online store, or replatforming an existing brick and mortar store, we make Shopify work for you.",
    deliverables: [
      "Store setup & theme design",
      "Headless / Hydrogen builds",
      "App stack & integrations",
      "Migration from any platform",
      "Subscription & bundle logic",
      "Conversion rate audits",
    ],
  },
  {
    id: "medical-content",
    num: "04",
    title: "Medical Content Creation",
    tag: "Trust, Verified",
    accent: "aqua",
    icon: "pulse",
    description:
      "Patient-first content for Doctors, Surgeons, Clinics, Hospitals, Pharma and Health-tech organizations. It is written with Qualified Medical content creators, checked for compliance and packaged for every channel. Authority-building content that ranks.",
    deliverables: [
      "Clinic & hospital websites",
      "Doctor-led social content",
      "Patient education articles",
      "Compliance Confirming Copywriting",
      "Medical video scripts",
      "Local SEO for practices",
    ],
  },
  {
    id: "app-development",
    num: "05",
    title: "App Development",
    tag: "Android",
    accent: "coral",
    icon: "phone",
    description:
      "Android apps that ship on time and survive real users. From MVP sprints to full product teams, we design, build and iterate apps clients love and serve their intended purposes.",
    deliverables: [
      "React Native / Flutter",
      "MVP in 6–10 weeks",
      "API & backend engineering",
      "Play Store launch",
      "Push & retention loops",
      "Post-launch care plans",
    ],
  },
  {
    id: "agentic-ai",
    num: "06",
    title: "Agentic AI Solutions",
    tag: "Autonomous Ops",
    accent: "aqua",
    icon: "agent",
    description:
      "Autonomous AI agents built for real business workflows, not generic chatbots. From WhatsApp sales concierges and clinic intake agents to e-commerce support and internal knowledge copilots, we connect multi-agent workflows directly to your CRM, stores and tools with human-in-the-loop guardrails.",
    deliverables: [
      "Multi-agent workflow automation",
      "WhatsApp & CRM sales concierges",
      "Custom RAG & knowledge copilots",
      "Clinic & patient intake agents",
      "E-commerce order & cart agents",
      "Human-in-the-loop guardrails",
    ],
  },
];

export type Work = {
  client: string;
  sector: string;
  category: string;
  image: string;
  blurb: string;
  metrics: { value: string; label: string }[];
  tags: string[];
  span?: "lg" | "sm" | "full";
  year: string;
  url: string;
};

export const WORKS: Work[] = [
  {
    client: "Needil Website",
    sector: "Acupuncture & Clinic Tech",
    category: "Website Designing",
    image: "./photos/portfolio/needil-web-mockup.png",
    blurb:
      "A conversion-focused web presence engineered for session-based clinical practices. Built with responsive layouts, clear brand positioning, treatment walkthroughs and seamless practitioner demo bookings.",
    metrics: [
      { value: "100%", label: "Responsive UX" },
      { value: "3.2×", label: "Demo requests" },
    ],
    tags: ["Healthcare Web", "Conversion UI", "Responsive"],
    year: "2025",
    url: "https://needil.com",
  },
  {
    client: "Expert Dental Care",
    sector: "Dental Healthcare",
    category: "Website Designing",
    image: "./photos/portfolio/edc-web-mockup.png",
    blurb:
      "A modern, reassuring clinic website showcasing laser dentistry and smile makeovers across two Chennai branches with instant WhatsApp and appointment booking.",
    metrics: [
      { value: "+85%", label: "Appointment bookings" },
      { value: "2.8×", label: "Patient engagement" },
    ],
    tags: ["WordPress", "Clinic SEO", "Local UX"],
    year: "2024",
    url: "https://expertdental.in",
  },
  {
    client: "Springfield Wellness Centre",
    sector: "Holistic Healthcare",
    category: "Medical Content",
    image: "./photos/portfolio/sfw-content-mockup.png",
    blurb:
      "50+ compliance-verified medical articles, bariatric education guides, and doctor-led video scripts breaking down complex surgeries into clear patient knowledge.",
    metrics: [
      { value: "50+", label: "Medical blogs" },
      { value: "3.4×", label: "Organic inquiries" },
    ],
    tags: ["Healthcare SEO", "Video Scripts", "Compliance Copy"],
    year: "2024",
    url: "https://springfieldwellnesscentre.com",
  },
  {
    client: "Needil Application",
    sector: "Clinical Practice Management",
    category: "App Development",
    image: "./photos/portfolio/needil-app-mockup.png",
    blurb:
      "A specialized cross-platform clinical app for acupuncturists and session-based therapy doctors. Streamlines consultations, active treatment tracking, digital case histories, and appointment queues in active hospital and clinic production.",
    metrics: [
      { value: "10+", label: "Doctors in production" },
      { value: "100%", label: "Paperless workflow" },
    ],
    tags: ["Android Native", "Flutter", "Patient Management"],
    year: "2025",
    url: "https://app.needil.com",
  },
];

export type Step = {
  num: string;
  title: string;
  body: string;
  tags: string[];
};

export const PROCESS: Step[] = [
  {
    num: "01",
    title: "Discover",
    body: "We start with your numbers, not our opinions. Stakeholder interviews, analytics teardown and competitor mapping give us a sharp picture of where growth is hiding.",
    tags: ["Audit", "Research", "KPI map"],
  },
  {
    num: "02",
    title: "Design",
    body: "Strategy becomes a visual system of wireframes, moodboards and prototypes you can click before a single line of production code is written.",
    tags: ["Wireframes", "Design system", "Prototype"],
  },
  {
    num: "03",
    title: "Build",
    body: "Weekly sprints with a live staging link from day three. You watch the site or app come together in real time and steer it with us, not after us.",
    tags: ["Sprints", "Staging link", "QA"],
  },
  {
    num: "04",
    title: "Grow",
    body: "Launch is the starting line. CRO experiments, content engines and performance loops keep compounding results quarter after quarter.",
    tags: ["CRO", "SEO", "Retention"],
  },
];

export const STATS = [
  { value: 60, suffix: "+", label: "Projects Shipped" },
  { value: 97, suffix: "%", label: "Client Retention" },
  { value: 1200, suffix: "+", label: "Blogs Written" },
  { value: 12, suffix: " yrs", label: "In the Game" },
];

export const TESTIMONIALS: {
  quote: string;
  name: string;
  role?: string;
  accent: string;
}[] = [
  {
    quote:
      "Medical content has to be accurate, compliant and trustworthy. At LLE Social Media, they worked directly with me and produced content that are helpful for patients of all age.",
    name: "Dr Maran",
    accent: "coral",
  },
  {
    quote:
      "Our new website made a tremendous impact on the ecommerce volume. The business volume nearly doubled and growing.",
    name: "Laura Nelson",
    accent: "aqua",
  },
  {
    quote:
      "LLE rebuilt our Shopify store and quietly tripled our conversion rate in two months. They talk in numbers, not jargon. It felt like hiring an in-house team overnight.",
    name: "Betty & Barnie Hill",
    accent: "amber",
  },
  {
    quote:
      "We went from Figma designs to a live Android app in under nine weeks, with a new staging build hitting my phone every single Friday. The entire process was a shared learning curve and LLE Social Media stood with us at every turn. Their dedication was remarkable, both professional and heartfelt.",
    name: "Mohan Kumar",
    accent: "coral",
  },
  {
    quote:
      "At LLE Social Media, they understood exactly what we needed, a website that feels as reassuring as our practice itself. From the initial wireframes to the final launch, every step was handled with precision and genuine care. They didn't just design a site; they created a digital space where our patients feel welcomed and informed. Working with the team at LLE was an absolute pleasure.",
    name: "Dr Sravanthi",
    accent: "aqua",
  },
];

export const FAQS = [
  {
    q: "How long does it take to design a website?",
    a: "A focused business website can be designed in 3–5 weeks. Shopify and e-commerce builds usually run 5 to 7 weeks depending on catalogue size and integrations. You get a live staging link from the first week, so there are no big-bang reveals.",
  },
  {
    q: "Is your medical content compliance-safe?",
    a: "Every healthcare article we write begins with a doctor-reviewed brief. We check it against advertising norms for medical services, and your team approves it before we hit publish. Our goal is simple. Build trust, not make exaggerated claims. Because in healthcare, credibility matters more than clever words.",
  },
  {
    q: "What does the Projects cost?",
    a: "Our pricing is transparent and built around fixed-scope quotes, so what you see is exactly what you pay. Websites start around ₹5,000 and go up to ₹60,000. Shopify stores begin at ₹10,000 and can scale to ₹60,000. Content creation is offered as a monthly package, starting at ₹15,000/month and reaching ₹90,000 depending on video production requirements. For app development, MVPs typically start around ₹1,00,000, with SaaS-based pricing available for generic solutions. No surprises. No hidden costs. Just honest, straightforward pricing.",
  },
  {
    q: "Will you maintain the site after launch?",
    a: "That is the plan. Here is how we keep things running smoothly. Our Growth Care plans cover hosting, regular updates, security, backups, and a fresh experiment roadmap every month. Because your website is an asset and it should only get better with time.",
  },
  {
    q: "Can you take over a project another agency abandoned?",
    a: "Every project is different. We begin by auditing your code and content, then give you a straight answer: fix it or rebuild it. From there, we take charge of the roadmap. If your technology is outdated, we'll suggest a fresh start. If the code is tangled and confusing, rebuilding is the smarter choice.",
  },
];

export const SOCIALS = [
  { name: "Facebook", href: "https://facebook.com", icon: "facebook" },
  { name: "Instagram", href: "https://instagram.com", icon: "instagram" },
  { name: "LinkedIn", href: "https://linkedin.com", icon: "linkedin" },
  { name: "X", href: "https://x.com", icon: "x" },
  { name: "YouTube", href: "https://youtube.com", icon: "youtube" },
] as const;

export const CONTACT_EMAIL = "info@llesocialmedia.com";
export const CONTACT_PHONE = "+91 9499943490";
