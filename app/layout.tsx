import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/navigation/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { MotionController } from "@/components/animations/motion-controller";
import { CookieConsent } from "@/components/privacy/cookie-consent";
import { siteUrl } from "@/lib/seo/metadata";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Workforce Risk Intelligence | DXPRESS Intelligence",
    template: "%s | DXPRESS Intelligence",
  },
  description: "Developing workforce risk intelligence to anticipate emerging concerns and protect operational continuity.",
  applicationName: "DXPRESS Intelligence",
  robots: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true" ? { index: true, follow: true } : { index: false, follow: false },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "DXPRESS Intelligence",
    title: "Workforce Risk Intelligence | DXPRESS Intelligence",
    description: "Developing workforce risk intelligence to anticipate emerging concerns and protect operational continuity.",
    url: "/",
  },
};

export const viewport: Viewport = {
  themeColor: "#0B1F33",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" className={`${manrope.variable} ${inter.variable}`}>
      <body>
        <a href="#main-content" className="skip-link">Skip to main content</a>
        <SiteHeader />
        <MotionController />
        <main id="main-content">{children}</main>
        <SiteFooter />
        <CookieConsent />
      </body>
    </html>
  );
}
