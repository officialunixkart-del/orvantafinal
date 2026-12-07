import Link from "next/link";
import { cacheLife } from "next/cache";
import { ArrowUpRight, Mail } from "lucide-react";
import { OrvantaLogo } from "@/components/brand/orvanta-logo";
import { FooterTopBar } from "@/components/layout/footer-email-form";
import { type Locale } from "@/lib/i18n";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export async function Footer(props: { locale?: Locale }) {
  void props.locale;
  const year = await getCurrentYear();

  return (
    <footer className="mt-auto overflow-x-clip bg-gradient-to-b from-[#D80A52] to-[#C2004F] text-white">
      <div className="mx-auto w-full max-w-[1440px] px-4 pt-12 pb-6 sm:px-8 lg:px-12">
        <FooterTopBar year={year} />

        {/* 2-Column Directory */}
        <div className="mt-14 grid gap-10 md:grid-cols-2">
          {/* Left Column — Services */}
          <nav aria-label="Services directory" className="space-y-6">
            <div className="space-y-2.5 text-sm">
              <p className="text-xs font-medium text-white/75">
                services &amp; labs ↘
              </p>
              <ul className="space-y-2 font-medium">
                <li>
                  <Link
                    href="/services/web-development"
                    className="transition-opacity hover:underline hover:opacity-90"
                  >
                    Websites &amp; 3D Web Apps
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/app-development"
                    className="transition-opacity hover:underline hover:opacity-90"
                  >
                    Mobile Apps (iOS &amp; Android)
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/ai-automation"
                    className="transition-opacity hover:underline hover:opacity-90"
                  >
                    AI Automation &amp; Chatbots
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/video-editing"
                    className="transition-opacity hover:underline hover:opacity-90"
                  >
                    4K Video Editing &amp; Motion
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/social-media-management"
                    className="transition-opacity hover:underline hover:opacity-90"
                  >
                    Social Media Management
                  </Link>
                </li>
              </ul>
            </div>

            <Link
              href="/services"
              className="inline-block border-b-2 border-white pb-1 font-display text-3xl font-extrabold tracking-tight transition-opacity hover:opacity-85 sm:text-4xl"
            >
              capabilities.
            </Link>
          </nav>

          {/* Right Column — Studio Directory */}
          <nav
            aria-label="Studio directory"
            className="space-y-6 md:text-right"
          >
            <div className="space-y-2.5 text-sm">
              <p className="text-xs font-medium text-white/75">
                ↘ studio directory
              </p>
              <ul className="space-y-2 font-medium">
                <li>
                  <Link
                    href="/store"
                    className="transition-opacity hover:underline hover:opacity-90"
                  >
                    Digital Store
                  </Link>
                </li>
                <li>
                  <Link
                    href="/portfolio"
                    className="transition-opacity hover:underline hover:opacity-90"
                  >
                    Portfolio &amp; Case Studies
                  </Link>
                </li>
                <li>
                  <Link
                    href="/team"
                    className="transition-opacity hover:underline hover:opacity-90"
                  >
                    Meet the Team
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="transition-opacity hover:underline hover:opacity-90"
                  >
                    About ORVANTA
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#testimonials"
                    className="transition-opacity hover:underline hover:opacity-90"
                  >
                    Client Testimonials
                  </Link>
                </li>
              </ul>
            </div>

            <Link
              href="/contact"
              className="inline-block border-b-2 border-white pb-1 font-display text-3xl font-extrabold tracking-tight transition-opacity hover:opacity-85 sm:text-4xl"
            >
              talk.
            </Link>
          </nav>
        </div>

        {/* Social Media & Direct Email Bar */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3 border-t border-white/15 pt-7">
          <a
            href="https://www.instagram.com/theorvanta/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow Orvanta on Instagram"
            className="group inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-[#C2004F]"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
            <span>Instagram</span>
            <ArrowUpRight className="h-3.5 w-3.5 opacity-75 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <a
            href="https://www.youtube.com/@theorvanta"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Subscribe to Orvanta on YouTube"
            className="group inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-[#C2004F]"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
              <path d="m10 15 5-3-5-3v6Z" />
            </svg>
            <span>YouTube</span>
            <ArrowUpRight className="h-3.5 w-3.5 opacity-75 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <a
            href="mailto:teamorvanta@gmail.com"
            aria-label="Email Orvanta at teamorvanta@gmail.com"
            className="group inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-[#C2004F]"
          >
            <Mail className="h-4 w-4" />
            <span>teamorvanta@gmail.com</span>
          </a>
        </div>
      </div>

      {/* Jagged White Mountain Peak Divider with 3D Pin */}
      <div className="relative mt-6">
        {/* 3D Pink Map Pin on Center Peak */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 z-10 flex -translate-x-1/2 -translate-y-4 flex-col items-center"
        >
          <div className="h-7 w-7 rounded-full bg-gradient-to-br from-[#FF6B9A] via-[#D80A52] to-[#8A0030] shadow-[0_6px_16px_rgba(138,0,48,0.45)] ring-2 ring-white/40" />
          <div className="h-4 w-0.5 bg-[#1A0B12]/50" />
        </div>

        <svg
          viewBox="0 0 1440 90"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="block h-14 w-full sm:h-20"
          aria-hidden="true"
        >
          <path
            d="M0 78L60 66L115 74L180 54L245 69L310 48L380 64L450 38L520 56L595 28L660 44L720 12L785 42L855 24L930 52L1005 34L1075 60L1145 46L1215 68L1285 52L1360 72L1440 62V90H0V78Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>

      {/* White Bottom Legal Strip */}
      <div className="bg-white px-4 py-6 text-[#1A0B12]/70 sm:px-8 lg:px-12">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center justify-center gap-3 text-center text-xs">
          <div className="flex flex-col items-center gap-1.5">
            <span className="text-[11px] font-medium text-[#1A0B12]/55">
              digital product &amp; ai agency
            </span>
            <OrvantaLogo size={22} />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pt-1 font-medium">
            <Link
              href="/privacy"
              className="transition-colors hover:text-[#C2004F]"
            >
              privacy policy
            </Link>
            <span className="text-[#1A0B12]/25">•</span>
            <Link
              href="/refund"
              className="transition-colors hover:text-[#C2004F]"
            >
              refund policy
            </Link>
            <span className="text-[#1A0B12]/25">•</span>
            <Link
              href="/terms"
              className="transition-colors hover:text-[#C2004F]"
            >
              terms of service
            </Link>
            <span className="text-[#1A0B12]/25">•</span>
            <span className="text-[#1A0B12]/55">© {year} ORVANTA</span>
          </div>
        </div>
      </div>
    </footer>
  );
}