import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import TechnicalSkillsSection from "@/components/TechnicalSkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import BrandingShowcase from "@/components/BrandingShowcase";
import AgencyBanner from "@/components/AgencyBanner";
import MidPageCtaStrip from "@/components/MidPageCtaStrip";
import InsightsPreviewSection from "@/components/InsightsPreviewSection";
import FaqSection from "@/components/FaqSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#05080c] font-sans text-white">
      <Navbar />
      <main id="main-content" className="flex-1">
        {/* 01. Dark Full-Viewport Editorial Hero */}
        <HeroSection />

        {/* 02. Light "Inside the Practice" About & Experience */}
        <ScrollReveal>
          <AboutSection isHomepage={true} />
        </ScrollReveal>

        {/* 03. Dark Interactive Services ("Solutions that Drive results") */}
        <ScrollReveal>
          <ServicesSection />
        </ScrollReveal>

        {/* 04. Dark 6x2 Core Stack & Hardware Telemetry Bento */}
        <ScrollReveal>
          <TechnicalSkillsSection />
        </ScrollReveal>

        {/* 05. Light "Ideas & Execution" Intro + Full-Bleed Dark Project Slider */}
        <ScrollReveal>
          <ProjectsSection isHomepage={true} />
        </ScrollReveal>

        {/* 06. Light Asymmetric 3-Column Construction Branding & SK PROJECTS Bento */}
        <ScrollReveal>
          <BrandingShowcase />
        </ScrollReveal>

        {/* 07. Light Track Record Metrics ("Metrics that Prove value") */}
        <ScrollReveal>
          <AgencyBanner />
        </ScrollReveal>

        {/* 08. Dark Engagement Channels Bento ("Clear Channels, clear results") */}
        <ScrollReveal>
          <MidPageCtaStrip />
        </ScrollReveal>

        {/* 09. Light Insights Journal ("Explore our Latest journal") */}
        <ScrollReveal>
          <InsightsPreviewSection />
        </ScrollReveal>

        {/* 10. Light Numbered FAQ Accordion */}
        <ScrollReveal>
          <FaqSection />
        </ScrollReveal>

        {/* 11. Atmospheric Full-Bleed Dark Contact ("Start your Project today") */}
        <ScrollReveal>
          <ContactSection />
        </ScrollReveal>
      </main>
      <Footer />
    </div>
  );
}
