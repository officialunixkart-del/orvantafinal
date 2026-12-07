import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Code2,
  Film,
  Gauge,
  Globe,
  Lock,
  Megaphone,
  Smartphone,
  Sparkles,
  Zap,
} from "lucide-react";
import { ScrollTypewriter } from "@/components/ui/scroll-typewriter";
import type { Locale } from "@/lib/i18n";
import type { PublicSample, PublicService } from "@/lib/public-data";

interface ShowcaseCardData {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  slug: string;
  coverUrl: string | null;
  theme: "light" | "dark" | "blush" | "slate";
}

const PRESET_METADATA: Record<
  string,
  {
    badge: string;
    headingLead: string;
    headingAccent: string;
    subtitle: string;
    chips: string[];
  }
> = {
  "web-development": {
    badge: "LIVE WEBSITE PORTFOLIO",
    headingLead: "See Our Websites",
    headingAccent: "in Action.",
    subtitle:
      "Explore live interactive previews of our custom high-performance websites built for speed, brand authority, and high conversions.",
    chips: [
      "Next.js & React 19",
      "Tailwind CSS & Motion",
      "Mobile-First Responsive",
      "99+ PageSpeed Score",
      "Sub-Second Loading",
      "SSL & Enterprise Security",
    ],
  },
  "app-development": {
    badge: "MOBILE APP PORTFOLIO",
    headingLead: "Mobile Apps Built",
    headingAccent: "for Scale.",
    subtitle:
      "Native iOS & Android apps and cross-platform experiences engineered with smooth animations, push notifications, and offline sync.",
    chips: [
      "iOS & Android",
      "React Native / Flutter",
      "UPI & Razorpay Ready",
      "60 FPS Fluid UI",
      "Real-Time Sync",
    ],
  },
  "ai-automation": {
    badge: "AI AUTOMATION & AGENTS",
    headingLead: "Intelligent Workflows",
    headingAccent: "on Autopilot.",
    subtitle:
      "24/7 WhatsApp AI agents, n8n/Make pipelines, and CRM automations that capture leads and cut manual work by 80%.",
    chips: [
      "n8n & Make Workflows",
      "WhatsApp AI Agents",
      "CRM Lead Sync",
      "OpenAI / Gemini APIs",
      "Zero Manual Ops",
    ],
  },
  "social-media-management": {
    badge: "SOCIAL GROWTH ENGINE",
    headingLead: "Campaigns Built to",
    headingAccent: "Convert.",
    subtitle:
      "Scroll-stopping reels, brand storytelling, and performance content calendars designed to turn attention into inbound leads.",
    chips: [
      "Content Calendars",
      "Reels & Short Form",
      "Audience Growth",
      "Analytics Reports",
    ],
  },
  "video-editing": {
    badge: "VIDEO EDITING STUDIO",
    headingLead: "High-Retention Edits",
    headingAccent: "That Hook.",
    subtitle:
      "YouTube long-form, dynamic reels, and SaaS product demos crafted with motion graphics, sound design, and crisp pacing.",
    chips: [
      "4K Motion Graphics",
      "Retention Pacing",
      "Sound Design",
      "Color Grading",
    ],
  },
};

function getBadgeIcon(slug: string) {
  if (slug.includes("app")) return <Smartphone className="h-3.5 w-3.5" />;
  if (slug.includes("ai")) return <Bot className="h-3.5 w-3.5" />;
  if (slug.includes("social")) return <Megaphone className="h-3.5 w-3.5" />;
  if (slug.includes("video")) return <Film className="h-3.5 w-3.5" />;
  return <Globe className="h-3.5 w-3.5" />;
}

function getChipIcon(idx: number) {
  const icons = [Code2, Sparkles, Smartphone, Gauge, Zap, Lock];
  const Icon = icons[idx % icons.length];
  return <Icon className="h-3.5 w-3.5 text-[#D80A52]" />;
}

