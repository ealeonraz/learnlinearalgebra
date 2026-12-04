// A small 2x2 matrix in brackets.
export default function Logo({ size = 26 }: { size?: number }) {
  return (
    <svg className="logo" width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <path d="M8 4H4v24h4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M24 4h4v24h-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
      <circle cx="12" cy="11" r="2.6" fill="var(--accent)" />
      <circle cx="20" cy="11" r="2.6" fill="currentColor" />
      <circle cx="12" cy="21" r="2.6" fill="currentColor" />
      <circle cx="20" cy="21" r="2.6" fill="var(--accent)" />
    </svg>
  );
}
