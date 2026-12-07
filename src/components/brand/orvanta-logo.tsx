"use client";

import React, { useState } from "react";

interface LogoProps {
  className?: string;
  showWordmark?: boolean;
  size?: number;
  tone?: "dark" | "crimson";
}

// Apni logo image ko `public/images/orvanta-logo.png` par save karein
// ya yahan apna Supabase / CDN logo URL paste karein:
const CUSTOM_LOGO_SRC = "/images/orvanta-logo.png";

/**
 * Orvanta brand logo: custom brand image with automatic vector fallback.
 */
export function OrvantaLogo({
  className = "",
  showWordmark = true,
  size = 32,
  tone = "dark",
}: LogoProps) {
  const idA = React.useId();
  const idB = React.useId();
  const [imgFailed, setImgFailed] = useState(false);

  const showCustomImage = Boolean(CUSTOM_LOGO_SRC) && !imgFailed;

  return (
    <span
      className={`inline-flex items-center gap-2 select-none sm:gap-2.5 ${className}`}
    >
      {showCustomImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={CUSTOM_LOGO_SRC}
          alt="ORVANTA"
          onError={() => setImgFailed(true)}
          style={{ height: size }}
          className="w-auto max-w-[140px] object-contain sm:max-w-[170px]"
        />
      ) : (
        <>
          <svg
            width={size}
            height={size}
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="shrink-0"
          >
            <defs>
              <linearGradient
                id={idA}
                x1="4"
                y1="8"
                x2="36"
                y2="34"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#FF0A7B" />
                <stop offset="55%" stopColor="#FF5238" />
                <stop offset="100%" stopColor="#FFB89A" />
              </linearGradient>
              <linearGradient
                id={idB}
                x1="34"
                y1="6"
                x2="8"
                y2="34"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#C2004F" />
                <stop offset="50%" stopColor="#FF0A7B" />
                <stop offset="100%" stopColor="#FF6B4A" />
              </linearGradient>
            </defs>

            {/* Outer swirling ribbon ring */}
            <path
              d="M20 4C11.163 4 4 11.163 4 20C4 28.837 11.163 36 20 36C28.837 36 36 28.837 36 20C36 11.163 28.837 4 20 4ZM20.5 29.2C14.7 29.2 10.6 25.1 10.6 19.8C10.6 14.5 14.9 10.4 20.2 10.4C25.5 10.4 29.6 14.7 29.6 20C29.6 25.3 25.8 29.2 20.5 29.2Z"
              fill={`url(#${idA})`}
            />
            {/* Overlapping inner crescent for 3D folded ring depth */}
            <path
              d="M28.5 7.2C33 10.2 36 14.8 36 20.2C36 26.8 31.7 32.6 25.4 34.9C29.1 31.8 30.8 27 30.2 21.8C29.5 15.8 25.2 11.1 19.6 10.4C22.9 7.8 25.7 6.8 28.5 7.2Z"
              fill={`url(#${idB})`}
              opacity="0.9"
            />
          </svg>

          {showWordmark && (
            <span
              className={`font-display text-base font-extrabold tracking-tight uppercase sm:text-lg ${
                tone === "crimson" ? "text-[#C2004F]" : "text-[#1A0B12]"
              }`}
            >
              ORVANTA
            </span>
          )}
        </>
      )}
    </span>
  );
}

/**
 * 4-point Orvanta sparkle motif for dividers, badges, and loading states.
 */
export function OrvantaSparkle({
  size = 16,
  className = "text-[#FF0A7B]",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
    </svg>
  );
}