import { HeroSection } from "@/components/hero-section";
import { ServicesSection } from "@/components/services-section";
import { TransportSection } from "@/components/transport-section";
import { CaseStudiesSection } from "@/components/case-studies-section";
import { JourneySection } from "@/components/journey-section";
import { ContactSection } from "@/components/contact-section";
import { FooterSection } from "@/components/footer-section";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ServicesSection />
      <TransportSection />
      <CaseStudiesSection />
      {/* <JourneySection /> */}
      <ContactSection />
      <FooterSection />
    </main>
  );
}
