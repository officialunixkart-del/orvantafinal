"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

export function ScrollTypewriter({
  lead,
  accent,
  accentClassName = "",
  speedMs = 32,
  cursorClassName = "bg-[#D80A52]",
}: {
  lead: string;
  accent?: string;
  accentClassName?: string;
  speedMs?: number;
  cursorClassName?: string;
}) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.25 });

  const hasAccent = Boolean(accent && accent.trim().length > 0);
  const totalChars = lead.length + (hasAccent ? 1 + (accent?.length ?? 0) : 0);

  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setCount(totalChars);
      return;
    }

    setCount(0);
    const interval = window.setInterval(() => {
      setCount((prev) => {
        if (prev >= totalChars) {
          window.clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, speedMs);

    return () => window.clearInterval(interval);
  }, [isInView, lead, accent, totalChars, speedMs]);

  const typedLead = lead.slice(0, Math.min(count, lead.length));
  const showSpace = hasAccent && count > lead.length;
  const typedAccent =
    hasAccent && accent && count > lead.length + 1
      ? accent.slice(0, count - lead.length - 1)
      : "";

  const isTyping = isInView && count < totalChars;

  return (
    <span ref={containerRef} className="relative inline-block">
      {/* Full text invisible placeholder: zero layout jump + SEO & Screen-reader friendly */}
      <span className="opacity-0 select-none">
        {lead}
        {hasAccent ? (
          <>
            {" "}
            <span className={accentClassName}>{accent}</span>
          </>
        ) : null}
      </span>

      {/* Live Typed Text Overlay */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-0">
        {typedLead}
        {showSpace ? " " : ""}
        {hasAccent && typedAccent.length > 0 ? (
          <span className={accentClassName}>{typedAccent}</span>
        ) : null}
        {isTyping && (
          <span
            className={`ml-0.5 inline-block h-[0.85em] w-[3px] translate-y-[0.08em] animate-pulse rounded-full ${cursorClassName}`}
          />
        )}
      </span>
    </span>
  );
}