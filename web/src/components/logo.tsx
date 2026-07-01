export function Logo({ className = "", size = 28 }: { className?: string; size?: number }) {
  // Flat, sharp mark — emerald square with a white image + import-arrow glyph. No gradient.
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="100" height="100" rx="24" className="fill-accent" />
      <g>
        <rect x="22" y="20" width="56" height="40" rx="5" fill="white" />
        {/* photo content cut into emerald */}
        <clipPath id="lg-clip">
          <rect x="22" y="20" width="56" height="40" rx="5" />
        </clipPath>
        <g clipPath="url(#lg-clip)" className="fill-accent">
          <circle cx="62" cy="34" r="6" />
          <path d="M22 60 L40 44 L54 56 L64 48 L78 58 L78 60 Z" />
        </g>
        {/* import arrow */}
        <path
          d="M50 66 L50 82 M40 74 L50 84 L60 74"
          stroke="white"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}
