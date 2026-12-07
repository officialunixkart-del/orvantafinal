"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Code2,
  Film,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { ScrollTypewriter } from "@/components/ui/scroll-typewriter";
import type { Locale } from "@/lib/i18n";
import type { PublicProduct } from "@/lib/public-data";

const FALLBACK_PRODUCTS: PublicProduct[] = [
  {
    id: "prod-1",
    type: "source_code",
    title: "Next.js + Supabase SaaS Starter",
    slug: "",
    cover_url: null,
    short_desc:
      "Production-ready Next.js 16 + Supabase RLS + Admin CRUD codebase.",
    long_desc: "",
    includes: [],
    price: 2999,
    sale_price: 1499,
    is_free: false,
    button_label: "Get Source Code",
    preview_url: null,
    tags: ["Next.js", "Supabase"],
    is_featured: true,
  },
  {
    id: "prod-2",
    type: "course",
    title: "AI Automation Agency Blueprint",
    slug: "",
    cover_url: null,
    short_desc: "Build and sell n8n, Make, and WhatsApp AI agent systems.",
    long_desc: "",
    includes: [],
    price: 3999,
    sale_price: 1999,
    is_free: false,
    button_label: "Enroll Now",
    preview_url: null,
    tags: ["n8n", "AI Agents"],
    is_featured: false,
  },
  {
    id: "prod-3",
    type: "ebook",
    title: "High-Converting UI & Freelance Playbook",
    slug: "",
    cover_url: null,
    short_desc: "Client pitching, pricing, and landing page conversion templates.",
    long_desc: "",
    includes: [],
    price: 799,
    sale_price: 399,
    is_free: false,
    button_label: "Buy E-book",
    preview_url: null,
    tags: ["UI/UX", "Playbook"],
    is_featured: false,
  },
  {
    id: "prod-4",
    type: "video",
    title: "Motion Reels & Editing Assets Pack",
    slug: "",
    cover_url: null,
    short_desc: "50+ SFX, transitions, and LUTs for high-retention edits.",
    long_desc: "",
    includes: [],
    price: 999,
    sale_price: 499,
    is_free: false,
    button_label: "Get Access",
    preview_url: null,
    tags: ["Video", "Reels"],
    is_featured: false,
  },
];

const TYPE_LABELS: Record<string, string> = {
  all: "All",
  source_code: "Source Code",
  course: "Courses",
  ebook: "E-books",
  video: "Video Packs",
};

function getTypeIcon(type: PublicProduct["type"]) {
  if (type === "source_code") return <Code2 className="h-4 w-4" />;
  if (type === "ebook") return <BookOpen className="h-4 w-4" />;
  if (type === "video") return <Film className="h-4 w-4" />;
  return <Sparkles className="h-4 w-4" />;
}

