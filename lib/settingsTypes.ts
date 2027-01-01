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

export type SiteSettings = {
  siteName: string;
  logoUrl: string | null;
  faviconUrl: string | null;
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
};

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  siteName: "Bali Fantastic Cycling",
  logoUrl: null,
  faviconUrl: null,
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
