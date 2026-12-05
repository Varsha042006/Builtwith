import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Manrope, Sora } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { EnquiryProvider } from "@/components/providers/enquiry-provider";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { FloatingWhatsApp } from "@/components/layout/floating-whatsapp";
import { BrandIntro } from "@/components/intro/brand-intro";
import { LandingGlassShader } from "@/components/ui/landing-glass-shader";
import { siteConfig } from "@/config/site";
import { absoluteUrl } from "@/lib/site";
import "@/types/elevenlabs.d";

const sora = Sora({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sora",
  weight: ["400", "500", "600", "700"],
});

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "BUILTWITH — Built With Vision. Driven by Innovation.",
    template: "%s | BUILTWITH",
  },
  description: siteConfig.description,
  applicationName: "BUILTWITH",
  authors: [{ name: "BUILTWITH" }],
  creator: "BUILTWITH",
  publisher: "BUILTWITH",
  keywords: [
    "digital agency India",
    "web development agency",
    "custom web applications",
    "Next.js development",
    "AI ML solutions",
    "e-commerce development",
    "website redesign",
    "BUILTWITH",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: "BUILTWITH",
    title: "BUILTWITH — Built With Vision. Driven by Innovation.",
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "BUILTWITH — Built With Vision. Driven by Innovation.",
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#040707",
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "BUILTWITH",
    url: siteConfig.url,
    slogan: siteConfig.tagline,
    description: siteConfig.description,
    logo: absoluteUrl("/brand/builtwith-mark.svg"),
    areaServed: ["IN", "Worldwide"],
    email: siteConfig.business.email ?? undefined,
    founder: [
      { "@type": "Person", name: "Nikhil Kulkarni", jobTitle: "Co-Founder & Full-Stack Developer" },
      { "@type": "Person", name: "Varsha A.", jobTitle: "Co-Founder & Creative Designer" },
      { "@type": "Person", name: "Nikhil K P", jobTitle: "Co-Founder & Full-Stack Developer" },
    ],
    knowsAbout: [
      "Web development",
      "Custom web applications",
      "E-commerce",
      "Artificial intelligence",
      "Machine learning",
      "Technical SEO",
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer service",
        email: "builtwith2026@gmail.com",
        areaServed: "Worldwide",
        availableLanguage: ["English"],
      },
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: "mrnikhilgk2006@gmail.com",
        telephone: "+91-7483624198",
        areaServed: "Worldwide",
        availableLanguage: ["English"],
      },
      {
        "@type": "ContactPoint",
        contactType: "design",
        email: "varshvarsha507@gmail.com",
        telephone: "+91-9964148474",
        areaServed: "Worldwide",
        availableLanguage: ["English"],
      },
      {
        "@type": "ContactPoint",
        contactType: "technical",
        email: "nikhilkpnikhil4@gmail.com",
        telephone: "+91-8867485119",
        areaServed: "Worldwide",
        availableLanguage: ["English"],
      },
    ],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "BUILTWITH",
    url: siteConfig.url,
    inLanguage: "en",
    publisher: { "@type": "Organization", name: "BUILTWITH" },
  };

  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${sora.variable} ${manrope.variable}`}>
      <body className="min-h-dvh bg-ink-950 antialiased">
        <LandingGlassShader />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-brand-400 focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-ink-950"
        >
          Skip to main content
        </a>
        <EnquiryProvider>
          <BrandIntro />
          <Header />
          <main id="main-content" className="relative">
            {children}
          </main>
          <Footer />
          <FloatingWhatsApp />
          {/* ElevenLabs ConvAI voice widget — single collapsed icon fixed bottom-right on all pages */}
          <elevenlabs-convai
            agent-id="agent_0901m8nxacrmefvbhw1ja7qpcs28"
            variant="tiny"
            placement="bottom-right"
            start-collapsed="always"
            dismissible="true"
          />
        </EnquiryProvider>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify([organizationSchema, websiteSchema]) }}
        />
        {/* ElevenLabs ConvAI embed script — loaded after page is interactive */}
        <Script
          src="https://unpkg.com/@elevenlabs/convai-widget-embed"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
