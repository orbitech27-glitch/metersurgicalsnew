
import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://metersurgicals.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Meter Surgicals | Official Website – Surgical Drapes",
    template: "%s | Meter Surgicals",
  },

  description:
    "Meter Surgicals is a surgical disposables manufacturer incorporated in 2010. Explore surgical drapes, procedure packs, surgical gowns, bed sheets, sterilization wrapping sheets and non-woven medical disposables. Contact us for enquiries.",

  applicationName: "Meter Surgicals",

  keywords: [
    "Meter Surgicals",
    "Meter Surgicals Chennai",
    "Meter Surgicals official website",
    "surgical drapes manufacturer",
    "surgical procedure packs",
    "surgical gowns",
    "sterilization wrapping sheets",
    "medical disposables manufacturer",
    "non-woven surgical products",
    "surgical disposables Chennai",
  ],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Meter Surgicals",
    title: "Meter Surgicals | Official Website – Surgical Drapes",
    description:
      "Explore surgical drapes, procedure packs, gowns and non-woven medical disposables from Meter Surgicals.",
    locale: "en_IN",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Meter Surgicals",
      url: siteUrl,
      email: "metersurgicals@gmail.com",
      telephone: ["+91 89254 99953", "+91 93449 91323"],
      foundingDate: "2010",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Plot No 43, Puzhuthivakkam Main Road, Puzhuthivakkam",
        addressLocality: "Chennai",
        addressRegion: "Tamil Nadu",
        postalCode: "600091",
        addressCountry: "IN",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "Meter Surgicals",
      url: siteUrl,
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
      inLanguage: "en-IN",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="preconnect"
          href="https://framerusercontent.com"
          crossOrigin="anonymous"
        />
        <link
          rel="modulepreload"
          fetchPriority="low"
          href="https://framerusercontent.com/sites/nVV46fDkHk3B3c2VNhhDp/script_main.COZzt3Di.mjs"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
      </head>

      <body>{children}</body>
    </html>
  );
}
