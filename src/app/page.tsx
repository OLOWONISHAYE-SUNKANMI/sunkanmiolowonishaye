import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TechnicalSkillsSection from "@/components/TechnicalSkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import ServicesSection from "@/components/ServicesSection";
import AboutSection from "@/components/AboutSection";
import AgencyBanner from "@/components/AgencyBanner";
import BrandingShowcase from "@/components/BrandingShowcase";
import MidPageCtaStrip from "@/components/MidPageCtaStrip";
import FaqSection from "@/components/FaqSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-950 font-sans text-zinc-100">
      <Navbar />
      <main id="main-content" className="flex-1">
        {/* 01. Full-Viewport Hero */}
        <HeroSection />

        {/* 02. Horizontal Credibility & Capabilities Marquee */}
        <TechnicalSkillsSection />

        {/* 03. Selected Work & Case Studies (Proof First) */}
        <ScrollReveal>
          <ProjectsSection isHomepage={true} />
        </ScrollReveal>

        {/* 04. Numbered Services & Core Capabilities */}
        <ScrollReveal>
          <ServicesSection />
        </ScrollReveal>

        {/* 05. About, Engineering Philosophy & Experience */}
        <ScrollReveal>
          <AboutSection isHomepage={true} />
        </ScrollReveal>

        {/* 06. Studio Partnership (SK PROJECTS) & Spatial Branding */}
        <ScrollReveal>
          <AgencyBanner />
        </ScrollReveal>

        <ScrollReveal>
          <BrandingShowcase />
        </ScrollReveal>

        {/* 07. High-Impact Conversion CTA Band */}
        <ScrollReveal>
          <MidPageCtaStrip />
        </ScrollReveal>

        {/* 08. Buyer Objection FAQs */}
        <ScrollReveal>
          <FaqSection />
        </ScrollReveal>

        {/* 09. Direct Inquiry & Contact */}
        <ScrollReveal>
          <ContactSection />
        </ScrollReveal>
      </main>
      <Footer />
    </div>
  );
}