function StoreCard({
  product,
  index,
}: {
  product: PublicProduct;
  index: number;
}) {
  const href = product.slug
    ? `/store/${encodeURIComponent(product.slug)}`
    : "/store";

  const displayPrice = product.is_free
    ? "Free"
    : `₹${(product.sale_price ?? product.price).toLocaleString("en-IN")}`;

  const hasDiscount =
    !product.is_free &&
    product.sale_price !== null &&
    product.sale_price < product.price;

  const discountPct =
    hasDiscount && product.price > 0 && product.sale_price !== null
      ? Math.round(((product.price - product.sale_price) / product.price) * 100)
      : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.4,
        delay: index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="h-full"
    >
      <Link
        href={href}
        className={`group relative flex h-full cursor-pointer flex-col justify-between overflow-hidden rounded-2xl bg-white transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_26px_60px_-18px_rgba(216,10,82,0.24)] active:scale-[0.98] sm:rounded-[24px] ${
          product.is_featured
            ? "featured-gradient-border shadow-[0_14px_34px_-14px_rgba(216,10,82,0.2)]"
            : "border border-[#1A0B12]/8 shadow-[0_12px_30px_-14px_rgba(26,11,18,0.1)]"
        }`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-tr from-transparent via-white/25 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        <div className="relative overflow-hidden">
          {product.cover_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={product.cover_url}
              alt={product.title}
              loading="lazy"
              className="h-28 w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-40"
            />
          ) : (
            <div className="flex h-28 items-center justify-center bg-gradient-to-br from-[#FFF0F5] via-[#FFF8FA] to-[#FFE2D6] text-[#C2004F] sm:h-40">
              <div className="flex items-center gap-1.5 rounded-full border border-[#F5B7CB]/70 bg-white px-3 py-1 text-[10px] font-bold shadow-sm transition-transform duration-300 group-hover:scale-105 sm:gap-2 sm:px-3.5 sm:py-1.5 sm:text-xs">
                {getTypeIcon(product.type)}
                <span className="uppercase">
                  {product.type.replace("_", " ")}
                </span>
              </div>
            </div>
          )}

          {product.is_featured && (
            <span className="absolute top-2 left-2 z-20 rounded-full bg-[#1A0B12] px-2 py-0.5 text-[9px] font-bold text-white shadow-xs sm:top-2.5 sm:left-2.5 sm:px-2.5 sm:text-[10px]">
              Featured
            </span>
          )}

          {discountPct > 0 && (
            <span className="absolute top-2 right-2 z-20 rounded-full bg-[#D80A52] px-2 py-0.5 text-[9px] font-extrabold text-white shadow-xs sm:top-2.5 sm:right-2.5 sm:px-2.5 sm:text-[10px]">
              {discountPct}% OFF
            </span>
          )}
        </div>

        <div className="relative z-10 flex flex-1 flex-col justify-between p-3 sm:p-5">
          <div>
            <h3 className="line-clamp-2 font-display text-xs font-bold text-[#1A0B12] transition-colors group-hover:text-[#D80A52] sm:text-base">
              {product.title}
            </h3>
            <p className="mt-1 line-clamp-2 text-[10px] leading-relaxed text-[#5C4D54] sm:mt-1.5 sm:text-xs">
              {product.short_desc}
            </p>

            {product.tags && product.tags.length > 0 && (
              <div className="mt-2.5 flex flex-wrap gap-1 sm:mt-3">
                {product.tags.slice(0, 2).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-[#FFF5F8] px-1.5 py-0.5 text-[9px] font-semibold text-[#C2004F] sm:px-2 sm:text-[10px]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="mt-3 flex items-center justify-between border-t border-[#1A0B12]/6 pt-2.5 sm:mt-4 sm:pt-3">
            <div className="flex items-baseline gap-1 sm:gap-1.5">
              <span className="font-display text-xs font-extrabold text-[#D80A52] sm:text-base">
                {displayPrice}
              </span>
              {hasDiscount && (
                <span className="text-[9px] text-[#1A0B12]/40 line-through sm:text-xs">
                  ₹{product.price.toLocaleString("en-IN")}
                </span>
              )}
            </div>

            <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF0F5] px-2 py-0.5 text-[10px] font-bold text-[#C2004F] transition-colors group-hover:bg-[#D80A52] group-hover:text-white sm:px-2.5 sm:py-1 sm:text-[11px]">
              <span>Get</span>
              <ArrowRight className="h-2.5 w-2.5 transition-transform group-hover:translate-x-0.5 sm:h-3 sm:w-3" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export function StoreShowcase(props: {
  products: PublicProduct[];
  locale?: Locale;
}) {
  void props.locale;
  const sourceList =
    props.products.length > 0 ? props.products : FALLBACK_PRODUCTS;
  const [activeType, setActiveType] = useState<string>("all");

  const availableTypes = useMemo(() => {
    const types = Array.from(new Set(sourceList.map((p) => p.type)));
    return ["all", ...types];
  }, [sourceList]);

  const visibleProducts = useMemo(() => {
    const filtered =
      activeType === "all"
        ? sourceList
        : sourceList.filter((p) => p.type === activeType);
    return filtered.slice(0, 4);
  }, [sourceList, activeType]);

  const gridClass =
    visibleProducts.length === 1
      ? "mx-auto max-w-xs grid-cols-1"
      : visibleProducts.length === 2
        ? "mx-auto max-w-2xl grid-cols-2"
        : visibleProducts.length === 3
          ? "mx-auto max-w-5xl grid-cols-2 lg:grid-cols-3"
          : "grid-cols-2 lg:grid-cols-4";

  return (
    <section
      id="digital-products"
      className="overflow-x-clip bg-[#FFF8FA] px-4 py-8 sm:px-8 sm:py-11 lg:px-12"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F5B7CB] bg-[#FFF0F5] px-4 py-1 text-[11px] font-bold tracking-widest uppercase text-[#C2004F]">
            <ShoppingBag className="h-3.5 w-3.5" />
            DIGITAL PRODUCTS STORE
          </span>

          <h2 className="mt-2.5 font-display text-3xl font-extrabold tracking-tight text-[#1A0B12] sm:text-5xl">
            <ScrollTypewriter
              lead="Courses, E-books &"
              accent="Source Code."
              accentClassName="font-editorial font-semibold text-[#D80A52] italic"
            />
          </h2>

          <p className="mt-2 text-sm leading-relaxed text-[#5C4D54] sm:text-base">
            Instant-access starter kits, courses, e-books, and editing packs
            built by the Orvanta team.
          </p>
        </div>

        {/* Dynamic Category Filter Tabs */}
        {availableTypes.length > 2 && (
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            {availableTypes.map((typeKey) => {
              const isActive = activeType === typeKey;
              return (
                <button
                  key={typeKey}
                  type="button"
                  onClick={() => setActiveType(typeKey)}
                  className={`relative rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                    isActive
                      ? "text-white"
                      : "border border-[#F5B7CB] bg-white text-[#C2004F] hover:bg-[#FFF0F5]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="store-filter-pill"
                      transition={{
                        type: "spring",
                        stiffness: 360,
                        damping: 28,
                      }}
                      className="absolute inset-0 rounded-full bg-[#D80A52] shadow-xs"
                    />
                  )}
                  <span className="relative z-10">
                    {TYPE_LABELS[typeKey] ?? typeKey.replace("_", " ")}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Cards Grid */}
        <div className={`mt-6 grid gap-3.5 sm:gap-6 ${gridClass}`}>
          {visibleProducts.map((product, idx) => (
            <StoreCard key={product.id} product={product} index={idx} />
          ))}
        </div>

        <div className="mt-6 flex justify-center">
          <Link
            href="/store"
            className="inline-flex items-center gap-2 rounded-full border border-[#D80A52]/40 bg-white px-7 py-2.5 text-sm font-semibold text-[#C2004F] shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#D80A52] hover:text-white hover:shadow-md"
          >
            <span>See All Digital Products</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}