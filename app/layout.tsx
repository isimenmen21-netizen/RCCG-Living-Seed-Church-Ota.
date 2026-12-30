import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { MotionProvider } from "@/components/motion/motion-provider";
import { siteConfig, socialLinks } from "@/data/site";
import { defaultOgImage } from "@/lib/seo";

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const defaultTitle = "RCCG Living Seed Church, Ota | Seed Arena";
const defaultDescription =
  "RCCG Living Seed Church, Ota (Seed Arena) is a Christ-centred family in Ota, Ogun State — growing in worship, God’s Word, fellowship and service.";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: defaultTitle,
    template: "%s | RCCG Living Seed Church, Ota",
  },
  description: defaultDescription,
  applicationName: siteConfig.name,
  keywords: [
    "RCCG Living Seed Church",
    "RCCG Living Seed Church Ota",
    "Living Seed Church Ota Ogun State",
    "Seed Arena Ota",
    "Redeemed Christian Church of God Ota",
    "RCCG Ota",
    "church in Ota",
    "RCCG Living Seed Church Ota Ogun State Nigeria",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "Religion",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: "/",
    siteName: siteConfig.name,
    title: defaultTitle,
    description: defaultDescription,
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: [defaultOgImage.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B2444",
};

function buildStructuredData() {
  const { contact } = siteConfig;
  const church: Record<string, unknown> = {
    "@type": "Church",
    "@id": `${siteConfig.url}/#church`,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    alternateName: [
      siteConfig.shortName,
      siteConfig.identity,
      "RCCG Living Seed Church Ota",
    ],
    description: defaultDescription,
    url: `${siteConfig.url}/`,
    logo: `${siteConfig.url}${siteConfig.logo.src}`,
    image: `${siteConfig.url}${siteConfig.images.hero.src}`,
    hasMap: siteConfig.map.shareUrl,
    address: {
      "@type": "PostalAddress",
      ...(contact.streetAddress
        ? { streetAddress: contact.streetAddress }
        : {}),
      addressLocality: contact.city,
      addressRegion: contact.state,
      addressCountry: siteConfig.countryCode,
    },
    areaServed: {
      "@type": "City",
      name: "Ota",
    },
    sameAs: socialLinks.map((social) => social.href),
  };

  if (contact.phone) church.telephone = contact.phone;
  if (contact.email) church.email = contact.email;

  return {
    "@context": "https://schema.org",
    "@graph": [
      church,
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: `${siteConfig.url}/`,
        name: siteConfig.name,
        description: defaultDescription,
        inLanguage: "en-NG",
        publisher: { "@id": `${siteConfig.url}/#church` },
      },
    ],
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = JSON.stringify(buildStructuredData()).replace(
    /</g,
    "\\u003c",
  );

  return (
    <html lang="en-NG" className={`${figtree.variable} ${bricolage.variable}`}>
      <body className="min-h-screen bg-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-brand-navy focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-white"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="overflow-x-clip">
          {children}
        </main>
        <Footer />
        <MotionProvider />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: structuredData }}
        />
      </body>
    </html>
  );
}
