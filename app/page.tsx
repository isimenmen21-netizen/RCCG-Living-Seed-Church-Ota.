import type { Metadata } from "next";
import { GalleryPreview } from "@/components/home/gallery-preview";
import { GivingInvitation } from "@/components/home/giving-invitation";
import { Hero } from "@/components/home/hero";
import { MinistriesPreview } from "@/components/home/ministries-preview";
import { PastoratePreview } from "@/components/home/pastorate-preview";
import { QuoteBand } from "@/components/home/quote-band";
import { ServicesSection } from "@/components/home/services-section";
import { VisionMissionSection } from "@/components/home/vision-mission-section";
import { VisitCta } from "@/components/home/visit-cta";
import { WelcomeSection } from "@/components/home/welcome-section";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <WelcomeSection />
      <QuoteBand />
      <VisionMissionSection />
      <ServicesSection />
      <PastoratePreview />
      <MinistriesPreview />
      <GalleryPreview />
      <GivingInvitation />
      <VisitCta />
    </>
  );
}
