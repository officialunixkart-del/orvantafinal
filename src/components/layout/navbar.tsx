"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Menu, User, X } from "lucide-react";
import { OrvantaLogo } from "@/components/brand/orvanta-logo";
import type { Locale } from "@/lib/i18n";

export function Navbar(props: { locale?: Locale }) {
  void props.locale;
  const [open, setOpen] = useState(false);

  const links = [
    { href: "/services/web-development", label: "Websites" },
    { href: "/services/app-development", label: "Mobile Apps" },
    { href: "/services", label: "Services" },
    { href: "/services/ai-automation", label: "AI Automation" },
    { href: "/store", label: "Store" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="pointer-events-none sticky top-0 z-40 w-full px-4 pt-3 sm:px-8 sm:pt-4 lg:px-12">
      <div className="pointer-events-auto mx-auto flex h-14 w-full max-w-[1440px] items-center justify-between rounded-full border border-[#1A0B12]/6 bg-white/95 px-4 shadow-[0_10px_30px_-10px_rgba(26,11,18,0.12)] backdrop-blur-md sm:h-16 sm:px-7">
        <Link
          href="/"
          aria-label="Orvanta Home"
          className="inline-flex shrink-0 items-center"
        >
          <OrvantaLogo size={32} className="origin-left scale-95 sm:scale-100" />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-5 lg:flex xl:gap-7"
        >
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-[13px] font-medium text-[#1A0B12]/65 transition-colors hover:text-[#1A0B12]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Link
            href="/login"
            aria-label="Account Login"
            title="Login / Dashboard"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#1A0B12]/65 transition-colors hover:bg-[#FFF0F5] hover:text-[#C2004F]"
          >
            <User className="h-4 w-4" />
          </Link>

          <Link
            href="/contact"
            className="group inline-flex h-10 items-center gap-2 rounded-full bg-[#0B0F1A] px-5 text-xs font-semibold text-white shadow-xs transition-all hover:bg-[#1B2236]"
          >
            <span className="relative inline-flex h-4 overflow-hidden">
              <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                Book A Free Call
              </span>
              <span
                aria-hidden="true"
                className="absolute inset-0 block text-center translate-y-full transition-transform duration-300 group-hover:translate-y-0"
              >
                Book Call
              </span>
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label="Toggle menu"
          className="inline-flex items-center justify-center rounded-full p-2 text-[#1A0B12] hover:bg-[#FFF0F5] lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="pointer-events-auto mx-auto mt-2 max-w-6xl rounded-2xl border border-[#F5B7CB]/60 bg-white/98 p-4 shadow-lg backdrop-blur-md lg:hidden">
          <div className="flex flex-col gap-2">
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-medium text-[#1A0B12]/80 hover:bg-[#FFF0F5] hover:text-[#C2004F]"
              >
                {item.label}
              </Link>
            ))}

            <div className="mt-2 flex flex-wrap items-center gap-2 border-t border-[#F5B7CB]/40 pt-3">
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="rounded-full border border-[#F5B7CB] px-4 py-2 text-xs font-semibold text-[#1A0B12] hover:bg-[#FFF0F5] hover:text-[#C2004F]"
              >
                Login
              </Link>
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0B0F1A] px-4 py-2 text-xs font-semibold text-white"
              >
                <span>Book A Free Call</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}