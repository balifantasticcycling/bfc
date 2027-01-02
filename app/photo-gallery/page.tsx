import type { Metadata } from "next";
import Link from "next/link";
import { AosInit } from "@/components/AosInit";
import { GalleryGrid } from "@/components/GalleryGrid";
import { VideoShowcase } from "@/components/VideoShowcase";
import { getSiteSettings } from "@/lib/settingsStore";
import { SITE_URL } from "@/lib/siteData";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const title = `Photo & Video Gallery | ${settings.siteName} Tours`;
  const description =
    "See real moments from our guided Bali cycling tours: Mount Batur views, lush rice terraces, local school visits, village temples & traditional Balinese lunch.";
  const previewImg =
    settings.galleryImages[0]?.src || settings.heroSlides[0]?.src || "/background1.jpg";

  return {
    title,
    description,
    keywords: [
      "Bali cycling tour photos",
      "Ubud bike tour gallery",
      "Mount Batur cycling photos",
      "Tampaksiring rice field cycling",
    ],
    alternates: { canonical: "/photo-gallery" },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/photo-gallery`,
      type: "website",
      images: [previewImg],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [previewImg],
    },
  };
}

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    {
      "@type": "ListItem",
      position: 2,
      name: "Photo Gallery",
      item: `${SITE_URL}/photo-gallery`,
    },
  ],
};

export default async function PhotoGalleryPage() {
  const settings = await getSiteSettings();

  const imageGalleryJsonLd = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: `${settings.siteName} Photo Gallery`,
    description: "Explore our moments captured through the lens",
    url: `${SITE_URL}/photo-gallery`,
    associatedMedia: settings.galleryImages.map((img) => ({
      "@type": "ImageObject",
      contentUrl: img.src.startsWith("http") ? img.src : `${SITE_URL}${img.src}`,
      description: img.alt,
    })),
  };

  return (
    <main className="flex flex-col flex-1 bg-gray-100">
      <AosInit duration={800} delay={300} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(imageGalleryJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Section 1: Header Band */}
      <section className="bg-white py-12 text-center px-4">
        <h1 data-aos="fade-up" className="text-4xl font-bold mb-2 text-black">
          Photo Gallery
        </h1>
        <p data-aos="fade-up" className="text-lg text-gray-800">
          Explore our moments captured through the lens
        </p>
      </section>

      {/* Section 2: Lightbox Photo Grid */}
      <section className="container mx-auto px-4 md:px-10 py-12">
        <GalleryGrid images={settings.galleryImages} />
      </section>

      {/* Section 3: Video Showcase */}
      <section className="container mx-auto px-4 md:px-10 py-12">
        <h2
          data-aos="fade-up"
          className="text-3xl font-bold text-center mb-6 text-black"
        >
          Watch Our Adventure
        </h2>
        <p
          data-aos="fade-up"
          className="text-lg text-center mb-8 text-gray-800"
        >
          Experience the thrill of our cycling tours through these captured
          moments.
        </p>
        <VideoShowcase
          whatsappNumber={settings.contact.whatsappNumber}
          videoUrl={settings.adventureVideoUrl}
        />
      </section>

      {/* Section 4: Bottom CTA Band */}
      <section className="bg-white text-black py-8 text-center px-4">
        <h2 className="text-2xl font-bold mb-4">
          Want to Capture Your Moments?
        </h2>
        <p className="mb-6 text-gray-800">
          Join one of our tours and let us make memories together!
        </p>
        <Link
          href="/tours"
          className="inline-block bg-gray-800 border border-gray-800 text-white px-6 py-3 rounded-full font-bold hover:bg-gray-300 hover:text-black transition duration-300"
        >
          Explore Tours
        </Link>
      </section>
    </main>
  );
}
