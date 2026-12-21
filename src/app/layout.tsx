import type { Metadata } from 'next';
import { ThemeProvider } from '../components/providers/ThemeProvider';
import { NextErrorBoundary } from '../components/atoms/NextErrorBoundary';
import { Navbar } from '../components/Navbar';
import DynamicBreadcrumb from '../components/ui/dynamic-breadcrumb';
import '../index.css';

export const metadata: Metadata = {
  title: 'Jasa Website, AI Agent & Software di Tangsel | CHESTAADOTCOM',
  description: 'Pengembangan software custom, AI agent WhatsApp, otomasi workflow, dan pembuatan website cepat (<2 detik) di BSD, Tangerang Selatan dan Jabodetabek. Audit gratis 30 menit.',
  openGraph: {
    title: 'Jasa Website, AI Agent & Software di Tangsel | CHESTAADOTCOM',
    description: 'Pengembangan software custom, AI agent WhatsApp, otomasi workflow, dan pembuatan website cepat (<2 detik) di BSD, Tangerang Selatan dan Jabodetabek. Audit gratis 30 menit.',
    type: 'website',
    locale: 'id_ID',
    siteName: 'CHESTAADOTCOM',
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": "https://www.chestaa.com/#organization",
    "name": "CHESTAADOTCOM - Jasa Website, AI Agent, dan Software Custom",
    "image": "https://www.chestaa.com/images/og/id/index.png",
    "url": "https://www.chestaa.com",
    "telephone": "+62-821-2544-7232",
    "email": "chestacode@gmail.com",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "BSD, Tangerang Selatan",
      "addressRegion": "Banten",
      "postalCode": "15345",
      "addressCountry": "ID"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": -6.3006,
      "longitude": 106.6527
    },
    "areaServed": [
      "BSD City",
      "Tangerang Selatan",
      "Pamulang",
      "Jurang Mangu",
      "Lebak Bulus",
      "Jakarta Selatan",
      "Indonesia"
    ],
    "sameAs": [
      "https://instagram.com/chestaadotcom"
    ]
  };

  const websiteSearchJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "url": "https://www.chestaa.com",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://www.chestaa.com/id/blog?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  const siteNavigationJsonLd = {
    "@context": "https://schema.org",
    "@type": "SiteNavigationElement",
    "name": "CHESTAADOTCOM Navigation Hub",
    "hasPart": [
      {
        "@type": "WebPage",
        "name": "Layanan AI & Website",
        "url": "https://www.chestaa.com/id#layanan"
      },
      {
        "@type": "WebPage",
        "name": "Area Jangkauan Regional",
        "url": "https://www.chestaa.com/id/area"
      },
      {
        "@type": "WebPage",
        "name": "Jurnal Strategis Blog",
        "url": "https://www.chestaa.com/id/blog"
      }
    ]
  };

  const serializeJsonLd = (schema: object) => {
    return JSON.stringify(schema)
      .replace(/</g, '\\u003c')
      .replace(/>/g, '\\u003e')
      .replace(/&/g, '\\u0026');
  };

  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="32x32" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#6A3FD0" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(localBusinessJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(websiteSearchJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(siteNavigationJsonLd) }}
        />
      </head>
      <body className="antialiased bg-white text-slate-900 min-h-screen selection:bg-purple-100 selection:text-purple-900">
        <ThemeProvider>
          <NextErrorBoundary>
            <Navbar />
            <main>
              <DynamicBreadcrumb />
              {children}
            </main>
          </NextErrorBoundary>
        </ThemeProvider>
      </body>
    </html>
  );
}
