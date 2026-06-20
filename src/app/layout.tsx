import type { Metadata } from "next";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
config.autoAddCss = false;

export const metadata: Metadata = {
  title: {
    default: "SunVault Solar Solutions — Premium Solar Installation & Energy Storage",
    template: "%s | SunVault Solar Solutions",
  },
  description:
    "SunVault Solar Solutions delivers premium residential and commercial solar panel installation, battery storage, and clean energy solutions. Save up to 70% on energy bills with custom-designed solar systems.",
  keywords: ["solar installation", "solar panels", "battery storage", "residential solar", "commercial solar", "clean energy", "solar company"],
  openGraph: {
    title: "SunVault Solar Solutions — Premium Solar Installation",
    description: "Save up to 70% on energy bills with custom solar systems.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      </head>
      <body className="antialiased min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
