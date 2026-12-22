export function BrandMark({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="64" height="64" rx="16" fill="#ff5941" />
      <path
        d="M44 21C35.5 14 21 16 17 28C13.5 38.5 21 48 33 48C40 48 45.5 44.5 48 39"
        stroke="#ffffff"
        strokeWidth="7.5"
        strokeLinecap="round"
      />
      <circle cx="47" cy="21" r="5" fill="#09090b" />
    </svg>
  );
}
