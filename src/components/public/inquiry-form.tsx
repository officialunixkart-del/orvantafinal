"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  Globe,
  MessageCircle,
  Send,
  Sparkles,
} from "lucide-react";
import type { Locale } from "@/lib/i18n";

const WHATSAPP_NUMBER = "918678018600";

export interface InquiryServiceOption {
  id: string;
  title: string;
}

interface ProjectTypeOption {
  id: string;
  label: string;
  inr: string;
  usd: string;
  timeline: string;
}

interface CategoryPreset {
  typeLabel: string;
  types: ProjectTypeOption[];
}

const CATEGORY_PRESETS: Record<string, CategoryPreset> = {
  web: {
    typeLabel: "Website Type",
    types: [
      {
        id: "landing",
        label: "Landing Page / Portfolio",
        inr: "₹7,999 – ₹14,999",
        usd: "$149 – $299",
        timeline: "5–7 Days",
      },
      {
        id: "business",
        label: "Business / Corporate Website",
        inr: "₹15,999 – ₹34,999",
        usd: "$299 – $599",
        timeline: "2–3 Weeks",
      },
      {
        id: "ecommerce",
        label: "E-Commerce Store",
        inr: "₹29,999 – ₹64,999",
        usd: "$499 – $1,199",
        timeline: "3–4 Weeks",
      },
      {
        id: "saas",
        label: "Custom SaaS / Web App",
        inr: "₹55,000 – ₹1,49,000+",
        usd: "$999 – $2,999+",
        timeline: "4–8 Weeks",
      },
    ],
  },
  app: {
    typeLabel: "App Type",
    types: [
      {
        id: "mvp-app",
        label: "MVP Mobile App (Single Platform)",
        inr: "₹35,000 – ₹69,999",
        usd: "$699 – $1,299",
        timeline: "3–5 Weeks",
      },
      {
        id: "cross-platform",
        label: "Cross-Platform App (iOS + Android)",
        inr: "₹65,000 – ₹1,40,000",
        usd: "$1,199 – $2,499",
        timeline: "5–8 Weeks",
      },
      {
        id: "ondemand",
        label: "E-Commerce / On-Demand App",
        inr: "₹85,000 – ₹1,75,000",
        usd: "$1,499 – $3,299",
        timeline: "6–10 Weeks",
      },
      {
        id: "enterprise-app",
        label: "Enterprise App + Admin Panel",
        inr: "₹1,50,000 – ₹3,50,000+",
        usd: "$2,999 – $6,999+",
        timeline: "8–14 Weeks",
      },
    ],
  },
  ai: {
    typeLabel: "Automation Type",
    types: [
      {
        id: "chatbot",
        label: "WhatsApp / Website AI Chatbot",
        inr: "₹14,999 – ₹29,999",
        usd: "$249 – $499",
        timeline: "5–10 Days",
      },
      {
        id: "workflow",
        label: "Lead Gen & CRM Workflow Automation",
        inr: "₹19,999 – ₹49,999",
        usd: "$349 – $899",
        timeline: "1–3 Weeks",
      },
      {
        id: "ai-agent",
        label: "Custom AI Agents & RAG System",
        inr: "₹49,999 – ₹1,25,000+",
        usd: "$899 – $2,499+",
        timeline: "3–6 Weeks",
      },
    ],
  },
  social: {
    typeLabel: "Marketing Package",
    types: [
      {
        id: "smm-starter",
        label: "Starter Growth (12 Posts + Reels)",
        inr: "₹9,999 – ₹17,999 / mo",
        usd: "$199 – $349 / mo",
        timeline: "Monthly",
      },
      {
        id: "smm-scale",
        label: "Brand Scale (Reels + Ads + Strategy)",
        inr: "₹19,999 – ₹39,999 / mo",
        usd: "$399 – $749 / mo",
        timeline: "Monthly",
      },
      {
        id: "smm-studio",
        label: "Full Performance & Content Studio",
        inr: "₹45,000 – ₹85,000+ / mo",
        usd: "$849 – $1,599+ / mo",
        timeline: "Monthly",
      },
    ],
  },
  video: {
    typeLabel: "Video Package",
    types: [
      {
        id: "reels-pack",
        label: "Short-Form Reels / Shorts (8–12 Videos)",
        inr: "₹7,999 – ₹14,999",
        usd: "$149 – $299",
        timeline: "Weekly / Monthly",
      },
      {
        id: "youtube-pack",
        label: "YouTube Long-Form + Thumbnails",
        inr: "₹14,999 – ₹29,999",
        usd: "$299 – $549",
        timeline: "Weekly / Monthly",
      },
      {
        id: "commercial-ad",
        label: "Commercial Ad / Motion Graphics",
        inr: "₹24,999 – ₹59,999+",
        usd: "$449 – $999+",
        timeline: "1–2 Weeks",
      },
    ],
  },
  default: {
    typeLabel: "Project Type",
    types: [
      {
        id: "starter",
        label: "Starter / MVP Package",
        inr: "₹14,999 – ₹29,999",
        usd: "$249 – $499",
        timeline: "1–2 Weeks",
      },
      {
        id: "growth",
        label: "Growth / Custom Solution",
        inr: "₹30,000 – ₹74,999",
        usd: "$549 – $1,299",
        timeline: "2–4 Weeks",
      },
      {
        id: "enterprise",
        label: "Enterprise / Full-Scale",
        inr: "₹75,000 – ₹1,75,000+",
        usd: "$1,399 – $3,499+",
        timeline: "4–8 Weeks",
      },
    ],
  },
};

