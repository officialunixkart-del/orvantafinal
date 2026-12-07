"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, type PanInfo } from "framer-motion";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import type { Locale } from "@/lib/i18n";

export interface TestimonialCardItem {
  id: string;
  name: string;
  role: string;
  since: string;
  quote: string;
  focus: string;
  avatar: string;
  rating?: number;
}

const DEFAULT_TESTIMONIALS: Record<Locale, TestimonialCardItem[]> = {
  en: [
    {
      id: "t-1",
      name: "Aarav Mehta",
      role: "SaaS Founder • 29 y.o.",
      since: "Client since 2024",
      quote:
        "Orvanta rebuilt our entire web platform on Next.js with edge caching. Load times dropped under 0.5s and demo bookings jumped 2.4x in the first month.",
      focus: "Next.js SaaS & Speed",
      avatar: "/images/avatars/avatar-1.jpg",
      rating: 5.0,
    },
    {
      id: "t-2",
      name: "Ananya Sharma",
      role: "D2C Brand Director • 31 y.o.",
      since: "18 months partnership",
      quote:
        "Their team helped us connect our storefront with a 24/7 WhatsApp AI agent. Support feels deeply personal, structured, and effortless for every customer.",
      focus: "WhatsApp AI Automation",
      avatar: "/images/avatars/avatar-2.jpg",
      rating: 4.9,
    },
    {
      id: "t-3",
      name: "Rohan Kapoor",
      role: "Entrepreneur • 34 y.o.",
      since: "Member since 2023",
      quote:
        "Where engineering meets clarity. Shipping our iOS & Android app with Orvanta felt intentional and deeply collaborative — elevating both UX and retention.",
      focus: "Mobile App & Performance",
      avatar: "/images/avatars/avatar-3.jpg",
      rating: 5.0,
    },
    {
      id: "t-4",
      name: "Neha Verma",
      role: "Creator & Educator • 27 y.o.",
      since: "Client since 2024",
      quote:
        "The custom digital store and 4K motion reels completely transformed our launches. Everything from UPI checkout to analytics runs on autopilot.",
      focus: "Digital Store & Reels",
      avatar: "/images/avatars/avatar-4.jpg",
      rating: 4.8,
    },
    {
      id: "t-5",
      name: "Vikram Nair",
      role: "FinTech Product Lead • 33 y.o.",
      since: "14 months partnership",
      quote:
        "Clean TypeScript code, bulletproof Supabase row-level security, and zero downtime through peak traffic days. Easily the sharpest agency we have hired.",
      focus: "Full-Stack & Security",
      avatar: "/images/avatars/avatar-1.jpg",
      rating: 5.0,
    },
    {
      id: "t-6",
      name: "Priya Deshmukh",
      role: "Studio Owner • 30 y.o.",
      since: "Client since 2023",
      quote:
        "Our brand identity and conversion funnel finally look world-class. Clients constantly mention how smooth and premium our website feels on mobile.",
      focus: "Brand System & UI/UX",
      avatar: "/images/avatars/avatar-2.jpg",
      rating: 4.9,
    },
  ],
  hi: [
    {
      id: "t-1",
      name: "Aarav Mehta",
      role: "SaaS Founder • 29 y.o.",
      since: "2024 se Client",
      quote:
        "Orvanta ne hamara poora web platform Next.js par rebuild kiya. Site 0.5s mein load hoti hai aur pehle hi mahine demo bookings 2.4x badh gayin.",
      focus: "Next.js SaaS & Speed",
      avatar: "/images/avatars/avatar-1.jpg",
      rating: 5.0,
    },
    {
      id: "t-2",
      name: "Ananya Sharma",
      role: "D2C Brand Director • 31 y.o.",
      since: "18 mahine ki partnership",
      quote:
        "Inki team ne hamare store ko 24/7 WhatsApp AI agent se connect kiya. Har customer ko instant aur personal response milta hai.",
      focus: "WhatsApp AI Automation",
      avatar: "/images/avatars/avatar-2.jpg",
      rating: 4.9,
    },
    {
      id: "t-3",
      name: "Rohan Kapoor",
      role: "Entrepreneur • 34 y.o.",
      since: "2023 se Member",
      quote:
        "Jahan engineering aur clarity ek saath milti hai. Orvanta ke saath iOS aur Android app launch karna behad smooth aur fast raha.",
      focus: "Mobile App & Performance",
      avatar: "/images/avatars/avatar-3.jpg",
      rating: 5.0,
    },
    {
      id: "t-4",
      name: "Neha Verma",
      role: "Creator & Educator • 27 y.o.",
      since: "2024 se Client",
      quote:
        "Custom digital store aur 4K motion reels ne hamari launches ko next level par pahuncha diya. Checkout se delivery tak sab autopilot par hai.",
      focus: "Digital Store & Reels",
      avatar: "/images/avatars/avatar-4.jpg",
      rating: 4.8,
    },
    {
      id: "t-5",
      name: "Vikram Nair",
      role: "FinTech Product Lead • 33 y.o.",
      since: "14 mahine ki partnership",
      quote:
        "Clean TypeScript architecture, strong Supabase security aur high traffic mein bhi zero downtime. Sabse reliable tech team.",
      focus: "Full-Stack & Security",
      avatar: "/images/avatars/avatar-1.jpg",
      rating: 5.0,
    },
    {
      id: "t-6",
      name: "Priya Deshmukh",
      role: "Studio Owner • 30 y.o.",
      since: "2023 se Client",
      quote:
        "Hamara brand design aur website funnel ab world-class lagta hai. Mobile users ke liye experience behad premium aur fast hai.",
      focus: "Brand System & UI/UX",
      avatar: "/images/avatars/avatar-2.jpg",
      rating: 4.9,
    },
  ],
};

