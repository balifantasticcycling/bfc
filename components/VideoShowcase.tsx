"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type VideoShowcaseProps = {
  whatsappNumber: string;
  videoUrl?: string | null;
};

function withPreviewFragment(src: string): string {
  return src.includes("#") ? src : `${src}#t=0.1`;
}

export function VideoShowcase({ whatsappNumber, videoUrl }: VideoShowcaseProps) {
  const [fallbackHasVideo, setFallbackHasVideo] = useState<boolean>(false);

  useEffect(() => {
    if (videoUrl) return;
    fetch("/videos/video1.mp4", { method: "HEAD" })
      .then((res) => setFallbackHasVideo(res.ok))
      .catch(() => setFallbackHasVideo(false));
  }, [videoUrl]);

  const activeSrc = videoUrl || (fallbackHasVideo ? "/videos/video1.mp4" : null);

  return (
    <div className="flex justify-center">
      <div className="relative w-full max-w-xs md:max-w-md aspect-[9/16] overflow-hidden rounded-lg shadow-lg bg-gray-900">
        {activeSrc ? (
          <video
            key={activeSrc}
            src={withPreviewFragment(activeSrc)}
            controls
            playsInline
            preload="metadata"
            className="w-full h-full object-cover"
          >
            Your browser does not support the video tag.
          </video>
        ) : (
          <div className="relative w-full h-full">
            <Image
              src="/background1.jpg"
              alt="Bali Fantastic Cycling adventure video preview"
              fill
              unoptimized
              sizes="(max-width: 768px) 320px, 448px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-45 flex flex-col items-center justify-center text-center p-6 text-white">
              <div className="w-16 h-16 rounded-full bg-white bg-opacity-90 flex items-center justify-center mb-4 shadow-lg">
                <svg
                  className="w-7 h-7 text-gray-800 ml-1"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              <p className="font-bold text-lg mb-2">Bali Cycling Adventure Reel</p>
              <p className="text-sm text-gray-200 mb-4">
                Upload video melalui halaman Admin (tab Gallery) untuk menampilkan video petualangan Anda di sini.
              </p>
              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-gray-800 font-semibold px-5 py-2 rounded-full text-sm hover:bg-gray-200 transition"
              >
                Ask Us on WhatsApp
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
