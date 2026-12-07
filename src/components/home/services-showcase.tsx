import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Film,
  Globe,
  Megaphone,
  ShoppingCart,
  Smartphone,
  Sparkles,
} from "lucide-react";
import type { Locale } from "@/lib/i18n";
import type { PublicService } from "@/lib/public-data";

function renderServiceIcon(iconName: string, slug: string) {
  const key = iconName || slug;
  if (key.includes("smartphone") || key.includes("app")) {
    return <Smartphone className="h-5 w-5" />;
  }
  if (key.includes("bot") || key.includes("ai")) {
    return <Bot className="h-5 w-5" />;
  }
  if (key.includes("megaphone") || key.includes("social")) {
    return <Megaphone className="h-5 w-5" />;
  }
  if (key.includes("film") || key.includes("video")) {
    return <Film className="h-5 w-5" />;
  }
  if (key.includes("cart") || key.includes("store")) {
    return <ShoppingCart className="h-5 w-5" />;
  }
  return <Globe className="h-5 w-5" />;
}

export function ServicesShowcase({
  services,
  locale,
}: {
  services: PublicService[];
  locale: Locale;
}) {
  return (
    <section
      id="services"
      className="bg-[#FFF8FA] px-4 py-20 sm:px-8 lg:px-12"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F5B7CB] bg-[#FFF0F5] px-4 py-1 text-[11px] font-bold tracking-widest uppercase text-[#C2004F]">
            <Sparkles className="h-3.5 w-3.5" />
            OUR SERVICES
          </span>

          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#1A0B12] sm:text-5xl">
            End-to-End Digital{" "}
            <span className="font-editorial font-semibold text-[#D80A52] italic">
              Solutions.
            </span>
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-[#5C4D54] sm:text-base">
            {locale === "hi"
              ? "Modern web design aur mobile apps se lekar intelligent AI automation workflows tak — sab ek hi studio mein."
              : "From modern web design and native mobile apps to intelligent AI automation workflows, we engineer digital products that drive measurable business growth."}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
          {services.map((service, index) => {
            const isHighlighted = index === 1;
            const desc =
              locale === "hi" && service.translations?.hi?.short_desc
                ? service.translations.hi.short_desc
                : service.short_desc;

            return (
              <article
                key={service.id}
                className={`group flex flex-col justify-between rounded-2xl bg-white p-6 transition-all duration-300 hover:-translate-y-1 ${
                  isHighlighted
                    ? "border border-[#F5B7CB] shadow-[0_18px_40px_-15px_rgba(216,10,82,0.2)]"
                    : "border border-[#1A0B12]/6 shadow-[0_10px_30px_-14px_rgba(26,11,18,0.08)] hover:border-[#F5B7CB]"
                }`}
              >
                <div>
                  <div
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-xl transition-colors ${
                      isHighlighted
                        ? "bg-[#D80A52] text-white shadow-sm"
                        : "bg-[#FFF0F5] text-[#D80A52] group-hover:bg-[#D80A52] group-hover:text-white"
                    }`}
                  >
                    {renderServiceIcon(service.icon, service.slug)}
                  </div>

                  <h3
                    className={`mt-5 font-display text-lg font-bold ${
                      isHighlighted
                        ? "text-[#D80A52]"
                        : "text-[#1A0B12] group-hover:text-[#D80A52]"
                    }`}
                  >
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-xs leading-relaxed text-[#5C4D54] sm:text-sm">
                    {desc}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#1A0B12]/6 pt-4">
                  <div className="flex items-center justify-between">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D80A52] transition-all group-hover:gap-2"
                    >
                      <span>
                        {locale === "hi" ? "Shuru Karein" : "Get Started"}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    {service.starting_price !== null && (
                      <span className="text-[11px] font-semibold text-[#1A0B12]/55">
                        ₹{service.starting_price.toLocaleString("en-IN")}+
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
