import {AGENCY_IMAGES} from '../assets/images';

export type SectionId =
  | 'home'
  | 'about'
  | 'services'
  | 'portfolio'
  | 'pricing'
  | 'faq'
  | 'contact';

export const AGENCY_CONTACT = {
  brandName: 'VG WebStudio',
  tagline: 'Your Business. Our Digital Growth.',
  phoneDisplay: '+91 7385957299',
  phoneHref: 'tel:+917385957299',
  whatsappNumber: '917385957299',
  email: 'vgwebstudio034@gmail.com',
  emailHref: 'mailto:vgwebstudio034@gmail.com',
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${AGENCY_CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildEmailUrl(subject: string, body: string): string {
  return `mailto:${AGENCY_CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export interface AboutPillar {
  number: string;
  title: string;
  description: string;
}

export const ABOUT_PILLARS: AboutPillar[] = [
  {
    number: '01',
    title: 'Built for Indian Local & Growth Businesses',
    description:
      'From neighborhood shops, restaurants, and salons to coaching institutes, clinics, and startups—every layout is crafted around real customer enquiries.',
  },
  {
    number: '02',
    title: 'Mobile-First Speed & Clean Structure',
    description:
      'Designed first for the smartphones your customers browse on, with fast loading pages, clear service sections, and readable typography.',
  },
  {
    number: '03',
    title: 'Direct WhatsApp, Call & Email Conversion',
    description:
      'Visitors can reach your business in one tap via WhatsApp, direct phone call, or structured enquiry forms—without unnecessary friction.',
  },
  {
    number: '04',
    title: 'Upfront & Honest Charge Clarity',
    description:
      'Every website package, optional add-on, and third-party expense like domain or paid hosting is explained clearly before work begins.',
  },
];

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName:
    | 'building'
    | 'layout'
    | 'utensils'
    | 'briefcase'
    | 'refresh'
    | 'smartphone'
    | 'message'
    | 'search';
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'business-websites',
    title: 'Business Website Design',
    description:
      'Complete multi-section websites tailored for local shops, clinics, offices, and regional service providers.',
    iconName: 'building',
  },
  {
    id: 'landing-pages',
    title: 'High-Converting Landing Pages',
    description:
      'Focused single-page websites engineered to capture enquiries from Google Search, Instagram, and WhatsApp campaigns.',
    iconName: 'layout',
  },
  {
    id: 'restaurant-salon',
    title: 'Restaurant & Salon Websites',
    description:
      'Digital menus, service catalogs, gallery showcases, and direct table or appointment booking via WhatsApp.',
    iconName: 'utensils',
  },
  {
    id: 'portfolio-startup',
    title: 'Startup & Portfolio Websites',
    description:
      'Credible online identity for founders, freelancers, consultants, real estate advisors, and coaching institutes.',
    iconName: 'briefcase',
  },
  {
    id: 'redesign',
    title: 'Website Redesign & Modernization',
    description:
      'Upgrade outdated or slow websites into clean, futuristic, mobile-ready storefronts that build customer trust.',
    iconName: 'refresh',
  },
  {
    id: 'mobile-optimization',
    title: 'Mobile-Friendly UI Optimization',
    description:
      'Thumb-friendly layouts, legible fonts, and fast rendering across budget Android devices and desktop screens.',
    iconName: 'smartphone',
  },
  {
    id: 'whatsapp-integration',
    title: 'WhatsApp & Lead Integration',
    description:
      'Smart enquiry forms, floating WhatsApp chat triggers, Google Maps links, and instant click-to-call actions.',
    iconName: 'message',
  },
  {
    id: 'basic-seo',
    title: 'Basic On-Page SEO Setup',
    description:
      'Clean semantic HTML headings, meta titles, descriptions, and structured tags so search engines understand your business.',
    iconName: 'search',
  },
];

export interface PricingPlan {
  id: string;
  name: string;
  numericPrice: number;
  subtitle: string;
  popular?: boolean;
  features: string[];
  whatsappMessage: string;
  packageOptionLabel: string;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'basic',
    name: 'BASIC',
    numericPrice: 999,
    subtitle: 'Essential single-page online presence for local businesses & freelancers.',
    features: [
      '1-Page Responsive Website',
      'Hero, About & Services Layout',
      'Mobile-Friendly Design',
      'Direct WhatsApp & Call Button',
      'Contact Details & Map Link',
    ],
    whatsappMessage: 'Hello VG WebStudio! I am interested in the BASIC (₹999) website package.',
    packageOptionLabel: 'BASIC (₹999)',
  },
  {
    id: 'starter',
    name: 'STARTER',
    numericPrice: 1499,
    subtitle: 'Ideal for shops, salons, and cafes needing structured multi-section clarity.',
    features: [
      'Up to 3 Website Sections / Pages',
      'Custom Brand Color Styling',
      'Photo Gallery or Menu Showcase',
      'WhatsApp Enquiry Form Setup',
      'Basic On-Page SEO Tags',
    ],
    whatsappMessage: 'Hello VG WebStudio! I am interested in the STARTER (₹1,499) website package.',
    packageOptionLabel: 'STARTER (₹1,499)',
  },
  {
    id: 'professional',
    name: 'PROFESSIONAL',
    numericPrice: 2499,
    subtitle: 'Our recommended growth website with interactive showcase and enquiry conversion.',
    popular: true,
    features: [
      'Up to 5 Pages / Full Flowing Layout',
      'Interactive Demo / Gallery Sections',
      'Structured WhatsApp Lead Form',
      'Basic Speed & On-Page SEO Setup',
      'Google Maps & Social Links Integration',
    ],
    whatsappMessage:
      'Hello VG WebStudio! I am interested in the PROFESSIONAL (₹2,499) website package.',
    packageOptionLabel: 'PROFESSIONAL (₹2,499)',
  },
  {
    id: 'premium',
    name: 'PREMIUM',
    numericPrice: 3499,
    subtitle: 'Complete agency-grade 7-section build with rich motion and custom business flow.',
    features: [
      'Up to 7 Custom Pages / Sections',
      'Animated Interactive Showcase & FAQ',
      'Priority UI Craft & Motion Polish',
      'Multi-Channel Enquiry & Map Setup',
      'Launch Assistance & Handover Guide',
    ],
    whatsappMessage: 'Hello VG WebStudio! I am interested in the PREMIUM (₹3,499) website package.',
    packageOptionLabel: 'PREMIUM (₹3,499)',
  },
];

export interface AdditionalChargeItem {
  title: string;
  chargeStatus: string;
  detail: string;
}

export const ADDITIONAL_CHARGES: AdditionalChargeItem[] = [
  {
    title: 'Domain Registration (.in / .com)',
    chargeStatus: 'Charged Separately at Actual Cost',
    detail:
      'Registered directly in your business name. Annual domain renewal fees are paid separately to the registrar.',
  },
  {
    title: 'Paid Hosting & Cloud Servers',
    chargeStatus: 'Charged Separately if Required',
    detail:
      'Static deployment guidance is included; paid VPS, custom email hosting, or premium server plans are billed separately.',
  },
  {
    title: 'Extra Pages & Custom Integrations',
    chargeStatus: 'Quoted Based on Scope',
    detail:
      'Additional pages beyond your chosen package, booking engines, payment gateways, or third-party APIs carry custom charges.',
  },
  {
    title: 'Post-Launch Content Updates',
    chargeStatus: 'Optional Maintenance / Per-Update',
    detail:
      'After launch handover, ongoing monthly updates, menu revisions, or seasonal banner changes are quoted transparently.',
  },
];

export type PortfolioCategory =
  | 'All'
  | 'Restaurant'
  | 'Salon'
  | 'Real Estate'
  | 'Fitness'
  | 'Education'
  | 'Local Business';

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Restaurant',
  'Salon',
  'Real Estate',
  'Fitness',
  'Education',
  'Local Business',
];

export interface PortfolioDemo {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  domain: string;
  image: string;
  imageAlt: string;
  summary: string;
  highlights: string[];
}

export const PORTFOLIO_DEMOS: PortfolioDemo[] = [
  {
    id: 'saffron-bistro',
    title: 'Saffron & Stone Bistro',
    category: 'Restaurant',
    domain: 'saffronbistro.demo',
    image: AGENCY_IMAGES.demoRestaurant,
    imageAlt: 'Warm modern Indian fine dining restaurant interior demo preview',
    summary:
      'Full digital menu, evening dining gallery, and instant WhatsApp table reservation flow.',
    highlights: ['Interactive Dish Menu', 'Food Photo Gallery', 'WhatsApp Table Booking'],
  },
  {
    id: 'lumiere-salon',
    title: 'Velvet Arch Salon & Studio',
    category: 'Salon',
    domain: 'velvetarch.demo',
    image: AGENCY_IMAGES.demoSalon,
    imageAlt: 'Modern unisex salon and beauty studio website demo preview',
    summary:
      'Clean service rate-card layout, bridal styling showcase, and one-tap appointment requests.',
    highlights: ['Service Rate Card', 'Stylist Showcase', 'WhatsApp Appointment Slot'],
  },
  {
    id: 'horizon-residences',
    title: 'Crestview Residences',
    category: 'Real Estate',
    domain: 'crestviewhomes.demo',
    image: AGENCY_IMAGES.demoRealestate,
    imageAlt: 'Contemporary urban Indian residential property project demo preview',
    summary:
      'Architectural project overview, floor-plan highlights, and instant site-visit booking form.',
    highlights: ['Project Amenities Grid', 'Location Map Highlights', 'Site Visit Lead Form'],
  },
  {
    id: 'pulse-athletics',
    title: 'Pulse Strength & Conditioning',
    category: 'Fitness',
    domain: 'pulsefitstudio.demo',
    image: AGENCY_IMAGES.demoGym,
    imageAlt: 'Modern strength training gym studio website demo preview',
    summary:
      'Membership tier breakdown, batch timings schedule, and free trial pass WhatsApp CTA.',
    highlights: ['Membership Plans', 'Batch Timetable', 'Trial Pass Enquiry'],
  },
  {
    id: 'apex-academy',
    title: 'Apex Scholar Academy',
    category: 'Education',
    domain: 'apexacademy.demo',
    image: AGENCY_IMAGES.demoCoaching,
    imageAlt: 'Modern Indian coaching institute classroom website demo preview',
    summary:
      'Course catalog, faculty overview, batch schedules, and student counselling registration.',
    highlights: ['Course Directory', 'Faculty Profiles', 'Counselling Request Form'],
  },
  {
    id: 'hearth-bakery',
    title: 'Hearth & Bean Artisan Bakery',
    category: 'Local Business',
    domain: 'hearthandbean.demo',
    image: AGENCY_IMAGES.demoLocalBusiness,
    imageAlt: 'Modern Indian artisan bakery and specialty cafe counter demo preview',
    summary:
      'Daily bake menu, custom celebration cake orders, and store directions for walk-in customers.',
    highlights: ['Daily Bake Showcase', 'Custom Order WhatsApp', 'Google Maps Storefront'],
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    id: 'faq-pricing',
    question: 'Are the package prices final, or are there extra charges?',
    answer:
      'Package prices (starting at ₹999) cover the core website design and development deliverables listed in each tier. Final pricing depends on your exact page count and custom requirements. Domain registration, paid hosting, and third-party services are always charged separately and explained upfront.',
  },
  {
    id: 'faq-domain-hosting',
    question: 'Do you help with domain names and hosting setup?',
    answer:
      'Yes. We guide you in purchasing a .in or .com domain directly under your own name and deploying your site smoothly (including fast static hosting options like Cloudflare Pages or paid hosting if required).',
  },
  {
    id: 'faq-timeline',
    question: 'How long does it take to build and launch a website?',
    answer:
      'Basic single-page websites are typically ready within 2 to 4 business days after receiving your business details and photos. Larger 5–7 section websites generally take 5 to 7 business days.',
  },
  {
    id: 'faq-whatsapp',
    question: 'How will customers contact my business from the website?',
    answer:
      'Every website includes direct click-to-WhatsApp buttons, clickable phone numbers, email links, and structured enquiry forms that send formatted customer leads straight to your WhatsApp.',
  },
  {
    id: 'faq-mobile',
    question: 'Will my website work smoothly on mobile phones?',
    answer:
      'Yes. Every VG WebStudio website is built mobile-first so it loads fast and looks clean across Android smartphones, iPhones, tablets, and desktop browsers.',
  },
  {
    id: 'faq-updates',
    question: 'Can I request changes or extra pages after launch?',
    answer:
      'Yes. You can add new pages, update prices or menus, or request seasonal updates anytime. Post-launch updates and extra features are quoted transparently based on the work involved.',
  },
];

export const PACKAGE_OPTIONS = [
  'BASIC (₹999)',
  'STARTER (₹1,499)',
  'PROFESSIONAL (₹2,499)',
  'PREMIUM (₹3,499)',
  'Custom Requirement / Redesign',
];
