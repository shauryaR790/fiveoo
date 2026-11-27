import type { Metadata } from "next";
import localFont from "next/font/local";
import LenisProvider from "@/components/providers/LenisProvider";
import ScrollTransitionOverlay from "@/components/ScrollTransitionOverlay";
import SiteLoader from "@/components/SiteLoader";
import { SmoothCursor } from "@/components/ui/smooth-cursor";
import "./globals.css";

const interTight = localFont({
  src: "./fonts/InterTight-latin.woff2",
  variable: "--font-inter-tight",
  weight: "100 900",
  display: "swap",
});

const inter = localFont({
  src: "./fonts/Inter-latin.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

const siteUrl = "https://fiveo.org";
const siteDescription =
  "FIVEO is a creative studio for branding, graphic design, UI/UX, website design and development, and motion graphics. We help startups and growing businesses build cohesive digital and brand experiences.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "FIVEO | Branding, Graphic Design, UI/UX & Web Design Studio",
    template: "%s | FIVEO",
  },
  description: siteDescription,
  keywords: [
    "branding studio",
    "brand identity design",
    "graphic design studio",
    "UI UX design",
    "website design",
    "website development",
    "motion graphics",
    "creative studio for startups",
  ],
  applicationName: "FIVEO",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "FIVEO",
    title: "FIVEO | Branding, Graphic Design, UI/UX & Web Design Studio",
    description: siteDescription,
    images: [
      {
        url: "/images/reels.avif",
        alt: "FIVEO creative studio showreel",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FIVEO | Branding, Graphic Design, UI/UX & Web Design Studio",
    description: siteDescription,
    images: ["/images/reels.avif"],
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
  other: {
    contact: "fiveoagency@gmail.com",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: "FIVEO",
  url: siteUrl,
  email: "fiveoagency@gmail.com",
  description: siteDescription,
  knowsAbout: [
    "Brand identity design",
    "Graphic design",
    "UI and UX design",
    "Website design",
    "Website development",
    "Motion graphics",
    "Illustration",
    "Creative subscription services",
    "Design systems",
    "Landing page design",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "FIVEO Creative Services",
    itemListElement: [
      {
        "@type": "OfferCatalog",
        name: "Graphic Design and Branding",
        itemListElement: [
          "Logo Design",
          "Brand Guidelines",
          "Brand Implementation",
          "Pitch Deck Design",
          "Social Media Design",
        ].map((name) => ({ "@type": "Offer", "itemOffered": { "@type": "Service", name } })),
      },
      {
        "@type": "OfferCatalog",
        name: "Illustration and Motion Graphics",
        itemListElement: [
          "2D Illustration",
          "Character Design",
          "Logo Animation",
          "2D Animation",
        ].map((name) => ({ "@type": "Offer", "itemOffered": { "@type": "Service", name } })),
      },
      {
        "@type": "OfferCatalog",
        name: "UI, UX and Website Design",
        itemListElement: [
          "Mobile App Design",
          "Website Design",
          "Dashboard Design",
          "Responsive Design",
          "UX Design",
          "Website Development",
        ].map((name) => ({ "@type": "Offer", "itemOffered": { "@type": "Service", name } })),
      },
    ],
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  name: "FIVEO",
  url: siteUrl,
  publisher: { "@id": `${siteUrl}/#organization` },
  inLanguage: "en",
};

const themeInitScript = `(function(){try{var t=localStorage.getItem("theme");document.documentElement.classList.toggle("dark",t!=="light");}catch(e){document.documentElement.classList.add("dark");}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${interTight.variable} ${inter.variable} dark h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body
        className="min-h-full bg-[var(--color-bg)] text-[var(--color-fg)] transition-colors duration-300"
        suppressHydrationWarning
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-[var(--color-bg-inverse)] focus:px-4 focus:py-2 focus:text-[var(--color-fg-inverse)]"
        >
          Skip to content
        </a>
        <LenisProvider>
          <SiteLoader />
          <ScrollTransitionOverlay />
          <SmoothCursor />
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
