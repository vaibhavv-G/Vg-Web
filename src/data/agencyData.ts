import {AGENCY_IMAGES} from '../assets/images';

export type SectionId =
  | 'home'
  | 'about'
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
  label: string;
  title: string;
  description: string;
  tone: 'lime' | 'white' | 'cobalt' | 'cream';
  tiltClass: string;
}

export const ABOUT_PILLARS: AboutPillar[] = [
  {
    number: '01',
    label: 'LOCAL FOCUS',
    title: 'Built for Indian Businesses',
    description:
      'Designed specifically for shops, restaurants, salons, gyms, coaching institutes, clinics, and startups.',
    tone: 'lime',
    tiltClass: '-rotate-1 hover:rotate-0',
  },
  {
    number: '02',
    label: 'MOBILE FIRST',
    title: 'Fast Smartphone Speed',
    description:
      'Thumb-friendly layouts, crisp typography, and quick loading across everyday Android and iOS devices.',
    tone: 'white',
    tiltClass: 'rotate-1 hover:rotate-0',
  },
  {
    number: '03',
    label: 'CONVERSION',
    title: '1-Tap WhatsApp Leads',
    description:
      'Visitors reach you instantly via WhatsApp, direct phone call, or structured enquiry forms.',
    tone: 'cobalt',
    tiltClass: '-rotate-1 hover:rotate-0',
  },
  {
    number: '04',
    label: 'TRANSPARENCY',
    title: 'Clear Upfront Pricing',
    description:
      'Every package scope and separate domain, hosting, or custom fee is clarified before work starts.',
    tone: 'cream',
    tiltClass: 'rotate-1 hover:rotate-0',
  },
];

export interface ServiceItem {
  id: string;
  step: string;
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
    step: '01',
    title: 'Business Website Design',
    description:
      'Complete multi-section websites tailored for local shops, clinics, offices, and regional service providers.',
    iconName: 'building',
  },
  {
    id: 'landing-pages',
    step: '02',
    title: 'High-Converting Landing Pages',
    description:
      'Focused single-page websites engineered to capture enquiries from Google Search, Instagram, and WhatsApp.',
    iconName: 'layout',
  },
  {
    id: 'restaurant-salon',
    step: '03',
    title: 'Restaurant & Salon Websites',
    description:
      'Digital menus, service catalogs, gallery showcases, and direct table or appointment booking via WhatsApp.',
    iconName: 'utensils',
  },
  {
    id: 'portfolio-startup',
    step: '04',
    title: 'Startup & Portfolio Websites',
    description:
      'Credible online identity for founders, freelancers, consultants, real estate advisors, and coaching centers.',
    iconName: 'briefcase',
  },
  {
    id: 'redesign',
    step: '05',
    title: 'Website Redesign & Upgrade',
    description:
      'Transform outdated or slow websites into sharp, readable, mobile-ready storefronts that build instant trust.',
    iconName: 'refresh',
  },
  {
    id: 'mobile-optimization',
    step: '06',
    title: 'Mobile-Friendly UI Polish',
    description:
      'Clean responsive grids, zero overflow, legible contrast, and fast rendering across mobile and desktop.',
    iconName: 'smartphone',
  },
  {
    id: 'whatsapp-integration',
    step: '07',
    title: 'WhatsApp & Lead Integration',
    description:
      'Smart enquiry forms, floating WhatsApp chat buttons, Google Maps links, and instant click-to-call triggers.',
    iconName: 'message',
  },
  {
    id: 'basic-seo',
    step: '08',
    title: 'Basic On-Page SEO Setup',
    description:
      'Clean semantic HTML headings, meta titles, descriptions, and structured tags for search visibility.',
    iconName: 'search',
  },
];

