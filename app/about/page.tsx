import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AosInit } from "@/components/AosInit";
import { getSiteSettings } from "@/lib/settingsStore";
import { SITE_URL } from "@/lib/siteData";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const title = `About Us | Local Community Cycling Tours in Tampaksiring, Bali`;
  const description = `Learn how ${settings.siteName} empowers local young Balinese talents through authentic, eco-friendly downhill cycling tours in Tampaksiring, Bali.`;

  return {
    title,
    description,
    keywords: [
      "about Bali Fantastic Cycling",
      "eco-friendly cycling tour Bali",
      "local community tour Tampaksiring",
      "sustainable tourism Ubud",
    ],
    alternates: { canonical: "/about" },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/about`,
      type: "website",
      images: [settings.banners.aboutHero],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [settings.banners.aboutHero],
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
      name: "About",
      item: `${SITE_URL}/about`,
    },
  ],
};

export default async function AboutPage() {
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
          src={settings.banners.aboutHero}
          alt="About Hero"
          fill
          unoptimized
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center text-center text-white px-4">
          <h1 data-aos="fade-up" className="text-4xl md:text-5xl font-bold mb-2">
            About Us
          </h1>
          <p data-aos="fade-up" data-aos-delay={150} className="text-lg md:text-xl">
            Discover Our Mission and Passion for Cycling in Bali
          </p>
        </div>
      </section>

      {/* Section 2: Our Story Card */}
      <section className="container mx-auto px-4 py-12">
        <div
          data-aos="fade-up"
          className="bg-white rounded-lg shadow p-6 md:p-10 max-w-4xl mx-auto"
        >
          <h2 className="text-3xl font-bold text-center text-black mb-6">
            Our Story
          </h2>
          <div className="space-y-4 text-gray-800 leading-relaxed md:text-lg">
            <p>
              Bali Fantastic cycling” is a small local company specializes in
              organizing cycling trips for traveler in the village of
              Tampaksiring. Like no other company, bali fantastic cycling was
              established to fully support the local young talented Balinese to
              get a better living.
            </p>
            <p>
              We often learned that due to economic challenge these days, much
              talent had been kept undeveloped especially young unschooled
              people in villages where the chance of working is quite limited.
              In bali fantastic cycling we encourage them to keep their spirit
              up, keep learning to get a better earning for their family.
            </p>
            <p>
              We taught them English and Customer Service, then let them guide
              the guest on cycling or trip where they can truely share
              information about Bali and their culture as Balinese.
            </p>
          </div>
        </div>
      </section>

      {/* Section 3: Why Choose Us */}
      <section className="bg-white py-12">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div
            data-aos="fade-up"
            className="relative w-full aspect-video rounded-lg shadow-lg overflow-hidden"
          >
            <Image
              src={settings.banners.aboutWhyChooseUs}
              alt="Why Choose Us"
              fill
              unoptimized
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div
            data-aos="fade-up"
            data-aos-delay={150}
            className="flex flex-col justify-center"
          >
            <h2 className="text-3xl font-bold text-black mb-4">
              Why Choose Us?
            </h2>
            <ul className="list-disc list-inside space-y-2 text-gray-800 md:text-lg">
              <li>Authentic Balinese Experience</li>
              <li>Supporting Local Talents</li>
              <li>Guides with In-depth Cultural Knowledge</li>
              <li>Eco-Friendly and Sustainable Tourism</li>
              <li>Unforgettable Cycling Adventures</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 4: Bottom Dark CTA Banner */}
      <section className="bg-gray-800 text-white py-12 text-center px-4">
        <h2 data-aos="fade-up" className="text-3xl font-bold mb-3">
          Join Us on an Unforgettable Journey
        </h2>
        <p
          data-aos="fade-up"
          data-aos-delay={100}
          className="text-gray-200 mb-6 md:text-lg"
        >
          Experience the beauty of Bali while supporting a meaningful cause.
        </p>
        <Link
          href="/tours"
          data-aos="fade-up"
          data-aos-delay={200}
          className="inline-block bg-white text-gray-800 font-bold px-8 py-3 rounded-full hover:bg-gray-200 transition duration-300"
        >
          Explore Our Tours
        </Link>
      </section>
    </main>
  );
}
