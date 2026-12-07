"use client";

import Link from "next/link";
import { useState } from "react";
import {
  CheckCircle2,
  Code2,
  Compass,
  Layers,
  TrendingUp,
} from "lucide-react";

const PROCESS_STEPS = [
  {
    key: "discover",
    label: "Discover & Strategy",
    icon: Compass,
    title: "Discover & Strategy",
    description:
      "We explore your goals, audience, and market to build a clear strategy that guides every design and engineering decision.",
    tools: ["Claude", "Miro", "ChatGPT"],
    cards: [
      {
        heading: "Project Goal",
        items: ["Simplify Onboarding", "Improve Conversions"],
      },
      {
        heading: "User Insights",
        quote: '"Users need a clearer way to get started."',
      },
      {
        heading: "Strategy Ready",
        checks: ["Discovery Report", "User Personas", "Content Hierarchy"],
      },
    ],
  },
  {
    key: "design",
    label: "Design",
    icon: Layers,
    title: "Design & Prototyping",
    description:
      "Warm, modern, conversion-focused interfaces crafted in Figma with crisp typography, mobile-first grids, and motion.",
    tools: ["Figma", "Framer", "Tailwind"],
    cards: [
      {
        heading: "Design System",
        items: ["Brand Tokens", "Component Kit"],
      },
      {
        heading: "UX Review",
        quote: '"Clean visual hierarchy & fast checkout flow."',
      },
      {
        heading: "Prototype Approved",
        checks: ["Responsive Breakpoints", "WCAG AA Contrast", "Interactive Flow"],
      },
    ],
  },
  {
    key: "build",
    label: "Build",
    icon: Code2,
    title: "Full-Stack Engineering",
    description:
      "Production-grade Next.js, React Native, Supabase RLS, and AI automation pipelines built for speed and security.",
    tools: ["Next.js", "Supabase", "n8n"],
    cards: [
      {
        heading: "Architecture",
        items: ["App Router + SSR", "Row-Level Security"],
      },
      {
        heading: "Automation Sync",
        quote: '"Leads & payments synced in < 200ms."',
      },
      {
        heading: "Build Verified",
        checks: ["TypeScript Strict", "API Rate Limiting", "99+ Lighthouse"],
      },
    ],
  },
  {
    key: "optimise",
    label: "Optimise",
    icon: TrendingUp,
    title: "Launch & Optimise",
    description:
      "Continuous performance tuning, SEO indexing, analytics tracking, and conversion experiments after launch.",
    tools: ["Vercel", "Analytics", "SEO"],
    cards: [
      {
        heading: "Live Metrics",
        items: ["0.6s LCP Speed", "99.9% Uptime"],
      },
      {
        heading: "Growth Loop",
        quote: '"+180% organic & lead conversion uplift."',
      },
      {
        heading: "Scale Ready",
        checks: ["Sitemap & JSON-LD", "Click Analytics", "24/7 Monitoring"],
      },
    ],
  },
] as const;

export function ProcessTabs() {
  const [activeKey, setActiveKey] =
    useState<(typeof PROCESS_STEPS)[number]["key"]>("discover");

  const active =
    PROCESS_STEPS.find((s) => s.key === activeKey) ?? PROCESS_STEPS[0];
  const Icon = active.icon;

  return (
    <section className="bg-white px-4 py-12 sm:px-8 lg:px-12">
      <div className="mx-auto w-full max-w-[1440px] rounded-[32px] bg-gradient-to-r from-[#FFD6C4] via-[#FFE0DA] to-[#F9B4E0] p-6 sm:p-10 lg:p-14">
        {/* Top Tab Pills */}
        <div className="mb-8 flex flex-wrap items-center justify-center gap-2.5">
          {PROCESS_STEPS.map((step) => {
            const isSelected = step.key === active.key;
            return (
              <button
                key={step.key}
                type="button"
                onClick={() => setActiveKey(step.key)}
                className={`rounded-full px-5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  isSelected
                    ? "bg-white text-[#1A0B12] shadow-md"
                    : "bg-white/60 text-[#1A0B12]/70 hover:bg-white/90"
                }`}
              >
                {step.label}
              </button>
            );
          })}
        </div>

        {/* Main White Split Card */}
        <div className="grid items-center gap-8 rounded-[28px] bg-white p-6 shadow-xl sm:p-10 lg:grid-cols-12">
          {/* Left Side */}
          <div className="space-y-5 lg:col-span-6">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#1A0B12]/10 bg-[#FFF8FA] text-[#1A0B12]">
              <Icon className="h-5 w-5" />
            </div>

            <h3 className="font-display text-2xl font-extrabold text-[#1A0B12] sm:text-4xl">
              {active.title}
            </h3>

            <p className="max-w-md text-sm leading-relaxed text-[#5C4D54] sm:text-base">
              {active.description}
            </p>

            {/* Tool Pills */}
            <div className="flex flex-wrap gap-2.5 pt-1">
              {active.tools.map((tool) => (
                <span
                  key={tool}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#1A0B12]/10 bg-[#FFF8FA] px-3.5 py-1.5 text-xs font-semibold text-[#1A0B12]"
                >
                  <span className="h-2 w-2 rounded-full bg-[#D80A52]" />
                  {tool}
                </span>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center rounded-full bg-[#0B0F1A] px-7 py-3.5 text-xs font-semibold text-white shadow-md transition-colors hover:bg-[#1E2436] sm:text-sm"
              >
                Get in Touch
              </Link>
            </div>
          </div>

          {/* Right Side Stacked Cards */}
          <div className="rounded-2xl bg-[#FDE2E4]/75 p-6 sm:p-8 lg:col-span-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-white p-4 shadow-sm">
                <p className="text-xs font-bold text-[#1A0B12]">
                  {active.cards[0].heading}
                </p>
                <div className="mt-3 space-y-2">
                  {active.cards[0].items?.map((item) => (
                    <div
                      key={item}
                      className="rounded-lg bg-[#FFF8FA] px-3 py-1.5 text-[11px] font-medium text-[#1A0B12]/80"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-white p-4 shadow-sm sm:translate-y-4">
                <p className="text-xs font-bold text-[#1A0B12]">
                  {active.cards[1].heading}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[#5C4D54]">
                  {active.cards[1].quote}
                </p>
              </div>

              <div className="rounded-2xl bg-white p-4 shadow-sm sm:col-span-2 sm:mx-auto sm:w-4/5">
                <p className="text-xs font-bold text-[#1A0B12]">
                  {active.cards[2].heading}
                </p>
                <ul className="mt-2.5 space-y-1.5">
                  {active.cards[2].checks?.map((chk) => (
                    <li
                      key={chk}
                      className="flex items-center gap-2 text-[11px] font-medium text-[#1A0B12]/80"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                      <span>{chk}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
