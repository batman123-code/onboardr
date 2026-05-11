import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";

import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { FloatingDock } from "@/components/layout/floating-dock";
import { FloatingHomeButton } from "@/components/layout/floating-home";
import { SplashScreen } from "@/components/animations/splash-screen";
import { PageTransition } from "@/components/animations/page-transition";
import { CursorTrail } from "@/components/animations/cursor-trail";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { siteConfig } from "@/lib/site";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "developer onboarding",
    "AI codebase",
    "repository understanding",
    "code intelligence",
    "engineering productivity",
  ],
  openGraph: {
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    type: "website",
    url: siteConfig.url,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    creator: siteConfig.twitter,
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a14",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${sans.variable} ${display.variable} ${mono.variable} dark scroll-smooth`}
    >
      <body className="relative min-h-screen font-sans text-foreground antialiased">
        <SplashScreen />
        <ScrollProgress />
        <CursorTrail />
        <Navbar />
        <FloatingHomeButton />
        <PageTransition>{children}</PageTransition>
        <Footer />
        <FloatingDock />
      </body>
    </html>
  );
}
