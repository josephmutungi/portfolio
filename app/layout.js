import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: {
    default: "JMM Labs | Web Design, Web Development & Custom Software",
    template: "%s | JMM Labs",
  },
  description:
    "JMM Labs is a web design and software development studio creating business websites, ecommerce stores and custom web applications for clients worldwide.",
  keywords: [
    "web design agency", "website design and development", "web development company",
    "custom software development", "custom web application development",
    "ecommerce website development", "website redesign", "SEO services",
    "website maintenance", "M-Pesa integration", "JMMLabs",
  ],
  metadataBase: new URL("https://www.jmmlabs.tech"),
  openGraph: {
    title: "JMM Labs | Web Design, Web Development & Custom Software",
    description:
      "Web design, ecommerce and custom software for businesses worldwide. Remote delivery with clear scope and practical support.",
    url: "https://www.jmmlabs.tech",
    siteName: "JMM Labs",
    images: [
      {
        url: "/hero.png",
        width: 1200,
        height: 630,
        alt: "Jmmlabs",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "JMM Labs | Web Design, Web Development & Custom Software",
    description:
      "Business websites, ecommerce stores and custom web applications for businesses worldwide.",
    images: ["/hero.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider>
          <Navbar />
          {children}
          <Footer />
        </ThemeProvider>
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6983169360761989"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
        {/* Organization Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Jmmlabs",
              url: "https://www.jmmlabs.tech",
              logo: "https://www.jmmlabs.tech/jmm-labs-icon.svg",
              sameAs: ["https://github.com/josephmutungi"],
              address: {
                "@type": "PostalAddress",
                addressCountry: "KE",
              },
              description:
                "Web design and software development studio building business websites, custom web apps, ecommerce and payment integrations for clients worldwide.",
            }),
          }}
        />
      </body>
    </html>
  );
}
