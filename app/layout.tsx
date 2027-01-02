import type { Metadata } from "next";
import { Quicksand } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { getSiteSettings } from "@/lib/settingsStore";
import { SITE_URL } from "@/lib/siteData";

export const dynamic = "force-dynamic";

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-quicksand",
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const favicon = settings.faviconUrl || "/default-favicon.svg";
  const heroImage = settings.heroSlides[0]?.src || "/background1.jpg";
  const title = `${settings.siteName} | Ubud & Kintamani Downhill Bike Tour`;
  const description = `Join ${settings.siteName} for a scenic downhill bike tour from Kintamani through Tampaksiring rice fields, temples & villages. Pickup, guide & lunch included!`;

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    keywords: [
      "Bali cycling tour",
      "Ubud cycling tour",
      "Kintamani downhill cycling",
      settings.siteName,
      "Tampaksiring cycling tour",
      "Bali rice field bike tour",
      "Bali village cycling experience",
      "best cycling tour in Bali",
      "Mount Batur downhill bike tour",
    ],
    alternates: {
      canonical: "/",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    icons: {
      icon: [{ url: favicon }],
      shortcut: [{ url: favicon }],
      apple: [{ url: favicon }],
    },
    openGraph: {
      title,
      description,
      url: SITE_URL,
      siteName: settings.siteName,
      locale: "en_US",
      type: "website",
      images: [
        {
          url: heroImage,
          alt: `${settings.siteName} - Downhill cycling tour in Bali`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [heroImage],
    },
    ...(process.env.GOOGLE_SITE_VERIFICATION
      ? {
          verification: {
            google: process.env.GOOGLE_SITE_VERIFICATION,
          },
        }
      : {}),
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSiteSettings();

  return (
    <html lang="en" className={quicksand.variable}>
      <body
        className={`${quicksand.className} font-sans antialiased bg-white text-black flex flex-col min-h-screen`}
      >
        <Navbar siteName={settings.siteName} logoUrl={settings.logoUrl} />
        {children}
        <Footer siteName={settings.siteName} social={settings.social} />
      </body>
    </html>
  );
}
