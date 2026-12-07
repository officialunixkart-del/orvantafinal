"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight, FolderOpen, Sparkles } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import type { PublicSample, PublicService } from "@/lib/public-data";

type ServiceInput = Pick<
  PublicService,
  "id" | "slug" | "title" | "short_desc" | "translations"
>;

const FALLBACK_SERVICES_LIST: ServiceInput[] = [
  {
    id: "web-development",
    slug: "web-development",
    title: "Web Development",
    short_desc:
      "High-speed Next.js websites, SaaS platforms, and conversion-focused storefronts engineered for scale.",
  },
  {
    id: "app-development",
    slug: "app-development",
    title: "App Development",
    short_desc:
      "Native-feel iOS and Android apps built with React Native and Flutter for startups and D2C brands.",
  },
  {
    id: "ai-automation",
    slug: "ai-automation",
    title: "AI Automation",
    short_desc:
      "24/7 WhatsApp AI sales agents, n8n workflows, and automated CRM pipelines that cut manual work.",
  },
];

function getViewAllLabel(slug: string, title: string, locale: Locale) {
  const s = slug.toLowerCase();
  if (s.includes("web")) {
    return locale === "hi" ? "Saari Websites Dekhein" : "View All Websites";
  }
  if (s.includes("app")) {
    return locale === "hi" ? "Saare Apps Dekhein" : "View All Apps";
  }
  if (s.includes("ai") || s.includes("auto")) {
    return locale === "hi"
      ? "Saare AI Workflows Dekhein"
      : "View All AI Automations";
  }
  if (s.includes("social")) {
    return locale === "hi" ? "Saare Campaigns Dekhein" : "View All Campaigns";
  }
  if (s.includes("video")) {
    return locale === "hi" ? "Saare Videos Dekhein" : "View All Videos";
  }
  return locale === "hi" ? `Saare ${title} Dekhein` : `View All ${title}`;
}

