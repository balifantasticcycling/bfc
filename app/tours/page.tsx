import type { Metadata } from "next";
import Image from "next/image";
import { AosInit } from "@/components/AosInit";
import { getSiteSettings } from "@/lib/settingsStore";
import { buildWhatsappBookingUrl } from "@/lib/settingsTypes";
import { SITE_NAME, SITE_URL, TOUR_PACKAGES } from "@/lib/siteData";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: `${SITE_NAME} - Tour Packages & Pricing`,
  description:
    "Discover Bali's beauty with our tailored cycling tour packages. Includes hotel pickup, guide, bicycle, helmet, and Indonesian lunch.",
  alternates: { canonical: "/tours" },
};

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

  return (
    <main className="flex flex-col flex-1 bg-gray-100">
      <AosInit duration={600} delay={200} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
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
          {TOUR_PACKAGES.map((pkg, idx) => (
            <div
              key={pkg.price}
              data-aos="fade-up"
              data-aos-delay={100 * idx}
              className="bg-white rounded-lg shadow p-6 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  {pkg.price}
                </h3>
                <p className="text-gray-700 font-medium mb-1">{pkg.area}</p>
                <p className="text-gray-500 text-sm mb-6">{pkg.minimum}</p>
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
                Book This Package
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
            <li>
              <span className="font-semibold text-gray-900">Hotel Pickup:</span>{" "}
              Begin your day with a convenient pickup from your hotel.
            </li>
            <li>
              <span className="font-semibold text-gray-900">
                Drive to Kintamani:
              </span>{" "}
              Our journey starts with a scenic drive to the breathtaking natural
              views of the Kintamani volcano area.
            </li>
            <li>
              <span className="font-semibold text-gray-900">Start Cycling:</span>{" "}
              Upon arriving in Kintamani, hop onto your bicycle and begin your
              downhill ride, all while taking in the natural views of Bali&apos;s
              landscapes.
            </li>
            <li>
              <span className="font-semibold text-gray-900">
                Visits to Unique Locations:
              </span>
              <ul className="list-disc list-inside ml-6 mt-2 space-y-1.5 text-gray-700">
                <li>
                  Local School: Gain insights into Bali&apos;s education system.
                </li>
                <li>
                  Family Compound: Be the guest in a family compound and interact
                  with residents.
                </li>
                <li>
                  Village Temple: Delve into the spiritual practices and cultural
                  significance of a traditional Balinese temple.
                </li>
                <li>
                  Rice Fields: Immerse yourself in the lush greenery of Balinese
                  rice fields and understand the island&apos;s agricultural
                  system.
                </li>
              </ul>
            </li>
            <li>
              <span className="font-semibold text-gray-900">
                Cultural Immersion:
              </span>{" "}
              Throughout the tour, engage with locals, ask questions, and learn
              about Balinese culture, enriching your overall experience.
            </li>
            <li>
              <span className="font-semibold text-gray-900">
                Indonesian Lunch:
              </span>{" "}
              At the conclusion of the tour, wrap up your journey with a
              delicious Indonesian meal.
            </li>
            <li>
              <span className="font-semibold text-gray-900">
                Return Transfers:
              </span>{" "}
              We ensure convenient and safe return transfers.
            </li>
          </ol>
        </div>

        <div data-aos="fade-up" className="bg-white rounded-lg shadow p-6 md:p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-3">Pickup Time</h2>
          <p className="text-gray-700">
            Pickup starts from 7:30 AM to 8:00 AM depending on your location.
          </p>
        </div>

        <div data-aos="fade-up" className="bg-white rounded-lg shadow p-6 md:p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-3">
            Drop Off Time
          </h2>
          <p className="text-gray-700">
            Drop-off is typically between 2:30 PM and 3:00 PM.
          </p>
        </div>

        <div data-aos="fade-up" className="bg-white rounded-lg shadow p-6 md:p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-3">
            Things to Bring
          </h2>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>Comfortable clothing and shoes suitable for cycling.</li>
            <li>Sunscreen to protect against UV rays.</li>
            <li>Sunglasses and a hat for extra sun protection.</li>
            <li>A small backpack for personal belongings.</li>
          </ul>
        </div>

        <div data-aos="fade-up" className="bg-white rounded-lg shadow p-6 md:p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-3">Inclusions</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>Hotel pickup and drop-off.</li>
            <li>Delicious Indonesian lunch.</li>
            <li>High-quality bicycles and helmets.</li>
            <li>Professional tour guide.</li>
          </ul>
        </div>

        <div data-aos="fade-up" className="bg-white rounded-lg shadow p-6 md:p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-3">Exclusions</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>Personal expenses such as snacks or drinks.</li>
            <li>Travel insurance (highly recommended).</li>
            <li>Optional gratuities for guides and drivers.</li>
          </ul>
        </div>

        <div data-aos="fade-up" className="bg-white rounded-lg shadow p-6 md:p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-3">
            Additional Info
          </h2>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>This tour is suitable for all fitness levels.</li>
            <li>Advance booking is required to secure your spot.</li>
            <li>
              We recommend bringing extra cash for souvenirs or additional
              expenses.
            </li>
            <li>Please inform us of any dietary restrictions in advance.</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
