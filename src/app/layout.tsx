import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { CERTIFICATIONS, PROFILE, SITE_URL, SKILL_GROUPS } from "@/lib/data";
import "./globals.css";

const interTight = localFont({
  src: "../fonts/InterTight.woff2",
  variable: "--font-inter-tight",
  weight: "100 900",
  display: "swap",
});

const instrumentSerif = localFont({
  src: [
    { path: "../fonts/InstrumentSerif-Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/InstrumentSerif-Italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "../fonts/JetBrainsMono.woff2",
  variable: "--font-jetbrains-mono",
  weight: "100 800",
  display: "swap",
});

const title = `${PROFILE.fullName} · ${PROFILE.role}`;
const description = PROFILE.resumeSummary;

// Structured data so search engines and AI assistants read the page as a person's profile.
const personLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: PROFILE.fullName,
    alternateName: PROFILE.name,
    jobTitle: PROFILE.role,
    description,
    url: SITE_URL,
    image: `${SITE_URL}/portrait-bust.jpg`,
    email: `mailto:${PROFILE.email}`,
    address: { "@type": "PostalAddress", addressRegion: "ON", addressCountry: "CA" },
    sameAs: [PROFILE.linkedin, "https://github.com/faizullah-shaik"],
    knowsAbout: SKILL_GROUPS.flatMap((g) => g.skills.map((s) => s.name)),
    hasCredential: CERTIFICATIONS.map((c) => ({
      "@type": "EducationalOccupationalCredential",
      name: c.title,
      recognizedBy: { "@type": "Organization", name: c.issuer },
    })),
  },
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: { canonical: "/" },
  authors: [{ name: PROFILE.fullName, url: SITE_URL }],
  keywords: ["DevOps", "Senior DevOps Consultant", "Kubernetes", "OpenShift", "Azure", "AKS", "Helm", "CI/CD", "MLOps", "Toronto", "Canada"],
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description,
    type: "profile",
    url: "/",
    siteName: PROFILE.fullName,
    locale: "en_CA",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: `${PROFILE.fullName}, ${PROFILE.role}` }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#ede6d6",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${interTight.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
        {children}
      </body>
    </html>
  );
}
