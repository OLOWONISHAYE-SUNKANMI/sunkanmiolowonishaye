import { portfolioConfig } from "@/data/portfolioData";

export default function JsonLd() {
  const { personal, agency, siteUrl, seo, services, faqs } = portfolioConfig;

  const personId = `${siteUrl}/#person`;
  const websiteId = `${siteUrl}/#website`;
  const orgId = `${siteUrl}/#organization`;
  const profilePageId = `${siteUrl}/#profilepage`;
  const faqId = `${siteUrl}/#faq`;

  const graphSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: siteUrl,
        name: `${personal.name} — Construction Software Engineer & CTO`,
        alternateName: ["Sunkanmi Olowonishaye Portfolio", "sunkanmiolowonishaye.dev"],
        description: seo.description,
        inLanguage: "en-US",
        publisher: {
          "@id": personId,
        },
        author: {
          "@id": personId,
        },
      },
      {
        "@type": "ProfilePage",
        "@id": profilePageId,
        url: siteUrl,
        name: seo.title,
        isPartOf: {
          "@id": websiteId,
        },
        mainEntity: {
          "@id": personId,
        },
        about: {
          "@id": personId,
        },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: personal.name,
        alternateName: ["Olowonishaye Sunkanmi", "SO"],
        jobTitle: "Construction Software Engineer & Chief Technology Officer (CTO)",
        description: personal.bio,
        url: siteUrl,
        image: `${siteUrl}/images/sunkanmi-hero.jpg`,
        email: `mailto:${personal.contactEmail}`,
        telephone: "+2348031680058",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Lagos",
          addressRegion: "Lagos State",
          addressCountry: "NG",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Lagos State University",
          sameAs: "https://lasu.edu.ng/",
        },
        hasCredential: {
          "@type": "EducationalOccupationalCredential",
          credentialCategory: "degree",
          name: personal.education.degree,
          recognizedBy: {
            "@type": "CollegeOrUniversity",
            name: "Lagos State University",
          },
        },
        knowsAbout: [
          "Construction Intelligence Platforms",
          "Construction Software Engineering",
          "Trimble Connect BIM Integration",
          "PUNDIT PL 200 Non-Destructive Concrete Testing",
          "Ground-Penetrating Radar (GPR) Telemetry",
          "WhatsApp Business API & Telegram Field Automation",
          "Construction Branding & Spatial Graphics",
          "Role-Based Access Control (RBAC)",
          "Technical Project Management",
          "Next.js",
          "TypeScript",
          "Node.js",
          "FastAPI",
          "PostgreSQL",
          "AI Agents & LLM Integration",
        ],
        worksFor: {
          "@id": orgId,
        },
        sameAs: [
          personal.github,
          personal.upwork,
          agency.websiteUrl,
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "technical inquiries",
            email: personal.contactEmail,
            telephone: "+2348031680058",
            availableLanguage: ["English"],
            areaServed: ["NG", "GB", "EU", "US"],
          },
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": orgId,
        name: agency.name,
        url: agency.websiteUrl,
        description: agency.description,
        founder: {
          "@id": personId,
        },
        email: personal.contactEmail,
        telephone: "+2348031680058",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Lagos",
          addressCountry: "NG",
        },
        areaServed: [
          { "@type": "Country", name: "Nigeria" },
          { "@type": "Country", name: "United Kingdom" },
          { "@type": "Place", name: "Europe" },
          { "@type": "Place", name: "Global" },
        ],
        serviceType: [
          "Construction Branding & Identity Systems",
          "Site Hoardings & Architectural Wayfinding Graphics",
          "Construction Management & Intelligence Platforms",
          "Hardware & IoT Telemetry API Integration",
          "Technical Project Management & Agile Delivery",
          "Enterprise Web Applications & RBAC SaaS",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Construction Engineering & Branding Services",
          itemListElement: services.map((service, index) => ({
            "@type": "Offer",
            position: index + 1,
            itemOffered: {
              "@type": "Service",
              name: service.title,
              description: service.description,
              provider: {
                "@id": orgId,
              },
            },
          })),
        },
      },
      {
        "@type": "FAQPage",
        "@id": faqId,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graphSchema) }}
    />
  );
}
