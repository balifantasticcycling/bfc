import type { Metadata } from "next";
import { Quicksand } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { getSiteSettings } from "@/lib/settingsStore";
import { SITE_DESCRIPTION, SITE_URL } from "@/lib/siteData";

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

  return {
    metadataBase: new URL(SITE_URL),
    title: `${settings.siteName} - Best Cycling Tours in Bali`,
    description: SITE_DESCRIPTION,
    alternates: {
      canonical: "/",
    },
    icons: {
      icon: [{ url: favicon }],
      shortcut: [{ url: favicon }],
      apple: [{ url: favicon }],
    },
    openGraph: {
      title: `${settings.siteName} - Best Cycling Tours in Bali`,
      description: SITE_DESCRIPTION,
      url: SITE_URL,
      siteName: settings.siteName,
      type: "website",
      images: [settings.heroSlides[0]?.src || "/background1.jpg"],
    },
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
