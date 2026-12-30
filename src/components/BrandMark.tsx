export function BrandMark({ light = true }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width="28"
        height="28"
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="32"
          height="32"
          rx="4"
          fill={light ? '#061830' : '#030A1D'}
          stroke="rgba(255,255,255,0.22)"
        />
        <path
          d="M7 22 L25 10"
          stroke="#38A3E8"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="7" cy="22" r="2.2" fill="#CC4C26" />
        <path d="M22.5 8 L27 8.8 L24 12.2 Z" fill="#CC4C26" />
      </svg>
      <span
        className={`font-display text-lg font-semibold tracking-wide uppercase ${
          light ? 'text-white' : 'text-[#061830]'
        }`}
      >
        CanCharter
      </span>
    </span>
  );
}
