import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  ChevronDown,
  Clock,
  ExternalLink,
  Film,
  Globe,
  Layers,
  Megaphone,
  Play,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { OrvantaSparkle } from "@/components/brand/orvanta-logo";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { InquiryForm } from "@/components/public/inquiry-form";
import {
  getPublicSamples,
  getPublicServices,
  getRequestLocale,
} from "@/lib/public-data";

export default function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-white">
          <OrvantaSparkle size={28} className="animate-pulse text-[#FF0A7B]" />
        </div>
      }
    >
      <ServiceDetailContent params={params} />
    </Suspense>
  );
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

async function ServiceDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const [{ slug }, locale, services, samples] = await Promise.all([
    params,
    getRequestLocale(),
    getPublicServices(),
    getPublicSamples(),
  ]);

  const decodedSlug = decodeURIComponent(slug);
  const service = services.find(
    (s) => s.slug === slug || s.slug === decodedSlug
  );
  if (!service) {
    notFound();
  }

  const serviceTitle =
    locale === "hi" && service.translations?.hi?.title
      ? service.translations.hi.title
      : service.title;
  const serviceShortDesc =
    locale === "hi" && service.translations?.hi?.short_desc
      ? service.translations.hi.short_desc
      : service.short_desc;
  const serviceLongDesc =
    locale === "hi" && service.translations?.hi?.long_desc
      ? service.translations.hi.long_desc
      : service.long_desc;

  const serviceSamples = samples.filter((s) => s.service_id === service.id);
  const processSteps = service.process ?? [];
  const faqs = service.faqs ?? [];
  const otherServices = services
    .filter((s) => s.id !== service.id)
    .slice(0, 4);

  const formattedPrice =
    service.starting_price !== null
      ? `₹${service.starting_price.toLocaleString("en-IN")}`
      : locale === "hi"
        ? "Custom Quote"
        : "Custom Quote";

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar locale={locale} />

      <main className="flex-1 overflow-x-hidden">
        {/* Hero Section with Dynamic Service Cover Image */}
        <section className="relative border-b border-[#F5DCE4] bg-gradient-to-b from-[#FFF6F8] via-[#FFF9FA] to-white px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-12 lg:px-10">
          {/* Subtle Ambient Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#FF0A7B]/10 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#FFB89A]/20 blur-3xl"
          />

          <div className="relative mx-auto max-w-[1440px]">
            {/* Breadcrumb / Primary Back Link */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#F2D5DF] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#C2004F] shadow-2xs transition-colors hover:border-[#C2004F]/40 hover:bg-[#FFF5F8]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                {locale === "hi" ? "Sabhi Services" : "All Services"}
              </Link>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF0F5] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#C2004F]">
                <ServiceIcon icon={service.icon} className="h-3.5 w-3.5" />
                <span>Orvanta Studio</span>
              </span>
            </div>

            {/* 2-Column Hero Grid */}
            <div className="mt-7 grid items-center gap-8 lg:mt-10 lg:grid-cols-12 lg:gap-12">
              {/* Left: Content & CTAs */}
              <div className="lg:col-span-7">
                <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#1A0B12] sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
                  {serviceTitle}
                </h1>

                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4E3E45] sm:text-lg">
                  {serviceLongDesc || serviceShortDesc}
                </p>

                {/* Primary Hero CTAs + Price Pill */}
                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#quote-form"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D80A52] to-[#A8003C] px-7 py-3.5 text-sm font-bold text-white shadow-[0_14px_30px_-10px_rgba(194,0,79,0.5)] transition-all hover:brightness-110 sm:w-auto"
                  >
                    <span>
                      {locale === "hi" ? "Free Quote Paayein" : "Get Free Quote"}
                    </span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>

                  <Link
                    href={`/portfolio?service=${encodeURIComponent(service.slug)}`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#E7DCE1] bg-white px-6 py-3.5 text-sm font-bold text-[#1A0B12] transition-colors hover:border-[#C2004F]/40 hover:bg-[#FFF5F8] hover:text-[#C2004F] sm:w-auto"
                  >
                    <span>
                      {locale === "hi" ? "Portfolio Dekhein" : "View Portfolio"}
                    </span>
                    <ExternalLink className="h-4 w-4" />
                  </Link>
                </div>

                {/* Quick Trust & Pricing Strip */}
                <div className="mt-7 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-center sm:gap-5">
                  <div className="flex items-center gap-2 rounded-2xl border border-[#F2D5DF] bg-white/90 px-4 py-2.5 shadow-2xs">
                    <span className="text-[11px] font-semibold uppercase tracking-wide text-[#6E5C64]">
                      {locale === "hi" ? "Shuruati Price" : "Starting from"}
                    </span>
                    <span className="font-display text-base font-extrabold text-[#C2004F] sm:text-lg">
                      {formattedPrice}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-semibold text-[#4E3E45]">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FFF0F5] text-[#C2004F]">
                      <Clock className="h-3.5 w-3.5" />
                    </span>
                    <span>
                      {locale === "hi" ? "24h Reply" : "24h Quote Reply"}
                    </span>
                  </div>

                  <div className="col-span-2 flex items-center gap-2 text-xs font-semibold text-[#4E3E45] sm:col-span-1">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FFF0F5] text-[#C2004F]">
                      <ShieldCheck className="h-3.5 w-3.5" />
                    </span>
                    <span>
                      {locale === "hi"
                        ? "End-to-End Delivery"
                        : "Production-Ready Delivery"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right: Dynamic Cover Image Showcase */}
              <div className="lg:col-span-5">
                <div className="relative overflow-hidden rounded-[28px] border border-[#F2D5DF] bg-white p-2.5 shadow-[0_28px_65px_-28px_rgba(194,0,79,0.28)] sm:p-3">
                  {service.cover_url ? (
                    <div className="relative aspect-16/11 overflow-hidden rounded-[20px] bg-[#FFF5F8]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={service.cover_url}
                        alt={serviceTitle}
                        className="h-full w-full object-cover"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#1A0B12]/55 via-transparent to-transparent"
                      />
                      <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between gap-3">
                        <div className="rounded-xl bg-white/92 px-3.5 py-2 backdrop-blur-md">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-[#C2004F]">
                            {locale === "hi" ? "Shuruati Price" : "Starting from"}
                          </p>
                          <p className="font-display text-lg font-extrabold text-[#1A0B12]">
                            {formattedPrice}
                          </p>
                        </div>

                        {serviceSamples.length > 0 && (
                          <span className="rounded-full bg-[#1A0B12]/80 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md">
                            {serviceSamples.length}{" "}
                            {serviceSamples.length === 1 ? "Sample" : "Samples"}
                          </span>
                        )}
                      </div>
                    </div>
                  ) : (
                    /* Branded Visual Fallback when Admin Cover Image is Not Set */
                    <div className="relative flex aspect-16/11 flex-col justify-between overflow-hidden rounded-[20px] bg-gradient-to-br from-[#230B16] via-[#5E042A] to-[#C2004F] p-6 text-white sm:p-7">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-white/10 blur-2xl"
                      />
                      <div className="relative flex items-center justify-between gap-2">
                        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-white backdrop-blur-xs">
                          <ServiceIcon icon={service.icon} className="h-6 w-6" />
                        </span>
                        <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold text-white/90">
                          {serviceSamples.length > 0
                            ? `${serviceSamples.length} Case Studies`
                            : "Custom Built"}
                        </span>
                      </div>

                      <div className="relative mt-6">
                        <p className="text-xs font-semibold uppercase tracking-wider text-white/75">
                          {locale === "hi" ? "Shuruati Price" : "Starting from"}
                        </p>
                        <p className="mt-1 font-display text-3xl font-extrabold text-white">
                          {formattedPrice}
                        </p>
                        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-white/80">
                          {serviceShortDesc || serviceLongDesc}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How We Work / Process Steps */}
        {processSteps.length > 0 && (
          <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C2004F]">
                  <Layers className="h-3.5 w-3.5" />
                  {locale === "hi" ? "Hamara Process" : "Workflow"}
                </span>
                <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#1A0B12] sm:text-3xl">
                  {locale === "hi"
                    ? "Kaise Kaam Karte Hain"
                    : "How We Deliver"}
                </h2>
              </div>
              <p className="max-w-md text-xs text-[#5C4D54] sm:text-sm">
                {locale === "hi"
                  ? "Har milestone transparent timeline aur quality checks ke saath."
                  : "Structured milestones from discovery to production launch."}
              </p>
            </div>

            <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {processSteps.map((step, idx) => (
                <div
                  key={`${step.title}-${idx}`}
                  className="group relative overflow-hidden rounded-[22px] border border-[#F2D5DF] bg-white p-6 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-[#C2004F]/40 hover:shadow-[0_20px_45px_-25px_rgba(194,0,79,0.28)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#D80A52] to-[#A3003B] font-display text-xs font-extrabold text-white shadow-xs">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <CheckCircle2 className="h-4 w-4 text-[#C2004F]/40 transition-colors group-hover:text-[#C2004F]" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#1A0B12]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C4D54]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Recent Work / Samples Showcase with Dynamic Cover Images */}
        {serviceSamples.length > 0 && (
          <section className="border-y border-[#F6E4EA] bg-[#FFFAFB] px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
            <div className="mx-auto max-w-[1440px]">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C2004F]">
                    <Sparkles className="h-3.5 w-3.5" />
                    {locale === "hi" ? "Selected Samples" : "Featured Work"}
                  </span>
                  <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#1A0B12] sm:text-3xl">
                    {locale === "hi"
                      ? `${serviceTitle} Ke Samples`
                      : "Recent Work"}
                  </h2>
                </div>

                <Link
                  href={`/portfolio?service=${encodeURIComponent(service.slug)}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#F2D5DF] bg-white px-4 py-2 text-xs font-bold text-[#C2004F] transition-colors hover:border-[#C2004F] hover:bg-[#FFF5F8]"
                >
                  <span>
                    {locale === "hi" ? "Sabhi Projects Dekhein" : "See All Work"}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {serviceSamples.map((sample) => {
                  const tags = sample.tags ?? [];
                  return (
                    <Link
                      key={sample.id}
                      href={`/portfolio/${encodeURIComponent(sample.slug)}`}
                      className="group flex flex-col overflow-hidden rounded-[24px] border border-[#F2D5DF] bg-white shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-[#C2004F]/45 hover:shadow-[0_24px_55px_-24px_rgba(194,0,79,0.28)]"
                    >
                      {/* Cover Image Container */}
                      <div className="relative aspect-16/10 w-full overflow-hidden bg-[#FFF5F8]">
                        {sample.cover_url ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={sample.cover_url}
                            alt={sample.title}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#FFF0F5] via-[#FFE6EF] to-[#FFD6E5] p-6 text-center">
                            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#C2004F] shadow-xs">
                              <ServiceIcon
                                icon={service.icon}
                                className="h-6 w-6"
                              />
                            </span>
                            <span className="mt-2.5 text-xs font-bold uppercase tracking-wider text-[#C2004F]/80">
                              {serviceTitle}
                            </span>
                          </div>
                        )}

                        {/* Top Status Badges */}
                        <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-1.5">
                            {sample.is_featured && (
                              <span className="rounded-full bg-[#C2004F] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white shadow-xs">
                                Featured
                              </span>
                            )}
                            {sample.client_name && (
                              <span className="rounded-full bg-white/92 px-2.5 py-0.5 text-[10px] font-semibold text-[#1A0B12] backdrop-blur-xs">
                                {sample.client_name}
                              </span>
                            )}
                          </div>

                          <div className="flex items-center gap-1.5">
                            {sample.video_url && (
                              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#1A0B12]/75 text-white backdrop-blur-xs">
                                <Play className="h-3.5 w-3.5 fill-current" />
                              </span>
                            )}
                            {sample.live_url && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600/90 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur-xs">
                                Live
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                        <div>
                          <div className="flex items-start justify-between gap-3">
                            <h3 className="font-display text-lg font-bold text-[#1A0B12] transition-colors group-hover:text-[#C2004F]">
                              {sample.title}
                            </h3>
                            <ExternalLink className="mt-1 h-4 w-4 shrink-0 text-[#C2004F] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </div>

                          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#5C4D54]">
                            {sample.description}
                          </p>
                        </div>

                        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#F6E9EE] pt-3.5">
                          <div className="flex flex-wrap gap-1.5">
                            {tags.slice(0, 3).map((tag) => (
                              <span
                                key={tag}
                                className="rounded-full bg-[#FFF5F8] px-2.5 py-0.5 text-[11px] font-semibold text-[#8A0030]"
                              >
                                {tag}
                              </span>
                            ))}
                            {tags.length > 3 && (
                              <span className="rounded-full bg-[#F8F3F5] px-2 py-0.5 text-[11px] font-semibold text-[#5C4D54]">
                                +{tags.length - 3}
                              </span>
                            )}
                          </div>

                          <span className="text-xs font-bold text-[#C2004F]">
                            {locale === "hi" ? "Dekhein →" : "Case Study →"}
                          </span>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* Dynamic FAQs Section (if added in Admin Panel) */}
        {faqs.length > 0 && (
          <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
            <div className="mx-auto max-w-4xl">
              <div className="text-center">
                <span className="text-xs font-bold uppercase tracking-wider text-[#C2004F]">
                  FAQs
                </span>
                <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#1A0B12] sm:text-3xl">
                  {locale === "hi"
                    ? "Aksar Puche Jaane Wale Sawaal"
                    : "Frequently Asked Questions"}
                </h2>
              </div>

              <div className="mt-7 space-y-3">
                {faqs.map((faq, idx) => (
                  <details
                    key={`${faq.question}-${idx}`}
                    className="group rounded-2xl border border-[#F2D5DF] bg-white p-5 transition-colors open:border-[#C2004F]/40 open:bg-[#FFFAFC]"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-sm font-bold text-[#1A0B12] sm:text-base">
                      <span>{faq.question}</span>
                      <ChevronDown className="h-4 w-4 shrink-0 text-[#C2004F] transition-transform duration-200 group-open:rotate-180" />
                    </summary>
                    <p className="mt-3 border-t border-[#F6E4EA] pt-3 text-sm leading-relaxed text-[#5C4D54]">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Quote Request Section */}
        <section
          id="quote-form"
          className="scroll-mt-24 mx-auto max-w-[1440px] px-4 py-12 sm:px-6 sm:py-16 lg:px-10"
        >
          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Info Card */}
            <div className="lg:sticky lg:top-28 lg:col-span-5">
              <div className="rounded-[26px] border border-[#F2D5DF] bg-gradient-to-br from-[#FFF6F8] via-white to-[#FFF2F6] p-6 sm:p-8">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#C2004F] shadow-2xs">
                  <Sparkles className="h-3.5 w-3.5" />
                  {locale === "hi" ? "Fast Proposal" : "Quick Proposal"}
                </span>

                <h2 className="mt-4 font-display text-2xl font-extrabold text-[#1A0B12] sm:text-3xl">
                  {locale === "hi"
                    ? `${serviceTitle} ke liye Quote Lein`
                    : `Request a Quote for ${serviceTitle}`}
                </h2>

                <p className="mt-2.5 text-sm leading-relaxed text-[#5C4D54]">
                  {locale === "hi"
                    ? "Apni details bhejein — hamari team 24 ghante ke andar clear scope, timeline aur estimate ke saath reply karegi."
                    : "Share your requirements and our team will reply within 24 hours with a tailored roadmap, timeline, and transparent pricing."}
                </p>

                <div className="mt-6 space-y-3 border-t border-[#F2D5DF] pt-5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#5C4D54]">
                      {locale === "hi" ? "Starting Investment" : "Starting From"}
                    </span>
                    <span className="font-display font-extrabold text-[#C2004F]">
                      {formattedPrice}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#5C4D54]">
                      {locale === "hi" ? "Response Time" : "Response Time"}
                    </span>
                    <span className="font-semibold text-[#1A0B12]">
                      Under 24 Hours
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#5C4D54]">
                      {locale === "hi" ? "Currency Support" : "Pricing Support"}
                    </span>
                    <span className="font-semibold text-[#1A0B12]">
                      ₹ INR & $ USD
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Inquiry Form (Existing DB & Estimator Connected) */}
            <div className="lg:col-span-7">
              <InquiryForm
                services={services.map((s) => ({ id: s.id, title: s.title }))}
                defaultServiceId={service.id}
                locale={locale}
              />
            </div>
          </div>
        </section>

        {/* Explore Other Services Strip */}
        {otherServices.length > 0 && (
          <section className="border-t border-[#F5DCE4] bg-[#FFFAFB] px-4 py-12 sm:px-6 lg:px-10">
            <div className="mx-auto max-w-[1440px]">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-xl font-extrabold text-[#1A0B12] sm:text-2xl">
                  {locale === "hi" ? "Aur Services Dekhein" : "Explore More Services"}
                </h2>
                <Link
                  href="/services"
                  className="text-xs font-bold text-[#C2004F] hover:underline"
                >
                  {locale === "hi" ? "Sabhi Services →" : "View All Services →"}
                </Link>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {otherServices.map((other) => {
                  const otherTitle =
                    locale === "hi" && other.translations?.hi?.title
                      ? other.translations.hi.title
                      : other.title;
                  const otherDesc =
                    locale === "hi" && other.translations?.hi?.short_desc
                      ? other.translations.hi.short_desc
                      : other.short_desc;

                  return (
                    <Link
                      key={other.id}
                      href={`/services/${encodeURIComponent(other.slug)}`}
                      className="group flex flex-col overflow-hidden rounded-2xl border border-[#F2D5DF] bg-white transition-all hover:-translate-y-0.5 hover:border-[#C2004F]/45 hover:shadow-md"
                    >
                      {other.cover_url ? (
                        <div className="aspect-16/9 w-full overflow-hidden bg-[#FFF5F8]">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={other.cover_url}
                            alt={otherTitle}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                      ) : (
                        <div className="flex aspect-16/9 w-full items-center justify-center bg-gradient-to-br from-[#FFF0F5] to-[#FFE1EC] text-[#C2004F]">
                          <ServiceIcon icon={other.icon} className="h-7 w-7" />
                        </div>
                      )}

                      <div className="flex flex-1 flex-col justify-between p-4">
                        <div>
                          <h3 className="font-display text-base font-bold text-[#1A0B12] group-hover:text-[#C2004F]">
                            {otherTitle}
                          </h3>
                          <p className="mt-1 line-clamp-2 text-xs text-[#5C4D54]">
                            {otherDesc}
                          </p>
                        </div>
                        <div className="mt-3 flex items-center justify-between border-t border-[#F6E9EE] pt-2.5 text-xs">
                          <span className="font-bold text-[#C2004F]">
                            {other.starting_price !== null
                              ? `From ₹${other.starting_price.toLocaleString("en-IN")}`
                              : "Custom Quote"}
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-[#C2004F]" />
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer locale={locale} />
    </div>
  );
}