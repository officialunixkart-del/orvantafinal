"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Code2,
  Film,
  GraduationCap,
  Search,
  Sparkles,
  Tag,
  X,
} from "lucide-react";
import type { PublicProduct } from "@/lib/public-data";
import type { Locale } from "@/lib/i18n";

const PRODUCT_TYPES = [
  { key: "all", label: "All" },
  { key: "course", label: "Courses" },
  { key: "ebook", label: "E-books" },
  { key: "video", label: "Video Packs" },
  { key: "source_code", label: "Source Code" },
] as const;

function ProductTypeIcon({
  type,
  className = "h-5 w-5",
}: {
  type: PublicProduct["type"];
  className?: string;
}) {
  switch (type) {
    case "course":
      return <GraduationCap className={className} />;
    case "ebook":
      return <BookOpen className={className} />;
    case "video":
      return <Film className={className} />;
    case "source_code":
      return <Code2 className={className} />;
    default:
      return <Sparkles className={className} />;
  }
}

export function StoreGrid({
  products,
  locale,
}: {
  products: PublicProduct[];
  locale: Locale;
}) {
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [search, setSearch] = useState("");

  const countsByType = useMemo(() => {
    const map: Record<string, number> = { all: products.length };
    for (const p of products) {
      map[p.type] = (map[p.type] ?? 0) + 1;
    }
    return map;
  }, [products]);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return products.filter((p) => {
      if (typeFilter !== "all" && p.type !== typeFilter) return false;
      if (!q) return true;
      const tagsMatch = (p.tags ?? []).some((tag) =>
        tag.toLowerCase().includes(q)
      );
      return (
        p.title.toLowerCase().includes(q) ||
        p.short_desc.toLowerCase().includes(q) ||
        tagsMatch
      );
    });
  }, [products, typeFilter, search]);

  const gridColsClass =
    filtered.length === 1
      ? "grid-cols-1 max-w-xl"
      : filtered.length === 2
        ? "grid-cols-1 sm:grid-cols-2"
        : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <div className="space-y-8">
      {/* Filter & Search Toolbar */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#F2D5DF] bg-[#FFFAFB] p-3 sm:p-4 lg:flex-row lg:items-center">
        <div className="flex flex-wrap gap-2">
          {PRODUCT_TYPES.map((t) => {
            const count = countsByType[t.key] ?? 0;
            const isActive = typeFilter === t.key;
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => setTypeFilter(t.key)}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-all ${
                  isActive
                    ? "bg-gradient-to-r from-[#D80A52] to-[#A8003C] text-white shadow-xs"
                    : "border border-[#F2D5DF] bg-white text-[#4E3E45] hover:border-[#C2004F]/40 hover:bg-[#FFF5F8] hover:text-[#C2004F]"
                }`}
              >
                <span>{t.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-[#FFF5F8] text-[#C2004F]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#9A8C92]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={locale === "hi" ? "Store search..." : "Search store..."}
            className="w-full rounded-full border border-[#E7DCE1] bg-white py-2.5 pr-9 pl-10 text-sm text-[#1A0B12] outline-none transition-colors placeholder:text-[#9A8C92] focus:border-[#C2004F]"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Clear search"
              className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-[#6E5C64] hover:bg-[#FFF5F8] hover:text-[#C2004F]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Empty States */}
      {products.length === 0 ? (
        <div className="rounded-[24px] border border-[#F2D5DF] bg-[#FFFAFB] p-10 text-center">
          <p className="font-display text-lg font-bold text-[#1A0B12]">
            {locale === "hi"
              ? "Abhi koi product published nahi hai"
              : "No products published yet"}
          </p>
          <p className="mt-1 text-sm text-[#5C4D54]">
            {locale === "hi"
              ? "Admin panel (/admin/products) se products add karte hi yahan dikhenge."
              : "Add and publish products from /admin/products to display them here."}
          </p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-[24px] border border-[#F2D5DF] bg-[#FFFAFB] p-10 text-center">
          <p className="font-display text-lg font-bold text-[#1A0B12]">
            {locale === "hi"
              ? "Is filter me koi product nahi mila"
              : "No matching products found"}
          </p>
          <p className="mt-1 text-sm text-[#5C4D54]">
            {locale === "hi"
              ? "Search keyword ya category filter reset karke dekhein."
              : "Try clearing your search or switching to another category."}
          </p>
          <button
            type="button"
            onClick={() => {
              setTypeFilter("all");
              setSearch("");
            }}
            className="mt-5 rounded-full bg-[#C2004F] px-5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#8A0030]"
          >
            {locale === "hi" ? "Filters Reset Karein" : "Reset Filters"}
          </button>
        </div>
      ) : (
        <div className={`grid gap-6 ${gridColsClass}`}>
          {filtered.map((product) => {
            const hasDiscount =
              !product.is_free &&
              product.sale_price !== null &&
              product.sale_price < product.price &&
              product.price > 0;

            const discountPercent = hasDiscount
              ? Math.round(
                  ((product.price - (product.sale_price ?? product.price)) /
                    product.price) *
                    100
                )
              : 0;

            const displayPrice = product.is_free
              ? "Free"
              : `₹${(product.sale_price ?? product.price).toLocaleString("en-IN")}`;

            const tags = product.tags ?? [];
            const includes = product.includes ?? [];

            return (
              <Link
                key={product.id}
                href={`/store/${encodeURIComponent(product.slug)}`}
                className={`group flex flex-col justify-between overflow-hidden rounded-[26px] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_26px_60px_-24px_rgba(194,0,79,0.28)] ${
                  product.is_featured
                    ? "featured-gradient-border ring-1 ring-[#C2004F]/20 shadow-[0_18px_45px_-22px_rgba(194,0,79,0.22)]"
                    : "border border-[#F2D5DF] shadow-[0_14px_38px_-24px_rgba(26,11,18,0.14)] hover:border-[#C2004F]/45"
                }`}
              >
                {/* 16:9 Uncropped Cover Image Container */}
                <div className="relative aspect-video w-full overflow-hidden bg-[#FFF5F8]">
                  {product.cover_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={product.cover_url}
                      alt={product.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#230B16] via-[#5E042A] to-[#C2004F] p-6 text-center text-white">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-xs">
                        <ProductTypeIcon
                          type={product.type}
                          className="h-6 w-6"
                        />
                      </span>
                      <span className="mt-2.5 text-xs font-bold uppercase tracking-wider text-white/85">
                        {product.type.replace("_", " ")}
                      </span>
                    </div>
                  )}

                  {/* Subtle bottom gradient for clean card transition */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/20 to-transparent"
                  />

                  {/* Top Overlay Badges */}
                  <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {product.is_featured && (
                        <span className="rounded-full bg-[#C2004F] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white shadow-xs">
                          Featured
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/92 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#1A0B12] shadow-xs backdrop-blur-xs">
                        <ProductTypeIcon
                          type={product.type}
                          className="h-3 w-3 text-[#C2004F]"
                        />
                        {product.type.replace("_", " ")}
                      </span>
                    </div>

                    {product.is_free ? (
                      <span className="rounded-full bg-emerald-600 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-white shadow-xs">
                        Free
                      </span>
                    ) : (
                      discountPercent > 0 && (
                        <span className="rounded-full bg-[#1A0B12]/85 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-white shadow-xs backdrop-blur-xs">
                          {discountPercent}% OFF
                        </span>
                      )
                    )}
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <h2 className="font-display text-lg font-extrabold leading-snug text-[#1A0B12] transition-colors group-hover:text-[#C2004F] sm:text-xl">
                      {product.title}
                    </h2>

                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#5C4D54]">
                      {product.short_desc}
                    </p>

                    {/* Tags & Includes Meta */}
                    {(tags.length > 0 || includes.length > 0) && (
                      <div className="mt-4 flex flex-wrap items-center gap-1.5">
                        {includes.length > 0 && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                            <CheckCircle2 className="h-3 w-3" />
                            {includes.length}{" "}
                            {includes.length === 1 ? "Item" : "Items"}
                          </span>
                        )}
                        {tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center gap-1 rounded-full bg-[#FFF5F8] px-2.5 py-0.5 text-[11px] font-semibold text-[#8A0030]"
                          >
                            <Tag className="h-2.5 w-2.5 text-[#C2004F]" />
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Price & Action Footer */}
                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#F6E9EE] pt-4">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="font-display text-xl font-extrabold text-[#C2004F]">
                        {displayPrice}
                      </span>
                      {hasDiscount && (
                        <span className="text-xs font-medium text-[#8E7F85] line-through">
                          ₹{product.price.toLocaleString("en-IN")}
                        </span>
                      )}
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF5F8] px-4 py-2 text-xs font-bold text-[#C2004F] transition-colors group-hover:bg-[#C2004F] group-hover:text-white">
                      <span>{locale === "hi" ? "Dekhein" : "View Details"}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}