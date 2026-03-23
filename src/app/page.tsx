import { HeroSection } from "@/components/home/hero-section";
import { StatsStrip } from "@/components/home/stats-strip";
import { ClientCarousel } from "@/components/home/client-carousel";
import { WhoWeAre } from "@/components/home/who-we-are";
import { EngineeringPrecision } from "@/components/home/engineering-precision";
import { WeServe } from "@/components/home/we-serve";
import { CoreValues } from "@/components/home/core-values";
import { ManufacturingCta } from "@/components/home/manufacturing-cta";
import { CtaSection } from "@/components/home/cta-section";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />
      <StatsStrip />
      <ClientCarousel />
      <WhoWeAre />
      <EngineeringPrecision />
      <WeServe />
      <CoreValues />
      <ManufacturingCta />
      <CtaSection />
    </div>
  );
}
