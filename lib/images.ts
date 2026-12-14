/**
 * All images live in /public/ai-images. Each entry carries real pixel size
 * (for next/image), alt text for accessibility/SEO, and a title + description
 * used as the on-page caption.
 */
export type SiteImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  title: string;
  description: string;
};

const img = (file: string, width: number, height: number, alt: string, title: string, description: string): SiteImage => ({
  src: `/ai-images/${file}`,
  width,
  height,
  alt,
  title,
  description,
});

export const images = {
  heroRobot: img(
    "humanoid-robot-touch-interface.jpg", 736, 736,
    "Humanoid AI robot touching a glowing holographic digital interface",
    "Intelligent Digital Experiences",
    "We blend AI, automation and modern web technology to build products that feel effortless for your customers.",
  ),

  // Services — one visual per service group
  svcBuild: img(
    "ai-robot-laptop-analytics.jpg", 626, 418,
    "Robotic hand reaching out of a laptop screen with floating analytics charts",
    "Websites That Work For You",
    "Fast, data-driven websites and online stores, built to turn visitors into enquiries and sales.",
  ),
  svcEngineer: img(
    "engineering-team-holographic-design.jpg", 736, 736,
    "Engineering team collaborating around holographic blueprint tables in a modern lab",
    "Engineered Around Your Workflow",
    "Our developers plan, prototype and build custom software, CRMs, apps and SaaS platforms together with you.",
  ),
  svcGrow: img(
    "5g-smart-city-network.jpg", 736, 920,
    "City skyline connected by glowing 5G network lines and location pins",
    "Reach Customers Everywhere",
    "SEO and digital marketing that put your brand in front of the right audience, in every city you serve.",
  ),
  svcInnovate: img(
    "robotic-hand-ai-globe.jpg", 736, 736,
    "Robotic hand holding a glass sphere with the letters AI over a city skyline",
    "AI In The Palm Of Your Hand",
    "Thoughtful UI/UX and practical AI automation that save hours of manual work every week.",
  ),

  about: img(
    "ai-business-vision-city.jpg", 736, 736,
    "Business professional facing a city skyline beneath a network of AI and automation icons",
    "Vision Meets Technology",
    "We help business leaders see what's possible, then turn that vision into working digital solutions.",
  ),

  whyFeatured: img(
    "ai-smart-factory-control-center.jpg", 696, 1044,
    "Futuristic smart factory control centre with robotic arm and engineers at digital workstations",
    "Custom Solutions",
    "No cookie-cutter templates. Every project is planned and built around your goals, your users and your workflow.",
  ),

  processBg: img(
    "telecom-tower-digital-network.jpg", 626, 417,
    "Telecommunication tower above a city with a glowing digital data network",
    "Connected Delivery",
    "A connected, transparent process from first call to launch and beyond.",
  ),

  contactBg: img(
    "ai-robot-thinking-hexagons.jpg", 735, 434,
    "Thoughtful AI robot looking at glowing hexagon icons of technology",
    "Let's Think Big Together",
    "Share your idea and we'll help you shape it into something powerful.",
  ),
} as const;

/** Innovation showcase gallery — what we can build with AI & technology. */
export const showcase: (SiteImage & { tag: string; span?: string })[] = [
  {
    ...img(
      "ai-powered-data-science-lab.jpg", 736, 736,
      "AI-powered data science workspace with holographic human model and analytics screens",
      "AI-Powered Data Science",
      "Turn raw business data into dashboards, forecasts and insights your team can act on every day.",
    ),
    tag: "Data & Analytics",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    ...img(
      "ai-manufacturing-automation-line.jpg", 736, 727,
      "Robotic arms on an automated production line under an AI in manufacturing banner",
      "Industrial Automation",
      "Connect machines, people and software with custom systems that automate repetitive operations.",
    ),
    tag: "Automation",
  },
  {
    ...img(
      "robot-data-center-analytics.jpg", 736, 736,
      "White humanoid robot inside a data centre surrounded by glowing data streams",
      "Cloud & Data Infrastructure",
      "Secure, scalable cloud setups and APIs that keep your applications fast and always available.",
    ),
    tag: "Cloud",
  },
  {
    ...img(
      "ai-robot-trading-dashboards.jpg", 600, 600,
      "AI robot working at a desk with multiple financial trading dashboards",
      "Smart Business Dashboards",
      "Real-time reporting and CRM dashboards that show sales, leads and performance at a glance.",
    ),
    tag: "CRM & Dashboards",
  },
  {
    ...img(
      "scientists-ai-simulation-lab.jpg", 736, 736,
      "Team of scientists interacting with holographic simulation screens in a research lab",
      "Research & Prototyping",
      "We prototype and test new ideas quickly, so you can validate a product before investing in a full build.",
    ),
    tag: "R&D",
  },
  {
    ...img(
      "predictive-intelligence-hologram.jpg", 736, 736,
      "Person at a desk watching a holographic predictive intelligence display",
      "Predictive Intelligence",
      "Machine learning and AI integrations that predict demand, score leads and personalise customer experiences.",
    ),
    tag: "Machine Learning",
  },
];
