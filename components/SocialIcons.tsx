import type { SiteSettings } from "@/lib/settingsTypes";

type SocialIconsProps = {
  social: SiteSettings["social"];
  size?: "footer" | "contact";
  className?: string;
};

export function SocialIcons({
  social,
  size = "footer",
  className = "",
}: SocialIconsProps) {
  const taSize = size === "footer" ? 50 : 40;
  const igSize = size === "footer" ? 55 : 45;
  const ttSize = size === "footer" ? 50 : 40;

  return (
    <div className={`flex items-center space-x-4 ${className}`}>
      {/* TripAdvisor */}
      <a
        href={social.tripadvisor}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="TripAdvisor"
        className="inline-flex items-center justify-center rounded-full transition-transform duration-200 hover:scale-105"
      >
        <svg
          width={taSize}
          height={taSize}
          viewBox="0 0 64 64"
          xmlns="http://www.w3.org/2000/svg"
          className="rounded-full"
        >
          <circle cx="32" cy="32" r="32" fill="#34E0A1" />
          <path
            d="M17.5 26.5c3.9-2.8 9-4.5 14.5-4.5s10.6 1.7 14.5 4.5H50l-2.6 2.9a10.4 10.4 0 1 1-14.2 13.7L32 45l-1.2-1.9A10.4 10.4 0 1 1 16.6 29.4L14 26.5h3.5Z"
            fill="none"
            stroke="#000000"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <circle
            cx="22.8"
            cy="35.2"
            r="6.3"
            fill="#FFFFFF"
            stroke="#000000"
            strokeWidth="2.4"
          />
          <circle
            cx="41.2"
            cy="35.2"
            r="6.3"
            fill="#FFFFFF"
            stroke="#000000"
            strokeWidth="2.4"
          />
          <circle cx="22.8" cy="35.2" r="2.7" fill="#000000" />
          <circle cx="41.2" cy="35.2" r="2.7" fill="#000000" />
          <path d="M29.8 36.2L32 39.8l2.2-3.6" fill="#000000" />
        </svg>
      </a>

      {/* Instagram */}
      <a
        href={social.instagram}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
        className="inline-flex items-center justify-center rounded-full transition-transform duration-200 hover:scale-105"
      >
        <svg
          width={igSize}
          height={igSize}
          viewBox="0 0 64 64"
          xmlns="http://www.w3.org/2000/svg"
          className="rounded-full"
        >
          <defs>
            <radialGradient id={`ig-grad-${size}`} cx="30%" cy="107%" r="150%">
              <stop offset="0%" stopColor="#fdf497" />
              <stop offset="5%" stopColor="#fdf497" />
              <stop offset="45%" stopColor="#fd5949" />
              <stop offset="60%" stopColor="#d6249f" />
              <stop offset="90%" stopColor="#285AEB" />
            </radialGradient>
          </defs>
          <circle cx="32" cy="32" r="32" fill={`url(#ig-grad-${size})`} />
          <rect
            x="17"
            y="17"
            width="30"
            height="30"
            rx="8.5"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3.2"
          />
          <circle
            cx="32"
            cy="32"
            r="7"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3.2"
          />
          <circle cx="40.5" cy="23.5" r="2.2" fill="#FFFFFF" />
        </svg>
      </a>

      {/* TikTok */}
      <a
        href={social.tiktok}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="TikTok"
        className="inline-flex items-center justify-center rounded-full transition-transform duration-200 hover:scale-105"
      >
        <svg
          width={ttSize}
          height={ttSize}
          viewBox="0 0 64 64"
          xmlns="http://www.w3.org/2000/svg"
          className="rounded-full"
        >
          <circle
            cx="32"
            cy="32"
            r="32"
            fill="#000000"
            stroke="#374151"
            strokeWidth="1.5"
          />
          <path
            d="M36.5 16v21.2a6.7 6.7 0 1 1-5.6-6.6v5.2a2.2 2.2 0 1 0 1.4 2.1V16h4.2Zm0 4.5a10 10 0 0 0 7.5 4v4.4a14.1 14.1 0 0 1-7.5-2.6"
            fill="#25F4EE"
            transform="translate(-1.3, -1.1)"
          />
          <path
            d="M36.5 16v21.2a6.7 6.7 0 1 1-5.6-6.6v5.2a2.2 2.2 0 1 0 1.4 2.1V16h4.2Zm0 4.5a10 10 0 0 0 7.5 4v4.4a14.1 14.1 0 0 1-7.5-2.6"
            fill="#FE2C55"
            transform="translate(1.3, 1.1)"
          />
          <path
            d="M36.5 16v21.2a6.7 6.7 0 1 1-5.6-6.6v5.2a2.2 2.2 0 1 0 1.4 2.1V16h4.2Zm0 4.5a10 10 0 0 0 7.5 4v4.4a14.1 14.1 0 0 1-7.5-2.6"
            fill="#FFFFFF"
          />
        </svg>
      </a>
    </div>
  );
}
