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
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import { OrvantaSparkle } from "@/components/brand/orvanta-logo";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import {
  getPublicProducts,
  getPublicSamples,
  getPublicServices,
  getPublicTeam,
  getRequestLocale,
} from "@/lib/public-data";

export const metadata = {
  title: "About",
  description: "The story, mission, and values behind Orvanta.",
};

export default function AboutPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-white">
          <OrvantaSparkle size={28} className="animate-pulse text-[#FF0A7B]" />
        </div>
      }
    >
      <AboutContent />
    </Suspense>
  );
}

function ServiceIcon({
  icon,
  className = "h-4 w-4",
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

async function AboutContent() {
  const [locale, services, samples, products, team] = await Promise.all([
    getRequestLocale(),
    getPublicServices(),
    getPublicSamples(),
    getPublicProducts(),
    getPublicTeam(),
  ]);

  const featuredSamples = [...samples]
    .sort((a, b) => Number(b.is_featured) - Number(a.is_featured))
    .slice(0, 3);

  const featuredProducts = [...products]
    .sort((a, b) => Number(b.is_featured) - Number(a.is_featured))
    .slice(0, 2);

  const featuredTeam = [...team]
    .sort((a, b) => Number(b.is_featured) - Number(a.is_featured))
    .slice(0, 4);

  const coreValues = [
    {
      num: "01",
      title: "Speed & Clarity",
      desc: "Fast Next.js architecture, clean UI, and transparent starting prices.",
      icon: Zap,
    },
    {
      num: "02",
      title: "Security First",
      desc: "Row-Level Security, server-side link protection, and zero bloat.",
      icon: ShieldCheck,
    },
    {
      num: "03",
      title: "Built to Scale",
      desc: "Practical workflows and reusable digital assets for creators & founders.",
      icon: Layers,
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar locale={locale} />

      <main className="flex-1 overflow-x-hidden">
        {/* Full-Width Blush Hero Section */}
        <section className="relative border-b border-[#F5DCE4] bg-gradient-to-b from-[#FFF6F8] via-[#FFF9FA] to-white px-4 pb-12 pt-10 sm:px-8 sm:pb-16 sm:pt-14 lg:px-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#FF0A7B]/10 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#FFB89A]/20 blur-3xl"
          />

          <div className="relative mx-auto max-w-[1440px]">
            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
              {/* Left: Story & Primary CTAs */}
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F2D5DF] bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#C2004F] shadow-2xs">
                  <OrvantaSparkle size={14} />
                  About Orvanta
                </span>

                <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#1A0B12] sm:text-5xl lg:text-[52px] lg:leading-[1.08]">
                  {locale === "hi"
                    ? "Ek platform jahan agency services aur digital products ek saath milte hain"
                    : "One home for full-stack agency execution and digital products"}
                </h1>

                <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#4E3E45] sm:text-lg">
                  {locale === "hi"
                    ? "Orvanta ko isliye banaya gaya taaki clients ek hi jagah apni zarurat ke hisaab se Web/App development, AI automation, social media aur video editing services le sakein — aur learners curated courses, e-books aur production-ready source code access kar sakein."
                    : "Orvanta brings together five specialized agency capabilities—Web Development, App Development, AI Automation, Social Media Management, and Video Editing—alongside a curated digital store of courses, e-books, and source code."}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <Link
                    href="/contact"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D80A52] to-[#A8003C] px-7 py-3.5 text-sm font-bold text-white shadow-[0_14px_30px_-10px_rgba(194,0,79,0.5)] transition-all hover:brightness-110 sm:w-auto"
                  >
                    <span>
                      {locale === "hi" ? "Humse Baat Karein" : "Work With Us"}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <Link
                    href="/services"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#E7DCE1] bg-white px-6 py-3.5 text-sm font-bold text-[#1A0B12] transition-colors hover:border-[#C2004F]/45 hover:bg-[#FFF5F8] hover:text-[#C2004F] sm:w-auto"
                  >
                    <span>
                      {locale === "hi"
                        ? "Services Dekhein"
                        : "Explore Services"}
                    </span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>

                  <Link
                    href="/store"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#F2D5DF] bg-[#FFF5F8] px-6 py-3.5 text-sm font-bold text-[#C2004F] transition-colors hover:bg-[#FFE8F0] sm:w-auto"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    <span>
                      {locale === "hi" ? "Digital Store" : "Visit Store"}
                    </span>
                  </Link>
                </div>
              </div>

              {/* Right: Live Platform Snapshot Card */}
              <div className="lg:col-span-5">
                <div className="relative overflow-hidden rounded-[28px] border border-[#3B1022] bg-gradient-to-br from-[#1A0B12] via-[#3A071E] to-[#7D0033] p-6 text-white shadow-[0_28px_65px_-28px_rgba(194,0,79,0.45)] sm:p-8">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[#FF0A7B]/20 blur-3xl"
                  />

                  <div className="relative flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                      <Sparkles className="h-3.5 w-3.5 text-[#FF7AB6]" />
                      Orvanta Ecosystem
                    </span>
                    <span className="text-xs font-semibold text-white/75">
                      India & Global
                    </span>
                  </div>

                  <div className="relative mt-6 grid grid-cols-2 gap-3.5">
                    <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xs">
                      <span className="block font-display text-2xl font-extrabold text-white sm:text-3xl">
                        {services.length}
                      </span>
                      <span className="mt-1 block text-xs font-medium text-white/80">
                        {locale === "hi" ? "Core Studios" : "Core Studios"}
                      </span>
                    </div>

                    <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xs">
                      <span className="block font-display text-2xl font-extrabold text-white sm:text-3xl">
                        {samples.length > 0 ? `${samples.length}+` : "150+"}
                      </span>
                      <span className="mt-1 block text-xs font-medium text-white/80">
                        {locale === "hi" ? "Live Projects" : "Published Works"}
                      </span>
                    </div>

                    <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xs">
                      <span className="block font-display text-2xl font-extrabold text-white sm:text-3xl">
                        {products.length > 0 ? `${products.length}+` : "Curated"}
                      </span>
                      <span className="mt-1 block text-xs font-medium text-white/80">
                        {locale === "hi" ? "Digital Kits" : "Store Products"}
                      </span>
                    </div>

                    <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xs">
                      <span className="block font-display text-2xl font-extrabold text-white sm:text-3xl">
                        {team.length > 0 ? team.length : "24h"}
                      </span>
                      <span className="mt-1 block text-xs font-medium text-white/80">
                        {team.length > 0
                          ? locale === "hi"
                            ? "Team Experts"
                            : "Team Specialists"
                          : "Quote Turnaround"}
                      </span>
                    </div>
                  </div>

                  <ul className="relative mt-6 space-y-2 border-t border-white/15 pt-5 text-xs text-white/85">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FF7AB6]" />
                      <span>
                        {locale === "hi"
                          ? "₹ INR aur $ USD dono me transparent pricing"
                          : "Transparent ₹ INR & $ USD project estimates"}
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FF7AB6]" />
                      <span>
                        {locale === "hi"
                          ? "Next.js, AI workflows aur security-first delivery"
                          : "Next.js, AI automation & security-first engineering"}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values Section (Speed & Clarity, Security First, Built to Scale) */}
        <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8 sm:py-16 lg:px-12">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#C2004F]">
                {locale === "hi" ? "Hamare Principles" : "Core Principles"}
              </span>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-[#1A0B12] sm:text-3xl">
                {locale === "hi" ? "Orvanta Kyun Chunein" : "Why Teams Choose Orvanta"}
              </h2>
            </div>
            <p className="max-w-md text-xs text-[#5C4D54] sm:text-sm">
              {locale === "hi"
                ? "Clean architecture, honest pricing aur fast execution par focused studio."
                : "Built around speed, security, and practical scalability."}
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {coreValues.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group relative overflow-hidden rounded-[24px] border border-[#F2D5DF] bg-white p-6 shadow-2xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C2004F]/45 hover:shadow-[0_22px_50px_-24px_rgba(194,0,79,0.25)] sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFF5F8] text-[#C2004F] transition-colors group-hover:bg-[#C2004F] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-display text-sm font-extrabold text-[#C2004F]/35">
                      {item.num}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-extrabold text-[#1A0B12]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C4D54]">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Two Pillars: Dynamic Agency Services + Digital Store */}
        <section className="border-y border-[#F6E4EA] bg-[#FFFAFB] px-4 py-12 sm:px-8 sm:py-16 lg:px-12">
          <div className="mx-auto grid max-w-[1440px] gap-8 lg:grid-cols-2">
            {/* Pillar 1: Agency Services */}
            <div className="flex flex-col justify-between rounded-[26px] border border-[#F2D5DF] bg-white p-6 shadow-2xs sm:p-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF5F8] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#C2004F]">
                    <Layers className="h-3.5 w-3.5" />
                    {locale === "hi" ? "Agency Studios" : "Agency Execution"}
                  </span>
                  <Link
                    href="/services"
                    className="text-xs font-bold text-[#C2004F] hover:underline"
                  >
                    {locale === "hi" ? "Sabhi Dekhein →" : "All Services →"}
                  </Link>
                </div>

                <h2 className="mt-4 font-display text-2xl font-extrabold text-[#1A0B12]">
                  {locale === "hi"
                    ? "End-to-End Digital Execution"
                    : "Specialized Agency Capabilities"}
                </h2>
                <p className="mt-2 text-sm text-[#5C4D54]">
                  {locale === "hi"
                    ? "Strategy se lekar production launch tak har capability ek hi roof ke neeche."
                    : "From custom web & mobile engineering to AI automation, growth, and video editing."}
                </p>

                <div className="mt-6 space-y-3">
                  {services.map((service) => {
                    const sTitle =
                      locale === "hi" && service.translations?.hi?.title
                        ? service.translations.hi.title
                        : service.title;
                    const sDesc =
                      locale === "hi" && service.translations?.hi?.short_desc
                        ? service.translations.hi.short_desc
                        : service.short_desc;

                    return (
                      <Link
                        key={service.id}
                        href={`/services/${encodeURIComponent(service.slug)}`}
                        className="group flex items-center justify-between gap-4 rounded-2xl border border-[#F2D5DF] bg-[#FFFAFC] p-3.5 transition-all hover:border-[#C2004F]/45 hover:bg-white hover:shadow-xs"
                      >
                        <div className="flex min-w-0 items-center gap-3.5">
                          {service.cover_url ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={service.cover_url}
                              alt={sTitle}
                              loading="lazy"
                              className="h-12 w-16 shrink-0 rounded-xl object-cover"
                            />
                          ) : (
                            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF0F5] text-[#C2004F]">
                              <ServiceIcon
                                icon={service.icon}
                                className="h-5 w-5"
                              />
                            </span>
                          )}

                          <div className="min-w-0">
                            <h3 className="truncate font-display text-sm font-bold text-[#1A0B12] group-hover:text-[#C2004F] sm:text-base">
                              {sTitle}
                            </h3>
                            <p className="truncate text-xs text-[#5C4D54]">
                              {sDesc}
                            </p>
                          </div>
                        </div>

                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[#C2004F] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Pillar 2: Digital Store */}
            <div className="flex flex-col justify-between rounded-[26px] border border-[#F2D5DF] bg-white p-6 shadow-2xs sm:p-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF5F8] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#C2004F]">
                    <ShoppingBag className="h-3.5 w-3.5" />
                    Orvanta Store
                  </span>
                  <Link
                    href="/store"
                    className="text-xs font-bold text-[#C2004F] hover:underline"
                  >
                    {locale === "hi" ? "Store Kholen →" : "Browse Store →"}
                  </Link>
                </div>

                <h2 className="mt-4 font-display text-2xl font-extrabold text-[#1A0B12]">
                  {locale === "hi"
                    ? "Practical Courses & Starter Kits"
                    : "Curated Digital Products & Source Code"}
                </h2>
                <p className="mt-2 text-sm text-[#5C4D54]">
                  {locale === "hi"
                    ? "Founders, developers aur creators ke liye ready-to-use digital resources."
                    : "Hands-on courses, e-books, video packs, and production templates built from real agency workflows."}
                </p>

                {featuredProducts.length > 0 ? (
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    {featuredProducts.map((product) => {
                      const displayPrice = product.is_free
                        ? "Free"
                        : `₹${(product.sale_price ?? product.price).toLocaleString("en-IN")}`;

                      return (
                        <Link
                          key={product.id}
                          href={`/store/${encodeURIComponent(product.slug)}`}
                          className="group overflow-hidden rounded-2xl border border-[#F2D5DF] bg-[#FFFAFC] transition-all hover:-translate-y-0.5 hover:border-[#C2004F]/45 hover:bg-white hover:shadow-sm"
                        >
                          <div className="aspect-video w-full overflow-hidden bg-[#FFF0F5]">
                            {product.cover_url ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={product.cover_url}
                                alt={product.title}
                                loading="lazy"
                                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                              />
                            ) : (
                              <div className="flex h-full items-center justify-center text-xs font-bold uppercase text-[#C2004F]">
                                {product.type.replace("_", " ")}
                              </div>
                            )}
                          </div>
                          <div className="p-4">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-[#C2004F]">
                              {product.type.replace("_", " ")}
                            </span>
                            <h3 className="mt-1 line-clamp-1 font-display text-sm font-bold text-[#1A0B12] group-hover:text-[#C2004F]">
                              {product.title}
                            </h3>
                            <div className="mt-2 flex items-center justify-between text-xs">
                              <span className="font-display font-extrabold text-[#C2004F]">
                                {displayPrice}
                              </span>
                              <span className="font-semibold text-[#5C4D54] group-hover:text-[#C2004F]">
                                View →
                              </span>
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                ) : (
                  <div className="mt-6 grid grid-cols-2 gap-3">
                    {["Courses", "E-books", "Video Packs", "Source Code"].map(
                      (cat) => (
                        <Link
                          key={cat}
                          href="/store"
                          className="rounded-2xl border border-[#F2D5DF] bg-[#FFFAFC] p-4 text-sm font-bold text-[#1A0B12] transition-colors hover:border-[#C2004F]/45 hover:text-[#C2004F]"
                        >
                          {cat}
                        </Link>
                      )
                    )}
                  </div>
                )}
              </div>

              <div className="mt-6 border-t border-[#F6E9EE] pt-5">
                <Link
                  href="/store"
                  className="inline-flex items-center gap-2 rounded-full bg-[#FFF5F8] px-5 py-2.5 text-xs font-bold text-[#C2004F] transition-colors hover:bg-[#C2004F] hover:text-white"
                >
                  <span>
                    {locale === "hi"
                      ? "Poora Digital Store Dekhein"
                      : "Explore All Store Products"}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Dynamic Portfolio Highlights (when published in Admin) */}
        {featuredSamples.length > 0 && (
          <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8 sm:py-16 lg:px-12">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#C2004F]">
                  {locale === "hi" ? "Hamara Kaam" : "Selected Work"}
                </span>
                <h2 className="mt-1 font-display text-2xl font-extrabold text-[#1A0B12] sm:text-3xl">
                  {locale === "hi"
                    ? "Recent Shipped Projects"
                    : "Built Inside Orvanta Studio"}
                </h2>
              </div>

              <Link
                href="/portfolio"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#F2D5DF] bg-white px-4 py-2 text-xs font-bold text-[#C2004F] transition-colors hover:border-[#C2004F] hover:bg-[#FFF5F8]"
              >
                <span>
                  {locale === "hi" ? "Full Portfolio" : "View Portfolio"}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featuredSamples.map((sample) => (
                <Link
                  key={sample.id}
                  href={`/portfolio/${encodeURIComponent(sample.slug)}`}
                  className="group overflow-hidden rounded-[24px] border border-[#F2D5DF] bg-white shadow-2xs transition-all hover:-translate-y-1 hover:border-[#C2004F]/45 hover:shadow-[0_22px_50px_-24px_rgba(194,0,79,0.28)]"
                >
                  <div className="aspect-16/10 w-full overflow-hidden bg-[#FFF5F8]">
                    {sample.cover_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={sample.cover_url}
                        alt={sample.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-gradient-to-br from-[#FFF0F5] to-[#FFE1EC] text-xs font-bold uppercase tracking-wider text-[#C2004F]">
                        Orvanta Case Study
                      </div>
                    )}
                  </div>
                  <div className="p-5">
                    {sample.client_name && (
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#C2004F]">
                        {sample.client_name}
                      </span>
                    )}
                    <h3 className="mt-1 font-display text-lg font-bold text-[#1A0B12] group-hover:text-[#C2004F]">
                      {sample.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#5C4D54]">
                      {sample.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Dynamic Team Section (when published in Admin) */}
        {featuredTeam.length > 0 && (
          <section className="border-t border-[#F6E4EA] bg-[#FFFAFB] px-4 py-12 sm:px-8 sm:py-16 lg:px-12">
            <div className="mx-auto max-w-[1440px]">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C2004F]">
                    <Users className="h-3.5 w-3.5" />
                    {locale === "hi" ? "Hamari Team" : "The Studio Team"}
                  </span>
                  <h2 className="mt-1 font-display text-2xl font-extrabold text-[#1A0B12] sm:text-3xl">
                    {locale === "hi"
                      ? "Orvanta Ke Builders"
                      : "People Behind Orvanta"}
                  </h2>
                </div>

                <Link
                  href="/team"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#F2D5DF] bg-white px-4 py-2 text-xs font-bold text-[#C2004F] transition-colors hover:border-[#C2004F] hover:bg-[#FFF5F8]"
                >
                  <span>{locale === "hi" ? "Poori Team" : "Meet Full Team"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {featuredTeam.map((member) => (
                  <Link
                    key={member.id}
                    href={`/team/${encodeURIComponent(member.slug)}`}
                    className="group overflow-hidden rounded-[22px] border border-[#F2D5DF] bg-white p-5 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-[#C2004F]/45 hover:shadow-md"
                  >
                    <div className="flex items-center gap-3.5">
                      {member.photo_url ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={member.photo_url}
                          alt={member.name}
                          loading="lazy"
                          className="h-14 w-14 shrink-0 rounded-2xl object-cover"
                        />
                      ) : (
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#D80A52] to-[#8A0030] font-display text-lg font-extrabold text-white">
                          {member.name.charAt(0).toUpperCase()}
                        </div>
                      )}

                      <div className="min-w-0">
                        <h3 className="truncate font-display text-base font-bold text-[#1A0B12] group-hover:text-[#C2004F]">
                          {member.name}
                        </h3>
                        <p className="truncate text-xs font-semibold text-[#C2004F]">
                          {member.role_title}
                        </p>
                      </div>
                    </div>

                    {member.short_bio && (
                      <p className="mt-3.5 line-clamp-2 text-xs leading-relaxed text-[#5C4D54]">
                        {member.short_bio}
                      </p>
                    )}
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Bottom CTA Banner */}
        <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8 sm:py-16 lg:px-12">
          <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-r from-[#1A0B12] via-[#4A0522] to-[#C2004F] p-7 text-white shadow-[0_28px_65px_-28px_rgba(194,0,79,0.5)] sm:p-10 lg:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-3xl"
            />
            <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                  {locale === "hi"
                    ? "Apna agla project Orvanta ke saath launch karein"
                    : "Ready to build and scale with Orvanta?"}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-white/80 sm:text-base">
                  {locale === "hi"
                    ? "Custom website, mobile app, AI workflow ya content studio — free strategy call book karein."
                    : "Tell us what you are building and get a clear roadmap with transparent INR & USD pricing within 24 hours."}
                </p>
              </div>

              <div className="flex w-full flex-wrap gap-3 lg:w-auto">
                <Link
                  href="/contact"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-extrabold text-[#1A0B12] transition-colors hover:bg-[#FFF0F5] sm:w-auto"
                >
                  <span>
                    {locale === "hi" ? "Humse Baat Karein" : "Work With Us"}
                  </span>
                  <ArrowRight className="h-4 w-4 text-[#C2004F]" />
                </Link>

                <Link
                  href="/services"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/10 sm:w-auto"
                >
                  <span>
                    {locale === "hi" ? "Services Dekhein" : "View Services"}
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer locale={locale} />
    </div>
  );
}