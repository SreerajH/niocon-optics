type Props = { className?: string; size?: number };

export function GentlemanMark({ className = "", size = 56 }: Props) {
  return (
    <svg
      viewBox="0 0 120 120"
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label="Niocon gentleman crest"
    >
      <path
        d="M 28 50 Q 28 32 60 32 Q 92 32 92 50 L 96 52 L 96 56 L 24 56 L 24 52 Z"
        fill="#2A2320"
      />
      <rect x="20" y="56" width="80" height="3.5" fill="#2A2320" />

      <circle cx="46" cy="74" r="11" fill="none" stroke="#2A2320" strokeWidth="3" />
      <circle cx="74" cy="74" r="11" fill="none" stroke="#2A2320" strokeWidth="3" />
      <line x1="57" y1="74" x2="63" y2="74" stroke="#2A2320" strokeWidth="2.5" />

      <path
        d="M 40 90 Q 36 96 30 96 Q 36 100 42 96 Q 46 99 50 96"
        fill="#2A2320"
      />
      <path
        d="M 80 90 Q 84 96 90 96 Q 84 100 78 96 Q 74 99 70 96"
        fill="#2A2320"
      />
    </svg>
  );
}
