import React, {useEffect, useRef, useState} from 'react';
import {
  ArrowRight,
  Clock,
  Globe,
  MapPin,
  Pause,
  Phone,
  Play,
  UtensilsCrossed,
} from 'lucide-react';
import {AGENCY_IMAGES} from '../assets/images';
import {WhatsAppIcon} from '../components/WhatsAppIcon';

const RESTAURANT_MENU = [
  {
    name: 'Smoked Tandoori Paneer Tikka',
    detail: 'Charred cottage cheese, mint chutney',
    price: '₹340',
  },
  {
    name: 'Slow-Simmered Dal Makhani',
    detail: '24-hour black lentils, butter garlic naan',
    price: '₹420',
  },
  {
    name: 'Awadhi Copper-Pot Biryani',
    detail: 'Saffron basmati, caramelized onion, raita',
    price: '₹490',
  },
  {
    name: 'Cardamom Pistachio Kulfi',
    detail: 'Slow-reduced milk, roasted pistachios',
    price: '₹210',
  },
];

const FOOD_GALLERY = [
  {
    title: 'Tandoori Platter',
    caption: 'Clay oven specials',
    image: AGENCY_IMAGES.foodTandooriPlatter,
    imageAlt: 'Tandoori paneer tikka and garlic naan food photography',
  },
  {
    title: 'Handi Saffron Biryani',
    caption: 'Served with raita',
    image: AGENCY_IMAGES.foodArtisanBiryani,
    imageAlt: 'Copper pot saffron biryani served on wooden table',
  },
  {
    title: 'Evening Dining',
    caption: 'Warm family seating',
    image: AGENCY_IMAGES.demoRestaurant,
    imageAlt: 'Warm modern Indian restaurant dining room interior',
  },
];