export interface PricingPlan {
  id: string;
  name: string;
  numericPrice: number;
  tag: string;
  subtitle: string;
  popular?: boolean;
  tone: 'white' | 'cream' | 'lime' | 'cobalt';
  features: string[];
  whatsappMessage: string;
  packageOptionLabel: string;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'basic',
    name: 'BASIC',
    numericPrice: 999,
    tag: 'STARTER',
    subtitle: 'Essential 1-page website to get your business online fast.',
    tone: 'white',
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
    tag: 'MULTI-SECTION',
    subtitle: 'Ideal for shops, salons, and cafes needing clear service showcases.',
    tone: 'cream',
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
    tag: 'POPULAR',
    subtitle: 'Our top choice for growing brands wanting full sections & high conversions.',
    popular: true,
    tone: 'lime',
    features: [
      'Up to 5 Pages / Full Flowing Layout',
      'Interactive Demo / Gallery Sections',
      'Structured WhatsApp Lead Form',
      'Basic Speed & On-Page SEO Setup',
      'Google Maps & Social Links Setup',
    ],
    whatsappMessage:
      'Hello VG WebStudio! I am interested in the PROFESSIONAL (₹2,499) website package.',
    packageOptionLabel: 'PROFESSIONAL (₹2,499)',
  },
  {
    id: 'premium',
    name: 'PREMIUM',
    numericPrice: 3499,
    tag: 'FULL SUITE',
    subtitle: 'Complete 7-section custom agency build with motion & launch handover.',
    tone: 'cobalt',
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

export interface ComparisonRow {
  feature: string;
  basic: string;
  starter: string;
  professional: string;
  premium: string;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    feature: 'Pages / Sections',
    basic: '1 Page',
    starter: 'Up to 3 Pages',
    professional: 'Up to 5 Pages',
    premium: 'Up to 7 Pages',
  },
  {
    feature: 'Mobile Responsive UI',
    basic: 'Included',
    starter: 'Included',
    professional: 'Included',
    premium: 'Priority Polish',
  },
  {
    feature: 'WhatsApp & Call CTAs',
    basic: 'Button Links',
    starter: 'Form + Buttons',
    professional: 'Structured Lead Flow',
    premium: 'Multi-Channel Flow',
  },
  {
    feature: 'Gallery / Menu / Portfolio',
    basic: '—',
    starter: 'Basic Grid',
    professional: 'Filterable / Interactive',
    premium: 'Animated Showcase',
  },
  {
    feature: 'Basic On-Page SEO',
    basic: 'Meta Title',
    starter: 'Title + Description',
    professional: 'Full Tags + Schema',
    premium: 'Full Tags + Speed Check',
  },
  {
    feature: 'Domain & Paid Hosting',
    basic: 'Charged Separately',
    starter: 'Charged Separately',
    professional: 'Charged Separately',
    premium: 'Charged Separately',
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
    chargeStatus: 'SEPARATE AT ACTUAL COST',
    detail:
      'Registered directly in your business name. Annual domain purchase & renewal fees are paid separately.',
  },
  {
    title: 'Paid Hosting & Custom Email',
    chargeStatus: 'SEPARATE IF REQUIRED',
    detail:
      'Static deployment guidance is included; paid VPS, custom email mailboxes, or paid cloud plans are separate.',
  },
  {
    title: 'Extra Pages & Custom Features',
    chargeStatus: 'QUOTED BY SCOPE',
    detail:
      'Pages beyond package limits, booking engines, payment gateways, or third-party integrations carry extra cost.',
  },
  {
    title: 'Post-Launch Content Updates',
    chargeStatus: 'OPTIONAL MAINTENANCE',
    detail:
      'Ongoing monthly edits, menu price updates, or seasonal banners after launch are quoted transparently.',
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
    question: 'ARE PACKAGE PRICES FINAL OR ARE THERE EXTRA CHARGES?',
    answer:
      'Package prices (starting at ₹999) cover the core website design and build listed in each tier. Final pricing depends on your exact page count and custom scope. Domain registration, paid hosting, and third-party services are always charged separately and clarified upfront.',
  },
  {
    id: 'faq-domain-hosting',
    question: 'DO YOU HELP WITH DOMAIN & HOSTING SETUP?',
    answer:
      'Yes. We guide you in registering a .in or .com domain in your own name and deploying your site cleanly on fast static hosting such as Cloudflare Pages, or paid hosting if your project requires it.',
  },
  {
    id: 'faq-timeline',
    question: 'HOW FAST WILL MY WEBSITE BE READY?',
    answer:
      'Single-page websites are typically ready within 2 to 4 business days after receiving your business content and photos. Larger 5–7 section builds take 5 to 7 business days.',
  },
  {
    id: 'faq-whatsapp',
    question: 'HOW DO CUSTOMERS CONTACT ME FROM THE SITE?',
    answer:
      'Every build includes direct click-to-WhatsApp buttons, tap-to-call phone links, email actions, and structured enquiry forms that open a pre-filled lead message straight in WhatsApp.',
  },
  {
    id: 'faq-mobile',
    question: 'WILL IT WORK CLEANLY ON MOBILE PHONES?',
    answer:
      'Yes. Every VG WebStudio website is built mobile-first so it stays readable, sharp, and fast on Android phones, iPhones, tablets, and desktops.',
  },
  {
    id: 'faq-updates',
    question: 'CAN I ADD EXTRA PAGES OR UPDATES LATER?',
    answer:
      'Yes. You can add new pages, update menus or pricing, or request seasonal layout edits anytime. Post-launch additions are quoted clearly before starting.',
  },
];

export const PACKAGE_OPTIONS = [
  'BASIC (₹999)',
  'STARTER (₹1,499)',
  'PROFESSIONAL (₹2,499)',
  'PREMIUM (₹3,499)',
  'Custom Requirement / Redesign',
];
