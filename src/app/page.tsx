import { FooterSection } from "@/components/layout/footer-section";
import { ApplicationProcessSection } from "@/components/sections/application-process-section";
import { CtaConsultationSection } from "@/components/sections/cta-consultation-section";
import { DifferentiatorsSection } from "@/components/sections/differentiators-section";
import { FaqSection } from "@/components/sections/faq-section";
import { HeroSection } from "@/components/sections/hero-section";
import { LeadingConsultantSection } from "@/components/sections/leading-consultant-section";
import { OfficeLocationsSection } from "@/components/sections/office-locations-section";
import { StudyDestinationsCarouselSection } from "@/components/sections/study-destinations-carousel-section";
import { VisaCategoriesSection } from "@/components/sections/visa-categories-section";
import { WhyChooseSection } from "@/components/sections/why-choose-section";

/**
 * Single-page composition for SWEC Visa — Best Student Visa Consultants in Ahmedabad.
 * Intentionally excludes any top navbar per project requirements.
 */
export default function HomePage() {
  return (
    <>
      <main id="main-content">
        <HeroSection />
        <WhyChooseSection />
        <StudyDestinationsCarouselSection />
        <VisaCategoriesSection />
        <ApplicationProcessSection />
        <LeadingConsultantSection />
        <DifferentiatorsSection />
        <CtaConsultationSection />
        <OfficeLocationsSection />
        <FaqSection />
      </main>
      <FooterSection />
    </>
  );
}
