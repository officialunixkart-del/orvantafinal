"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, type PanInfo } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Mail,
  RotateCw,
  Users,
} from "lucide-react";
import { ScrollTypewriter } from "@/components/ui/scroll-typewriter";
import type { PublicTeamMember } from "@/lib/public-data";
import type { Locale } from "@/lib/i18n";

const FALLBACK_TEAM: PublicTeamMember[] = [
  {
    id: "tm-1",
    name: "Sachin Kumar",
    slug: "",
    role_title: "Founder & Full-Stack Lead",
    photo_url: null,
    short_bio:
      "Architecting high-speed Next.js platforms, SaaS products, and scalable backends.",
    bio: "",
    skills: ["Next.js", "Supabase", "System Design"],
    socials: {},
    email: "sachin@orvanta.in",
    show_email: true,
    is_featured: true,
  },
  {
    id: "tm-2",
    name: "Aarav Sharma",
    slug: "",
    role_title: "Mobile App Engineer",
    photo_url: null,
    short_bio:
      "Building smooth 60 FPS Android & iOS apps with React Native and Flutter.",
    bio: "",
    skills: ["React Native", "Flutter", "APIs"],
    socials: {},
    email: "aarav@orvanta.in",
    show_email: true,
    is_featured: false,
  },
  {
    id: "tm-3",
    name: "Ananya Verma",
    slug: "",
    role_title: "AI Automation Specialist",
    photo_url: null,
    short_bio:
      "Designing n8n, Make, and WhatsApp AI agent pipelines that run 24/7.",
    bio: "",
    skills: ["n8n", "AI Agents", "CRM Sync"],
    socials: {},
    email: "ananya@orvanta.in",
    show_email: true,
    is_featured: false,
  },
  {
    id: "tm-4",
    name: "Rohan Mehta",
    slug: "",
    role_title: "Video & Social Creative",
    photo_url: null,
    short_bio:
      "Crafting high-retention YouTube films, reels, and brand growth campaigns.",
    bio: "",
    skills: ["Motion", "Reels", "Growth"],
    socials: {},
    email: "rohan@orvanta.in",
    show_email: true,
    is_featured: false,
  },
];

const PASTEL_AVATAR_BACKDROPS = [
  "bg-gradient-to-br from-[#FFF0F5] via-[#FFE2EC] to-[#FBCFE8]",
  "bg-gradient-to-br from-[#FFF5F0] via-[#FFE4D8] to-[#FFD0BE]",
  "bg-gradient-to-br from-[#FDF2F8] via-[#FCE7F3] to-[#F5D0FE]",
  "bg-gradient-to-br from-[#FFF8F0] via-[#FFEDD5] to-[#FED7AA]",
];

const HANGING_TILTS = [-2.2, 1.9, 0, -1.9, 2.2];

function isFounderMember(member: PublicTeamMember): boolean {
  return (
    Boolean(member.is_featured) ||
    member.role_title.toLowerCase().includes("founder")
  );
}

function getWrappedOffset(index: number, active: number, total: number) {
  let diff = index - active;
  const half = Math.floor(total / 2);
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

function normalizeLinkedinUrl(raw?: string | null): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;

  const lower = trimmed.toLowerCase();
  if (lower.startsWith("javascript:") || lower.startsWith("data:")) {
    return null;
  }
  if (lower.startsWith("http://") || lower.startsWith("https://")) {
    return trimmed;
  }
  if (lower.includes("linkedin.com")) {
    return `https://${trimmed.replace(/^\/+/, "")}`;
  }
  const handle = trimmed.replace(/^@/, "").replace(/^\/+/, "");
  return `https://www.linkedin.com/in/${encodeURIComponent(handle)}`;
}

function LinkedInBadgeIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      <rect width="24" height="24" rx="5" fill="#0A66C2" />
      <path
        d="M7.5 10.25V17.5M7.5 7V7.01M11.25 17.5V10.25M11.25 13C11.25 11.48 12.48 10.25 14 10.25C15.52 10.25 16.75 11.48 16.75 13V17.5"
        stroke="#FFFFFF"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MiniQrCode({ seed }: { seed: string }) {
  const hash = useMemo(() => {
    let h = 2166136261;
    for (let i = 0; i < seed.length; i += 1) {
      h ^= seed.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return Math.abs(h);
  }, [seed]);

  const cells: { x: number; y: number }[] = [];
  for (let r = 0; r < 7; r += 1) {
    for (let c = 0; c < 7; c += 1) {
      const inTopLeft = r < 3 && c < 3;
      const inTopRight = r < 3 && c > 3;
      const inBottomLeft = r > 3 && c < 3;
      if (inTopLeft || inTopRight || inBottomLeft) continue;
      if (((hash >> ((r * 7 + c) % 24)) & 1) === 1 || (r + c) % 3 === 0) {
        cells.push({ x: c * 4 + 2, y: r * 4 + 2 });
      }
    }
  }

  return (
    <svg
      viewBox="0 0 32 32"
      className="h-9 w-9 shrink-0 rounded-lg bg-white/95 p-1 shadow-xs xl:h-10 xl:w-10"
      aria-label="Member profile QR"
    >
      <rect x="2" y="2" width="8" height="8" rx="1.5" fill="#1A0B12" />
      <rect x="4" y="4" width="4" height="4" rx="0.8" fill="#FFFFFF" />
      <rect x="5" y="5" width="2" height="2" fill="#C2004F" />

      <rect x="22" y="2" width="8" height="8" rx="1.5" fill="#1A0B12" />
      <rect x="24" y="4" width="4" height="4" rx="0.8" fill="#FFFFFF" />
      <rect x="25" y="5" width="2" height="2" fill="#C2004F" />

      <rect x="2" y="22" width="8" height="8" rx="1.5" fill="#1A0B12" />
      <rect x="4" y="24" width="4" height="4" rx="0.8" fill="#FFFFFF" />
      <rect x="5" y="25" width="2" height="2" fill="#C2004F" />

      {cells.map((cell, i) => (
        <rect
          key={i}
          x={cell.x}
          y={cell.y}
          width="3"
          height="3"
          rx="0.6"
          fill="#1A0B12"
        />
      ))}
    </svg>
  );
}

function HangingIdCard({
  member,
  index,
  canFlip = true,
  onSelectOffCenter,
}: {
  member: PublicTeamMember;
  index: number;
  canFlip?: boolean;
  onSelectOffCenter?: () => void;
}) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [holoPos, setHoloPos] = useState({ x: 50, y: 50 });

  const href = member.slug ? `/team/${member.slug}` : "/team";
  const initials = member.name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const isFounder = isFounderMember(member);
  const baseTilt = isFounder
    ? 0
    : HANGING_TILTS[index % HANGING_TILTS.length];
  const pastelBg =
    PASTEL_AVATAR_BACKDROPS[index % PASTEL_AVATAR_BACKDROPS.length];

  const displayEmail =
    member.show_email && member.email ? member.email : "teamorvanta@gmail.com";

  const linkedinUrl = normalizeLinkedinUrl(
    member.socials?.linkedin ?? member.socials?.LinkedIn ?? null
  );

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
    setHoloPos({ x, y });
  }

  function handleCardTap() {
    if (!canFlip && onSelectOffCenter) {
      onSelectOffCenter();
      return;
    }
    setIsFlipped((prev) => !prev);
  }

  return (
    <div className="relative flex w-full flex-col items-center">
      {/* Metal Clip & Wire Anchor — Always centered directly on the top wire */}
      <div
        aria-hidden="true"
        className="relative z-20 -mb-3 flex flex-col items-center"
      >
        <div className="h-2.5 w-2.5 rounded-full border-2 border-[#C2004F]/60 bg-white shadow-xs" />
        <div className="-mt-1 flex h-6 w-5 flex-col items-center justify-between rounded-sm border border-zinc-400/80 bg-gradient-to-b from-zinc-100 via-zinc-300 to-zinc-500 p-0.5 shadow-md">
          <span className="h-1 w-3 rounded-full bg-zinc-600/50" />
          <span className="h-1.5 w-2.5 rounded-xs bg-zinc-700/70" />
        </div>
      </div>

      {/* Pendulum Swinging Wrapper (Origin: Top Center) */}
      <motion.div
        style={{ transformOrigin: "top center" }}
        initial={false}
        animate={{ rotate: isFlipped ? 0 : baseTilt }}
        whileHover={
          isFlipped || !canFlip
            ? undefined
            : {
                rotate: [
                  baseTilt,
                  baseTilt + 2.8,
                  baseTilt - 2.2,
                  baseTilt + 1.0,
                  baseTilt,
                ],
                transition: { duration: 1.4, ease: "easeInOut" },
              }
        }
        className="w-full"
      >
        {/* 3D Perspective Stage */}
        <div
          onClick={handleCardTap}
          onMouseMove={handleMouseMove}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleCardTap();
            }
          }}
          aria-pressed={isFlipped}
          aria-label={`Flip ID card for ${member.name}`}
          style={{ perspective: "1000px" }}
          className="group relative h-[335px] w-full cursor-pointer select-none sm:h-[380px] lg:h-[325px] xl:h-[360px]"
        >
          {/* 3D Flipper Container */}
          <motion.div
            animate={{
              rotateY: isFlipped ? 180 : 0,
              scale: isFlipped ? 1.04 : 1,
            }}
            transition={{ type: "spring", stiffness: 220, damping: 22 }}
            style={{ transformStyle: "preserve-3d" }}
            className="relative h-full w-full"
          >
            {/* ================= FRONT FACE ================= */}
            <div
              style={{
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
              }}
              className={`absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[22px] bg-[#FFFDFE] p-3 xl:rounded-[24px] xl:p-3.5 ${
                isFounder
                  ? "border-2 border-[#D80A52]/45 shadow-[0_24px_55px_-16px_rgba(216,10,82,0.28)]"
                  : "border border-[#F5B7CB]/60 shadow-[0_22px_48px_-16px_rgba(194,0,79,0.16)]"
              }`}
            >
              <div className="mx-auto mb-2 h-1.5 w-10 rounded-full bg-[#1A0B12]/15" />

              <div
                className={`relative flex flex-1 items-center justify-center overflow-hidden rounded-[16px] xl:rounded-[18px] ${pastelBg}`}
              >
                {member.photo_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={member.photo_url}
                    alt={member.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/90 font-display text-2xl font-extrabold text-[#C2004F] shadow-sm xl:h-24 xl:w-24 xl:text-3xl">
                    {initials}
                  </div>
                )}

                <span className="absolute top-2 right-2 inline-flex items-center gap-1 rounded-full border border-[#F5B7CB]/70 bg-white/90 px-2 py-0.5 text-[9px] font-bold text-[#C2004F] backdrop-blur-xs xl:text-[10px]">
                  <RotateCw className="h-2.5 w-2.5" />
                  Flip
                </span>
              </div>

              <div className="mt-2.5 flex items-end justify-between gap-2 px-0.5 pt-1">
                <div className="min-w-0">
                  <h3 className="truncate font-display text-sm font-extrabold text-[#1A0B12] xl:text-base">
                    {member.name}
                  </h3>
                  <p className="truncate text-[11px] font-medium text-[#5C4D54] xl:text-xs">
                    {member.role_title}
                  </p>
                  <Link
                    href={href}
                    onClick={(e) => e.stopPropagation()}
                    className="mt-1 inline-flex items-center gap-1 text-[10px] font-bold text-[#C2004F] hover:text-[#D80A52] hover:underline xl:text-xs"
                  >
                    <span>View Profile</span>
                  </Link>
                </div>

                <Link
                  href={href}
                  onClick={(e) => e.stopPropagation()}
                  aria-label={`View ${member.name} profile`}
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1A0B12] text-white shadow-sm transition-all hover:scale-110 hover:bg-[#D80A52] xl:h-8 xl:w-8"
                >
                  <ArrowUpRight className="h-3.5 w-3.5 xl:h-4 xl:w-4" />
                </Link>
              </div>
            </div>

            {/* ================= BACK FACE ================= */}
            <div
              style={{
                transform: "rotateY(180deg)",
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
                backgroundImage:
                  "linear-gradient(125deg, #FDA4AF 0%, #FFB89A 24%, #FDE68A 48%, #A7F3D0 72%, #93C5FD 100%)",
                backgroundSize: "240% 240%",
                backgroundPosition: `${holoPos.x}% ${holoPos.y}%`,
              }}
              className="absolute inset-0 overflow-hidden rounded-[22px] border border-white/70 p-2 shadow-[0_26px_60px_-16px_rgba(216,10,82,0.28)] transition-[background-position] duration-150 ease-out xl:rounded-[24px] xl:p-2.5"
            >
              <div
                aria-hidden="true"
                style={{
                  background: `radial-gradient(circle at ${holoPos.x}% ${holoPos.y}%, rgba(255,255,255,0.68) 0%, rgba(255,255,255,0) 60%)`,
                }}
                className="pointer-events-none absolute inset-0"
              />

              <div className="relative z-10 flex h-full flex-col justify-between rounded-[16px] border border-white/70 bg-white/55 p-2.5 backdrop-blur-md xl:rounded-[18px] xl:p-3.5">
                <div>
                  <div className="mx-auto mb-2 h-1.5 w-9 rounded-full bg-[#1A0B12]/20" />

                  <div className="flex items-center gap-2">
                    {member.photo_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={member.photo_url}
                        alt={member.name}
                        loading="lazy"
                        className="h-9 w-9 shrink-0 rounded-full border-2 border-white object-cover shadow-xs xl:h-10 xl:w-10"
                      />
                    ) : (
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-white bg-[#D80A52] font-display text-xs font-bold text-white xl:h-10 xl:w-10">
                        {initials}
                      </div>
                    )}

                    <div className="min-w-0">
                      <h4 className="truncate font-display text-xs font-extrabold text-[#1A0B12] xl:text-sm">
                        {member.name}
                      </h4>
                      <p className="truncate text-[10px] font-bold text-[#C2004F] xl:text-[11px]">
                        {member.role_title}
                      </p>
                    </div>
                  </div>

                  <p className="mt-2 line-clamp-2 text-[10px] leading-relaxed font-medium text-[#1A0B12]/80 xl:mt-2.5 xl:text-xs">
                    {member.short_bio ||
                      "Building high-impact digital experiences & scalable systems at Orvanta."}
                  </p>

                  {member.skills && member.skills.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1 xl:mt-2.5">
                      {member.skills.slice(0, 3).map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-[#F5B7CB]/70 bg-white/85 px-2 py-0.5 text-[9px] font-bold text-[#1A0B12] xl:text-[10px]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* LinkedIn Button + Footer Contact & QR */}
                <div className="space-y-2">
                  {linkedinUrl && (
                    <a
                      href={linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Open ${member.name}'s LinkedIn profile`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/85 bg-white/90 px-2.5 py-1 text-[10px] font-bold text-[#0A66C2] shadow-xs transition-all hover:scale-[1.03] hover:bg-white xl:px-3 xl:py-1.5 xl:text-xs"
                    >
                      <LinkedInBadgeIcon className="h-3.5 w-3.5 shrink-0 xl:h-4 xl:w-4" />
                      <span>LinkedIn</span>
                      <ArrowUpRight className="h-3 w-3 opacity-80" />
                    </a>
                  )}

                  <div className="flex items-end justify-between gap-1.5 border-t border-[#1A0B12]/10 pt-2">
                    <div className="min-w-0 space-y-0.5">
                      <a
                        href={`mailto:${displayEmail}`}
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center gap-1 truncate text-[9px] font-semibold text-[#1A0B12]/85 hover:text-[#C2004F] hover:underline xl:text-[10px]"
                      >
                        <Mail className="h-3 w-3 shrink-0 text-[#C2004F]" />
                        <span className="truncate">{displayEmail}</span>
                      </a>
                      <Link
                        href={href}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-0.5 text-[10px] font-extrabold text-[#C2004F] underline underline-offset-2 hover:text-[#8A0030] xl:text-[11px]"
                      >
                        <span>Open Profile</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </Link>
                    </div>

                    <MiniQrCode seed={`${member.id}-${member.name}`} />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

export function TeamSection(props: {
  members: PublicTeamMember[];
  locale?: Locale;
}) {
  void props.locale;

  const rawList = useMemo(
    () => (props.members.length > 0 ? props.members : FALLBACK_TEAM),
    [props.members]
  );

  // Shuffled order of non-founder member IDs, generated once per visit on mount
  const [shuffledNonFounderIds, setShuffledNonFounderIds] = useState<
    string[] | null
  >(null);

  useEffect(() => {
    const nonFounders = rawList.filter((m) => !isFounderMember(m));
    if (nonFounders.length <= 1) return;

    const raf = requestAnimationFrame(() => {
      const ids = nonFounders.map((m) => m.id);
      for (let i = ids.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [ids[i], ids[j]] = [ids[j], ids[i]];
      }
      setShuffledNonFounderIds(ids);
    });

    return () => cancelAnimationFrame(raf);
  }, [rawList]);

  // Keep Founder fixed in the center while non-founders appear in their randomized positions
  const centeredList = useMemo(() => {
    const founders = rawList.filter(isFounderMember);
    const others = rawList.filter((m) => !isFounderMember(m));

    let orderedOthers = others;
    if (shuffledNonFounderIds && shuffledNonFounderIds.length > 0) {
      const orderMap = new Map(
        shuffledNonFounderIds.map((id, idx) => [id, idx])
      );
      orderedOthers = [...others].sort((a, b) => {
        const aPos = orderMap.get(a.id) ?? Number.MAX_SAFE_INTEGER;
        const bPos = orderMap.get(b.id) ?? Number.MAX_SAFE_INTEGER;
        return aPos - bPos;
      });
    }

    if (founders.length === 0 || orderedOthers.length === 0) {
      return [...founders, ...orderedOthers];
    }
    const mid = Math.floor(orderedOthers.length / 2);
    return [
      ...orderedOthers.slice(0, mid),
      ...founders,
      ...orderedOthers.slice(mid),
    ];
  }, [rawList, shuffledNonFounderIds]);

  const initialFounderIdx = useMemo(() => {
    const idx = centeredList.findIndex(isFounderMember);
    return idx >= 0 ? idx : 0;
  }, [centeredList]);

  const [selectedRole, setSelectedRole] = useState<string>("All");
  const [mobileActiveIndex, setMobileActiveIndex] = useState(initialFounderIdx);
  const [mobileCardWidth, setMobileCardWidth] = useState(272);

  const mobileStageRef = useRef<HTMLDivElement>(null);

  // Keep filter pill order steady across visits (derived from rawList, Founder roles first)
  const designations = useMemo(() => {
    const founderRoles = new Set(
      rawList.filter(isFounderMember).map((m) => m.role_title.trim())
    );
    const unique = Array.from(
      new Set(rawList.map((m) => m.role_title.trim()).filter(Boolean))
    ).sort((a, b) => {
      const aF = founderRoles.has(a) ? 0 : 1;
      const bF = founderRoles.has(b) ? 0 : 1;
      return aF - bF;
    });
    return ["All", ...unique];
  }, [rawList]);

  const filtered = useMemo(() => {
    if (selectedRole === "All") return centeredList;
    return centeredList.filter((m) => m.role_title.trim() === selectedRole);
  }, [centeredList, selectedRole]);

  const total = filtered.length;
  const safeActiveIndex = total > 0 ? mobileActiveIndex % total : 0;

  // Responsive card width for mobile peek carousel
  useEffect(() => {
    const el = mobileStageRef.current;
    if (!el) return;

    const ro = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width ?? 390;
      const idealWidth = Math.min(295, Math.max(230, Math.round(width * 0.68)));
      setMobileCardWidth(idealWidth);
    });

    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const handleMobileNext = useCallback(() => {
    if (total <= 1) return;
    setMobileActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handleMobilePrev = useCallback(() => {
    if (total <= 1) return;
    setMobileActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  function handleMobilePanEnd(
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) {
    if (total <= 1) return;
    if (info.offset.x < -40 || info.velocity.x < -280) {
      handleMobileNext();
    } else if (info.offset.x > 40 || info.velocity.x > 280) {
      handleMobilePrev();
    }
  }

  // Distance between cards on mobile so adjacent cards peek cleanly left & right
  const mobileStep = Math.round(mobileCardWidth * 0.96 + 18);

  const fitAllInSingleRow = filtered.length <= 6;

  return (
    <section
      id="team"
      className="overflow-x-clip bg-[#FFF8FA] px-4 py-8 sm:px-8 sm:py-11 lg:px-8 xl:px-12"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        {/* Centered Header (Matching Home Page Typography) */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F5B7CB] bg-[#FFF0F5] px-4 py-1.5 text-[11px] font-bold tracking-widest uppercase text-[#C2004F]">
            <Users className="h-3.5 w-3.5" />
            <span>TEAM ORVANTA</span>
          </span>

          <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#1A0B12] sm:text-4xl lg:text-[42px]">
            <ScrollTypewriter
              lead="Meet the people"
              accent="behind the work."
              accentClassName="font-editorial font-semibold text-[#C2004F] italic"
            />
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#5C4D54] sm:text-base">
            Click or tap any hanging badge to flip and inspect skills, bio, and
            credentials — or open their full studio profile.
          </p>
        </div>

        {/* Centered Designation Filter Pills */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {designations.map((role) => (
            <button
              key={role}
              type="button"
              onClick={() => {
                setSelectedRole(role);
                const nextList =
                  role === "All"
                    ? centeredList
                    : centeredList.filter((m) => m.role_title.trim() === role);
                const nextFounderIdx = nextList.findIndex(isFounderMember);
                setMobileActiveIndex(nextFounderIdx >= 0 ? nextFounderIdx : 0);
              }}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                selectedRole === role
                  ? "bg-[#D80A52] text-white shadow-xs"
                  : "border border-[#F5B7CB] bg-white text-[#C2004F] hover:bg-[#FFF0F5]"
              }`}
            >
              {role}
            </button>
          ))}
        </div>

        {/* ================= MOBILE VIEW: 1 Center Card (Founder Centered) + Left/Right Peek ================= */}
        <div className="relative mt-6 lg:hidden">
          <motion.div
            ref={mobileStageRef}
            onPanEnd={handleMobilePanEnd}
            className="relative -mx-4 flex h-[380px] items-start justify-center overflow-hidden pt-3 touch-pan-y select-none sm:h-[430px]"
          >
            {/* Taut Pink Hanging Wire Aligned Directly With Every Card's Pin */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-[17px] inset-x-0 h-[1.75px] bg-gradient-to-r from-transparent via-[#C2004F]/40 to-transparent"
            />

            {filtered.map((member, idx) => {
              const offset = getWrappedOffset(idx, safeActiveIndex, total);
              const absOffset = Math.abs(offset);
              const isCenter = offset === 0;
              const isVisible = absOffset <= 1;

              return (
                <motion.div
                  key={member.id}
                  initial={false}
                  animate={{
                    x: offset * mobileStep,
                    scale: isCenter ? 1 : 0.92,
                    opacity: isVisible ? (isCenter ? 1 : 0.78) : 0,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 250,
                    damping: 26,
                  }}
                  style={{
                    width: mobileCardWidth,
                    zIndex: isCenter ? 20 : 10,
                  }}
                  className={`absolute top-3 ${
                    isVisible ? "pointer-events-auto" : "pointer-events-none"
                  }`}
                >
                  <HangingIdCard
                    member={member}
                    index={idx}
                    canFlip={isCenter}
                    onSelectOffCenter={() => setMobileActiveIndex(idx)}
                  />
                </motion.div>
              );
            })}
          </motion.div>

          {/* Mobile Carousel Controls */}
          {total > 1 && (
            <div className="mt-2 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={handleMobilePrev}
                aria-label="Previous team member"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#F5B7CB] bg-white text-[#C2004F] shadow-2xs active:scale-95"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
              </button>

              <div className="flex items-center gap-1.5">
                {filtered.map((m, idx) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMobileActiveIndex(idx)}
                    aria-label={`View ${m.name}`}
                    className={`h-2 rounded-full transition-all ${
                      idx === safeActiveIndex
                        ? "w-5 bg-[#D80A52]"
                        : "w-2 bg-[#F5B7CB]"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={handleMobileNext}
                aria-label="Next team member"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#F5B7CB] bg-white text-[#C2004F] shadow-2xs active:scale-95"
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* ================= DESKTOP VIEW: All Members In One Row (Founder In Center) ================= */}
        <div className="relative mt-8 hidden pt-3 lg:block">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-[17px] inset-x-0 h-[1.75px] bg-gradient-to-r from-transparent via-[#C2004F]/40 to-transparent"
          />

          <div
            className={
              fitAllInSingleRow
                ? "flex flex-nowrap items-start justify-center gap-3.5 xl:gap-5"
                : "flex flex-nowrap items-start gap-4 overflow-x-auto pb-4 snap-x"
            }
          >
            {filtered.map((member, idx) => (
              <div
                key={member.id}
                className={
                  fitAllInSingleRow
                    ? "min-w-0 flex-1 max-w-[275px]"
                    : "w-[235px] shrink-0 snap-center"
                }
              >
                <HangingIdCard member={member} index={idx} canFlip />
              </div>
            ))}
          </div>
        </div>

        {/* See All Team Button */}
        <div className="mt-8 flex justify-center">
          <Link
            href="/team"
            className="inline-flex items-center gap-2 rounded-full border border-[#D80A52]/40 bg-white px-7 py-2.5 text-sm font-semibold text-[#C2004F] shadow-xs transition-all hover:bg-[#D80A52] hover:text-white"
          >
            <span>See All Team</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}