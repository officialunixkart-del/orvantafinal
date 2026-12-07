import { Suspense } from "react";
import { OrvantaSparkle } from "@/components/brand/orvanta-logo";
import { HeroBanner } from "@/components/home/hero-banner";
import { OrbitalStats } from "@/components/home/orbital-stats";
import { ServicesStackSection } from "@/components/home/services-stack-section";
import { StoreShowcase } from "@/components/home/store-showcase";
import { TeamSection } from "@/components/home/team-section";
import { TestimonialsMarquee } from "@/components/home/testimonials-marquee";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { OrvantaAssistant } from "@/components/layout/orvanta-assistant";
import {
  getPublicProducts,
  getPublicSamples,
  getPublicServices,
  getPublicTeam,
  getPublicTestimonials,
  getRequestLocale,
} from "@/lib/public-data";

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#FFFFFF]">
          <OrvantaSparkle size={28} className="animate-pulse text-[#FF0A7B]" />
        </div>
      }
    >
      <HomeContent />
    </Suspense>
  );
}

async function HomeContent() {
  const [locale, services, samples, products, team, testimonials] =
    await Promise.all([
      getRequestLocale(),
      getPublicServices(),
      getPublicSamples(),
      getPublicProducts(),
      getPublicTeam(),
      getPublicTestimonials(),
    ]);

  return (
    <div className="flex min-h-screen flex-col bg-[#FFFFFF]">
      <div className="bg-blush-grid">
        <Navbar locale={locale} />
        <HeroBanner
          services={services}
          products={products}
          samples={samples}
          locale={locale}
        />
      </div>

      <main className="flex-1">
        {/* 1. Dynamic Orbital Stats Section */}
        <OrbitalStats />

        {/* 2. Pinned Horizontal Services Scroll + Text Reveal */}
        <ServicesStackSection
          services={services}
          samples={samples}
          locale={locale}
        />

        {/* Digital Products Store Showcase */}
        <StoreShowcase products={products} locale={locale} />

        {/* Hanging ID Cards Team Section with 3D Flip */}
        <TeamSection members={team} locale={locale} />

        {/* Testimonials Curved Arc Slider */}
        <TestimonialsMarquee items={testimonials} locale={locale} />
      </main>

      {/* Floating Robot AI Assistant (Default Questions + Live DB Search) */}
      <OrvantaAssistant locale={locale} />

      <Footer locale={locale} />
    </div>
  );
}