function SideEdgeNotch({
  side,
  fillColor,
}: {
  side: "left" | "right";
  fillColor: string;
}) {
  return (
    <svg
      viewBox="0 0 28 140"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute top-1/2 z-20 h-20 w-4 -translate-y-1/2 sm:h-28 sm:w-6 md:h-32 md:w-7 ${
        side === "left" ? "left-0" : "right-0 rotate-180"
      }`}
    >
      <path
        d="M0 0 C0 28 24 40 24 70 C24 100 0 112 0 140 L0 0 Z"
        fill={fillColor}
      />
    </svg>
  );
}

const REVEAL_WORDS = [
  "We",
  "engineer",
  "high-converting",
  "websites,",
  "mobile",
  "apps,",
  "and",
  "intelligent",
  "AI",
  "workflows",
  "built",
  "to",
  "help",
  "ambitious",
  "brands",
  "scale",
  "faster.",
];

export function ServicesStackSection({
  services = [],
  samples = [],
  locale = "en",
}: {
  services?: PublicService[];
  samples?: PublicSample[];
  locale?: Locale;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const pinSectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const revealSectionRef = useRef<HTMLDivElement>(null);

  const panelServices: ServiceInput[] =
    services.length > 0 ? services : FALLBACK_SERVICES_LIST;

  const servicesSignature = panelServices
    .map((s) => `${s.id}:${s.slug}:${s.title}`)
    .join("|");

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    const pinEl = pinSectionRef.current;
    const trackEl = trackRef.current;
    const revealEl = revealSectionRef.current;

    const ctx = gsap.context(() => {
      if (pinEl && trackEl && panelServices.length > 1) {
        const getScrollDistance = () =>
          Math.max(1, trackEl.scrollWidth - pinEl.clientWidth);

        const horizontalTween = gsap.to(trackEl, {
          x: () => -(trackEl.scrollWidth - pinEl.clientWidth),
          ease: "none",
          scrollTrigger: {
            trigger: pinEl,
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            end: () => `+=${getScrollDistance()}`,
          },
        });

        const panels = gsap.utils.toArray<HTMLElement>(".hs-panel", trackEl);
        panels.forEach((panel) => {
          const card = panel.querySelector<HTMLElement>(".hs-parallax-card");
          if (!card) return;

          gsap.fromTo(
            card,
            { y: () => (window.innerWidth < 768 ? 14 : 28) },
            {
              y: () => (window.innerWidth < 768 ? -14 : -28),
              ease: "none",
              scrollTrigger: {
                trigger: panel,
                containerAnimation: horizontalTween,
                start: "left right",
                end: "right left",
                scrub: true,
                invalidateOnRefresh: true,
              },
            }
          );
        });
      }

      if (revealEl) {
        const words = gsap.utils.toArray<HTMLElement>(
          ".reveal-word",
          revealEl
        );

        if (words.length > 0) {
          gsap.fromTo(
            words,
            { opacity: 0.2 },
            {
              opacity: 1,
              stagger: 0.08,
              ease: "none",
              scrollTrigger: {
                trigger: revealEl,
                start: "top 88%",
                end: "center 55%",
                scrub: true,
                invalidateOnRefresh: true,
              },
            }
          );
        }
      }
    }, rootRef);

    let rafId = 0;
    const ro =
      typeof ResizeObserver !== "undefined" && trackEl
        ? new ResizeObserver(() => {
            cancelAnimationFrame(rafId);
            rafId = requestAnimationFrame(() => {
              ScrollTrigger.refresh();
            });
          })
        : null;

    if (ro && trackEl) {
      ro.observe(trackEl);
    }

    return () => {
      cancelAnimationFrame(rafId);
      ro?.disconnect();
      ctx.revert();
    };
  }, [panelServices.length, servicesSignature]);

  return (
    <div id="services-stack" ref={rootRef} className="relative bg-[#0B090C]">
      {/* 1) Pinned Horizontal Scroll (Dynamic Panels: Black / White Alternating) */}
      <section
        ref={pinSectionRef}
        className="relative h-[100svh] w-full touch-pan-y overflow-hidden bg-[#0B090C]"
      >
        <div ref={trackRef} className="flex h-[100svh] w-max flex-row">
          {panelServices.map((service, idx) => {
            const isWhitePanel = idx % 2 === 1;
            const panelNumber = `/${String(idx + 1).padStart(2, "0")}`;
            const serviceSamples = samples.filter(
              (s) => s.service_id === service.id
            );
            const gridSamples = serviceSamples.slice(0, 6);

            const title =
              locale === "hi" && service.translations?.hi?.title
                ? service.translations.hi.title
                : service.title;

            const desc =
              locale === "hi" && service.translations?.hi?.short_desc
                ? service.translations.hi.short_desc
                : service.short_desc;

            const portfolioHref = `/portfolio?service=${service.slug}`;
            const detailsHref = `/services/${service.slug}`;
            const viewAllLabel = getViewAllLabel(
              service.slug,
              title,
              locale
            );

            return (
              <div
                key={service.id}
                className={`hs-panel relative flex h-[100svh] w-screen shrink-0 flex-col items-center justify-center px-5 py-4 sm:px-10 sm:py-6 md:px-12 md:py-8 ${
                  isWhitePanel
                    ? "rounded-[28px] bg-white text-[#1A0B12] sm:rounded-[38px] md:rounded-[48px]"
                    : "bg-[#0B090C] text-white"
                }`}
              >
                <SideEdgeNotch
                  side="left"
                  fillColor={isWhitePanel ? "#0B090C" : "#FFFFFF"}
                />
                <SideEdgeNotch
                  side="right"
                  fillColor={isWhitePanel ? "#0B090C" : "#FFFFFF"}
                />

                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-1/3 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl sm:h-80 sm:w-80 ${
                    isWhitePanel ? "bg-[#D80A52]/10" : "bg-[#D80A52]/18"
                  }`}
                />

                <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center xl:max-w-6xl">
                  <span
                    className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[10px] font-bold tracking-widest uppercase sm:px-4 sm:text-[11px] ${
                      isWhitePanel
                        ? "border-[#F5B7CB] bg-[#FFF0F5] text-[#C2004F]"
                        : "border-white/20 bg-white/10 text-[#FF9EC2]"
                    }`}
                  >
                    <span>{panelNumber}</span>
                    <span>•</span>
                    <span>ORVANTA SERVICE</span>
                  </span>

                  <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight sm:mt-3 sm:text-4xl lg:text-5xl">
                    {title}
                  </h2>

                  <p
                    className={`mt-1.5 line-clamp-2 max-w-2xl text-xs leading-relaxed sm:mt-2 sm:text-sm lg:text-base ${
                      isWhitePanel ? "text-[#5C4D54]" : "text-white/75"
                    }`}
                  >
                    {desc}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center justify-center gap-2 sm:mt-4 sm:gap-3">
                    <Link
                      href={portfolioHref}
                      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold shadow-md transition-transform hover:scale-[1.03] sm:px-5 sm:py-2 sm:text-sm ${
                        isWhitePanel
                          ? "bg-[#D80A52] text-white hover:bg-[#9E003B]"
                          : "bg-white text-[#1A0B12] hover:bg-[#FFF0F5]"
                      }`}
                    >
                      <span>{viewAllLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    </Link>

                    <Link
                      href={detailsHref}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors sm:px-4 sm:py-2 sm:text-sm ${
                        isWhitePanel
                          ? "border-[#1A0B12]/20 bg-[#FFF8FA] text-[#1A0B12] hover:border-[#D80A52] hover:text-[#D80A52]"
                          : "border-white/25 bg-white/10 text-white hover:bg-white/20"
                      }`}
                    >
                      <span>Full Details &amp; Pricing</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>

                  {/* Samples Grid: Mobile = 2 rows × 1 col | Laptop/Desktop = 2 rows × 3 cols */}
                  <div className="hs-parallax-card mt-4 w-full max-w-[300px] sm:mt-6 sm:max-w-[340px] lg:max-w-5xl">
                    {gridSamples.length > 0 ? (
                      <div className="grid grid-cols-1 gap-3 lg:grid-cols-3 lg:gap-4">
                        {gridSamples.map((sample, sIdx) => {
                          // Mobile shows max 2 items (2 rows × 1 col); Desktop shows up to 6 items (2 rows × 3 cols)
                          const mobileLimitClass =
                            sIdx >= 2 ? "hidden lg:block" : "block";

                          return (
                            <Link
                              key={sample.id}
                              href={`/portfolio/${sample.slug}`}
                              className={`group overflow-hidden rounded-[18px] border p-1.5 shadow-xl transition-transform duration-300 hover:-translate-y-1 sm:rounded-[20px] sm:p-2 ${mobileLimitClass} ${
                                isWhitePanel
                                  ? "border-[#1A0B12]/10 bg-[#FAF7F8]"
                                  : "border-white/15 bg-white/8 backdrop-blur-sm"
                              }`}
                            >
                              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[12px] sm:rounded-[14px]">
                                {sample.cover_url ? (
                                  // eslint-disable-next-line @next/next/no-img-element
                                  <img
                                    src={sample.cover_url}
                                    alt={sample.title}
                                    loading="lazy"
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                  />
                                ) : (
                                  <div
                                    className={`flex h-full flex-col items-center justify-center p-3 ${
                                      isWhitePanel
                                        ? "bg-[#FFF0F5] text-[#1A0B12]"
                                        : "bg-[#19141C] text-white"
                                    }`}
                                  >
                                    <span className="rounded-full bg-[#D80A52] px-2.5 py-0.5 text-[9px] font-bold uppercase text-white">
                                      {sample.tags?.[0] ?? title}
                                    </span>
                                    <p className="mt-1.5 line-clamp-1 font-display text-sm font-extrabold">
                                      {sample.title}
                                    </p>
                                  </div>
                                )}

                                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                                <div className="absolute inset-x-2.5 bottom-2 flex items-center justify-between gap-2 text-left sm:inset-x-3 sm:bottom-2.5">
                                  <div className="min-w-0">
                                    <span className="block truncate font-display text-xs font-bold text-white sm:text-[13px]">
                                      {sample.title}
                                    </span>
                                    {sample.tags?.[0] && (
                                      <span className="block truncate text-[9px] text-white/75 sm:text-[10px]">
                                        {sample.tags[0]}
                                      </span>
                                    )}
                                  </div>
                                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[9px] font-bold text-[#1A0B12] sm:px-2.5 sm:py-1 sm:text-[10px]">
                                    View
                                    <ArrowUpRight className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                                  </span>
                                </div>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    ) : (
                      <Link
                        href={detailsHref}
                        className={`mx-auto flex max-w-xl flex-col items-center justify-center gap-1.5 rounded-[20px] border border-dashed px-4 py-7 transition-colors sm:gap-2 sm:rounded-[24px] sm:px-6 sm:py-10 ${
                          isWhitePanel
                            ? "border-[#F5B7CB] bg-[#FFF8FA] text-[#5C4D54] hover:border-[#D80A52]"
                            : "border-white/20 bg-white/5 text-white/80 hover:border-white/40"
                        }`}
                      >
                        <FolderOpen className="h-5 w-5 opacity-80 sm:h-6 sm:w-6" />
                        <p className="font-display text-xs font-bold sm:text-base">
                          {locale === "hi"
                            ? `Admin Panel (/admin/samples) se ${title} sample upload karein`
                            : `Upload ${title} projects from Admin Panel to showcase here`}
                        </p>
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#D80A52] sm:text-xs">
                          Explore {title} Details
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 2) Scroll Text Reveal Section (Tightened Spacing) */}
      <section
        ref={revealSectionRef}
        className="relative flex min-h-[40svh] flex-col items-center justify-center bg-[#0B090C] px-4 py-8 text-center sm:min-h-[46svh] sm:px-8 sm:py-11 lg:px-12"
      >
        <div className="mx-auto max-w-5xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-3.5 py-1 text-[11px] font-semibold tracking-wider uppercase text-white/90 sm:px-4 sm:py-1.5 sm:text-xs">
            <Sparkles className="h-3.5 w-3.5 text-[#EC4899]" />
            <span>Your Creative Partner</span>
          </span>

          <h2 className="mt-4 font-display text-2xl leading-[1.22] font-extrabold tracking-tight text-white sm:mt-5 sm:text-5xl lg:text-6xl">
            {REVEAL_WORDS.map((word, idx) => {
              const isLastTwo = idx >= REVEAL_WORDS.length - 2;

              return (
                <span
                  key={`${word}-${idx}`}
                  className="reveal-word mr-[0.26em] inline-block opacity-20"
                >
                  {isLastTwo ? (
                    <span className="bg-gradient-to-r from-[#3B82F6] via-[#A855F7] to-[#EC4899] bg-clip-text text-transparent">
                      {word}
                    </span>
                  ) : (
                    word
                  )}
                </span>
              );
            })}
          </h2>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:mt-7 sm:gap-2.5">
            {panelServices.map((s) => (
              <Link
                key={s.id}
                href={`/services/${s.slug}`}
                className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[11px] font-medium text-white/80 transition-colors hover:border-[#EC4899]/60 hover:bg-white/10 hover:text-white sm:px-4 sm:text-xs"
              >
                {locale === "hi" && s.translations?.hi?.title
                  ? s.translations.hi.title
                  : s.title}
              </Link>
            ))}
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#3B82F6] via-[#A855F7] to-[#EC4899] px-4 py-1.5 text-[11px] font-bold text-white shadow-md transition-transform hover:scale-105 sm:px-5 sm:text-xs"
            >
              <span>All Portfolio Work</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}