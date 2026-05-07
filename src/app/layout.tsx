import type { Metadata } from "next";
import { Nunito_Sans, Sora } from "next/font/google";

import { JsonLd } from "@/components/json-ld";
import { organization } from "@/lib/content";
import { Footer, Navbar } from "@/components/site-chrome";
import { siteConfig } from "@/lib/seo";
import { absoluteUrl, getSiteUrl } from "@/lib/utils";

import "./globals.css";

const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  variable: "--font-nunito-sans",
  weight: ["300", "400", "500", "600", "700"]
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  weight: ["300", "400", "500", "600", "700", "800"]
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "Discover the Best AI Tools in 2026 | All in One AI",
    template: "%s | All in One AI"
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: organization.name, url: absoluteUrl("/") }],
  creator: organization.name,
  publisher: organization.name,
  alternates: {
    canonical: absoluteUrl("/")
  },
  verification: {
    other: {
      "msvalidate.01": "69A0EA13CABBF0CB6485A75C8F3F68CB"
    }
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${nunitoSans.variable} ${sora.variable}`}>
      <body className="min-h-screen bg-[#faf7f1] text-stone-900 antialiased">
        <JsonLd
          data={[
            {
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: siteConfig.name,
              description: siteConfig.description,
              url: absoluteUrl("/"),
              potentialAction: {
                "@type": "SearchAction",
                target: `${absoluteUrl("/search?q={search_term_string}")}`,
                "query-input": "required name=search_term_string"
              }
            },
            {
              "@context": "https://schema.org",
              "@type": "Organization",
              name: organization.name,
              legalName: organization.legalName,
              url: absoluteUrl("/"),
              email: organization.email,
              description: organization.description
            }
          ]}
        />
        <div className="relative">
          <Navbar />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
