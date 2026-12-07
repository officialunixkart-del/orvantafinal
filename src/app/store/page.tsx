import Link from "next/link";
import { Suspense } from "react";
import { ArrowUpRight, Layers, Sparkles } from "lucide-react";
import { OrvantaSparkle } from "@/components/brand/orvanta-logo";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { StoreGrid } from "@/components/public/store-grid";
import { getPublicProducts, getRequestLocale } from "@/lib/public-data";

export const metadata = {
  title: "Digital Store",
  description:
    "Browse Orvanta courses, e-books, video packs, and production-ready source code.",
};

export default function StorePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-white">
          <OrvantaSparkle size={28} className="animate-pulse text-[#FF0A7B]" />
        </div>
      }
    >
      <StoreContent />
    </Suspense>
  );
}

async function StoreContent() {
  const [locale, products] = await Promise.all([
    getRequestLocale(),
    getPublicProducts(),
  ]);

  const freeCount = products.filter((p) => p.is_free).length;

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar locale={locale} />

      <main className="flex-1 overflow-x-hidden">
        {/* Blush Hero Header Band */}
        <section className="relative border-b border-[#F5DCE4] bg-gradient-to-b from-[#FFF6F8] via-[#FFF9FA] to-white px-4 pb-10 pt-10 sm:px-8 sm:pb-12 sm:pt-14 lg:px-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-20 h-72 w-72 rounded-full bg-[#FF0A7B]/10 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#FFB89A]/20 blur-3xl"
          />

          <div className="relative mx-auto max-w-[1440px]">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F2D5DF] bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#C2004F] shadow-2xs">
                  <OrvantaSparkle size={14} />
                  Orvanta Store
                </span>

                <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#1A0B12] sm:text-5xl">
                  {locale === "hi"
                    ? "Courses, E-books aur Source Code"
                    : "Digital Products & Source Code"}
                </h1>

                <p className="mt-3.5 text-sm leading-relaxed text-[#4E3E45] sm:text-base">
                  {locale === "hi"
                    ? "Fast, practical resources jo aapke learning aur project delivery ko tez banayein."
                    : "Curated courses, e-books, video packs, and starter kits to help you build faster."}
                </p>
              </div>

              {/* Quick Store Stats & CTA */}
              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                <div className="rounded-2xl border border-[#F2D5DF] bg-white px-4 py-3 shadow-2xs">
                  <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#6E5C64]">
                    <Layers className="h-3 w-3 text-[#C2004F]" />
                    {locale === "hi" ? "Digital Kits" : "Resources"}
                  </span>
                  <span className="mt-0.5 block font-display text-xl font-extrabold text-[#1A0B12]">
                    {products.length}{" "}
                    {products.length === 1 ? "Product" : "Products"}
                  </span>
                </div>

                <div className="rounded-2xl border border-[#F2D5DF] bg-white px-4 py-3 shadow-2xs">
                  <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#6E5C64]">
                    <Sparkles className="h-3 w-3 text-[#C2004F]" />
                    {freeCount > 0 ? "Freebies" : "Delivery"}
                  </span>
                  <span className="mt-0.5 block font-display text-xl font-extrabold text-[#C2004F]">
                    {freeCount > 0
                      ? `${freeCount} Free`
                      : locale === "hi"
                        ? "Instant"
                        : "Instant Access"}
                  </span>
                </div>

                <Link
                  href="/contact"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#F2D5DF] bg-white px-5 py-3.5 text-xs font-bold text-[#1A0B12] transition-colors hover:border-[#C2004F]/45 hover:bg-[#FFF5F8] hover:text-[#C2004F] sm:w-auto"
                >
                  <span>
                    {locale === "hi" ? "Custom Kit Chahiye?" : "Custom Request"}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#C2004F]" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Store Filter & Products Grid */}
        <section className="mx-auto max-w-[1440px] px-4 py-10 sm:px-8 sm:py-14 lg:px-12">
          <StoreGrid products={products} locale={locale} />
        </section>
      </main>

      <Footer locale={locale} />
    </div>
  );
}