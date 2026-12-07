import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { OrvantaAssistant } from "@/components/layout/orvanta-assistant";

export const metadata: Metadata = {
  title: "Terms of Service | ORVANTA",
  description:
    "Terms and conditions governing the use of ORVANTA services, website, and digital products.",
};

export default function TermsOfServicePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FFFFFF]">
      <div className="bg-blush-grid pb-10">
        <Navbar locale="en" />

        <div className="mx-auto mt-10 max-w-4xl px-4 text-center sm:px-8">
          <span className="inline-flex items-center rounded-full border border-[#F5B7CB] bg-[#FFF0F5] px-4 py-1 text-[11px] font-bold tracking-widest uppercase text-[#C2004F]">
            LEGAL • TERMS
          </span>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#1A0B12] sm:text-5xl">
            Terms of{" "}
            <span className="font-editorial font-semibold text-[#C2004F] italic">
              Service.
            </span>
          </h1>
          <p className="mt-3 text-xs font-medium text-[#5C4D54] sm:text-sm">
            Last updated: December 2026 • By using ORVANTA, you agree to these
            terms
          </p>
        </div>
      </div>

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-8 sm:py-14">
        <div className="space-y-8 rounded-[28px] border border-[#F5B7CB]/50 bg-[#FFF9FB] p-6 text-sm leading-relaxed text-[#3A2830] shadow-xs sm:p-10 sm:text-base">
          <section className="space-y-2.5">
            <h2 className="font-display text-lg font-extrabold text-[#1A0B12] sm:text-xl">
              1. Scope of Services
            </h2>
            <p>
              ORVANTA provides full-stack web development, mobile app
              development, AI automation workflows, video editing, social media
              management, and ready-to-use digital products. Project timelines,
              deliverables, and pricing are finalized in writing before project
              kickoff.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-lg font-extrabold text-[#1A0B12] sm:text-xl">
              2. Digital Product License
            </h2>
            <p>
              Purchasing or downloading a digital product from ORVANTA grants
              you a personal or single-business commercial license (unless
              explicitly stated otherwise). You may not redistribute, resell,
              share publicly, or claim authorship of our raw source files,
              guides, or templates.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-lg font-extrabold text-[#1A0B12] sm:text-xl">
              3. Intellectual Property &amp; Client Materials
            </h2>
            <p>
              Upon full payment of custom client projects, agreed final
              deliverables belong to the client. ORVANTA retains the right to
              showcase completed non-confidential projects in our portfolio
              unless a separate NDA is signed.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-lg font-extrabold text-[#1A0B12] sm:text-xl">
              4. Limitation of Liability &amp; Governing Law
            </h2>
            <p>
              ORVANTA is not liable for indirect losses, third-party hosting/API
              outages, or delays caused by incomplete client assets or approvals.
              These terms are governed by the laws of India.
            </p>
          </section>

          <section className="rounded-2xl border border-[#F5B7CB]/60 bg-white p-5">
            <h2 className="font-display text-base font-extrabold text-[#1A0B12]">
              Questions About Our Terms?
            </h2>
            <p className="mt-1.5 text-sm text-[#5C4D54]">
              Reach out at{" "}
              <a
                href="mailto:teamorvanta@gmail.com"
                className="font-semibold text-[#C2004F] hover:underline"
              >
                teamorvanta@gmail.com
              </a>{" "}
              or{" "}
              <Link
                href="/contact"
                className="font-semibold text-[#C2004F] hover:underline"
              >
                Contact Page →
              </Link>
            </p>
            <div className="mt-3 flex gap-4 text-xs font-semibold text-[#C2004F]">
              <Link href="/privacy" className="hover:underline">
                Privacy Policy →
              </Link>
              <Link href="/refund" className="hover:underline">
                Refund Policy →
              </Link>
            </div>
          </section>
        </div>
      </main>

      <OrvantaAssistant locale="en" />
      <Footer locale="en" />
    </div>
  );
}