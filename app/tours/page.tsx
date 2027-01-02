import type { Metadata } from "next";
import Image from "next/image";
import { AosInit } from "@/components/AosInit";
import { getSiteSettings } from "@/lib/settingsStore";
import { buildWhatsappBookingUrl } from "@/lib/settingsTypes";
import { SITE_URL } from "@/lib/siteData";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const title = `Cycling Tour Packages & Prices in Bali | ${settings.siteName}`;
  const description =
    "Check Bali cycling tour packages starting from IDR 550k/pax with hotel pickup (Ubud, Sanur, Kuta, Seminyak, Nusa Dua), pro guide, bike, helmet & Indonesian lunch.";

  return {
    title,
    description,
    keywords: [
      "Bali cycling tour price",
      "Ubud cycling tour package",
      "Kintamani downhill bike tour cost",
      "Bali cycling tour pickup Sanur",
      "Bali cycling tour pickup Seminyak",
      "Bali cycling tour pickup Nusa Dua",
    ],
    alternates: { canonical: "/tours" },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/tours`,
      type: "website",
      images: [settings.banners.toursHero],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [settings.banners.toursHero],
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
      name: "Tours",
      item: `${SITE_URL}/tours`,
    },
  ],
};

export default async function ToursPage() {
  const settings = await getSiteSettings();
  const { tourPackages, tourDetails } = settings;

  const touristTripJsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: `${settings.siteName} Downhill Cycling Tour`,
    description:
      "Guided downhill bicycle tour from Kintamani through rice fields, village temples, local school visit, and Indonesian lunch.",
    url: `${SITE_URL}/tours`,
    provider: {
      "@type": "LocalBusiness",
      name: settings.siteName,
      telephone: settings.contact.phoneSchema,
      url: SITE_URL,
    },
    offers: tourPackages.map((pkg) => {
      const numericMatch = pkg.price.replace(/[^\d]/g, "");
      const priceValue = numericMatch
        ? String(
            pkg.price.toLowerCase().includes("k")
              ? parseInt(numericMatch, 10) * 1000
              : parseInt(numericMatch, 10)
          )
        : undefined;

      return {
        "@type": "Offer",
        name: `${pkg.price} — ${pkg.area}`,
        description: pkg.minimum || undefined,
        ...(priceValue
          ? { price: priceValue, priceCurrency: "IDR" }
          : {}),
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/tours`,
      };
    }),
  };

  return (
    <main className="flex flex-col flex-1 bg-gray-100">
      <AosInit duration={600} delay={200} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(touristTripJsonLd) }}
      />

      {/* Section 1: Hero Banner */}
      <section className="relative w-full h-64 md:h-96 overflow-hidden">
        <Image
          src={settings.banners.toursHero}
          alt="Tours Hero"
          fill
          unoptimized
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center text-center text-white px-4">
          <h1 data-aos="fade-up" className="text-4xl md:text-5xl font-bold mb-2">
            Our Cycling Tour Packages
          </h1>
          <p data-aos="fade-up" data-aos-delay={150} className="text-lg md:text-xl">
            Discover Bali&apos;s beauty with our tailored cycling tours.
          </p>
        </div>
      </section>

      {/* Section 2: Choose Your Package */}
      <section className="container mx-auto px-4 py-12">
        <h2
          data-aos="fade-up"
          className="text-3xl font-bold text-center text-black mb-8"
        >
          Choose Your Package
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {tourPackages.map((pkg, idx) => (
            <div
              key={pkg.id || `${pkg.price}-${idx}`}
              data-aos="fade-up"
              data-aos-delay={100 * idx}
              className="bg-white rounded-lg shadow p-6 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  {pkg.price}
                </h3>
                <p className="text-gray-700 font-medium mb-1">{pkg.area}</p>
                {pkg.minimum && (
                  <p className="text-gray-500 text-sm mb-6">{pkg.minimum}</p>
                )}
              </div>
              <a
                href={buildWhatsappBookingUrl(
                  settings.contact.whatsappNumber,
                  pkg.price.replace(/\s+/g, ""),
                  pkg.area.toLowerCase()
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full block text-center bg-gray-800 text-white font-semibold py-2.5 px-4 rounded hover:bg-gray-600 transition duration-300"
              >
                {pkg.ctaLabel || "Book This Package"}
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: Stacked Detail Cards */}
      <section className="container mx-auto px-4 pb-16 space-y-6">
        <div data-aos="fade-up" className="bg-white rounded-lg shadow p-6 md:p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Itinerary</h2>
          <ol className="list-decimal list-inside space-y-3 text-gray-700">
            {tourDetails.itinerary.map((step, idx) => (
              <li key={step.id || `it-${idx}`}>
                <span className="font-semibold text-gray-900">
                  {step.title}:
                </span>{" "}
                {step.description}
                {step.subItems.length > 0 && (
                  <ul className="list-disc list-inside ml-6 mt-2 space-y-1.5 text-gray-700">
                    {step.subItems.map((sub, subIdx) => (
                      <li key={subIdx}>{sub}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </div>

        <div data-aos="fade-up" className="bg-white rounded-lg shadow p-6 md:p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-3">Pickup Time</h2>
          <p className="text-gray-700">{tourDetails.pickupTime}</p>
        </div>

        <div data-aos="fade-up" className="bg-white rounded-lg shadow p-6 md:p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-3">
            Drop Off Time
          </h2>
          <p className="text-gray-700">{tourDetails.dropOffTime}</p>
        </div>

        <div data-aos="fade-up" className="bg-white rounded-lg shadow p-6 md:p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-3">
            Things to Bring
          </h2>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            {tourDetails.thingsToBring.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>

        <div data-aos="fade-up" className="bg-white rounded-lg shadow p-6 md:p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-3">Inclusions</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            {tourDetails.inclusions.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>

        <div data-aos="fade-up" className="bg-white rounded-lg shadow p-6 md:p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-3">Exclusions</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            {tourDetails.exclusions.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>

        <div data-aos="fade-up" className="bg-white rounded-lg shadow p-6 md:p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-3">
            Additional Info
          </h2>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            {tourDetails.additionalInfo.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
