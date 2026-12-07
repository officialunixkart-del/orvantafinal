import Link from "next/link";
import { Suspense } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Film,
  Globe,
  Layers,
  Megaphone,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { OrvantaSparkle } from "@/components/brand/orvanta-logo";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import {
  getPublicSamples,
  getPublicServices,
  getRequestLocale,
} from "@/lib/public-data";

export const metadata = {
  title: "Services",
  description:
    "Explore Orvanta's core agency services: Web Development, App Development, AI Automation, Social Media Management, and Video Editing.",
};

interface ContactMatchedPricing {
  inr: string;
  usd: string;
  rangeNote: string;
}

function getContactMatchedPricing(
  title: string,
  startingPrice: number | null
): ContactMatchedPricing {
  const t = title.toLowerCase();

  if (t.includes("web") || t.includes("site") || t.includes("ecom")) {
    return {
      inr: "₹7,999",
      usd: "$149",
      rangeNote: "₹7,999 – ₹1,49,000+ ($149 – $2,999+)",
    };
  }
  if (
    t.includes("app") ||
    t.includes("mobile") ||
    t.includes("ios") ||
    t.includes("android")
  ) {
    return {
      inr: "₹35,000",
      usd: "$699",
      rangeNote: "₹35,000 – ₹3,50,000+ ($699 – $6,999+)",
    };
  }
  if (
    t.includes("ai") ||
    t.includes("auto") ||
    t.includes("bot") ||
    t.includes("agent")
  ) {
    return {
      inr: "₹14,999",
      usd: "$249",
      rangeNote: "₹14,999 – ₹1,25,000+ ($249 – $2,499+)",
    };
  }
  if (
    t.includes("social") ||
    t.includes("market") ||
    t.includes("brand") ||
    t.includes("ads")
  ) {
    return {
      inr: "₹9,999 / mo",
      usd: "$199 / mo",
      rangeNote: "₹9,999 – ₹85,000+ / mo ($199 – $1,599+ / mo)",
    };
  }
  if (
    t.includes("video") ||
    t.includes("reel") ||
    t.includes("edit") ||
    t.includes("youtube")
  ) {
    return {
      inr: "₹7,999",
      usd: "$149",
      rangeNote: "₹7,999 – ₹59,999+ ($149 – $999+)",
    };
  }

  if (startingPrice !== null) {
    const approxUsd = Math.max(99, Math.round(startingPrice / 55));
    return {
      inr: `₹${startingPrice.toLocaleString("en-IN")}`,
      usd: `$${approxUsd.toLocaleString("en-US")}`,
      rangeNote: "Custom packages available",
    };
  }

  return {
    inr: "₹14,999",
    usd: "$249",
    rangeNote: "₹14,999 – ₹1,75,000+ ($249 – $3,499+)",
  };
}

function ServiceIcon({
  icon,
  className = "h-5 w-5",
}: {
  icon: string;
  className?: string;
}) {
  switch (icon?.toLowerCase()) {
    case "globe":
      return <Globe className={className} />;
    case "smartphone":
      return <Smartphone className={className} />;
    case "bot":
      return <Bot className={className} />;
    case "megaphone":
      return <Megaphone className={className} />;
    case "film":
      return <Film className={className} />;
    default:
      return <Sparkles className={className} />;
  }
}

export default function ServicesPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-white">
          <OrvantaSparkle size={28} className="animate-pulse text-[#FF0A7B]" />
        </div>
      }
    >
      <ServicesContent />
    </Suspense>
  );
}

