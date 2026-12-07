"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowRight, Radio, Sparkles } from "lucide-react";
import type { PublicService } from "@/lib/public-data";
import type { Locale } from "@/lib/i18n";

const CARD_PALETTES = [
  "from-[#B8895C] via-[#9E7047] to-[#6E4A2B] text-white",
  "from-[#8CF0E4] via-[#5EE2D4] to-[#2BB8AA] text-[#0E2421]",
  "from-[#8B6B5C] via-[#664A3E] to-[#3A2820] text-white",
  "from-[#D80A52] via-[#B40845] to-[#6E042A] text-white",
  "from-[#1E2538] via-[#131826] to-[#0B0E17] text-white",
];

export function ServicesArcSlider({
  services,
  locale,
}: {
  services: PublicService[];
  locale: Locale;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startXRef = useRef<number | null>(null);
  const movedRef = useRef(false);

  if (services.length === 0) return null;

  const total = services.length;
  const wrapIndex = (idx: number) => ((idx % total) + total) % total;

  function prev() {
    setActiveIndex((i) => wrapIndex(i - 1));
  }

  function next() {
    setActiveIndex((i) => wrapIndex(i + 1));
  }

  function handlePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if ((e.target as HTMLElement).closest("a, button")) return;
    startXRef.current = e.clientX;
    movedRef.current = false;
    setIsDragging(true);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture is unsupported
    }
  }

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!isDragging || startXRef.current === null) return;
    const delta = e.clientX - startXRef.current;
    if (Math.abs(delta) > 6) {
      movedRef.current = true;
    }
    const clamped = Math.max(-280, Math.min(280, delta));
    setDragX(clamped);
  }

  function finishDrag(e: React.PointerEvent<HTMLDivElement>) {
    if (!isDragging) return;
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore if pointer already released
    }
    if (dragX > 55) {
      prev();
    } else if (dragX < -55) {
      next();
    }
    startXRef.current = null;
    setIsDragging(false);
    setDragX(0);
  }

  const dragProgress = dragX / 260;
  const slots = [-3, -2, -1, 0, 1, 2, 3];

  return (
    <section
      id="services"
      className="relative overflow-x-clip bg-[#FFF8FA] pt-18 pb-14 sm:pt-22 sm:pb-20"
    >
      {/* Section Heading */}
      <div className="mx-auto mb-10 max-w-2xl px-4 text-center sm:mb-12 sm:px-8">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F5B7CB] bg-[#FFF0F5] px-4 py-1 text-[11px] font-bold tracking-widest uppercase text-[#C2004F]">
          <Sparkles className="h-3.5 w-3.5" />
          OUR SERVICES
        </span>

        <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#1A0B12] sm:text-5xl">
          End-to-End Digital{" "}
          <span className="font-editorial font-semibold text-[#D80A52] italic">
            Solutions.
          </span>
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-[#5C4D54] sm:text-base">
          {locale === "hi"
            ? "Modern web design aur mobile apps se lekar intelligent AI automation workflows tak — sab ek hi studio mein."
            : "From modern web design and native mobile apps to intelligent AI automation workflows, we engineer digital products that drive measurable business growth."}
        </p>
      </div>

      {/* Curved Dotted Half-Circular Arc Background */}
      <svg
        viewBox="0 0 1440 260"
        fill="none"
        className="pointer-events-none absolute top-56 left-0 w-full opacity-55 sm:top-60"
        aria-hidden="true"
      >
        <path
          d="M-80 250 Q720 -45 1520 250"
          stroke="#C2004F"
          strokeOpacity="0.28"
          strokeWidth="2"
          strokeDasharray="3 12"
        />
      </svg>

      {/* Interactive Draggable Arc Stage (Full Width Edge-to-Edge) */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        style={{ touchAction: "pan-y" }}
        className="relative flex h-[500px] w-full cursor-grab items-start justify-center pt-4 select-none active:cursor-grabbing sm:h-[600px] sm:pt-6"
      >
        {slots.map((slotOffset) => {
          const index = wrapIndex(activeIndex + slotOffset);
          const service = services[index];
          const palette = CARD_PALETTES[index % CARD_PALETTES.length];
          const hasCover = Boolean(service.cover_url);

          const pos = slotOffset + dragProgress;
          const absPos = Math.abs(pos);
          const isCenter = slotOffset === 0;

          const rotateDeg = pos * 8;
          const arcDropPx = pos * pos * 24;
          const scale = Math.max(0.72, 1 - absPos * 0.1);
          const opacity = absPos > 2.65 ? 0 : Math.max(0.45, 1 - absPos * 0.2);
          const zIndex = Math.round(40 - absPos * 10);

          const desc =
            locale === "hi" && service.translations?.hi?.short_desc
              ? service.translations.hi.short_desc
              : service.short_desc;

          return (
            <div
              key={`${slotOffset}-${service.id}`}
              onClick={() => {
                if (movedRef.current) return;
                if (slotOffset < 0) prev();
                if (slotOffset > 0) next();
              }}
              style={{
                transform: `translateX(calc(${pos} * var(--arc-step, 235px))) translateY(${arcDropPx}px) rotate(${rotateDeg}deg) scale(${scale})`,
                opacity,
                zIndex,
                transition: isDragging
                  ? "none"
                  : "transform 460ms cubic-bezier(0.22, 1, 0.36, 1), opacity 350ms ease",
              }}
              className={`[--arc-step:235px] sm:[--arc-step:395px] absolute flex h-[370px] w-[265px] flex-col justify-between overflow-hidden rounded-[28px] bg-gradient-to-b p-5 shadow-2xl sm:h-[440px] sm:w-[410px] sm:p-7 ${
                hasCover ? "text-white" : palette
              } ${!isCenter ? "cursor-pointer" : ""}`}
            >
              {/* Admin-uploaded Cover Image Background */}
              {service.cover_url ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={service.cover_url}
                    alt={service.title}
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 via-45% to-transparent" />
                </>
              ) : (
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
              )}

              {/* Top Live Pill */}
              <div className="relative z-10 flex items-center justify-center gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FF2E3B] text-white shadow-sm">
                  <Radio className="h-4 w-4" />
                </span>
                <span className="rounded-full bg-white px-3.5 py-1 text-xs font-bold text-[#1A0B12] shadow-xs">
                  {isCenter ? "Live Service" : "Explore"}
                </span>
              </div>

              {/* Center Copy */}
              <div className="relative z-10 my-auto text-center">
                <h3 className="font-display text-xl font-extrabold tracking-tight sm:text-3xl">
                  {service.title}
                </h3>
                <p className="mx-auto mt-2.5 line-clamp-3 max-w-xs text-xs leading-relaxed opacity-90 sm:text-sm">
                  {desc}
                </p>
              </div>

              {/* Mini Mockup Preview Card Inside */}
              <div className="relative z-10 rounded-2xl border border-white/25 bg-[#0F172A]/95 p-3.5 text-left text-white shadow-xl backdrop-blur-xs sm:p-4">
                <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-white/60">
                  <span>ORVANTA STUDIO</span>
                  <span>
                    {service.starting_price !== null
                      ? `From ₹${service.starting_price.toLocaleString("en-IN")}`
                      : "Custom Quote"}
                  </span>
                </div>
                <div className="mt-2 flex items-center justify-between gap-2">
                  <span className="truncate font-display text-xs font-bold sm:text-sm">
                    {service.title}
                  </span>
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white px-3 py-1.5 text-[11px] font-bold text-[#1A0B12] hover:bg-[#FFF0F5]"
                  >
                    <span>View</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}

        {/* Floating DRAG Circle Handle */}
        <div
          style={{
            transform: `translateX(${dragX * 0.25}px)`,
            transition: isDragging ? "none" : "transform 300ms ease",
          }}
          className="pointer-events-none absolute top-[244px] left-1/2 z-40 hidden -translate-y-1/2 translate-x-[195px] items-center gap-2 md:flex"
        >
          <span className="h-2 w-2 rounded-full bg-[#1A0B12]" />
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#0B0F1A] text-[11px] font-bold tracking-widest text-white shadow-xl">
            DRAG
          </span>
          <span className="h-2 w-2 rounded-full bg-[#1A0B12]" />
        </div>
      </div>
    </section>
  );
}