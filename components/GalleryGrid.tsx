"use client";

import Image from "next/image";
import PhotoSwipeLightbox from "photoswipe/lightbox";
import "photoswipe/style.css";
import { useEffect } from "react";
import type { GalleryItem } from "@/lib/settingsTypes";

type GalleryGridProps = {
  images: GalleryItem[];
};

export function GalleryGrid({ images }: GalleryGridProps) {
  useEffect(() => {
    const lightbox = new PhotoSwipeLightbox({
      gallery: "#bfc-pswp-gallery",
      children: "a",
      pswpModule: () => import("photoswipe"),
    });
    lightbox.init();

    return () => {
      lightbox.destroy();
    };
  }, [images]);

  return (
    <div
      id="bfc-pswp-gallery"
      className="pswp-gallery grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4"
    >
      {images.map((item, index) => (
        <a
          key={item.id || `${item.src}-${index}`}
          href={item.src}
          data-pswp-width={item.width || 1344}
          data-pswp-height={item.height || 756}
          target="_blank"
          rel="noreferrer"
          data-aos="zoom-in"
          data-aos-delay={50 * index}
          className="relative group overflow-hidden rounded-lg shadow-lg aspect-video block bg-gray-200"
        >
          <Image
            src={item.src}
            alt={item.alt}
            fill
            unoptimized
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
            className="object-cover transform transition duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition duration-300">
            <span className="text-white font-bold text-lg">View Image</span>
          </div>
        </a>
      ))}
    </div>
  );
}