function pickNonEmptyString(
  candidates: unknown[],
  fallback: string
): string {
  for (const val of candidates) {
    if (typeof val === "string" && val.trim().length > 0) {
      return val.trim();
    }
  }
  return fallback;
}

function getWrappedOffset(index: number, active: number, total: number) {
  let diff = index - active;
  const half = Math.floor(total / 2);
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

export function TestimonialsArc({
  locale = "en",
  testimonials,
  items: rawItems,
}: {
  locale?: Locale;
  testimonials?: TestimonialCardItem[];
  items?: readonly object[];
}) {
  const fallbackList = DEFAULT_TESTIMONIALS[locale] ?? DEFAULT_TESTIMONIALS.en;

  const sourceList = rawItems ?? testimonials ?? [];
  const normalizedPassed: TestimonialCardItem[] = sourceList.map((row, idx) => {
    const r = row as unknown as Record<string, unknown>;
    const fallback = fallbackList[idx % fallbackList.length];

    return {
      id: pickNonEmptyString([r.id], `${fallback.id}-${idx}`),
      name: pickNonEmptyString(
        [r.name, r.author_name, r.client_name],
        fallback.name
      ),
      role: pickNonEmptyString(
        [r.role, r.author_role, r.designation, r.company],
        fallback.role
      ),
      since: pickNonEmptyString(
        [r.since, r.tenure],
        locale === "hi" ? "Verified Client" : "Verified Client"
      ),
      quote: pickNonEmptyString(
        [r.quote, r.content, r.message, r.review],
        fallback.quote
      ),
      focus: pickNonEmptyString(
        [r.focus, r.service, r.category, r.project_type],
        fallback.focus
      ),
      avatar: pickNonEmptyString(
        [r.avatar, r.avatar_url, r.image_url],
        fallback.avatar
      ),
      rating:
        typeof r.rating === "number" && r.rating > 0
          ? r.rating
          : (fallback.rating ?? 5.0),
    };
  });

  const items = normalizedPassed.length > 0 ? normalizedPassed : fallbackList;
  const total = items.length;
  const stageRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(1 % total);
  const [cardStep, setCardStep] = useState(430);
  const [isPaused, setIsPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const safeActiveIndex = activeIndex % total;

  // Responsive card spacing via ResizeObserver
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const ro = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width ?? 1200;
      if (width < 640) {
        setCardStep(315);
      } else if (width < 1024) {
        setCardStep(380);
      } else {
        setCardStep(435);
      }
    });

    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Continuous automatic sliding every 3.2s (never gets stuck on mobile touch)
  useEffect(() => {
    if (isPaused || isDragging || total <= 1) return;
    const timer = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 3200);
    return () => clearTimeout(timer);
  }, [safeActiveIndex, isPaused, isDragging, total]);

  function handlePanEnd(
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) {
    setIsDragging(false);
    if (info.offset.x < -45 || info.velocity.x < -300) {
      handleNext();
    } else if (info.offset.x > 45 || info.velocity.x > 300) {
      handlePrev();
    }
  }

  const progressPercent = ((safeActiveIndex + 1) / total) * 100;

  return (
    <section
      id="testimonials"
      className="relative overflow-x-clip py-14 sm:py-20"
    >
      {/* Section Header (Orvanta Theme) */}
      <div className="mx-auto mb-8 max-w-[1440px] px-4 text-center sm:mb-12 sm:px-8 lg:px-12">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F5B7CB] bg-[#FFF0F5] px-4 py-1.5 text-[11px] font-bold tracking-widest uppercase text-[#C2004F]">
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          <span>CLIENT STORIES • 4.9/5 RATING</span>
        </span>
        <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#1A0B12] sm:text-4xl lg:text-[42px]">
          {locale === "hi" ? "Founders ka Bharosa." : "Trusted by Founders."}{" "}
          <span className="font-editorial font-semibold text-[#C2004F] italic">
            Real results, zero fluff.
          </span>
        </h2>
      </div>

      {/* Curved Arc Carousel Stage */}
      <motion.div
        ref={stageRef}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") setIsPaused(true);
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") setIsPaused(false);
        }}
        onPanStart={() => setIsDragging(true)}
        onPanEnd={handlePanEnd}
        className="relative mx-auto flex h-[325px] w-full max-w-[1440px] cursor-grab items-center justify-center touch-pan-y select-none active:cursor-grabbing sm:h-[345px]"
      >
        {items.map((item, idx) => {
          const offset = getWrappedOffset(idx, safeActiveIndex, total);
          const absOffset = Math.abs(offset);
          const isVisible = absOffset <= 2;
          const isCenter = offset === 0;
          const ratingValue = item.rating ?? 5.0;

          // Curved Arc Geometry
          const x = offset * cardStep;
          const y = offset * offset * 24;
          const rotate = offset * 5.2;
          const scale = isCenter ? 1 : absOffset === 1 ? 0.96 : 0.91;

          return (
            <motion.article
              key={item.id}
              initial={false}
              animate={{
                x,
                y,
                rotate,
                scale,
                opacity: isVisible ? (absOffset === 2 ? 0.82 : 1) : 0,
              }}
              transition={{
                type: "spring",
                stiffness: 230,
                damping: 26,
                mass: 0.9,
              }}
              onClick={() => {
                if (!isCenter && isVisible) setActiveIndex(idx);
              }}
              style={{
                zIndex: isCenter ? 30 : 20 - absOffset,
              }}
              className={`absolute top-3 w-[296px] rounded-[26px] border p-5 backdrop-blur-xl transition-shadow duration-300 sm:w-[360px] sm:p-6 lg:w-[405px] ${
                isVisible ? "pointer-events-auto" : "pointer-events-none"
              } ${
                isCenter
                  ? "border-[#D80A52]/25 bg-gradient-to-br from-white via-[#FFF9FB] to-[#FFF0F5] shadow-[0_26px_58px_-18px_rgba(216,10,82,0.22),0_4px_16px_-4px_rgba(26,11,18,0.06)]"
                  : "cursor-pointer border-[#F5B7CB]/65 bg-gradient-to-br from-white/95 via-[#FFF9FB]/90 to-[#FFF0F5]/85 shadow-[0_18px_40px_-18px_rgba(26,11,18,0.12)] hover:border-[#D80A52]/35"
              }`}
            >
              {/* Card Top: Avatar Left + Name & Meta Right */}
              <div className="flex items-center gap-4 sm:gap-5">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-white bg-[#FFF0F5] shadow-[0_8px_20px_-6px_rgba(216,10,82,0.28)] ring-2 ring-[#F5B7CB]/50 sm:h-16 sm:w-16">
                  <Image
                    src={item.avatar}
                    alt={item.name}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>

                <div className="min-w-0 flex-1 text-left sm:text-center">
                  <h3 className="font-display truncate text-lg font-extrabold tracking-tight text-[#1A0B12] sm:text-[22px]">
                    {item.name}
                  </h3>
                  <p className="truncate text-[11px] font-semibold text-[#5C4D54] sm:text-xs">
                    {item.role}
                  </p>
                  <p className="truncate text-[11px] text-[#8E7E85]">
                    {item.since}
                  </p>
                </div>
              </div>

              {/* Card Quote with Stylized // Quote Marks */}
              <div className="relative mt-4 sm:mt-5">
                <p className="text-[12.5px] leading-relaxed font-medium text-[#2A1720] sm:text-[13.5px]">
                  <span
                    aria-hidden="true"
                    className="font-display mr-1.5 inline-block text-sm font-black tracking-tighter text-[#D80A52] italic"
                  >
                    {"//"}
                  </span>
                  {item.quote}
                  <span
                    aria-hidden="true"
                    className="font-display ml-1.5 inline-block text-sm font-black tracking-tighter text-[#D80A52] italic"
                  >
                    {"//"}
                  </span>
                </p>
              </div>

              {/* Card Bottom: Yellow Review Stars + Real Rating (Left) & FOCUS Tag (Right) */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#F5B7CB]/35 pt-3">
                <div
                  className="flex items-center gap-1.5"
                  aria-label={`Rated ${ratingValue.toFixed(1)} out of 5`}
                >
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="h-3.5 w-3.5 fill-amber-400 text-amber-400 drop-shadow-[0_1px_1px_rgba(245,158,11,0.25)]"
                      />
                    ))}
                  </div>
                  <span className="font-display text-xs font-extrabold text-[#1A0B12]">
                    {ratingValue.toFixed(1)}
                  </span>
                </div>

                <p className="text-[10.5px] font-semibold tracking-wide text-[#8E7E85] sm:text-[11px]">
                  FOCUS:{" "}
                  <span className="font-bold text-[#C2004F]">{item.focus}</span>
                </p>
              </div>
            </motion.article>
          );
        })}
      </motion.div>

      {/* Bottom Controls: Prev Button — Slim Progress Bar — Next Button */}
      <div className="mx-auto mt-4 flex max-w-[1440px] items-center justify-between px-6 sm:mt-6 sm:px-10 lg:px-14">
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous testimonial"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F5B7CB]/80 bg-white/95 text-[#C2004F] shadow-xs transition-all duration-200 hover:-translate-x-0.5 hover:border-[#D80A52] hover:bg-[#FFF0F5] active:scale-95"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>

        {/* Center Slim Progress Track */}
        <div className="flex flex-col items-center gap-2">
          <div className="relative h-[3px] w-36 overflow-hidden rounded-full bg-[#F5B7CB]/45 sm:w-52">
            <motion.div
              animate={{ width: `${progressPercent}%` }}
              transition={{ type: "spring", stiffness: 260, damping: 28 }}
              className="h-full rounded-full bg-gradient-to-r from-[#D80A52] to-[#FF6B4A]"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next testimonial"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-[#D80A52] to-[#C2004F] text-white shadow-[0_10px_24px_-8px_rgba(216,10,82,0.55)] transition-all duration-200 hover:translate-x-0.5 hover:brightness-110 active:scale-95"
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}

export { TestimonialsArc as TestimonialsMarquee };