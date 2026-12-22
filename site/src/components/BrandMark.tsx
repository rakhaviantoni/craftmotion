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
      <path d="M16 46C22 46 25 18 48 18" stroke="#ffffff" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M16 46H26" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M38 18H48" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="16" cy="46" r="4" fill="#ffffff" />
      <circle cx="48" cy="18" r="4" fill="#09090b" stroke="#ffffff" strokeWidth="2.5" />
    </svg>
  );
}