const FALLBACK_SERVICES: InquiryServiceOption[] = [
  { id: "fallback-web", title: "Web Development" },
  { id: "fallback-app", title: "App Development" },
  { id: "fallback-ai", title: "AI Automation" },
  { id: "fallback-social", title: "Social Media Management" },
  { id: "fallback-video", title: "Video Editing" },
];

const EXTRA_BUDGET_RANGES = [
  "₹7,999 – ₹15,000 ($149 – $299)",
  "₹15,000 – ₹40,000 ($299 – $699)",
  "₹40,000 – ₹1,00,000 ($699 – $1,899)",
  "₹1,00,000+ ($1,900+)",
  "Custom / Flexible Budget",
];

function resolveCategoryPreset(title: string): CategoryPreset {
  const t = title.toLowerCase();
  if (t.includes("web") || t.includes("site") || t.includes("ecom")) {
    return CATEGORY_PRESETS.web;
  }
  if (
    t.includes("app") ||
    t.includes("mobile") ||
    t.includes("ios") ||
    t.includes("android")
  ) {
    return CATEGORY_PRESETS.app;
  }
  if (
    t.includes("ai") ||
    t.includes("auto") ||
    t.includes("bot") ||
    t.includes("agent")
  ) {
    return CATEGORY_PRESETS.ai;
  }
  if (
    t.includes("social") ||
    t.includes("market") ||
    t.includes("brand") ||
    t.includes("ads")
  ) {
    return CATEGORY_PRESETS.social;
  }
  if (
    t.includes("video") ||
    t.includes("reel") ||
    t.includes("edit") ||
    t.includes("youtube")
  ) {
    return CATEGORY_PRESETS.video;
  }
  return CATEGORY_PRESETS.default;
}