const PREVIEW_THEME_CLASSES: Record<ShowcaseCardData["theme"], string> = {
  light: "bg-gradient-to-br from-[#FFFFFF] via-[#F7F7F9] to-[#ECEEF2] text-[#1A0B12]",
  blush: "bg-gradient-to-br from-[#FFF7F5] via-[#FFE9E1] to-[#FFD8C7] text-[#1A0B12]",
  slate: "bg-gradient-to-br from-[#161B26] via-[#1F2737] to-[#0E121A] text-white",
  dark: "bg-gradient-to-br from-[#0B0B0D] via-[#16161B] to-[#050507] text-white",
};

const TILT_CLASSES = [
  "lg:-rotate-2",
  "lg:rotate-1.5 lg:translate-y-1",
  "lg:-rotate-1",
  "lg:rotate-2 lg:translate-y-0.5",
];

function getGridClass(count: number) {
  if (count === 1) return "mx-auto max-w-sm grid-cols-1";
  if (count === 2) return "mx-auto max-w-3xl grid-cols-2";
  if (count === 3) return "mx-auto max-w-5xl grid-cols-2 lg:grid-cols-3";
  return "grid-cols-2 lg:grid-cols-4";
}

export function CategoryShowcases({
  services,
  samples,
  locale,
}: {
  services: PublicService[];
  samples: PublicSample[];
  locale: Locale;
}) {
  const servicesWithSamples = services
    .map((service) => ({
      service,
      serviceSamples: samples.filter((s) => s.service_id === service.id),
    }))
    .filter((entry) => entry.serviceSamples.length > 0);

  if (servicesWithSamples.length === 0) {
    return null;
  }

  const themes: ShowcaseCardData["theme"][] = [
    "blush",
    "light",
    "slate",
    "dark",
  ];

  return (
    <div className="divide-y divide-[#1A0B12]/6">
      {servicesWithSamples.map(({ service, serviceSamples }, sectionIdx) => {
        const preset = PRESET_METADATA[service.slug];

        const cards: ShowcaseCardData[] = serviceSamples
          .slice(0, 4)
          .map((s, i) => ({
            id: s.id,
            title: s.title,
            subtitle: s.description || service.short_desc,
            tag: s.tags?.[0] ?? service.title,
            slug: s.slug,
            coverUrl: s.cover_url,
            theme: themes[i % themes.length],
          }));

        const badge = preset?.badge ?? `${service.title.toUpperCase()} PORTFOLIO`;
        const headingLead = preset?.headingLead ?? `Explore Our ${service.title}`;
        const headingAccent = preset?.headingAccent ?? "Work.";
        const subtitle =
          locale === "hi" && service.translations?.hi?.short_desc
            ? service.translations.hi.short_desc
            : preset?.subtitle ?? service.short_desc;
        const chips = preset?.chips ?? [
          "Production Ready",
          "Fast Delivery",
          "Modern Stack",
          "Verified Quality",
        ];

        const isAltBg = sectionIdx % 2 === 1;

        return (
          <section
            key={service.id}
            id={`showcase-${service.slug}`}
            className={`${
              isAltBg ? "bg-[#FFF8FA]" : "bg-[#FAF9F7]"
            } px-4 py-7 sm:px-8 sm:py-10 lg:px-12`}
          >
            <div className="mx-auto w-full max-w-[1440px]">
              {/* Header */}
              <div className="mx-auto max-w-2xl text-center">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F5B7CB] bg-[#FFF0F5] px-4 py-1 text-[11px] font-bold tracking-widest uppercase text-[#C2004F]">
                  {getBadgeIcon(service.slug)}
                  <span>{badge}</span>
                </span>

                <h2 className="mt-2.5 font-display text-3xl font-extrabold tracking-tight text-[#1A0B12] sm:text-5xl">
                  <ScrollTypewriter
                    lead={headingLead}
                    accent={headingAccent}
                    accentClassName="font-editorial font-semibold text-[#D80A52] italic"
                  />
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-[#5C4D54] sm:text-base">
                  {subtitle}
                </p>
              </div>

              {/* Tech Feature Chips */}
              <div className="mx-auto mt-4 grid max-w-md grid-cols-2 gap-2 sm:flex sm:max-w-none sm:flex-wrap sm:items-center sm:justify-center sm:gap-2.5">
                {chips.map((chip, idx) => (
                  <span
                    key={chip}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#F5B7CB]/70 bg-white px-2.5 py-1.5 text-[11px] font-medium text-[#1A0B12]/80 shadow-2xs sm:px-3.5 sm:text-xs"
                  >
                    <span className="shrink-0">{getChipIcon(idx)}</span>
                    <span className="truncate">{chip}</span>
                  </span>
                ))}
              </div>

              {/* Clothesline Hanging String + Admin-Added Polaroid Cards */}
              <div className="relative mt-6 pt-3 sm:mt-8">
                {/* Hanging Clothesline Wire (Desktop) */}
                <svg
                  viewBox="0 0 1440 36"
                  fill="none"
                  className="pointer-events-none absolute top-0 left-0 hidden h-8 w-full lg:block"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M40 12 Q360 28 720 16 T1400 14"
                    stroke="#1A0B12"
                    strokeOpacity="0.28"
                    strokeWidth="1.5"
                  />
                </svg>

                {/* Real Admin Samples Grid */}
                <div className={`grid gap-4 sm:gap-6 ${getGridClass(cards.length)}`}>
                  {cards.map((card, cardIdx) => (
                    <Link
                      key={card.id}
                      href={`/portfolio/${card.slug}`}
                      className={`group relative flex flex-col rounded-2xl border border-[#1A0B12]/6 bg-white p-2.5 shadow-[0_18px_40px_-14px_rgba(26,11,18,0.16)] transition-all duration-300 hover:z-20 hover:rotate-0 hover:-translate-y-1.5 sm:p-3.5 ${
                        TILT_CLASSES[cardIdx % TILT_CLASSES.length]
                      }`}
                    >
                      {/* Terracotta / Coral Clothespin Clip */}
                      <span
                        aria-hidden="true"
                        className="absolute -top-3.5 left-1/2 z-20 h-6 w-2.5 -translate-x-1/2 rounded-sm bg-gradient-to-b from-[#FF6B4A] to-[#D80A52] shadow-sm sm:-top-4 sm:h-7 sm:w-3"
                      />

                      {/* Inner Preview Window */}
                      <div
                        className={`relative aspect-4/3 w-full overflow-hidden rounded-xl border border-[#1A0B12]/6 ${PREVIEW_THEME_CLASSES[card.theme]}`}
                      >
                        {card.coverUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={card.coverUrl}
                            alt={card.title}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full flex-col justify-between p-3 sm:p-4">
                            <div className="flex items-center justify-between">
                              <span
                                className={`rounded-full px-2 py-0.5 text-[9px] font-bold uppercase ${
                                  card.theme === "dark" || card.theme === "slate"
                                    ? "bg-white/15 text-white"
                                    : "bg-white text-[#C2004F] shadow-2xs"
                                }`}
                              >
                                {card.tag}
                              </span>
                              <span className="text-[9px] font-bold tracking-wider opacity-55">
                                ORVANTA
                              </span>
                            </div>

                            <div className="my-auto text-center">
                              <p className="font-display text-sm font-extrabold tracking-tight sm:text-lg">
                                {card.title}
                              </p>
                            </div>

                            <div className="flex items-center justify-between text-[9px] opacity-60">
                              <span>Live Preview</span>
                              <span>↗</span>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Polaroid Caption Area */}
                      <div className="px-1 pt-2.5 pb-1 text-left">
                        <h3 className="truncate font-display text-sm font-bold text-[#1A0B12] group-hover:text-[#D80A52] sm:text-base">
                          {card.title}
                        </h3>
                        <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-[#5C4D54] sm:text-xs">
                          {card.subtitle}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* See More Button */}
              <div className="mt-6 flex justify-center">
                <Link
                  href={`/portfolio?service=${service.slug}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[#D80A52]/40 bg-white px-7 py-2.5 text-sm font-semibold text-[#C2004F] shadow-xs transition-all hover:bg-[#D80A52] hover:text-white"
                >
                  <span>
                    {locale === "hi"
                      ? `Aur ${service.title} Projects Dekhein`
                      : `See More ${service.title}`}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}