import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/site";
import { accent, getSite } from "@/lib/repos";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const site = getSite();
export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: { default: `${site.title}: ${site.tagline.replace(/\.$/, "")}`, template: `%s | ${site.title}` },
  description: `${site.tagline} Free and open source, ${site.stars.toLocaleString("en-US")} stars on GitHub.`,
  authors: [{ name: "Nishant Tiwari", url: "https://github.com/nishant-Tiwari24" }],
  alternates: { canonical: "./" },
  openGraph: { type: "website", siteName: site.title, title: site.title, description: site.tagline },
  twitter: { card: "summary", title: site.title, description: site.tagline },
};

export const viewport: Viewport = { themeColor: "#0b0b0b", colorScheme: "dark" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable} antialiased`} style={{ "--primary": accent() } as React.CSSProperties}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
