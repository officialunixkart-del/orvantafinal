"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Code2,
  CornerDownLeft,
  Film,
  Gauge,
  Lock,
  MessageCircle,
  Palette,
  Search,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Workflow,
  X,
  Zap,
} from "lucide-react";
import type { Locale } from "@/lib/i18n";
import type {
  PublicProduct,
  PublicSample,
  PublicService,
} from "@/lib/public-data";

interface SearchResultItem {
  id: string;
  category: "Service" | "Product" | "Case Study";
  title: string;
  subtitle: string;
  price?: string | null;
  href: string;
  icon: React.ReactNode;
}

interface UiGridCard {
  id: string;
  tag: string;
  title: string;
  metric: string;
  sublabel: string;
  variant: "light" | "dark" | "crimson" | "blush";
  href: string;
  icon: React.ReactNode;
  visualType: "bars" | "progress" | "chat" | "nodes" | "dots" | "pulse";
}

const TYPING_PROMPTS: Record<Locale, string[]> = {
  en: [
    "Next.js SaaS & Web Apps...",
    "WhatsApp AI Automation Bot...",
    "iOS & Android Mobile Apps...",
    "Digital Store & Source Code...",
    "4K Motion Reels & Branding...",
  ],
  hi: [
    "Next.js Website aur SaaS...",
    "WhatsApp AI Automation Bot...",
    "Mobile App Development...",
    "Digital Products & Source Code...",
    "4K Motion Reels & Branding...",
  ],
};

const HERO_UI_CARDS: UiGridCard[] = [
  {
    id: "ui-1",
    tag: "WEB SPEED",
    title: "Next.js 16 Core",
    metric: "99/100",
    sublabel: "PageSpeed Score",
    variant: "light",
    href: "/services/web-development",
    icon: <Gauge className="h-3.5 w-3.5 text-[#D80A52]" />,
    visualType: "progress",
  },
  {
    id: "ui-2",
    tag: "SAAS BUILD",
    title: "Full-Stack App",
    metric: "0.4s",
    sublabel: "Edge Response",
    variant: "dark",
    href: "/portfolio",
    icon: <Code2 className="h-3.5 w-3.5 text-[#FF6B4A]" />,
    visualType: "dots",
  },
  {
    id: "ui-3",
    tag: "GROWTH",
    title: "Conversion Lift",
    metric: "+180%",
    sublabel: "Client Revenue",
    variant: "crimson",
    href: "/portfolio",
    icon: <TrendingUpIcon className="h-3.5 w-3.5 text-white" />,
    visualType: "bars",
  },
  {
    id: "ui-4",
    tag: "AI AGENT",
    title: "WhatsApp Bot",
    metric: "24/7",
    sublabel: "Auto Lead Booking",
    variant: "blush",
    href: "/services/ai-automation",
    icon: <Bot className="h-3.5 w-3.5 text-[#C2004F]" />,
    visualType: "chat",
  },
  {
    id: "ui-5",
    tag: "E-COMMERCE",
    title: "Instant Checkout",
    metric: "₹2,499",
    sublabel: "UPI & Stripe Ready",
    variant: "light",
    href: "/store",
    icon: <ShoppingBag className="h-3.5 w-3.5 text-[#D80A52]" />,
    visualType: "progress",
  },
  {
    id: "ui-6",
    tag: "MOBILE APP",
    title: "iOS & Android",
    metric: "60 FPS",
    sublabel: "React Native UI",
    variant: "dark",
    href: "/services/app-development",
    icon: <Smartphone className="h-3.5 w-3.5 text-[#FF9EC2]" />,
    visualType: "pulse",
  },
  {
    id: "ui-7",
    tag: "WORKFLOW",
    title: "n8n Pipeline",
    metric: "80% Saved",
    sublabel: "Zero Manual Ops",
    variant: "light",
    href: "/services/ai-automation",
    icon: <Workflow className="h-3.5 w-3.5 text-[#D80A52]" />,
    visualType: "nodes",
  },
  {
    id: "ui-8",
    tag: "RELIABILITY",
    title: "Cloud Uptime",
    metric: "99.9%",
    sublabel: "Active SLA Monitor",
    variant: "crimson",
    href: "/services",
    icon: <Zap className="h-3.5 w-3.5 text-white" />,
    visualType: "pulse",
  },
  {
    id: "ui-9",
    tag: "SEO RANK",
    title: "Organic Traffic",
    metric: "#1 Spot",
    sublabel: "Schema & SSR Ready",
    variant: "light",
    href: "/services/web-development",
    icon: <Search className="h-3.5 w-3.5 text-[#D80A52]" />,
    visualType: "bars",
  },
  {
    id: "ui-10",
    tag: "STUDIO EDIT",
    title: "4K Motion Reels",
    metric: "3.2x",
    sublabel: "Avg Watch Retention",
    variant: "dark",
    href: "/services/video-editing",
    icon: <Film className="h-3.5 w-3.5 text-[#FF6B4A]" />,
    visualType: "bars",
  },
  {
    id: "ui-11",
    tag: "SECURITY",
    title: "Supabase RLS",
    metric: "256-Bit",
    sublabel: "SSL & Row Policies",
    variant: "blush",
    href: "/about",
    icon: <Lock className="h-3.5 w-3.5 text-[#C2004F]" />,
    visualType: "nodes",
  },
  {
    id: "ui-12",
    tag: "DESIGN KIT",
    title: "Brand System",
    metric: "Figma",
    sublabel: "Custom UI Tokens",
    variant: "light",
    href: "/portfolio",
    icon: <Palette className="h-3.5 w-3.5 text-[#D80A52]" />,
    visualType: "dots",
  },
];

function TrendingUpIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
      {...props}
    >
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  );
}

const CARD_VARIANT_STYLES: Record<UiGridCard["variant"], string> = {
  light:
    "border-[#1A0B12]/8 bg-white/95 text-[#1A0B12] shadow-[0_16px_36px_-16px_rgba(26,11,18,0.16)]",
  blush:
    "border-[#F5B7CB] bg-gradient-to-br from-[#FFF5F8] to-[#FFE4EE] text-[#1A0B12] shadow-[0_16px_36px_-16px_rgba(216,10,82,0.18)]",
  dark:
    "border-white/10 bg-gradient-to-br from-[#1F1218] to-[#0D070A] text-white shadow-[0_18px_40px_-14px_rgba(0,0,0,0.45)]",
  crimson:
    "border-white/20 bg-gradient-to-br from-[#D80A52] via-[#C2004F] to-[#8A0030] text-white shadow-[0_18px_40px_-14px_rgba(216,10,82,0.45)]",
};

function MiniCardVisual({
  type,
  variant,
}: {
  type: UiGridCard["visualType"];
  variant: UiGridCard["variant"];
}) {
  const isDark = variant === "dark" || variant === "crimson";

  if (type === "bars") {
    return (
      <div className="mt-2 flex h-5 items-end gap-1">
        {[40, 65, 50, 85, 100].map((h, i) => (
          <span
            key={i}
            style={{ height: `${h}%` }}
            className={`w-1.5 rounded-full ${
              isDark ? "bg-white/75" : "bg-[#D80A52]/80"
            }`}
          />
        ))}
      </div>
    );
  }

  if (type === "progress") {
    return (
      <div
        className={`mt-2.5 h-1.5 w-full overflow-hidden rounded-full ${
          isDark ? "bg-white/20" : "bg-[#F5B7CB]/45"
        }`}
      >
        <div
          className={`h-full w-[88%] rounded-full ${
            isDark ? "bg-white" : "bg-gradient-to-r from-[#D80A52] to-[#FF6B4A]"
          }`}
        />
      </div>
    );
  }

  if (type === "chat") {
    return (
      <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-0.5 text-[9px] font-bold text-[#1A0B12] shadow-2xs">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
        <span>Booked Call ✓</span>
      </div>
    );
  }

  if (type === "nodes") {
    return (
      <div className="mt-2.5 flex items-center gap-1">
        <span
          className={`h-2 w-2 rounded-full ${
            isDark ? "bg-[#FF8FB8]" : "bg-[#D80A52]"
          }`}
        />
        <span
          className={`h-0.5 flex-1 ${
            isDark ? "bg-white/25" : "bg-[#D80A52]/30"
          }`}
        />
        <span
          className={`h-2 w-2 rounded-full ${
            isDark ? "bg-white" : "bg-[#FF5E3A]"
          }`}
        />
        <span
          className={`h-0.5 flex-1 ${
            isDark ? "bg-white/25" : "bg-[#D80A52]/30"
          }`}
        />
        <span className="h-2 w-2 rounded-full bg-emerald-400" />
      </div>
    );
  }

  if (type === "pulse") {
    return (
      <div className="mt-2 flex items-center gap-1.5 text-[10px] font-semibold opacity-85">
        <span className="h-2 w-2 rounded-full bg-emerald-400" />
        <span>Live &amp; Synced</span>
      </div>
    );
  }

  return (
    <div className="mt-2.5 flex items-center gap-1.5">
      <span className="h-2.5 w-2.5 rounded-full bg-[#D80A52]" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#FF6B4A]" />
      <span
        className={`h-2.5 w-2.5 rounded-full ${
          isDark ? "bg-white/80" : "bg-[#1A0B12]"
        }`}
      />
    </div>
  );
}

const headingContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const headingLineVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export function HeroBanner(props: {
  services?: PublicService[];
  products?: PublicProduct[];
  samples?: PublicSample[];
  locale?: Locale;
}) {
  const locale = props.locale ?? "en";
  const services = props.services ?? [];
  const products = props.products ?? [];
  const samples = props.samples ?? [];

  const router = useRouter();
  const sectionRef = useRef<HTMLElement>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  // Real-time typewriter state for placeholder
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const gridParallaxY = useTransform(scrollYProgress, [0, 1], [0, -75]);

  // Real-time typing effect inside search input (pauses cleanly when user types)
  const prompts = TYPING_PROMPTS[locale] ?? TYPING_PROMPTS.en;
  const activePhrase = prompts[phraseIndex % prompts.length];
  const typedPreview = activePhrase.slice(0, charIndex);

  useEffect(() => {
    if (query.length > 0) return;

    let delay = 58;
    if (!isDeleting && charIndex === activePhrase.length) {
      delay = 1550; // pause on full phrase
    } else if (isDeleting && charIndex > 0) {
      delay = 28; // faster erase
    } else if (isDeleting && charIndex === 0) {
      delay = 320; // pause before next phrase
    }

    const timer = setTimeout(() => {
      if (!isDeleting && charIndex < activePhrase.length) {
        setCharIndex((c) => c + 1);
      } else if (!isDeleting && charIndex === activePhrase.length) {
        setIsDeleting(true);
      } else if (isDeleting && charIndex > 0) {
        setCharIndex((c) => c - 1);
      } else {
        setIsDeleting(false);
        setPhraseIndex((p) => (p + 1) % prompts.length);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [query, charIndex, isDeleting, activePhrase, prompts.length]);

  // Click outside & global Cmd/Ctrl+K shortcut
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
        setIsOpen(true);
      }
      if (e.key === "Escape") {
        setIsOpen(false);
        inputRef.current?.blur();
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Live unified searchable dataset (Services + Products + Samples)
  const allSearchItems: SearchResultItem[] = useMemo(() => {
    const items: SearchResultItem[] = [];

    services.forEach((s) => {
      items.push({
        id: `service-${s.id}`,
        category: "Service",
        title: s.title,
        subtitle: s.short_desc,
        price:
          s.starting_price !== null
            ? `From ₹${s.starting_price.toLocaleString("en-IN")}`
            : "Custom Quote",
        href: `/services/${s.slug}`,
        icon: <Sparkles className="h-4 w-4 text-[#C2004F]" />,
      });
    });

    products.forEach((p) => {
      items.push({
        id: `product-${p.id}`,
        category: "Product",
        title: p.title,
        subtitle: p.short_desc,
        price: p.is_free
          ? "Free"
          : `₹${(p.sale_price ?? p.price).toLocaleString("en-IN")}`,
        href: `/store/${p.slug}`,
        icon: <ShoppingBag className="h-4 w-4 text-[#D80A52]" />,
      });
    });

    samples.forEach((sm) => {
      items.push({
        id: `sample-${sm.id}`,
        category: "Case Study",
        title: sm.title,
        subtitle: sm.description || "Portfolio Project",
        href: `/portfolio/${sm.slug}`,
        icon: <Code2 className="h-4 w-4 text-[#FF5E3A]" />,
      });
    });

    return items;
  }, [services, products, samples]);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return allSearchItems
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [query, allSearchItems]);

  const popularKeywords = [
    "Web Development",
    "Mobile Apps",
    "AI Automation",
    "Next.js SaaS",
    "E-Commerce",
  ];

  function handleInputKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (searchResults.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIsOpen(true);
      setActiveIndex((prev) => (prev + 1) % searchResults.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIsOpen(true);
      setActiveIndex(
        (prev) => (prev - 1 + searchResults.length) % searchResults.length
      );
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = searchResults[activeIndex] ?? searchResults[0];
      if (target) {
        setIsOpen(false);
        router.push(target.href);
      }
    }
  }

  return (
    <section
      ref={sectionRef}
      className="relative overflow-x-clip px-4 pt-3 pb-6 sm:px-8 sm:pt-5 sm:pb-10 lg:px-12 lg:py-12"
    >
      <div className="relative mx-auto w-full max-w-[1440px]">
        <div className="grid items-center gap-6 lg:grid-cols-12">
          {/* ================= LEFT COLUMN ================= */}
          <div className="relative z-20 space-y-4 lg:col-span-6">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center rounded-full border border-[#F5B7CB] bg-[#FFF0F5] px-4 py-1.5 text-[11px] font-bold tracking-widest uppercase text-[#C2004F]"
            >
              WEBSITES • MOBILE APPS • DIGITAL PLATFORMS
            </motion.span>

            {/* Original Heading */}
            <motion.h1
              variants={headingContainerVariants}
              initial="hidden"
              animate="visible"
              className="font-display text-4xl leading-[1.08] font-extrabold tracking-tight text-[#1A0B12] sm:text-5xl xl:text-[56px]"
            >
              <motion.span variants={headingLineVariants} className="block">
                Build Websites &amp;
              </motion.span>
              <motion.span variants={headingLineVariants} className="block">
                Apps.
              </motion.span>
              <motion.span variants={headingLineVariants} className="block">
                Scale Everywhere.
              </motion.span>
              <motion.span
                variants={headingLineVariants}
                className="font-editorial mt-1 block font-semibold text-[#C2004F] italic"
              >
                Grow on autopilot.
              </motion.span>
            </motion.h1>

            {/* ================= PREMIUM GLASSMORPHISM SEARCH BAR ================= */}
            <motion.div
              ref={searchContainerRef}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.35 }}
              className="relative max-w-xl"
            >
              {/* Ambient Glass Glow Halo */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute -inset-1 rounded-[26px] bg-gradient-to-r from-[#D80A52]/25 via-[#FF6B4A]/20 to-[#C2004F]/25 blur-xl transition-opacity duration-500 ${
                  isOpen ? "opacity-95" : "opacity-45 group-hover:opacity-75"
                }`}
              />

              {/* Frosted Crystal Glass Container */}
              <div
                onClick={() => inputRef.current?.focus()}
                className={`group relative flex cursor-text items-center gap-2.5 rounded-[22px] border p-1.5 pl-2.5 backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 sm:gap-3 sm:p-2 sm:pl-3 ${
                  isOpen
                    ? "border-[#D80A52]/55 bg-white/75 shadow-[0_24px_54px_-14px_rgba(216,10,82,0.28),inset_0_1px_1px_rgba(255,255,255,0.95)] ring-4 ring-[#D80A52]/10"
                    : "border-white/80 bg-white/58 shadow-[0_18px_42px_-16px_rgba(216,10,82,0.2),0_4px_16px_-4px_rgba(26,11,18,0.06),inset_0_1px_1px_rgba(255,255,255,0.95)] hover:border-[#F5B7CB] hover:bg-white/70"
                }`}
              >
                {/* Specular Top Sheen Line */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent opacity-90"
                />

                {/* Frosted Rose Icon Well */}
                <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl border border-white/80 bg-gradient-to-br from-[#FFF0F5]/95 via-white/80 to-[#FFE0EC]/90 text-[#D80A52] shadow-[0_6px_14px_-6px_rgba(216,10,82,0.3),inset_0_1px_0_rgba(255,255,255,0.95)]">
                  <Search className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
                </div>

                {/* Input + Real-Time Typewriter Overlay */}
                <div className="relative flex-1 min-w-0">
                  <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    aria-label={
                      locale === "hi"
                        ? "Services, digital products aur case studies search karein"
                        : "Search services, digital products, and case studies"
                    }
                    onChange={(e) => {
                      setQuery(e.target.value);
                      setActiveIndex(0);
                      if (!isOpen) setIsOpen(true);
                    }}
                    onFocus={() => setIsOpen(true)}
                    onKeyDown={handleInputKeyDown}
                    className="relative z-10 w-full bg-transparent py-1.5 text-xs font-semibold text-[#1A0B12] caret-[#D80A52] outline-none sm:text-sm"
                  />

                  {/* Live Real-Time Typing Display */}
                  {!query && (
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 flex items-center text-xs sm:text-sm transition-opacity duration-200 ${
                        isOpen ? "opacity-60" : "opacity-100"
                      }`}
                    >
                      <span className="flex min-w-0 items-center truncate font-medium">
                        <span className="mr-1.5 shrink-0 text-[#8E7E85]">
                          {locale === "hi" ? "Khojein:" : "Try"}
                        </span>
                        <span className="truncate font-semibold text-[#1A0B12]/80">
                          {typedPreview}
                        </span>
                        <motion.span
                          animate={{ opacity: [1, 0, 1] }}
                          transition={{
                            duration: 0.85,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                          className="ml-[2px] inline-block h-[15px] w-[2px] shrink-0 rounded-full bg-gradient-to-b from-[#D80A52] to-[#FF6B4A]"
                        />
                      </span>
                    </div>
                  )}
                </div>

                {/* Right Glass Controls */}
                <div className="flex shrink-0 items-center gap-1.5">
                  {query ? (
                    <>
                      <span className="hidden rounded-full border border-white/70 bg-white/75 px-2.5 py-1 text-[10px] font-bold text-[#C2004F] backdrop-blur-md sm:inline-flex">
                        {searchResults.length}{" "}
                        {searchResults.length === 1 ? "match" : "matches"}
                      </span>
                      <button
                        type="button"
                        aria-label="Clear search"
                        onClick={(e) => {
                          e.stopPropagation();
                          setQuery("");
                          setActiveIndex(0);
                          inputRef.current?.focus();
                        }}
                        className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/80 bg-white/75 text-[#C2004F] shadow-2xs backdrop-blur-md transition-all hover:bg-[#D80A52] hover:text-white"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </>
                  ) : (
                    <>
                      <kbd className="hidden items-center gap-0.5 rounded-xl border border-white/85 bg-white/70 px-2.5 py-1.5 text-[10px] font-bold text-[#6E5B64] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md sm:inline-flex">
                        ⌘K
                      </kbd>
                     <button
                        type="button"
                        aria-label="Open quick search"
                        onClick={(e) => {
                          e.stopPropagation();
                          inputRef.current?.focus();
                          setIsOpen(true);
                        }}
                        className="flex h-8 items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#D80A52] to-[#FF5E3A] px-3 text-[11px] font-bold text-white shadow-[0_8px_18px_-6px_rgba(216,10,82,0.55)] transition-all duration-300 hover:brightness-110 active:scale-95 sm:h-9 sm:px-3.5"
                      >
                        <ArrowRight className="h-4 w-4" />
                        <span className="hidden sm:inline">
                          {locale === "hi" ? "Explore" : "Search"}
                        </span>
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Frosted Glass Live Search Dropdown */}
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.98 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-x-0 top-full z-50 mt-2.5 overflow-hidden rounded-[22px] border border-white/85 bg-white/82 shadow-[0_32px_70px_-16px_rgba(26,11,18,0.28),inset_0_1px_1px_rgba(255,255,255,0.95)] backdrop-blur-2xl backdrop-saturate-150"
                  >
                    <div className="max-h-[360px] overflow-y-auto p-3">
                      {searchResults.length > 0 ? (
                        <div className="space-y-1">
                          <div className="flex items-center justify-between px-2 pb-1">
                            <span className="text-[10px] font-bold tracking-wider uppercase text-[#8E7E85]">
                              Instant Results ({searchResults.length})
                            </span>
                            <span className="hidden items-center gap-1 text-[10px] font-medium text-[#8E7E85] sm:inline-flex">
                              <CornerDownLeft className="h-3 w-3" />
                              Enter to open
                            </span>
                          </div>

                          {searchResults.map((item, idx) => {
                            const isActive = idx === activeIndex;
                            return (
                              <Link
                                key={item.id}
                                href={item.href}
                                onMouseEnter={() => setActiveIndex(idx)}
                                onClick={() => setIsOpen(false)}
                                className={`group/item flex items-center justify-between rounded-2xl border p-2.5 transition-all ${
                                  isActive
                                    ? "border-[#F5B7CB]/80 bg-white/95 shadow-[0_8px_20px_-10px_rgba(216,10,82,0.25)]"
                                    : "border-transparent hover:border-white/80 hover:bg-white/65"
                                }`}
                              >
                                <div className="flex min-w-0 items-center gap-3">
                                  <span
                                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                                      isActive
                                        ? "border-[#F5B7CB] bg-[#FFF0F5]"
                                        : "border-white/80 bg-white/80"
                                    }`}
                                  >
                                    {item.icon}
                                  </span>
                                  <div className="min-w-0">
                                    <div className="flex items-center gap-2">
                                      <span
                                        className={`truncate font-display text-xs font-bold sm:text-sm ${
                                          isActive
                                            ? "text-[#D80A52]"
                                            : "text-[#1A0B12]"
                                        }`}
                                      >
                                        {item.title}
                                      </span>
                                      <span className="shrink-0 rounded-full border border-[#F5B7CB]/60 bg-[#FFF0F5]/90 px-2 py-0.5 text-[9px] font-bold text-[#C2004F]">
                                        {item.category}
                                      </span>
                                    </div>
                                    <p className="truncate text-[11px] text-[#5C4D54]">
                                      {item.subtitle}
                                    </p>
                                  </div>
                                </div>

                                <div className="ml-3 flex shrink-0 items-center gap-2">
                                  {item.price && (
                                    <span className="font-display text-xs font-extrabold text-[#D80A52]">
                                      {item.price}
                                    </span>
                                  )}
                                  <ArrowUpRight
                                    className={`h-3.5 w-3.5 transition-transform ${
                                      isActive
                                        ? "translate-x-0.5 -translate-y-0.5 text-[#D80A52]"
                                        : "text-[#8E7E85]"
                                    }`}
                                  />
                                </div>
                              </Link>
                            );
                          })}
                        </div>
                      ) : query ? (
                        <div className="py-6 text-center">
                          <p className="text-xs font-bold text-[#1A0B12]">
                            No results found for &ldquo;{query}&rdquo;
                          </p>
                          <p className="mt-1 text-[11px] text-[#5C4D54]">
                            Try searching for &ldquo;Web&rdquo;, &ldquo;App&rdquo;,
                            or &ldquo;SaaS&rdquo;
                          </p>
                        </div>
                      ) : (
                        <div className="p-1">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-bold tracking-wider uppercase text-[#8E7E85]">
                              Popular Searches
                            </span>
                            <span className="text-[10px] font-semibold text-[#C2004F]">
                              Live Catalog
                            </span>
                          </div>
                          <div className="mt-2.5 flex flex-wrap gap-1.5">
                            {popularKeywords.map((kw) => (
                              <button
                                key={kw}
                                type="button"
                                onClick={() => {
                                  setQuery(kw);
                                  setActiveIndex(0);
                                  inputRef.current?.focus();
                                }}
                                className="inline-flex items-center gap-1 rounded-full border border-white/90 bg-white/80 px-3 py-1.5 text-[11px] font-semibold text-[#C2004F] shadow-2xs backdrop-blur-md transition-all hover:border-[#D80A52] hover:bg-[#D80A52] hover:text-white"
                              >
                                <span>{kw}</span>
                                <ArrowUpRight className="h-3 w-3" />
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Subtle Frosted Footer Bar */}
                    <div className="flex items-center justify-between border-t border-white/70 bg-white/55 px-4 py-2 text-[10px] font-medium text-[#8E7E85]">
                      <span>Services • Store • Portfolio</span>
                      <span className="hidden sm:inline">
                        ↑↓ navigate • esc close
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.42 }}
              className="max-w-xl text-base leading-relaxed text-[#5C4D54] sm:text-lg"
            >
              {locale === "hi"
                ? "ORVANTA fast, modern aur high-converting websites, mobile apps aur intelligent AI automation systems banata hai — saath hi ready-to-use digital products bhi."
                : "ORVANTA builds fast, modern, and high-converting websites, mobile apps, and intelligent AI automation systems for businesses worldwide."}
            </motion.p>

            {/* Primary Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.5 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <a
                href="https://wa.me/918678018600?text=Hi%20Orvanta%2C%20I%20would%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#D80A52] px-5 py-2.5 text-xs font-semibold text-white shadow-[0_10px_24px_-8px_rgba(216,10,82,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#8A0030] hover:shadow-[0_16px_30px_-8px_rgba(216,10,82,0.65)] sm:text-sm"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>
                  {locale === "hi"
                    ? "WhatsApp par Connect Karein"
                    : "Connect on WhatsApp"}
                </span>
              </a>
              <Link
                href="/store"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D80A52]/45 bg-white/90 px-5 py-2.5 text-xs font-semibold text-[#C2004F] backdrop-blur-xs transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#FFF0F5] hover:shadow-sm sm:text-sm"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                <span>
                  {locale === "hi" ? "Digital Products" : "Digital Products"}
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </motion.div>

            {/* Rating Row with Real Human Portraits */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.56 }}
              className="flex items-center gap-3.5 pt-1"
            >
              <div className="flex -space-x-2.5">
                {[
                  "/images/avatars/avatar-1.jpg",
                  "/images/avatars/avatar-2.jpg",
                  "/images/avatars/avatar-3.jpg",
                  "/images/avatars/avatar-4.jpg",
                ].map((src, idx) => (
                  <Image
                    key={src}
                    src={src}
                    alt={`Orvanta happy client ${idx + 1}`}
                    width={36}
                    height={36}
                    className="h-9 w-9 rounded-full border-2 border-white object-cover shadow-xs"
                  />
                ))}
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span className="tracking-tight text-amber-400">★★★★★</span>
                <span className="font-display font-bold text-[#1A0B12]">
                  4.9/5.0
                </span>
              </div>
            </motion.div>

            {/* Feature Chips */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.62 }}
              className="grid gap-3 pt-1 sm:grid-cols-2"
            >
              <div className="flex items-center gap-3 rounded-2xl border border-[#1A0B12]/8 bg-white/95 px-3.5 py-2.5 shadow-2xs backdrop-blur-xs">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#FFF0F5] text-[#D80A52]">
                  <Gauge className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-display text-xs font-bold text-[#1A0B12]">
                    99.9% Uptime SLA
                  </h3>
                  <p className="text-[11px] text-[#5C4D54]">
                    Ultra-Fast 0.6s CDN Speed
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-[#1A0B12]/8 bg-white/95 px-3.5 py-2.5 shadow-2xs backdrop-blur-xs">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#FFF0F5] text-[#D80A52]">
                  <ShieldCheck className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-display text-xs font-bold text-[#1A0B12]">
                    Bank-Grade Security
                  </h3>
                  <p className="text-[11px] text-[#5C4D54]">
                    256-bit SSL • ISO Verified
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="hidden lg:col-span-6 lg:block" />
        </div>
      </div>

      {/* Edge-to-Edge Background Grid */}
      <div
        style={{
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 18%, #000 38%, #000 84%, transparent 100%)",
          maskImage:
            "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 18%, #000 38%, #000 84%, transparent 100%)",
        }}
        className="relative -mx-4 mt-4 h-[290px] w-[calc(100%+2rem)] sm:-mx-8 sm:h-[360px] sm:w-[calc(100%+4rem)] lg:pointer-events-auto lg:absolute lg:inset-y-0 lg:right-0 lg:mx-0 lg:mt-0 lg:h-full lg:w-[62%]"
      >
        <div
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, #000 18%, #000 82%, transparent 100%)",
            maskImage:
              "linear-gradient(to bottom, transparent 0%, #000 18%, #000 82%, transparent 100%)",
          }}
          className="h-full w-full"
        >
          <motion.div
            style={{ y: gridParallaxY }}
            className="flex h-full w-full items-center justify-center will-change-transform"
          >
            <div className="grid w-[108%] -rotate-[17deg] grid-cols-2 gap-3 sm:gap-4 lg:w-[110%] lg:grid-cols-3">
              {HERO_UI_CARDS.map((card, idx) => {
                const mobileHideClass =
                  idx >= 6 ? "hidden lg:block" : "block";
                const isDark =
                  card.variant === "dark" || card.variant === "crimson";

                return (
                  <motion.div
                    key={card.id}
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.35 + idx * 0.04,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={mobileHideClass}
                  >
                    <motion.div
                      animate={{ y: [-6, 6, -6] }}
                      transition={{
                        duration: 4.2 + (idx % 3) * 0.6,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: (idx % 4) * 0.35,
                      }}
                      className="will-change-transform"
                    >
                      <Link
                        href={card.href}
                        className={`group flex flex-col justify-between rounded-[20px] border p-3.5 transition-transform duration-300 hover:scale-[1.04] sm:rounded-[24px] sm:p-4 ${
                          CARD_VARIANT_STYLES[card.variant]
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`text-[9px] font-bold tracking-wider uppercase ${
                              isDark ? "text-white/70" : "text-[#C2004F]"
                            }`}
                          >
                            {card.tag}
                          </span>
                          <span
                            className={`flex h-6 w-6 items-center justify-center rounded-lg ${
                              isDark ? "bg-white/15" : "bg-[#FFF0F5]"
                            }`}
                          >
                            {card.icon}
                          </span>
                        </div>

                        <div className="mt-2.5">
                          <p className="font-display text-lg font-extrabold tracking-tight sm:text-xl">
                            {card.metric}
                          </p>
                          <p className="mt-0.5 truncate text-[11px] font-bold sm:text-xs">
                            {card.title}
                          </p>
                          <p
                            className={`truncate text-[10px] ${
                              isDark ? "text-white/65" : "text-[#5C4D54]"
                            }`}
                          >
                            {card.sublabel}
                          </p>
                        </div>

                        <MiniCardVisual
                          type={card.visualType}
                          variant={card.variant}
                        />
                      </Link>
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}