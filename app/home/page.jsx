import HeroSection from "@/components/Hero";
import Testimonials from "@/components/Testimonials";
import { HomeAbout, HomeServices } from "@/components/HomeSections";

export const metadata = {
  title: "Web Design & Development Agency | Custom Software | JMM Labs",
  description:
    "Need a business website, ecommerce store or custom web application? JMM Labs designs and builds digital products for businesses worldwide.",
  keywords: [
    "web design agency", "website development company", "custom software development",
    "custom web application development", "ecommerce website development",
    "business website design", "website redesign", "SEO services", "M-Pesa integration",
    "JMMLabs",
  ],
  authors: [{ name: "JMMLabs Team" }],
  creator: "JMMLabs",
  publisher: "JMMLabs",
  openGraph: {
    title: "Web Design & Development Agency | JMM Labs",
    description:
      "Business websites, custom web apps, ecommerce and payment integrations for businesses worldwide.",
    url: "https://www.jmmlabs.tech",
    siteName: "JMMLabs",
    images: [
      {
        url: "/hero.png",
        width: 1200,
        height: 630,
        alt: "JMMLabs digital product and software development",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Web Design & Development Agency | JMM Labs",
    description:
      "Business websites, custom web apps and ecommerce for businesses worldwide.",
    images: ["/hero.png"],
  },
  alternates: {
    canonical: "https://www.jmmlabs.tech",
  },
};

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      <HeroSection />
      <HomeServices />
      <HomeAbout />
      <Testimonials />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            name: "JMMLabs",
            image: "https://www.jmmlabs.tech/jmm-labs-icon.svg",
            url: "https://www.jmmlabs.tech",
            telephone: "+254758133905",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Nairobi",
              addressCountry: "KE",
            },
            serviceType: [
              "Web design",
              "Web development",
              "Custom web application development",
              "E-commerce development",
              "M-Pesa API integration",
              "Technical SEO",
            ],
            areaServed: [
              { "@type": "Country", name: "Kenya" },
              { "@type": "Country", name: "Germany" },
              { "@type": "Country", name: "United States" },
              { "@type": "Country", name: "Canada" },
              { "@type": "Country", name: "United Kingdom" },
              { "@type": "AdministrativeArea", name: "Europe" },
            ],
            priceRange: "$$",
          }),
        }}
      />
    </main>
  );
}
