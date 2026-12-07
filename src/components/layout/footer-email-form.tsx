"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";

export function FooterTopBar({ year }: { year: number }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [istTime, setIstTime] = useState("IST --:--");

  useEffect(() => {
    const updateClock = () => {
      const formatted = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());
      setIstTime(`IST ${formatted}`);
    };
    updateClock();
    const id = setInterval(updateClock, 30000);
    return () => clearInterval(id);
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = email.trim()
      ? `?email=${encodeURIComponent(email.trim())}`
      : "";
    router.push(`/contact${q}`);
  }

  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center gap-4">
      <div className="flex w-full flex-wrap items-center justify-center gap-4 sm:gap-6">
        <span className="font-mono text-xs font-semibold tracking-wider text-white/90">
          ORVANTA / {year}
        </span>

        <form
          onSubmit={handleSubmit}
          className="flex w-full max-w-xs items-center rounded-full bg-white p-1.5 shadow-lg sm:w-auto sm:min-w-[280px]"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="founder@company.com"
            aria-label="Quick contact email"
            className="min-w-0 flex-1 bg-transparent px-4 py-1.5 text-xs text-[#1A0B12] placeholder-[#1A0B12]/45 outline-none"
          />
          <button
            type="submit"
            aria-label="Start conversation"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#D80A52] text-white transition-colors hover:bg-[#8A0030]"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <span className="font-mono text-xs font-semibold tracking-wider text-white/90">
          {istTime}
        </span>
      </div>

      <div className="flex flex-col items-center gap-2 text-xs text-white/90">
        <p className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-white" />
          <span>studio system online • direct whatsapp connect</span>
        </p>
        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white text-[10px] font-bold text-[#D80A52]">
          ✓
        </span>
      </div>
    </div>
  );
}
