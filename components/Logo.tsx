export function Logo({ className = "w-10 h-10 md:w-[55px] md:h-[55px]" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Cycling Travel Logo"
    >
      {/* Wheels */}
      <circle cx="15" cy="43" r="10.5" stroke="currentColor" strokeWidth="2.8" />
      <circle cx="49" cy="43" r="10.5" stroke="currentColor" strokeWidth="2.8" />
      <circle cx="15" cy="43" r="2" fill="currentColor" />
      <circle cx="49" cy="43" r="2" fill="currentColor" />
      {/* Frame */}
      <path
        d="M15 43L27 25H42L49 43M27 25L32 43H15M32 43L42 25M24.5 25H29.5M40.5 21H46L44 25"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Mountain / sun accent above */}
      <path
        d="M22 18L29 10L34 15L39 11L44 17"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.7"
      />
    </svg>
  );
}