export const HeroSection: React.FC = () => {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [scrollEndPx, setScrollEndPx] = useState<number>(-580);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  useEffect(() => {
    const measureScrollDistance = () => {
      const viewportEl = viewportRef.current;
      const contentEl = contentRef.current;
      if (!viewportEl || !contentEl) return;
      const distance = Math.max(0, contentEl.scrollHeight - viewportEl.clientHeight);
      setScrollEndPx(-distance);
    };

    measureScrollDistance();
    const resizeObserver = new ResizeObserver(measureScrollDistance);
    if (viewportRef.current) resizeObserver.observe(viewportRef.current);
    if (contentRef.current) resizeObserver.observe(contentRef.current);

    window.addEventListener('resize', measureScrollDistance);
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', measureScrollDistance);
    };
  }, []);

  return (
    <section
      id="home"
      className="bg-grid-pattern relative overflow-x-clip pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Side: Neo-Brutalist Display Headline & Actions (Zero Agency Prices Above Fold) */}
          <div className="lg:col-span-6">
            <p
              style={{animationDelay: '0ms'}}
              className="animate-hero-reveal font-mono-label text-xs font-bold tracking-wider text-[#0047ff] uppercase"
            >
              VG WebStudio <span className="mx-1.5 text-[#747a60]">·</span> Your Business. Our
              Digital Growth.
            </p>

            <h1
              style={{animationDelay: '70ms'}}
              className="animate-hero-reveal font-display-anton text-balance mt-4 text-[clamp(2.5rem,5vw,4.35rem)] leading-[0.95] text-[#1b1c15] uppercase"
            >
              WE BUILD{' '}
              <span className="inline-block -rotate-1 border-4 border-[#1b1c15] bg-[#ccff00] px-2.5 py-0.5 shadow-[4px_4px_0_0_#1b1c15]">
                DIGITAL
              </span>{' '}
              EXPERIENCES THAT GROW BUSINESSES.
            </h1>

            <p
              style={{animationDelay: '140ms'}}
              className="animate-hero-reveal mt-6 max-w-xl text-base leading-relaxed text-[#444933] sm:text-lg"
            >
              We design{' '}
              <strong className="font-bold text-[#1b1c15]">
                modern, mobile-ready, and high-converting websites
              </strong>{' '}
              that help Indian businesses stand out online and receive genuine enquiries via
              WhatsApp, calls, and email.
            </p>

            <div
              style={{animationDelay: '210ms'}}
              className="animate-hero-reveal mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href="#contact"
                className="neo-btn inline-flex min-h-[48px] items-center justify-center gap-2 border-[3px] border-[#1b1c15] bg-[#ccff00] px-7 py-3 font-mono-label text-xs font-bold tracking-wider text-[#1b1c15] uppercase shadow-[6px_6px_0_0_#1b1c15] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0047ff] whitespace-nowrap shrink-0"
              >
                <span>Get Started</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#portfolio"
                className="neo-btn inline-flex min-h-[48px] items-center justify-center gap-2 border-[3px] border-[#1b1c15] bg-[#ffffff] px-7 py-3 font-mono-label text-xs font-bold tracking-wider text-[#1b1c15] uppercase shadow-[6px_6px_0_0_#1b1c15] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0047ff] whitespace-nowrap shrink-0"
              >
                <span>View Our Work</span>
              </a>
            </div>

            <div
              style={{animationDelay: '280ms'}}
              className="animate-hero-reveal mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono-label text-[11px] font-bold text-[#444933] uppercase"
            >
              <span>Custom Business Builds</span>
              <span aria-hidden="true">·</span>
              <span>Mobile-First Speed</span>
              <span aria-hidden="true">·</span>
              <span>Direct WhatsApp Leads</span>
            </div>
          </div>

          {/* Right Side: Neo-Brutalist Browser Showcase with Continuous Auto-Scrolling Restaurant Site */}
          <div
            style={{animationDelay: '120ms'}}
            className="animate-hero-reveal relative lg:col-span-6"
          >
            <div
              aria-hidden="true"
              className="bg-dots-pattern pointer-events-none absolute -top-4 -right-4 hidden h-32 w-32 border-2 border-[#1b1c15]/30 sm:block"
            />

            <div
              className="relative z-10 overflow-hidden border-4 border-[#1b1c15] bg-[#ffffff] shadow-[8px_8px_0_0_#000000]"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <div className="flex items-center justify-between gap-3 border-b-[3px] border-[#1b1c15] bg-[#efeee3] px-4 py-2.5">
                <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                  <span className="h-3 w-3 border-2 border-[#1b1c15] bg-[#d43f00]" />
                  <span className="h-3 w-3 border-2 border-[#1b1c15] bg-[#ccff00]" />
                  <span className="h-3 w-3 border-2 border-[#1b1c15] bg-[#0047ff]" />
                </div>

                <div className="flex min-w-0 flex-1 items-center justify-center gap-1.5 border-2 border-[#1b1c15] bg-[#ffffff] px-3 py-1 font-mono-label text-[11px] font-bold text-[#1b1c15]">
                  <Globe className="h-3.5 w-3.5 shrink-0 text-[#0047ff]" aria-hidden="true" />
                  <span className="truncate">https://saffronbistro.demo</span>
                </div>

                <button
                  type="button"
                  onClick={() => setIsPaused((prev) => !prev)}
                  aria-label={isPaused ? 'Resume live website scroll' : 'Pause live website scroll'}
                  className="inline-flex h-8 items-center gap-1.5 border-2 border-[#1b1c15] bg-[#ccff00] px-2.5 font-mono-label text-[11px] font-bold text-[#1b1c15] uppercase transition-colors hover:bg-[#0047ff] hover:text-white shrink-0"
                >
                  {isPaused ? (
                    <>
                      <Play className="h-3 w-3" aria-hidden="true" />
                      <span>Play</span>
                    </>
                  ) : (
                    <>
                      <Pause className="h-3 w-3" aria-hidden="true" />
                      <span>Live</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between border-b-2 border-[#1b1c15] bg-[#ffffff] px-4 py-2.5 sm:px-5">
                <div className="flex items-center gap-2">
                  <UtensilsCrossed className="h-4 w-4 text-[#d43f00]" aria-hidden="true" />
                  <span className="text-xs font-extrabold tracking-tight text-[#1b1c15] sm:text-sm">
                    Saffron &amp; Stone Bistro
                  </span>
                </div>
                <div className="flex items-center gap-3 text-[11px] font-semibold text-[#444933]">
                  <span className="hidden sm:inline">Menu</span>
                  <span className="hidden sm:inline">Gallery</span>
                  <span className="hidden sm:inline">Contact</span>
                  <span className="border-2 border-[#1b1c15] bg-[#ccff00] px-2.5 py-0.5 font-mono-label text-[10px] font-bold text-[#1b1c15] uppercase">
                    Book Table
                  </span>
                </div>
              </div>

              <div
                ref={viewportRef}
                aria-label="Live animated restaurant website showcase"
                className="relative h-[360px] w-full overflow-hidden bg-[#ffffff] sm:h-[400px]"
              >
                <div
                  ref={contentRef}
                  style={{'--hero-scroll-end': `${scrollEndPx}px`} as React.CSSProperties}
                  className={`animate-hero-showcase ${
                    isPaused ? 'animate-hero-showcase-paused' : ''
                  }`}
                >
                  <div className="group relative aspect-[16/9] w-full overflow-hidden border-b-2 border-[#1b1c15] bg-[#1b1c15]">
                    <img
                      src={AGENCY_IMAGES.demoRestaurant}
                      alt="Saffron and Stone Bistro dining interior"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1b1c15]/95 via-[#1b1c15]/45 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-5">
                      <p className="font-mono-label text-[10px] font-bold tracking-wider text-[#ccff00] uppercase">
                        DEMO PROJECT · RESTAURANT WEBSITE
                      </p>
                      <h2 className="mt-1 text-lg font-bold leading-snug text-white sm:text-xl">
                        Crafted Indian Cuisine &amp; Evening Dining
                      </h2>
                      <p className="mt-1 text-[11px] text-white/85">
                        Wood-fired tandoor grills, slow-cooked curries, and family hospitality.
                      </p>
                      <div className="mt-3">
                        <span className="inline-flex items-center gap-1.5 border-2 border-[#1b1c15] bg-[#ccff00] px-3 py-1 font-mono-label text-[10px] font-bold text-[#1b1c15] uppercase">
                          <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
                          <span>Reserve on WhatsApp</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="border-b-2 border-[#1b1c15] bg-[#ffffff] p-4 sm:p-5">
                    <div className="flex items-baseline justify-between">
                      <div>
                        <p className="font-mono-label text-[10px] font-bold tracking-wider text-[#0047ff] uppercase">
                          Restaurant Menu
                        </p>
                        <h3 className="mt-0.5 text-sm font-extrabold text-[#1b1c15]">
                          Chef’s Signature Selection
                        </h3>
                      </div>
                      <span className="font-mono-label text-[10px] font-bold text-[#444933] uppercase">
                        Dine-In · Takeaway
                      </span>
                    </div>

                    <div className="mt-3 divide-y divide-[#1b1c15]/20 border-2 border-[#1b1c15]">
                      {RESTAURANT_MENU.map((dish) => (
                        <div
                          key={dish.name}
                          className="flex items-center justify-between gap-3 px-3 py-2.5"
                        >
                          <div className="min-w-0">
                            <p className="truncate text-xs font-bold text-[#1b1c15]">
                              {dish.name}
                            </p>
                            <p className="truncate text-[10px] text-[#444933]">
                              {dish.detail}
                            </p>
                          </div>
                          <span className="font-mono-label text-xs font-bold text-[#1b1c15] tabular-nums shrink-0">
                            {dish.price}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border-b-2 border-[#1b1c15] bg-[#f5f4e8] p-4 sm:p-5">
                    <p className="font-mono-label text-[10px] font-bold tracking-wider text-[#d43f00] uppercase">
                      Food Gallery
                    </p>
                    <h3 className="mt-0.5 text-sm font-extrabold text-[#1b1c15]">
                      Dishes &amp; Dining Spaces
                    </h3>

                    <div className="mt-3 grid grid-cols-3 gap-2.5">
                      {FOOD_GALLERY.map((item) => (
                        <div
                          key={item.title}
                          className="group overflow-hidden border-2 border-[#1b1c15] bg-[#ffffff]"
                        >
                          <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#1b1c15] bg-[#e4e3d7]">
                            <img
                              src={item.image}
                              alt={item.imageAlt}
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                            />
                          </div>
                          <div className="p-2">
                            <p className="truncate text-[10px] font-bold text-[#1b1c15]">
                              {item.title}
                            </p>
                            <p className="truncate text-[9px] text-[#444933]">
                              {item.caption}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-[#0047ff] p-4 text-white sm:p-5">
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                      <div>
                        <p className="font-mono-label text-[10px] font-bold tracking-wider text-[#ccff00] uppercase">
                          Visit &amp; Reserve
                        </p>
                        <h3 className="mt-0.5 text-sm font-extrabold text-white">
                          Book Your Table Today
                        </h3>
                        <div className="mt-2 space-y-1 text-[11px] text-white/90">
                          <p className="flex items-center gap-1.5">
                            <MapPin className="h-3 w-3 text-[#ccff00]" aria-hidden="true" />
                            <span>MG Road Courtyard · Google Maps Directions</span>
                          </p>
                          <p className="flex items-center gap-1.5">
                            <Clock className="h-3 w-3 text-[#ccff00]" aria-hidden="true" />
                            <span>Open Daily · 12:00 PM – 11:30 PM</span>
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-col gap-2 shrink-0">
                        <span className="inline-flex items-center justify-center gap-1.5 border-2 border-[#1b1c15] bg-[#ccff00] px-3.5 py-1.5 font-mono-label text-[10px] font-bold text-[#1b1c15] uppercase">
                          <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
                          <span>WhatsApp Booking</span>
                        </span>
                        <span className="inline-flex items-center justify-center gap-1.5 border-2 border-white px-3.5 py-1.5 font-mono-label text-[10px] font-bold text-white uppercase">
                          <Phone className="h-3 w-3" aria-hidden="true" />
                          <span>Call Restaurant</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
