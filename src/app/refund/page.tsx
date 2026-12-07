import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { OrvantaAssistant } from "@/components/layout/orvanta-assistant";

export const metadata: Metadata = {
  title: "Refund Policy | ORVANTA",
  description:
    "ORVANTA refund and cancellation terms for digital products and custom agency services.",
};

export default function RefundPolicyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FFFFFF]">
      <div className="bg-blush-grid pb-10">
        <Navbar locale="en" />

        <div className="mx-auto mt-10 max-w-4xl px-4 text-center sm:px-8">
          <span className="inline-flex items-center rounded-full border border-[#F5B7CB] bg-[#FFF0F5] px-4 py-1 text-[11px] font-bold tracking-widest uppercase text-[#C2004F]">
            LEGAL • REFUNDS
          </span>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#1A0B12] sm:text-5xl">
            Refund{" "}
            <span className="font-editorial font-semibold text-[#C2004F] italic">
              Policy.
            </span>
          </h1>
          <p className="mt-3 text-xs font-medium text-[#5C4D54] sm:text-sm">
            Last updated: December 2026 • Transparent terms for digital store
            &amp; client projects
          </p>
        </div>
      </div>

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-8 sm:py-14">
        <div className="space-y-8 rounded-[28px] border border-[#F5B7CB]/50 bg-[#FFF9FB] p-6 text-sm leading-relaxed text-[#3A2830] shadow-xs sm:p-10 sm:text-base">
          <section className="space-y-2.5">
            <h2 className="font-display text-lg font-extrabold text-[#1A0B12] sm:text-xl">
              1. Digital Products (Store Items)
            </h2>
            <p>
              All digital products sold through the ORVANTA Store (including
              e-books, guides, courses, video packs, templates, and source code)
              provide instant digital access upon purchase. Because digital
              files cannot be returned once accessed or downloaded,{" "}
              <strong className="text-[#1A0B12]">
                all digital product sales are generally non-refundable.
              </strong>
            </p>
            <p>
              However, if you experienced a duplicate payment, accidental double
              charge, or corrupted/inaccessible file issue, please contact us
              within <strong className="text-[#1A0B12]">7 days</strong> of
              purchase with your payment receipt and we will resolve or refund
              the verified duplicate/technical error.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-lg font-extrabold text-[#1A0B12] sm:text-xl">
              2. Custom Agency Services (Websites, Apps &amp; AI Automation)
            </h2>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                <strong className="text-[#1A0B12]">Before Work Begins:</strong>{" "}
                If a project is cancelled within 24 hours of advance payment and
                before discovery/design work starts, a full or proportional
                refund (minus payment gateway fees) may be issued.
              </li>
              <li>
                <strong className="text-[#1A0B12]">In-Progress Projects:</strong>{" "}
                Payments for completed milestones, design mockups, code sprints,
                or active third-party subscriptions/APIs are non-refundable once
                work has been delivered or approved.
              </li>
              <li>
                <strong className="text-[#1A0B12]">
                  Revisions &amp; Support:
                </strong>{" "}
                Instead of cancellations, we prioritize revisions within the
                agreed project scope to ensure complete satisfaction.
              </li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-lg font-extrabold text-[#1A0B12] sm:text-xl">
              3. Refund Processing Time
            </h2>
            <p>
              Approved refunds are processed back to your original payment
              method within <strong className="text-[#1A0B12]">5–7 business days</strong>.
            </p>
          </section>

          <section className="rounded-2xl border border-[#F5B7CB]/60 bg-white p-5">
            <h2 className="font-display text-base font-extrabold text-[#1A0B12]">
              Request Support or Refund Review
            </h2>
            <p className="mt-1.5 text-sm text-[#5C4D54]">
              Email your order/invoice ID to{" "}
              <a
                href="mailto:teamorvanta@gmail.com"
                className="font-semibold text-[#C2004F] hover:underline"
              >
                teamorvanta@gmail.com
              </a>{" "}
              or message us on WhatsApp at{" "}
              <a
                href="https://wa.me/918678018600"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#C2004F] hover:underline"
              >
                +91 86780 18600
              </a>
              .
            </p>
            <div className="mt-3 flex gap-4 text-xs font-semibold text-[#C2004F]">
              <Link href="/privacy" className="hover:underline">
                Privacy Policy →
              </Link>
              <Link href="/terms" className="hover:underline">
                Terms of Service →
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