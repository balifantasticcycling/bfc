import type { Metadata } from "next";
import { SocialIcons } from "@/components/SocialIcons";
import { getSiteSettings } from "@/lib/settingsStore";
import { SITE_URL } from "@/lib/siteData";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const title = `Contact & Booking via WhatsApp | ${settings.siteName}`;
  const description = `Book your Bali cycling adventure easily via WhatsApp (${settings.contact.phoneDisplay}). Located at ${settings.contact.address}. Daily pickups available.`;
  const previewImg = settings.heroSlides[0]?.src || "/background1.jpg";

  return {
    title,
    description,
    keywords: [
      "book Bali cycling tour",
      "Bali Fantastic Cycling WhatsApp",
      "cycling tour Tampaksiring contact",
      "Ubud bike tour booking",
    ],
    alternates: { canonical: "/contact" },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/contact`,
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
      name: "Contact",
      item: `${SITE_URL}/contact`,
    },
  ],
};

export default async function ContactPage() {
  const settings = await getSiteSettings();

  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: settings.siteName,
    url: `${SITE_URL}/contact`,
    telephone: settings.contact.phoneSchema,
    email: settings.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: settings.contact.address,
      postalCode: settings.contact.postalCode,
      addressLocality: "Gianyar, Bali",
      addressCountry: "ID",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: settings.contact.phoneSchema,
      contactType: "reservations",
      availableLanguage: ["English", "Indonesian"],
    },
    sameAs: [
      settings.social.tripadvisor,
      settings.social.instagram,
      settings.social.tiktok,
    ],
  };

  return (
    <main className="flex flex-col flex-1 bg-gray-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />

      <section className="container mx-auto py-16 px-4 md:px-14 bg-white">
        <h2 className="text-3xl font-bold text-center mb-8 text-black">
          Contact Us
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left Column: Google Map */}
          <div>
            <iframe
              src={settings.contact.mapEmbedUrl}
              width="100%"
              height="300"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`${settings.siteName} Location`}
              className="w-full h-[300px]"
            />
          </div>

          {/* Right Column: Contact Details */}
          <div className="flex flex-col justify-center">
            <h3 className="text-2xl font-bold mb-4 text-black">Get in Touch</h3>
            <p className="mb-4 text-gray-800">
              Feel free to reach out to us for any inquiries or bookings.
            </p>
            <div className="space-y-1 text-gray-800">
              <p>
                <span className="font-semibold">Phone: </span>
                <a
                  href={`https://wa.me/${settings.contact.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  {settings.contact.phoneDisplay}
                </a>
              </p>
              <p>
                <span className="font-semibold">Email: </span>
                {settings.contact.email}
              </p>
              <p>
                <span className="font-semibold">Address: </span>
                {settings.contact.address}
              </p>
            </div>
            <div className="mt-4">
              <h4 className="text-xl font-bold mb-2 text-black">Follow Us</h4>
              <SocialIcons social={settings.social} size="contact" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
