"use client";

import { useEffect, useRef, useState } from "react";
import { Award, Check, Rocket, ShieldCheck, Star } from "lucide-react";

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="ig-orb" x1="2" y1="22" x2="22" y2="2" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F58529" />
          <stop offset="50%" stopColor="#DD2A7B" />
          <stop offset="100%" stopColor="#8134AF" />
        </linearGradient>
      </defs>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" stroke="url(#ig-orb)" strokeWidth="2" />
      <circle cx="12" cy="12" r="4.2" stroke="url(#ig-orb)" strokeWidth="2" />
      <circle cx="17.5" cy="6.5" r="1.2" fill="#DD2A7B" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2" y="5" width="20" height="14" rx="4.5" fill="#FF0000" />
      <path d="M10 9L15.5 12L10 15V9Z" fill="#FFFFFF" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="4.5" fill="#0A66C2" />
      <circle cx="7.5" cy="8" r="1.3" fill="#FFFFFF" />
      <path d="M6.4 10.8H8.6V17.5H6.4V10.8Z" fill="#FFFFFF" />
      <path
        d="M11 10.8H13.1V11.8C13.5 11.1 14.3 10.6 15.4 10.6C17.2 10.6 18 11.8 18 13.8V17.5H15.8V14.1C15.8 13.1 15.4 12.5 14.5 12.5C13.6 12.5 13.2 13.1 13.2 14.1V17.5H11V10.8Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#1877F2" />
      <path
        d="M13.4 19V12.6H15.5L15.8 10.1H13.4V8.5C13.4 7.8 13.6 7.3 14.6 7.3H15.9V5.1C15.6 5.1 14.8 5 13.9 5C12 5 10.7 6.2 10.7 8.3V10.1H8.6V12.6H10.7V19H13.4Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

const INITIAL_TRAFFIC = {
  instagram: 842_310,
  youtube: 1_248_520,
  linkedin: 315_490,
  facebook: 568_140,
};

function formatTraffic(count: number): string {
  if (count >= 1_000_000) {
    return `${(count / 1_000_000).toFixed(2)}M+`;
  }
  return `${count.toLocaleString("en-IN")}+`;
}

export function OrbitalStats() {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0.35);
  const [traffic, setTraffic] = useState(INITIAL_TRAFFIC);

  // Real-time social traffic counter (1 Lakh to Millions)
  useEffect(() => {
    const id = setInterval(() => {
      setTraffic((prev) => ({
        instagram: prev.instagram + Math.floor(Math.random() * 14) + 3,
        youtube: prev.youtube + Math.floor(Math.random() * 21) + 5,
        linkedin: prev.linkedin + Math.floor(Math.random() * 7) + 1,
        facebook: prev.facebook + Math.floor(Math.random() * 11) + 2,
      }));
    }, 2200);
    return () => clearInterval(id);
  }, []);

  // Scroll-driven radial expansion from center of circle outward
  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      // 0 when section top enters bottom of viewport, 1 when centered/past mid
      const raw = (vh - rect.top) / (vh * 0.72);
      const clamped = Math.max(0.22, Math.min(1, raw));
      setScrollProgress(clamped);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // 4 quadrant orbital nodes (tx/ty scale smoothly outward with scrollProgress)
  const orbitalSocials = [
    {
      name: "Instagram",
      value: formatTraffic(traffic.instagram),
      icon: <InstagramIcon />,
      // Top-Left quadrant
      xMob: -88,
      yMob: -115,
      xDesk: -255,
      yDesk: -115,
    },
    {
      name: "YouTube",
      value: formatTraffic(traffic.youtube),
      icon: <YouTubeIcon />,
      // Top-Right quadrant
      xMob: 88,
      yMob: -115,
      xDesk: 255,
      yDesk: -115,
    },
    {
      name: "LinkedIn",
      value: formatTraffic(traffic.linkedin),
      icon: <LinkedInIcon />,
      // Bottom-Left quadrant
      xMob: -88,
      yMob: 115,
      xDesk: -275,
      yDesk: 95,
    },
    {
      name: "Facebook",
      value: formatTraffic(traffic.facebook),
      icon: <FacebookIcon />,
      // Bottom-Right quadrant
      xMob: 88,
      yMob: 115,
      xDesk: 275,
      yDesk: 95,
    },
  ];

  const ringScale = 0.68 + scrollProgress * 0.32;

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-white px-4 py-14 sm:px-8 sm:py-20 lg:px-12"
    >
      <div className="relative mx-auto flex h-[390px] w-full max-w-[1100px] items-center justify-center sm:h-[430px]">
        {/* Expanding Outer Orbital Ring */}
        <div
          style={{
            transform: `scale(${ringScale})`,
            transition: "transform 120ms ease-out",
          }}
          className="pointer-events-none absolute h-[320px] w-[320px] rounded-full border border-[#C2004F]/15 sm:h-[520px] sm:w-[520px]"
        >
          <div className="animate-orbit-slow absolute inset-0 rounded-full border-t-2 border-r border-transparent border-t-[#C2004F]/45 border-r-[#FF6B4A]/30" />
        </div>

        {/* Expanding Inner Orbital Ring */}
        <div
          style={{
            transform: `scale(${0.6 + scrollProgress * 0.4})`,
            transition: "transform 120ms ease-out",
          }}
          className="pointer-events-none absolute h-[215px] w-[215px] rounded-full border border-[#C2004F]/12 sm:h-[360px] sm:w-[360px]"
        >
          <span className="absolute top-8 left-6 h-2 w-2 rounded-full bg-[#C2004F]" />
        </div>

        {/* Top-Center Orbital Pill: 5+ yrs experience */}
        <div
          style={{
            transform: `translateY(${-165 * scrollProgress}px) scale(${0.85 + scrollProgress * 0.15})`,
            opacity: 0.4 + scrollProgress * 0.6,
            transition: "transform 120ms ease-out, opacity 120ms ease-out",
          }}
          className="absolute z-10 flex items-center gap-1.5 rounded-full border border-[#1A0B12]/8 bg-white px-3.5 py-1.5 text-[11px] font-semibold text-[#1A0B12] shadow-md sm:text-xs"
        >
          <Award className="h-3.5 w-3.5 text-[#C2004F]" />
          <span>5+ yrs experience</span>
        </div>

        {/* Desktop-only Extra Trust Pills on Outer Ring */}
        <div
          style={{
            transform: `translate(${-365 * scrollProgress}px, ${-10 * scrollProgress}px) scale(${0.8 + scrollProgress * 0.2})`,
            opacity: scrollProgress,
          }}
          className="absolute z-10 hidden items-center gap-2 rounded-full border border-[#F5B7CB] bg-[#FFF0F5] px-4 py-1.5 text-xs font-bold text-[#C2004F] shadow-md lg:flex"
        >
          <Rocket className="h-3.5 w-3.5" />
          <span>Site launched</span>
        </div>

        <div
          style={{
            transform: `translate(${365 * scrollProgress}px, ${-10 * scrollProgress}px) scale(${0.8 + scrollProgress * 0.2})`,
            opacity: scrollProgress,
          }}
          className="absolute z-10 hidden items-center gap-2 rounded-full border border-[#1A0B12]/8 bg-white px-4 py-1.5 text-xs font-semibold text-[#1A0B12] shadow-md lg:flex"
        >
          <ShieldCheck className="h-3.5 w-3.5 text-[#C2004F]" />
          <span>Clear price</span>
        </div>

        <div
          style={{
            transform: `translateY(${175 * scrollProgress}px) scale(${0.85 + scrollProgress * 0.15})`,
            opacity: 0.4 + scrollProgress * 0.6,
          }}
          className="absolute z-10 flex items-center gap-2 rounded-full border border-[#1A0B12]/8 bg-white px-3.5 py-1.5 text-[11px] font-semibold text-[#1A0B12] shadow-md sm:text-xs"
        >
          <Star className="h-3.5 w-3.5 fill-[#D80A52] text-[#D80A52]" />
          <span>5.0 reviews</span>
          <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#FFF0F5] text-[#C2004F]">
            <Check className="h-2.5 w-2.5" />
          </span>
        </div>

        {/* 4 Real-Time Social Traffic Nodes Radiating From Inside Circle Outward */}
        {orbitalSocials.map((node) => (
          <div
            key={node.name}
            style={
              {
                "--tx-mob": `${node.xMob * scrollProgress}px`,
                "--ty-mob": `${node.yMob * scrollProgress}px`,
                "--tx-desk": `${node.xDesk * scrollProgress}px`,
                "--ty-desk": `${node.yDesk * scrollProgress}px`,
                "--node-scale": `${0.75 + scrollProgress * 0.25}`,
                opacity: 0.35 + scrollProgress * 0.65,
                transition: "transform 120ms ease-out, opacity 120ms ease-out",
              } as React.CSSProperties
            }
            className="absolute z-20 flex [transform:translate(var(--tx-mob),var(--ty-mob))_scale(var(--node-scale))] items-center gap-2 rounded-2xl border border-[#1A0B12]/8 bg-white/95 px-2.5 py-2 shadow-[0_14px_32px_-12px_rgba(26,11,18,0.16)] backdrop-blur-xs sm:[transform:translate(var(--tx-desk),var(--ty-desk))_scale(var(--node-scale))] sm:gap-3 sm:px-4 sm:py-2.5"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#FFF8FA] sm:h-9 sm:w-9">
              {node.icon}
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-display text-[11px] font-bold text-[#1A0B12] sm:text-xs">
                  {node.name}
                </span>
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
              </div>
              <p className="font-display text-xs font-extrabold tabular-nums text-[#C2004F] sm:text-sm">
                {node.value}
              </p>
            </div>
          </div>
        ))}

        {/* Center Metrics (Fixed in the Heart of the Circle, Zero Overlap) */}
        <div className="relative z-30 grid grid-cols-3 gap-4 rounded-3xl bg-white/85 px-4 py-3 text-center backdrop-blur-xs sm:gap-12 sm:px-6">
          <div>
            <p className="font-display text-2xl font-extrabold tracking-tight text-[#1A0B12] sm:text-4xl">
              150+
            </p>
            <p className="mt-1 text-[10px] leading-snug text-[#1A0B12]/60 sm:text-xs">
              Projects
              <br />
              completed
            </p>
          </div>
          <div>
            <p className="font-display text-2xl font-extrabold tracking-tight text-[#1A0B12] sm:text-4xl">
              200+
            </p>
            <p className="mt-1 text-[10px] leading-snug text-[#1A0B12]/60 sm:text-xs">
              Happy clients
            </p>
          </div>
          <div>
            <p className="font-display text-2xl font-extrabold tracking-tight text-[#1A0B12] sm:text-4xl">
              5.0
            </p>
            <p className="mt-1 text-[10px] leading-snug text-[#1A0B12]/60 sm:text-xs">
              Client rating
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
