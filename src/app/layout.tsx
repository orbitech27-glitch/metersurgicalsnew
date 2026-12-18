import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

const siteUrl = "https://metersurgicals.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Surgical Drapes Manufacturer in Chennai | Meter Surgicals",
    template: "%s | Meter Surgicals",
  },

  description:
    "Meter Surgicals, Chennai: manufacturer of surgical drapes, procedure packs and SMS sterilization wrapping sheets for hospitals in India and abroad.",

  icons: {
    icon: "/meter/meter-surgicals-logo.png",
    shortcut: "/meter/meter-surgicals-logo.png",
    apple: "/meter/meter-surgicals-logo.png",
  },

  alternates: { canonical: "/" },

  // Keep your existing Open Graph and robots settings
  openGraph: {
    type: "website",
    siteName: "Meter Surgicals",
    title: "Surgical Drapes Manufacturer in Chennai | Meter Surgicals",
    description:
      "Surgical drapes, procedure packs, wrapping sheets and non-woven disposables for hospitals and operating theatres.",
    url: "/",
    images: ["/meter/meter-surgicals-logo.png"],
  },
  robots: { index: true, follow: true },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Meter Surgicals",
      url: siteUrl,
      logo: `${siteUrl}/meter/meter-surgicals-logo.png`,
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
      publisher: { "@id": `${siteUrl}/#organization` },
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
    <html lang="en-IN">
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://framerusercontent.com" crossOrigin="anonymous" />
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
      <body>
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-WJSDML6Q"
          strategy="afterInteractive"
        />
        <Script id="google-tag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
        {children}
      </body>
    </html>
  );
}