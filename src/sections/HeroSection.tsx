import React, {useEffect, useRef, useState} from 'react';
import {
  ArrowRight,
  Clock,
  Globe,
  MapPin,
  MessageCircle,
  Pause,
  Phone,
  Play,
  UtensilsCrossed,
} from 'lucide-react';
import {AGENCY_IMAGES} from '../assets/images';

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
      className="relative overflow-hidden bg-gradient-to-b from-[#090909] via-[#32105F] to-[#315BFF]/85 pt-14 pb-20 sm:pt-18 sm:pb-24 lg:pt-22 lg:pb-28"
    >
      <div
        aria-hidden="true"
        className="animate-gradient-drift pointer-events-none absolute -top-24 right-0 h-[520px] w-[620px] rounded-full bg-gradient-to-tr from-[#8B2FE8]/45 via-[#C69BFF]/20 to-[#315BFF]/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 h-[360px] w-[520px] rounded-full bg-gradient-to-tr from-[#315BFF]/35 via-[#8B2FE8]/25 to-transparent blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Side: Zero Prices Above the Fold */}
          <div className="lg:col-span-6">
            <p
              style={{animationDelay: '0ms'}}
              className="animate-hero-reveal text-sm font-semibold tracking-wide text-[#E9D5FF]"
            >
              VG WebStudio <span className="mx-1.5 text-white/30">·</span> Your Business. Our
              Digital Growth.
            </p>

            <h1
              style={{animationDelay: '80ms'}}
              className="animate-hero-reveal text-balance mt-4 font-[family-name:var(--font-display)] text-[clamp(2.25rem,4vw,3.65rem)] font-extrabold leading-[1.06] tracking-tight text-white uppercase"
            >
              WE BUILD DIGITAL EXPERIENCES THAT GROW BUSINESSES.
            </h1>

            <p
              style={{animationDelay: '160ms'}}
              className="animate-hero-reveal mt-5 max-w-xl text-base leading-relaxed text-[#E9D5FF]/90 sm:text-lg"
            >
              We design modern, engaging and affordable websites that help businesses stand out in
              the digital world.
            </p>

            <div
              style={{animationDelay: '240ms'}}
              className="animate-hero-reveal mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href="#contact"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#8B2FE8] to-[#315BFF] px-7 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(139,47,232,0.55)] transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_0_34px_rgba(198,155,255,0.7)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap shrink-0"
              >
                <span>Get Started</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#portfolio"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/35 bg-white/10 px-7 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-150 hover:-translate-y-0.5 hover:border-white hover:bg-white/15 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap shrink-0"
              >
                <span>View Our Work</span>
              </a>
            </div>

            <div
              style={{animationDelay: '320ms'}}
              className="animate-hero-reveal mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#E9D5FF]/85"
            >
              <span>Custom business builds</span>
              <span aria-hidden="true">·</span>
              <span>Mobile-first design</span>
              <span aria-hidden="true">·</span>
              <span>Direct WhatsApp support</span>
            </div>
          </div>

          {/* Right Side: Portrait Accents + Animated Live Website Browser Showcase */}
          <div
            style={{animationDelay: '140ms'}}
            className="animate-hero-reveal relative lg:col-span-6"
          >
            <div
              aria-hidden="true"
              className="animate-float-slow pointer-events-none absolute -top-7 -right-3 z-20 hidden h-24 w-24 overflow-hidden rounded-[28px_28px_8px_28px] border-2 border-white/75 bg-[#32105F] shadow-[0_0_30px_rgba(139,47,232,0.75)] sm:block"
            >
              <img
                src={AGENCY_IMAGES.demoSalon}
                alt=""
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-[64%_32%]"
              />
            </div>

            <div
              aria-hidden="true"
              className="animate-float-slow-alt pointer-events-none absolute -bottom-6 -left-5 z-20 hidden h-24 w-20 overflow-hidden rounded-full border-2 border-[#C69BFF]/85 bg-[#120822] shadow-[0_0_28px_rgba(49,91,255,0.65)] sm:block"
            >
              <img
                src={AGENCY_IMAGES.demoGym}
                alt=""
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-[74%_40%]"
              />
            </div>

            <div
              className="relative z-10 overflow-hidden rounded-2xl border border-white/30 bg-[#0D0818] shadow-[0_24px_65px_rgba(9,9,9,0.75)]"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <div className="flex items-center justify-between gap-3 border-b border-white/15 bg-[#160B2B] px-4 py-2.5">
                <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
                </div>

                <div className="flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-md border border-white/15 bg-[#090909]/70 px-3 py-1 text-xs text-[#E9D5FF]">
                  <Globe className="h-3.5 w-3.5 shrink-0 text-[#C69BFF]" aria-hidden="true" />
                  <span className="truncate font-[family-name:var(--font-mono)]">
                    https://saffronbistro.demo
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setIsPaused((prev) => !prev)}
                  aria-label={isPaused ? 'Resume live website scroll' : 'Pause live website scroll'}
                  className="inline-flex h-7 items-center gap-1.5 rounded-md border border-white/20 bg-white/10 px-2.5 text-[11px] font-semibold text-white transition-colors hover:bg-white/20 shrink-0"
                >
                  {isPaused ? (
                    <>
                      <Play className="h-3 w-3" aria-hidden="true" />
                      <span>Play</span>
                    </>
                  ) : (
                    <>
                      <Pause className="h-3 w-3" aria-hidden="true" />
                      <span>Live Scroll</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between border-b border-white/10 bg-[#FFFFFF] px-4 py-2.5 sm:px-5">
                <div className="flex items-center gap-2">
                  <UtensilsCrossed className="h-4 w-4 text-[#8B2FE8]" aria-hidden="true" />
                  <span className="text-xs font-bold text-[#172554] sm:text-sm">
                    Saffron &amp; Stone Bistro
                  </span>
                </div>
                <div className="flex items-center gap-3 text-[11px] font-medium text-[#475569]">
                  <span className="hidden sm:inline">Menu</span>
                  <span className="hidden sm:inline">Gallery</span>
                  <span className="hidden sm:inline">Contact</span>
                  <span className="rounded-full bg-gradient-to-r from-[#8B2FE8] to-[#315BFF] px-2.5 py-1 text-[10px] font-semibold text-white">
                    Book Table
                  </span>
                </div>
              </div>

              <div
                ref={viewportRef}
                aria-label="Live animated restaurant website showcase"
                className="relative h-[360px] w-full overflow-hidden bg-[#FFFFFF] sm:h-[400px]"
              >
                <div
                  ref={contentRef}
                  style={{'--hero-scroll-end': `${scrollEndPx}px`} as React.CSSProperties}
                  className={`animate-hero-showcase ${
                    isPaused ? 'animate-hero-showcase-paused' : ''
                  }`}
                >
                  <div className="group relative aspect-[16/9] w-full overflow-hidden bg-[#17092B]">
                    <img
                      src={AGENCY_IMAGES.demoRestaurant}
                      alt="Saffron and Stone Bistro dining interior"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#120822]/95 via-[#120822]/45 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-5">
                      <p className="text-[10px] font-semibold tracking-wide text-[#E9D5FF]">
                        DEMO PROJECT · RESTAURANT WEBSITE
                      </p>
                      <h2 className="mt-1 text-lg font-bold leading-snug text-white sm:text-xl">
                        Crafted Indian Cuisine &amp; Evening Dining
                      </h2>
                      <p className="mt-1 text-[11px] text-white/85">
                        Wood-fired tandoor grills, slow-cooked curries, and family hospitality.
                      </p>
                      <div className="mt-3 flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#8B2FE8] to-[#315BFF] px-3 py-1.5 text-[11px] font-semibold text-white">
                          <MessageCircle className="h-3 w-3" aria-hidden="true" />
                          <span>Reserve on WhatsApp</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="border-b border-[#E2E8F0] bg-[#FFFFFF] p-4 sm:p-5">
                    <div className="flex items-baseline justify-between">
                      <div>
                        <p className="text-[10px] font-bold tracking-wider text-[#8B2FE8] uppercase">
                          Restaurant Menu
                        </p>
                        <h3 className="mt-0.5 text-sm font-bold text-[#172554]">
                          Chef’s Signature Selection
                        </h3>
                      </div>
                      <span className="text-[11px] font-medium text-[#475569]">
                        Dine-In · Takeaway
                      </span>
                    </div>

                    <div className="mt-3 divide-y divide-[#E2E8F0] rounded-lg border border-[#E2E8F0]">
                      {RESTAURANT_MENU.map((dish) => (
                        <div
                          key={dish.name}
                          className="flex items-center justify-between gap-3 px-3 py-2.5"
                        >
                          <div className="min-w-0">
                            <p className="truncate text-xs font-semibold text-[#172554]">
                              {dish.name}
                            </p>
                            <p className="truncate text-[10px] text-[#475569]">
                              {dish.detail}
                            </p>
                          </div>
                          <span className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#32105F] tabular-nums shrink-0">
                            {dish.price}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:p-5">
                    <p className="text-[10px] font-bold tracking-wider text-[#8B2FE8] uppercase">
                      Food Gallery
                    </p>
                    <h3 className="mt-0.5 text-sm font-bold text-[#172554]">
                      Dishes &amp; Dining Spaces
                    </h3>

                    <div className="mt-3 grid grid-cols-3 gap-2.5">
                      {FOOD_GALLERY.map((item) => (
                        <div
                          key={item.title}
                          className="group overflow-hidden rounded-lg border border-[#E2E8F0] bg-[#FFFFFF]"
                        >
                          <div className="aspect-[4/3] w-full overflow-hidden bg-[#E2E8F0]">
                            <img
                              src={item.image}
                              alt={item.imageAlt}
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                            />
                          </div>
                          <div className="p-2">
                            <p className="truncate text-[10px] font-bold text-[#172554]">
                              {item.title}
                            </p>
                            <p className="truncate text-[9px] text-[#475569]">
                              {item.caption}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-[#32105F] p-4 text-white sm:p-5">
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                      <div>
                        <p className="text-[10px] font-semibold tracking-wider text-[#C69BFF] uppercase">
                          Visit &amp; Reserve
                        </p>
                        <h3 className="mt-0.5 text-sm font-bold text-white">
                          Book Your Table Today
                        </h3>
                        <div className="mt-2 space-y-1 text-[11px] text-[#E9D5FF]/90">
                          <p className="flex items-center gap-1.5">
                            <MapPin className="h-3 w-3 text-[#C69BFF]" aria-hidden="true" />
                            <span>MG Road Courtyard · Google Maps Directions</span>
                          </p>
                          <p className="flex items-center gap-1.5">
                            <Clock className="h-3 w-3 text-[#C69BFF]" aria-hidden="true" />
                            <span>Open Daily · 12:00 PM – 11:30 PM</span>
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-col gap-2 shrink-0">
                        <span className="inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#8B2FE8] to-[#315BFF] px-3.5 py-2 text-[11px] font-semibold text-white">
                          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>WhatsApp Booking</span>
                        </span>
                        <span className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/30 px-3.5 py-1.5 text-[11px] font-medium text-white">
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