async function ServicesContent() {
  const [locale, services, samples] = await Promise.all([
    getRequestLocale(),
    getPublicServices(),
    getPublicSamples(),
  ]);

  const sampleCountByService = new Map<string, number>();
  for (const sample of samples) {
    if (sample.service_id) {
      sampleCountByService.set(
        sample.service_id,
        (sampleCountByService.get(sample.service_id) ?? 0) + 1
      );
    }
  }

  const showInlineCustomCard = services.length % 3 === 2;

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar locale={locale} />

      <main className="flex-1 overflow-x-hidden">
        {/* Hero Header Band */}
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
                  Orvanta Agency
                </span>

                <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#1A0B12] sm:text-5xl">
                  {locale === "hi"
                    ? "Hamari Core Services"
                    : "Our Core Services"}
                </h1>

                <p className="mt-3.5 text-sm leading-relaxed text-[#4E3E45] sm:text-base">
                  {locale === "hi"
                    ? "Har service ke saath portfolio samples aur INR / USD transparent pricing milti hai."
                    : "Pick a service to view our process, portfolio samples, transparent INR & USD pricing, and request a custom quote."}
                </p>

                {/* Quick Service Jump Pills */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {services.map((s) => {
                    const pillTitle =
                      locale === "hi" && s.translations?.hi?.title
                        ? s.translations.hi.title
                        : s.title;
                    return (
                      <Link
                        key={s.id}
                        href={`/services/${encodeURIComponent(s.slug)}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#F2D5DF] bg-white px-3 py-1.5 text-xs font-semibold text-[#1A0B12] transition-colors hover:border-[#C2004F]/45 hover:bg-[#FFF5F8] hover:text-[#C2004F]"
                      >
                        <ServiceIcon
                          icon={s.icon}
                          className="h-3.5 w-3.5 text-[#C2004F]"
                        />
                        <span>{pillTitle}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Right Quick Stats + Primary Action */}
              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                <div className="rounded-2xl border border-[#F2D5DF] bg-white px-4 py-3 shadow-2xs">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[#6E5C64]">
                    {locale === "hi" ? "Active Services" : "Capabilities"}
                  </span>
                  <span className="font-display text-xl font-extrabold text-[#1A0B12]">
                    {services.length} Studios
                  </span>
                </div>

                <div className="rounded-2xl border border-[#F2D5DF] bg-white px-4 py-3 shadow-2xs">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[#6E5C64]">
                    {locale === "hi" ? "Pricing" : "Currencies"}
                  </span>
                  <span className="font-display text-xl font-extrabold text-[#C2004F]">
                    ₹ INR & $ USD
                  </span>
                </div>

                <Link
                  href="/contact"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D80A52] to-[#A8003C] px-6 py-3.5 text-sm font-bold text-white shadow-[0_14px_30px_-10px_rgba(194,0,79,0.45)] transition-all hover:brightness-110 sm:w-auto"
                >
                  <span>
                    {locale === "hi" ? "Free Call Book Karein" : "Book Free Call"}
                  </span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="mx-auto max-w-[1440px] px-4 py-10 sm:px-8 sm:py-14 lg:px-12">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const title =
                locale === "hi" && service.translations?.hi?.title
                  ? service.translations.hi.title
                  : service.title;
              const desc =
                locale === "hi" && service.translations?.hi?.short_desc
                  ? service.translations.hi.short_desc
                  : service.short_desc;

              const pricing = getContactMatchedPricing(
                service.title,
                service.starting_price
              );
              const sampleCount = sampleCountByService.get(service.id) ?? 0;
              const processPreview = (service.process ?? []).slice(0, 2);
              const detailHref = `/services/${encodeURIComponent(service.slug)}`;

              return (
                <article
                  key={service.slug}
                  className="group flex flex-col overflow-hidden rounded-[26px] border border-[#F2D5DF] bg-white shadow-[0_14px_38px_-24px_rgba(26,11,18,0.16)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C2004F]/45 hover:shadow-[0_26px_60px_-24px_rgba(194,0,79,0.28)]"
                >
                  {/* Cover Image Header */}
                  <Link
                    href={detailHref}
                    className="relative block aspect-16/10 w-full overflow-hidden bg-[#FFF5F8]"
                  >
                    {service.cover_url ? (
                      <>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={service.cover_url}
                          alt={title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-[#1A0B12]/55 via-[#1A0B12]/10 to-transparent"
                        />
                      </>
                    ) : (
                      <div className="relative flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#230B16] via-[#5E042A] to-[#C2004F] p-5 text-white">
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10 blur-2xl"
                        />
                        <div className="relative flex items-center justify-between">
                          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 text-white backdrop-blur-xs">
                            <ServiceIcon
                              icon={service.icon}
                              className="h-5 w-5"
                            />
                          </span>
                          <span className="rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white/90">
                            Orvanta
                          </span>
                        </div>
                        <p className="relative font-display text-lg font-extrabold text-white/95">
                          {title}
                        </p>
                      </div>
                    )}

                    {/* Floating Cover Overlay Badges */}
                    <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between gap-2">
                      {service.cover_url && (
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/92 text-[#C2004F] shadow-xs backdrop-blur-xs">
                          <ServiceIcon
                            icon={service.icon}
                            className="h-4 w-4"
                          />
                        </span>
                      )}

                      {sampleCount > 0 && (
                        <span className="ml-auto rounded-full bg-[#1A0B12]/75 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
                          {sampleCount}{" "}
                          {sampleCount === 1 ? "Sample" : "Samples"}
                        </span>
                      )}
                    </div>
                  </Link>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <Link href={detailHref} className="block">
                        <h2 className="font-display text-xl font-extrabold text-[#1A0B12] transition-colors group-hover:text-[#C2004F]">
                          {title}
                        </h2>
                      </Link>
                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#5C4D54]">
                        {desc}
                      </p>

                      {processPreview.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {processPreview.map((step) => (
                            <span
                              key={step.title}
                              className="inline-flex items-center gap-1 rounded-full bg-[#FFF5F8] px-2.5 py-1 text-[11px] font-semibold text-[#8A0030]"
                            >
                              <CheckCircle2 className="h-3 w-3 text-[#C2004F]" />
                              {step.title}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Pricing & Actions */}
                    <div className="mt-6 border-t border-[#F6E9EE] pt-4">
                      <div className="flex flex-wrap items-end justify-between gap-3">
                        <div className="min-w-0">
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-[#6E5C64]">
                            {locale === "hi"
                              ? "Shuruat (INR / USD)"
                              : "Starting from"}
                          </span>
                          <div className="mt-0.5 flex flex-wrap items-baseline gap-1.5">
                            <span className="font-display text-lg font-extrabold text-[#C2004F]">
                              {pricing.inr}
                            </span>
                            <span className="text-xs font-semibold text-[#4E3E45]">
                              / {pricing.usd}
                            </span>
                          </div>
                          <span className="mt-0.5 block text-[11px] text-[#6E5C64]">
                            {pricing.rangeNote}
                          </span>
                        </div>

                        <Link
                          href={detailHref}
                          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#C2004F] px-4 py-2.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#8A0030]"
                        >
                          {locale === "hi" ? "Details Dekhein" : "View Details"}
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>

                      {sampleCount > 0 && (
                        <div className="mt-3 flex items-center justify-between border-t border-dashed border-[#F2D5DF] pt-2.5 text-[11px]">
                          <span className="inline-flex items-center gap-1 text-[#5C4D54]">
                            <Layers className="h-3 w-3 text-[#C2004F]" />
                            {locale === "hi"
                              ? `${sampleCount} live projects uplabdh`
                              : `${sampleCount} portfolio ${sampleCount === 1 ? "project" : "projects"}`}
                          </span>
                          <Link
                            href={`/portfolio?service=${encodeURIComponent(service.slug)}`}
                            className="font-bold text-[#C2004F] hover:underline"
                          >
                            {locale === "hi" ? "Samples →" : "See Work →"}
                          </Link>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}

            {/* Balances the 3-column grid cleanly when 5 services are active */}
            {showInlineCustomCard && (
              <article className="relative flex flex-col justify-between overflow-hidden rounded-[26px] border border-[#3B1022] bg-gradient-to-br from-[#1A0B12] via-[#3A071E] to-[#7D0033] p-6 text-white shadow-[0_24px_60px_-24px_rgba(26,11,18,0.45)] sm:p-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[#FF0A7B]/20 blur-3xl"
                />

                <div className="relative">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                    <Sparkles className="h-3.5 w-3.5" />
                    {locale === "hi" ? "Custom Solution" : "Custom Bundle"}
                  </span>

                  <h2 className="mt-4 font-display text-2xl font-extrabold leading-snug text-white">
                    {locale === "hi"
                      ? "Multiple Services Ek Saath Chahiye?"
                      : "Need a Custom Multi-Service Package?"}
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-white/80">
                    {locale === "hi"
                      ? "Website + AI Automation + Social Media ko combine karke tailored roadmap aur special bundle quote paayein."
                      : "Combine Web, App, AI Automation, or Growth marketing into one dedicated team with milestone-based INR & USD pricing."}
                  </p>

                  <ul className="mt-5 space-y-2 text-xs text-white/85">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FF7AB6]" />
                      <span>Free 30-min discovery & architecture call</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FF7AB6]" />
                      <span>24-hour proposal with clear timeline</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FF7AB6]" />
                      <span>Dedicated project lead & direct updates</span>
                    </li>
                  </ul>
                </div>

                <div className="relative mt-7 flex flex-wrap items-center gap-3 border-t border-white/15 pt-5">
                  <Link
                    href="/contact"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-extrabold text-[#1A0B12] transition-colors hover:bg-[#FFF0F5] sm:w-auto"
                  >
                    <span>
                      {locale === "hi"
                        ? "Custom Quote Paayein"
                        : "Request Custom Quote"}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#C2004F]" />
                  </Link>

                  <Link
                    href="/portfolio"
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-white/25 px-4 py-3 text-xs font-bold text-white transition-colors hover:bg-white/10 sm:w-auto"
                  >
                    {locale === "hi" ? "All Work" : "Explore Portfolio"}
                  </Link>
                </div>
              </article>
            )}
          </div>

          {/* Full-width Bottom CTA Banner when grid is already divisible by 3 */}
          {!showInlineCustomCard && (
            <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-[26px] border border-[#F2D5DF] bg-gradient-to-r from-[#FFF6F8] via-white to-[#FFF0F5] p-6 sm:flex-row sm:items-center sm:p-8">
              <div className="max-w-xl">
                <h2 className="font-display text-xl font-extrabold text-[#1A0B12] sm:text-2xl">
                  {locale === "hi"
                    ? "Apne project ke liye sahi package choose nahi kar paa rahe?"
                    : "Not sure which service fits your roadmap?"}
                </h2>
                <p className="mt-1.5 text-sm text-[#5C4D54]">
                  {locale === "hi"
                    ? "Hamari team se free call par baat karein aur instant estimate paayein."
                    : "Book a free discovery call or send your requirements for a tailored INR/USD quote within 24 hours."}
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#C2004F] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#8A0030]"
              >
                <span>
                  {locale === "hi" ? "Contact Karein" : "Get Free Quote"}
                </span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          )}
        </section>
      </main>

      <Footer locale={locale} />
    </div>
  );
}