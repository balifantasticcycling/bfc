import Image from "next/image";
import Link from "next/link";
import { AosInit } from "@/components/AosInit";
import { HeroSlider } from "@/components/HeroSlider";
import { getSiteSettings } from "@/lib/settingsStore";
import { SITE_URL } from "@/lib/siteData";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const settings = await getSiteSettings();

  const firstHeroSrc = settings.heroSlides[0]?.src || "/background1.jpg";
  const heroImageAbs = firstHeroSrc.startsWith("http")
    ? firstHeroSrc
    : `${SITE_URL}${firstHeroSrc}`;

  const touristAttractionJsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristAttraction",
    name: settings.siteName,
    description:
      "Scenic downhill cycling tour from Kintamani through Tampaksiring rice fields, traditional Balinese temples, local school visits, and authentic Indonesian lunch.",
    url: SITE_URL,
    image: heroImageAbs,
    priceRange: "IDR 550,000 - IDR 750,000",
    hasMap:
      "https://www.google.com/maps/search/?api=1&query=-8.4401526,115.3069254",
    geo: {
      "@type": "GeoCoordinates",
      latitude: -8.4401526,
      longitude: 115.3069254,
    },
    areaServed: [
      "Ubud",
      "Tampaksiring",
      "Kintamani",
      "Sanur",
      "Kuta",
      "Legian",
      "Seminyak",
      "Nusa Dua",
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: settings.contact.address,
      postalCode: settings.contact.postalCode,
      addressLocality: "Gianyar, Bali",
      addressCountry: "ID",
    },
    telephone: settings.contact.phoneSchema,
    sameAs: [
      settings.social.tripadvisor,
      settings.social.instagram,
      settings.social.tiktok,
    ],
  };

  return (
    <main className="flex flex-col flex-1 bg-white">
      <AosInit duration={500} delay={500} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(touristAttractionJsonLd),
        }}
      />

      {/* Section 1: Hero Image Carousel */}
      <HeroSlider slides={settings.heroSlides} />

      {/* Section 2: Hero Copy & CTA */}
      <section className="text-center text-black p-8">
        <h1
          data-aos="fade-up"
          className="text-4xl md:text-6xl font-bold mb-4 [text-shadow:_7px_5px_8px_rgba(131,131,131,0.3)]"
        >
          RANGE OVER THE TRUTH OF BALI ON TWO WHEELS
        </h1>
        <div
          data-aos="fade-up"
          className="border-b-2 border-gray-300 w-4/5 mx-auto my-4"
        />
        <h2
          data-aos="fade-up"
          className="text-2xl md:text-3xl font-semibold mb-4"
        >
          {settings.siteName} Company
        </h2>
        <p data-aos="fade-up" className="md:text-xl mx-auto mb-6 w-3/4">
          Join our cycling tour for fantastic and unforgettable experiences.
          Designed for all ages, we provide the best adventure through
          Bali&apos;s beautiful landscapes.
        </p>
        <Link
          href="/tours"
          data-aos="fade-up"
          className="inline-block text-center border border-gray-800 bg-gray-800 text-white font-semibold py-3 px-10 text-xl rounded hover:bg-gray-400 transition"
        >
          BOOK US
        </Link>
      </section>

      {/* Section 3: Our Tour Highlights */}
      <section className="container mx-auto my-16 px-4">
        <h2
          data-aos="fade-up"
          className="text-4xl font-bold text-center mb-8 text-black"
        >
          OUR TOUR HIGHLIGHTS
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {settings.tourHighlights.map((highlight, idx) => (
            <div
              key={highlight.id || `${highlight.title}-${idx}`}
              data-aos="fade-up"
              data-aos-delay={highlight.delay ?? (idx + 1) * 400}
              className="flex flex-col items-center text-center"
            >
              <div className="w-full max-w-xs aspect-square rounded-full overflow-hidden mb-4 shadow-md bg-gray-200 relative">
                <Image
                  src={highlight.image}
                  alt={highlight.title}
                  width={300}
                  height={300}
                  unoptimized
                  className="object-cover w-full h-full"
                />
              </div>
              <h3 className="font-bold text-lg mb-2 text-black">
                {highlight.title}
              </h3>
              <p className="text-gray-800 w-10/12">{highlight.description}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
