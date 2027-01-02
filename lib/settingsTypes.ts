export type HeroSlide = {
  id: string;
  src: string;
  alt: string;
};

export type HighlightItem = {
  id: string;
  image: string;
  title: string;
  description: string;
  delay: number;
};

export type GalleryItem = {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type TourPackageItem = {
  id: string;
  price: string;
  area: string;
  minimum: string;
  ctaLabel: string;
};

export type ItineraryItem = {
  id: string;
  title: string;
  description: string;
  subItems: string[];
};

export type TourDetails = {
  itinerary: ItineraryItem[];
  pickupTime: string;
  dropOffTime: string;
  thingsToBring: string[];
  inclusions: string[];
  exclusions: string[];
  additionalInfo: string[];
};

export type SiteSettings = {
  siteName: string;
  logoUrl: string | null;
  faviconUrl: string | null;
  adventureVideoUrl: string | null;
  contact: {
    phoneDisplay: string;
    phoneSchema: string;
    whatsappNumber: string;
    email: string;
    address: string;
    postalCode: string;
    mapEmbedUrl: string;
  };
  social: {
    tripadvisor: string;
    instagram: string;
    tiktok: string;
  };
  banners: {
    toursHero: string;
    aboutHero: string;
    aboutWhyChooseUs: string;
  };
  heroSlides: HeroSlide[];
  tourHighlights: HighlightItem[];
  galleryImages: GalleryItem[];
  tourPackages: TourPackageItem[];
  tourDetails: TourDetails;
};

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  siteName: "Bali Fantastic Cycling",
  logoUrl: null,
  faviconUrl: null,
  adventureVideoUrl: null,
  contact: {
    phoneDisplay: "+62 819 9950 0918",
    phoneSchema: "+62 819 9950-0918",
    whatsappNumber: "6281999500918",
    email: "info@balifantasticcycling.com",
    address: "Jl. Ayodya, Br. Bukit, Tampaksiring, Bali, Indonesia",
    postalCode: "80552",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3946.6074540417594!2d115.30692537501209!3d-8.44015259159955!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zOMKwMjYnMjQuNiJTIDExNcKwMTgnMzQuMiJF!5e0!3m2!1sen!2sid!4v1738160732690!5m2!1sen!2sid",
  },
  social: {
    tripadvisor:
      "https://www.tripadvisor.com/Attraction_Review-g1025505-d32882227-Reviews-Bali_Fantastic_Cycling-Tampaksiring_Gianyar_Regency_Bali.html",
    instagram: "https://www.instagram.com/bali_fantastic_cycling/",
    tiktok: "https://www.tiktok.com/@bali_fantastic_cycling",
  },
  banners: {
    toursHero: "/tours-hero.jpg",
    aboutHero: "/about-hero.jpg",
    aboutWhyChooseUs: "/about-why-choose-us.jpg",
  },
  heroSlides: [
    { id: "hero-1", src: "/background1.jpg", alt: "Cycling Tour Bali - Slide 1" },
    { id: "hero-2", src: "/background2.jpg", alt: "Cycling Tour Bali - Slide 2" },
    { id: "hero-3", src: "/background3.jpg", alt: "Cycling Tour Bali - Slide 3" },
    { id: "hero-4", src: "/background4.jpg", alt: "Cycling Tour Bali - Slide 4" },
  ],
  tourHighlights: [
    {
      id: "hl-1",
      image: "/photo1.jpg",
      title: "Mount Batur View",
      description: "Breathtaking views of Mount Batur while cycling.",
      delay: 400,
    },
    {
      id: "hl-2",
      image: "/photo2.jpg",
      title: "Local School Experience",
      description: "Meet and connect with local students.",
      delay: 800,
    },
    {
      id: "hl-3",
      image: "/photo3.jpg",
      title: "Balinese Temple Journey",
      description: "Experience the serenity of traditional Balinese temples.",
      delay: 1200,
    },
    {
      id: "hl-4",
      image: "/photo4.jpg",
      title: "Rice Field Adventures",
      description: "Ride through lush green rice fields.",
      delay: 1600,
    },
  ],
  galleryImages: [
    {
      id: "gal-1",
      src: "/gallery/image1.jpg",
      alt: "Cycling group at sunset in Balinese rice fields",
      width: 1344,
      height: 756,
    },
    {
      id: "gal-2",
      src: "/gallery/image2.jpg",
      alt: "Cyclists riding along a narrow rice field trail",
      width: 1344,
      height: 756,
    },
    {
      id: "gal-3",
      src: "/gallery/image3.jpg",
      alt: "Four cyclists standing with mountain bikes in green rice fields",
      width: 1344,
      height: 756,
    },
    {
      id: "gal-4",
      src: "/gallery/image4.jpg",
      alt: "Group posing with guide at Mount Batur viewpoint",
      width: 1152,
      height: 864,
    },
    {
      id: "gal-5",
      src: "/gallery/image5.jpg",
      alt: "Travelers watching traditional rice harvesting in Bali",
      width: 1344,
      height: 756,
    },
    {
      id: "gal-6",
      src: "/gallery/image6.jpg",
      alt: "Guided cyclists riding through Tampaksiring rice terraces",
      width: 1344,
      height: 756,
    },
    {
      id: "gal-7",
      src: "/gallery/image7.jpg",
      alt: "Group seated inside a traditional Balinese wooden pavilion",
      width: 1344,
      height: 756,
    },
    {
      id: "gal-8",
      src: "/gallery/image8.jpg",
      alt: "Cyclists riding past vivid green rice paddies toward Mount Batur",
      width: 1344,
      height: 756,
    },
    {
      id: "gal-9",
      src: "/gallery/image9.jpg",
      alt: "Family smiling on traditional Balinese temple gate steps",
      width: 1344,
      height: 756,
    },
    {
      id: "gal-10",
      src: "/gallery/image10.jpg",
      alt: "Guests enjoying buffet-style traditional Indonesian lunch",
      width: 1344,
      height: 756,
    },
    {
      id: "gal-11",
      src: "/gallery/image11.jpg",
      alt: "Family standing in front of a traditional Balinese temple",
      width: 1152,
      height: 864,
    },
    {
      id: "gal-12",
      src: "/gallery/image12.jpg",
      alt: "Travelers visiting local Balinese elementary school students",
      width: 1152,
      height: 864,
    },
  ],
  tourPackages: [
    {
      id: "pkg-ubud",
      price: "550k / pax",
      area: "Pick up Ubud area",
      minimum: "Booking minimum 2 persons",
      ctaLabel: "Book This Package",
    },
    {
      id: "pkg-sanur",
      price: "600k / pax",
      area: "Pick up Sanur area",
      minimum: "Booking minimum 2 persons",
      ctaLabel: "Book This Package",
    },
    {
      id: "pkg-kuta",
      price: "650k / pax",
      area: "Pick up Kuta, Legian, Seminyak",
      minimum: "Booking minimum 2 persons",
      ctaLabel: "Book This Package",
    },
    {
      id: "pkg-nusa-dua",
      price: "750k / pax",
      area: "Pick up Nusa Dua area",
      minimum: "Booking minimum 2 persons",
      ctaLabel: "Book This Package",
    },
  ],
  tourDetails: {
    itinerary: [
      {
        id: "it-1",
        title: "Hotel Pickup",
        description: "Begin your day with a convenient pickup from your hotel.",
        subItems: [],
      },
      {
        id: "it-2",
        title: "Drive to Kintamani",
        description:
          "Our journey starts with a scenic drive to the breathtaking natural views of the Kintamani volcano area.",
        subItems: [],
      },
      {
        id: "it-3",
        title: "Start Cycling",
        description:
          "Upon arriving in Kintamani, hop onto your bicycle and begin your downhill ride, all while taking in the natural views of Bali's landscapes.",
        subItems: [],
      },
      {
        id: "it-4",
        title: "Visits to Unique Locations",
        description: "",
        subItems: [
          "Local School: Gain insights into Bali's education system.",
          "Family Compound: Be the guest in a family compound and interact with residents.",
          "Village Temple: Delve into the spiritual practices and cultural significance of a traditional Balinese temple.",
          "Rice Fields: Immerse yourself in the lush greenery of Balinese rice fields and understand the island's agricultural system.",
        ],
      },
      {
        id: "it-5",
        title: "Cultural Immersion",
        description:
          "Throughout the tour, engage with locals, ask questions, and learn about Balinese culture, enriching your overall experience.",
        subItems: [],
      },
      {
        id: "it-6",
        title: "Indonesian Lunch",
        description:
          "At the conclusion of the tour, wrap up your journey with a delicious Indonesian meal.",
        subItems: [],
      },
      {
        id: "it-7",
        title: "Return Transfers",
        description: "We ensure convenient and safe return transfers.",
        subItems: [],
      },
    ],
    pickupTime:
      "Pickup starts from 7:30 AM to 8:00 AM depending on your location.",
    dropOffTime: "Drop-off is typically between 2:30 PM and 3:00 PM.",
    thingsToBring: [
      "Comfortable clothing and shoes suitable for cycling.",
      "Sunscreen to protect against UV rays.",
      "Sunglasses and a hat for extra sun protection.",
      "A small backpack for personal belongings.",
    ],
    inclusions: [
      "Hotel pickup and drop-off.",
      "Delicious Indonesian lunch.",
      "High-quality bicycles and helmets.",
      "Professional tour guide.",
    ],
    exclusions: [
      "Personal expenses such as snacks or drinks.",
      "Travel insurance (highly recommended).",
      "Optional gratuities for guides and drivers.",
    ],
    additionalInfo: [
      "This tour is suitable for all fitness levels.",
      "Advance booking is required to secure your spot.",
      "We recommend bringing extra cash for souvenirs or additional expenses.",
      "Please inform us of any dietary restrictions in advance.",
    ],
  },
};

export function sanitizeWhatsappNumber(raw: string): string {
  return raw.replace(/[^\d]/g, "");
}

export function buildWhatsappBookingUrl(
  whatsappNumber: string,
  price: string,
  area: string
): string {
  const num = sanitizeWhatsappNumber(whatsappNumber) || "6281999500918";
  const text = `Hi, I would like to book the cycling package for ${price} (${area}). Please provide more details.`;
  return `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
}