export function InquiryForm({
  services = [],
  defaultServiceId = "",
  locale = "en",
}: {
  services?: InquiryServiceOption[];
  defaultServiceId?: string;
  locale?: Locale;
}) {
  const hasRealServices = services.length > 0;
  const serviceOptions = hasRealServices ? services : FALLBACK_SERVICES;

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [region, setRegion] = useState<"IN" | "US">("IN");
  const [selectedServiceId, setSelectedServiceId] = useState(defaultServiceId);
  const [selectedTypeId, setSelectedTypeId] = useState("");
  const [budget, setBudget] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  const selectedService =
    serviceOptions.find((s) => s.id === selectedServiceId) ?? null;
  const activePreset = selectedService
    ? resolveCategoryPreset(selectedService.title)
    : null;
  const activeType =
    activePreset?.types.find((t) => t.id === selectedTypeId) ?? null;

  const autoBudgetValue = activeType
    ? `${activeType.inr} (${activeType.usd})`
    : "";

  const budgetDropdownOptions = autoBudgetValue
    ? [
        autoBudgetValue,
        ...EXTRA_BUDGET_RANGES.filter((b) => b !== autoBudgetValue),
      ]
    : EXTRA_BUDGET_RANGES;

  function handleCategoryChange(nextServiceId: string) {
    setSelectedServiceId(nextServiceId);
    setSelectedTypeId("");
    setBudget("");
  }

  function handleTypeChange(nextTypeId: string) {
    setSelectedTypeId(nextTypeId);
    if (!activePreset) return;
    const found = activePreset.types.find((t) => t.id === nextTypeId);
    if (found) {
      setBudget(`${found.inr} (${found.usd})`);
    } else {
      setBudget("");
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const isRealServiceSelected =
      hasRealServices &&
      Boolean(selectedServiceId) &&
      !selectedServiceId.startsWith("fallback-");

    const finalBudget = budget || autoBudgetValue;

    const structuredLines = [
      selectedService ? `Requirement: ${selectedService.title}` : null,
      activeType
        ? `${activePreset?.typeLabel || "Type"}: ${activeType.label}`
        : null,
      activeType
        ? `Estimated Price: ${activeType.inr} | ${activeType.usd} (${activeType.timeline})`
        : null,
      `Client Region: ${region === "IN" ? "India (₹ INR)" : "US / International ($ USD)"}`,
      company.trim() ? `Company: ${company.trim()}` : null,
      "",
      message.trim(),
    ]
      .filter((line) => line !== null)
      .join("\n");

    const whatsappMessage = [
      "*Orvanta — New Project Quote Request*",
      "",
      `*Name:* ${name.trim()}`,
      phone.trim() ? `*Phone / WhatsApp:* ${phone.trim()}` : null,
      `*Email:* ${email.trim()}`,
      company.trim() ? `*Company:* ${company.trim()}` : null,
      `*Region:* ${region === "IN" ? "India (₹ INR)" : "US / International ($ USD)"}`,
      selectedService ? `*Requirement:* ${selectedService.title}` : null,
      activeType
        ? `*${activePreset?.typeLabel || "Project Type"}:* ${activeType.label}`
        : null,
      activeType
        ? `*Estimated Price:* ${activeType.inr} | ${activeType.usd} (${activeType.timeline})`
        : null,
      finalBudget ? `*Budget Range:* ${finalBudget}` : null,
      "",
      "*Project Description:*",
      message.trim(),
    ]
      .filter((line) => line !== null)
      .join("\n");

    const targetWaUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          service_id: isRealServiceSelected ? selectedServiceId : null,
          budget: finalBudget,
          message: structuredLines,
          website,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || "Failed to submit inquiry");
      }

      setWhatsappUrl(targetWaUrl);
      setSubmitted(true);
      setName("");
      setPhone("");
      setEmail("");
      setCompany("");
      setSelectedTypeId("");
      setBudget("");
      setMessage("");

      const popup = window.open(targetWaUrl, "_blank", "noopener,noreferrer");
      if (!popup) {
        window.location.assign(targetWaUrl);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="overflow-hidden rounded-[26px] border border-emerald-200 bg-white shadow-[0_20px_50px_-20px_rgba(26,11,18,0.18)]">
        <div className="bg-gradient-to-r from-[#D80A52] to-[#A8003C] px-6 py-5 text-white">
          <h3 className="font-display text-xl font-extrabold">
            {locale === "hi"
              ? "Quote Request Mil Gayi!"
              : "Quote Request Received!"}
          </h3>
          <p className="mt-0.5 text-xs text-white/85">
            {locale === "hi"
              ? "Hamari team jald aapse contact karegi"
              : "Our team will reach out shortly"}
          </p>
        </div>

        <div className="p-8 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <p className="mt-4 font-display text-lg font-bold text-[#1A0B12]">
            {locale === "hi"
              ? "Dhanyavaad! Aapki project details save ho gayi hain."
              : "Thank you! Your project inquiry has been saved."}
          </p>
          <p className="mt-1.5 text-sm text-[#5C4D54]">
            {locale === "hi"
              ? "WhatsApp par message bhejne ke liye neeche button par click karein ya 24 ghante me hamare reply ka wait karein."
              : "Click below to send your details directly on WhatsApp (+91 86780 18600), or wait for our team's reply within 24 hours."}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-2.5 text-xs font-bold text-white shadow-sm transition-all hover:brightness-95"
              >
                <MessageCircle className="h-4 w-4" />
                <span>
                  {locale === "hi"
                    ? "WhatsApp (+91 86780 18600) par Bhejein"
                    : "Send on WhatsApp (+91 86780 18600)"}
                </span>
              </a>
            )}

            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="rounded-full border border-[#E7DCE1] bg-white px-6 py-2.5 text-xs font-bold text-[#C2004F] transition-colors hover:border-[#C2004F]/40 hover:bg-[#FFF5F8]"
            >
              {locale === "hi" ? "Naya Quote Bhejein" : "Send Another Quote"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="overflow-hidden rounded-[26px] border border-[#F2D5DF] bg-white shadow-[0_24px_60px_-24px_rgba(194,0,79,0.22)]"
    >
      {/* Top Crimson Header */}
      <div className="bg-gradient-to-r from-[#D80A52] via-[#C2004F] to-[#A3003B] px-6 py-5 text-white sm:px-7">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-xl font-extrabold tracking-tight sm:text-2xl">
              {locale === "hi" ? "Free Quote Paayein" : "Get Free Quote"}
            </h3>
            <p className="mt-0.5 text-xs text-white/85 sm:text-sm">
              {locale === "hi"
                ? "Apne project ke baare mein batayein — instant estimate dekhein"
                : "Tell us about your project & get an instant estimate"}
            </p>
          </div>
          <span className="hidden items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-xs sm:inline-flex">
            <Sparkles className="h-3.5 w-3.5" />
            INR & USD
          </span>
        </div>
      </div>

      {/* Form Body */}
      <div className="space-y-4 p-5 sm:p-7">
        {/* Honeypot field hidden from real users */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          className="hidden"
          aria-hidden="true"
        />

        {/* Row 1: Full Name & Phone */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-[#1A0B12]">
              {locale === "hi" ? "Poora Naam *" : "Full Name *"}
            </label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              className="mt-1.5 w-full rounded-xl border border-[#E7DCE1] bg-white px-3.5 py-2.5 text-sm text-[#1A0B12] outline-none transition-colors placeholder:text-[#9A8C92] focus:border-[#C2004F]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1A0B12]">
              {locale === "hi" ? "Phone / WhatsApp" : "Phone / WhatsApp"}
            </label>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder={
                region === "IN" ? "+91 XXXXXXXXXX" : "+1 (555) 000-0000"
              }
              className="mt-1.5 w-full rounded-xl border border-[#E7DCE1] bg-white px-3.5 py-2.5 text-sm text-[#1A0B12] outline-none transition-colors placeholder:text-[#9A8C92] focus:border-[#C2004F]"
            />
          </div>
        </div>

        {/* Row 2: Email & Company Name */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-[#1A0B12]">
              Email Address *
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-1.5 w-full rounded-xl border border-[#E7DCE1] bg-white px-3.5 py-2.5 text-sm text-[#1A0B12] outline-none transition-colors placeholder:text-[#9A8C92] focus:border-[#C2004F]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1A0B12]">
              {locale === "hi" ? "Company Naam" : "Company Name"}
            </label>
            <input
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Your company (optional)"
              className="mt-1.5 w-full rounded-xl border border-[#E7DCE1] bg-white px-3.5 py-2.5 text-sm text-[#1A0B12] outline-none transition-colors placeholder:text-[#9A8C92] focus:border-[#C2004F]"
            />
          </div>
        </div>

        {/* Client Region / Pricing Currency Toggle */}
        <div>
          <label className="flex items-center gap-1.5 text-xs font-semibold text-[#1A0B12]">
            <Globe className="h-3.5 w-3.5 text-[#C2004F]" />
            <span>Client Region / Primary Currency</span>
          </label>
          <div className="mt-1.5 grid grid-cols-2 gap-1.5 rounded-xl bg-[#FFF2F6] p-1">
            <button
              type="button"
              onClick={() => setRegion("IN")}
              className={`rounded-lg px-3 py-2 text-xs font-bold transition-all sm:text-sm ${
                region === "IN"
                  ? "bg-[#C2004F] text-white shadow-xs"
                  : "text-[#1A0B12]/75 hover:text-[#1A0B12]"
              }`}
            >
              India (₹ INR)
            </button>
            <button
              type="button"
              onClick={() => setRegion("US")}
              className={`rounded-lg px-3 py-2 text-xs font-bold transition-all sm:text-sm ${
                region === "US"
                  ? "bg-[#C2004F] text-white shadow-xs"
                  : "text-[#1A0B12]/75 hover:text-[#1A0B12]"
              }`}
            >
              US / International ($ USD)
            </button>
          </div>
        </div>

        {/* Row 3: Required Requirement & Dynamic Type */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-[#1A0B12]">
              Required Requirement *
            </label>
            <select
              required
              value={selectedServiceId}
              onChange={(e) => handleCategoryChange(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#E7DCE1] bg-white px-3.5 py-2.5 text-sm text-[#1A0B12] outline-none transition-colors focus:border-[#C2004F]"
            >
              <option value="">Select requirement</option>
              {serviceOptions.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1A0B12]">
              {activePreset ? `${activePreset.typeLabel} *` : "Project Type *"}
            </label>
            <select
              required
              disabled={!activePreset}
              value={selectedTypeId}
              onChange={(e) => handleTypeChange(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#E7DCE1] bg-white px-3.5 py-2.5 text-sm text-[#1A0B12] outline-none transition-colors focus:border-[#C2004F] disabled:cursor-not-allowed disabled:bg-[#FBF7F9] disabled:text-[#8E7F85]"
            >
              <option value="">
                {activePreset
                  ? `Select ${activePreset.typeLabel.toLowerCase()}`
                  : "Select requirement first"}
              </option>
              {activePreset?.types.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Auto-Calculated Dual Currency Price Card (INR + USD) */}
        {activeType && selectedService && (
          <div className="rounded-2xl border border-[#F5B7CB] bg-gradient-to-br from-[#FFF5F8] to-[#FFFDFD] p-4 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#C2004F] text-white">
                  <Sparkles className="h-3.5 w-3.5" />
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-[#C2004F]">
                  Estimated Project Price
                </span>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full border border-[#F5B7CB] bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#5C4D54]">
                <Clock className="h-3 w-3 text-[#C2004F]" />
                {activeType.timeline}
              </span>
            </div>

            <p className="mt-1.5 text-xs text-[#5C4D54]">
              {selectedService.title} •{" "}
              <strong className="text-[#1A0B12]">{activeType.label}</strong>
            </p>

            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              <div
                className={`rounded-xl border px-3.5 py-2.5 transition-all ${
                  region === "IN"
                    ? "border-[#C2004F] bg-white ring-2 ring-[#C2004F]/15"
                    : "border-[#E7DCE1] bg-white/80"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-[#5C4D54]">
                    India (INR)
                  </span>
                  {region === "IN" && (
                    <span className="rounded-full bg-[#FFF0F5] px-2 py-0.5 text-[10px] font-bold text-[#C2004F]">
                      Selected
                    </span>
                  )}
                </div>
                <p className="mt-1 font-display text-base font-extrabold text-[#1A0B12] sm:text-lg">
                  {activeType.inr}
                </p>
              </div>

              <div
                className={`rounded-xl border px-3.5 py-2.5 transition-all ${
                  region === "US"
                    ? "border-[#C2004F] bg-white ring-2 ring-[#C2004F]/15"
                    : "border-[#E7DCE1] bg-white/80"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-[#5C4D54]">
                    US / International (USD)
                  </span>
                  {region === "US" && (
                    <span className="rounded-full bg-[#FFF0F5] px-2 py-0.5 text-[10px] font-bold text-[#C2004F]">
                      Selected
                    </span>
                  )}
                </div>
                <p className="mt-1 font-display text-base font-extrabold text-[#1A0B12] sm:text-lg">
                  {activeType.usd}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Budget Range (Auto-filled when Category & Type are chosen) */}
        <div>
          <label className="block text-xs font-semibold text-[#1A0B12]">
            Budget Range *
          </label>
          <select
            required
            disabled={!selectedServiceId}
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#E7DCE1] bg-white px-3.5 py-2.5 text-sm text-[#1A0B12] outline-none transition-colors focus:border-[#C2004F] disabled:cursor-not-allowed disabled:bg-[#FBF7F9] disabled:text-[#8E7F85]"
          >
            <option value="">
              {!selectedServiceId
                ? "Select requirement first"
                : "Select or confirm budget range"}
            </option>
            {budgetDropdownOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        {/* Project Description */}
        <div>
          <label className="block text-xs font-semibold text-[#1A0B12]">
            Project Description *
          </label>
          <textarea
            required
            rows={4}
            minLength={10}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={
              locale === "hi"
                ? "Apne project ki requirements, features aur goals ke baare mein batayein..."
                : "Tell us about your project requirements, features, and timeline..."
            }
            className="mt-1.5 w-full rounded-xl border border-[#E7DCE1] bg-white px-3.5 py-2.5 text-sm text-[#1A0B12] outline-none transition-colors placeholder:text-[#9A8C92] focus:border-[#C2004F]"
          />
        </div>

        {error && (
          <p className="rounded-xl bg-[#C2004F]/10 px-3.5 py-2.5 text-xs font-medium text-[#C2004F]">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D80A52] to-[#B00042] px-7 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:brightness-110 disabled:opacity-60"
        >
          <Send className="h-4 w-4" />
          {submitting
            ? locale === "hi"
              ? "Bhej rahe hain..."
              : "Submitting & Opening WhatsApp..."
            : locale === "hi"
              ? "Quote Bhejein (WhatsApp +91 86780 18600)"
              : "Get Free Quote & Send on WhatsApp"}
        </button>

        <p className="flex items-center justify-center gap-1.5 text-center text-[11px] text-[#6E5C64]">
          <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" />
          <span>
            {locale === "hi"
              ? "Submit karne par aapki inquiry save hogi aur WhatsApp (+91 86780 18600) open hoga."
              : "Saves your quote request & opens WhatsApp (+91 86780 18600) with your details."}
          </span>
        </p>
      </div>
    </form>
  );
}