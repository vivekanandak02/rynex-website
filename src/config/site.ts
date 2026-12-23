export interface ServiceItem {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  iconName: "globe" | "smartphone" | "nfc" | "sparkles";
  highlights: string[];
  deliverables: string[];
}

export interface PortfolioProject {
  id: string;
  name: string;
  category: string;
  description: string;
  /**
   * Replace with your final project screenshot path inside `/public/images/...`.
   */
  image: string;
  imageAlt: string;
  isPlaceholderPreview: boolean;
  scope: string[];
  /**
   * Optional live URL. Leave empty (`""`) to open the interactive project preview modal instead.
   */
  liveUrl: string;
}

export interface FeatureBlock {
  id: string;
  title: string;
  description: string;
  iconName: "layers" | "cpu" | "target" | "shield";
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface SocialLink {
  id: string;
  label: string;
  href: string;
  isPlaceholder: boolean;
}

export const siteConfig = {
  brand: {
    name: "RYNEX",
    positioning: "Premium Digital Technology & Innovation Company",
    tagline: "We Build What Moves Businesses Forward.",
    footerTagline: "Building Tomorrow's Digital Experiences.",
    copyrightYear: 2026,
    siteUrl: "https://rynex.example", // Replace with your production domain when deployed
  },

  /**
   * Centralized Contact Configuration
   * Replace the placeholder values below with your actual business contact details.
   */
  contact: {
    email: "roshan.g19112006@gmail.com",
    emailConfigured: true,
    phoneDisplay: "+91 94894 47111",
    phoneNumber: "+919489447111",
    whatsappNumber: "919489447111",
    whatsappPrefill:
      "Hello RYNEX team, I would like to discuss a digital project for my business.",
    /**
     * Optional external form submission endpoint (e.g. Formspree, Basin, or custom webhook).
     * When left empty, the contact form validates inputs and clearly informs visitors that
     * automated form delivery is pending configuration, without showing a fake success message.
     */
    formEndpoint: process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ?? "",
  },

  navigation: [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "Our Work", href: "#work" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],

  services: [
    {
      id: "website-development",
      title: "Website Development",
      shortTitle: "Website Development",
      description:
        "Modern, responsive and high-performance websites that help businesses build their online presence.",
      iconName: "globe",
      highlights: [
        "Custom UI/UX architecture tailored to your brand",
        "Fast page loads, SEO structure, and mobile-first responsiveness",
        "Conversion-ready landing pages, corporate portals, and digital menus",
      ],
      deliverables: [
        "Responsive Web Architecture",
        "SEO & Metadata Setup",
        "Performance Optimization",
      ],
    },
    {
      id: "app-development",
      title: "App Development",
      shortTitle: "App Development",
      description:
        "Custom mobile and web applications designed to simplify business operations and improve customer experiences.",
      iconName: "smartphone",
      highlights: [
        "Cross-platform mobile apps and custom SaaS web applications",
        "Streamlined operational workflows, ordering, and booking engines",
        "Scalable architecture engineered for reliability and growth",
      ],
      deliverables: [
        "Custom Web & Mobile Apps",
        "Workflow & API Integration",
        "Intuitive User Interfaces",
      ],
    },
    {
      id: "nfc-google-review-solutions",
      title: "NFC & Google Review Solutions",
      shortTitle: "NFC Solutions",
      description:
        "Smart NFC and QR-enabled review stands that make customer feedback easier and help businesses strengthen their online reputation.",
      iconName: "nfc",
      highlights: [
        "Instant tap-to-review NFC chips paired with scannable backup QR codes",
        "Branded tabletop stands designed for cafes, retail counters, and hospitality",
        "Frictionless path directly to your verified Google Business review screen",
      ],
      deliverables: [
        "Custom Branded NFC Stands",
        "Dynamic QR Routing",
        "Counter & Table Deployment",
      ],
    },
    {
      id: "creative-digital-services",
      title: "Creative Digital Services",
      shortTitle: "Creative Services",
      description:
        "Professional video editing, presentation design and creative digital content for businesses.",
      iconName: "sparkles",
      highlights: [
        "High-impact commercial video editing and motion graphics",
        "Executive pitch decks and enterprise presentation design",
        "Cohesive digital brand assets built for modern social and web channels",
      ],
      deliverables: [
        "Video Editing & Motion",
        "Pitch & Business Decks",
        "Digital Brand Collateral",
      ],
    },
  ] satisfies ServiceItem[],

  /**
   * Portfolio / Our Work
   * Easy-to-update project showcase array. Swap `image` paths with real screenshots
   * in `/public/images/` and set `isPlaceholderPreview: false` when final assets are added.
   */
  portfolio: [
    {
      id: "cafe-7",
      name: "Cafe 7 – Restaurant Digital Menu",
      category: "Website & Digital Menu",
      description:
        "An interactive, mobile-first digital menu experience crafted for fast browsing, clean dish categorization, and effortless table-side QR ordering.",
      image: "/images/portfolio-cafe7.jpg",
      imageAlt: "Cafe 7 Restaurant Digital Menu interface preview",
      isPlaceholderPreview: true,
      scope: [
        "Mobile-First Digital Menu UI",
        "Instant QR Table Access",
        "Category Filtering & Visual Hierarchy",
      ],
      liveUrl: "",
    },
    {
      id: "sivaraj-travels",
      name: "Sivaraj Travels – Travel Website",
      category: "Website Development",
      description:
        "A modern travel and fleet showcase platform built to present tour packages, route inquiries, and brand credibility across desktop and mobile devices.",
      image: "/images/portfolio-sivaraj.jpg",
      imageAlt: "Sivaraj Travels website interface preview",
      isPlaceholderPreview: true,
      scope: [
        "Responsive Travel Showcase",
        "Route & Package Discovery",
        "Streamlined Enquiry Flow",
      ],
      liveUrl: "",
    },
    {
      id: "pakoda-boyz",
      name: "Pakoda Boyz – Google Review Stand",
      category: "NFC & QR Review Solution",
      description:
        "Custom NFC and QR-enabled smart review stand deployed to help walk-in customers leave Google reviews with a single tap or scan.",
      image: "/images/portfolio-pakodaboyz.jpg",
      imageAlt: "Pakoda Boyz NFC and QR Google Review Stand preview",
      isPlaceholderPreview: true,
      scope: [
        "Contactless NFC Tap Integration",
        "Universal QR Fallback",
        "Branded Counter Display",
      ],
      liveUrl: "",
    },
    {
      id: "other-website-projects",
      name: "Other Website Projects",
      category: "Digital Business Solutions",
      description:
        "A growing collection of bespoke company websites, booking flows, and custom digital interfaces engineered for diverse service businesses.",
      image: "/images/portfolio-webprojects.jpg",
      imageAlt: "Collection of custom RYNEX web application previews",
      isPlaceholderPreview: true,
      scope: [
        "Bespoke Brand Websites",
        "Custom Web Applications",
        "Conversion-Focused UI Systems",
      ],
      liveUrl: "",
    },
  ] satisfies PortfolioProject[],

  whyChoose: [
    {
      id: "custom-built",
      title: "Custom-Built Solutions",
      description:
        "Every website, application, and digital product is engineered around your exact business model—never forced into rigid generic templates.",
      iconName: "layers",
    },
    {
      id: "modern-technology",
      title: "Modern Technology",
      description:
        "We build with proven, current-generation web, mobile, and NFC stacks that deliver speed, security, and seamless responsiveness.",
      iconName: "cpu",
    },
    {
      id: "business-focused",
      title: "Business-Focused Approach",
      description:
        "Design and engineering decisions are anchored to practical outcomes: clearer customer journeys, operational efficiency, and brand trust.",
      iconName: "target",
    },
    {
      id: "dedicated-support",
      title: "Dedicated Support",
      description:
        "Our partnership continues beyond launch with proactive maintenance, refinements, and technical guidance as your business evolves.",
      iconName: "shield",
    },
  ] satisfies FeatureBlock[],

  process: [
    {
      number: "01",
      title: "Discover",
      description: "Understand the customer's business and requirements.",
    },
    {
      number: "02",
      title: "Strategize",
      description: "Plan the right digital solution.",
    },
    {
      number: "03",
      title: "Build",
      description: "Design, develop and test.",
    },
    {
      number: "04",
      title: "Launch",
      description: "Deploy and deliver the final solution.",
    },
    {
      number: "05",
      title: "Support",
      description: "Help maintain and improve the solution.",
    },
  ] satisfies ProcessStep[],

  /**
   * Configurable Social Media Placeholders
   * Update `href` and set `isPlaceholder: false` as accounts are connected.
   */
  socials: [
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "#contact",
      isPlaceholder: true,
    },
    {
      id: "instagram",
      label: "Instagram",
      href: "#contact",
      isPlaceholder: true,
    },
    {
      id: "x",
      label: "X (Twitter)",
      href: "#contact",
      isPlaceholder: true,
    },
    {
      id: "youtube",
      label: "YouTube",
      href: "#contact",
      isPlaceholder: true,
    },
  ] satisfies SocialLink[],
};
