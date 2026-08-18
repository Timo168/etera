import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";

const serif = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const sans = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const incomingHeaders = await headers();
  const host = incomingHeaders.get("host") || "localhost:3000";
  const protocol = incomingHeaders.get("x-forwarded-proto") || (host.startsWith("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;

  return {
    title: {
      default: "ÉTERA — Objects of Light",
      template: "%s — ÉTERA",
    },
    description: "Modern jewelry, designed in Copenhagen and made slowly in small editions.",
    icons: {
      icon: "/favicon.svg",
      shortcut: "/favicon.svg",
    },
    openGraph: {
      type: "website",
      title: "ÉTERA — Objects of Light",
      description: "Modern jewelry, designed in Copenhagen and made slowly in small editions.",
      images: [{ url: `${origin}/og.png`, width: 1792, height: 901, alt: "ÉTERA — Objects of Light" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "ÉTERA — Objects of Light",
      description: "Modern jewelry, designed in Copenhagen and made slowly in small editions.",
      images: [`${origin}/og.png`],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${serif.variable} ${sans.variable}`}>{children}</body>
    </html>
  );
}
