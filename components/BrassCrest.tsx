type Props = {
  className?: string;
  size?: number;
  year?: string;
};

export function BrassCrest({ className = "", size = 120, year = "1936" }: Props) {
  return (
    <svg
      viewBox="0 0 120 120"
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label={`Established ${year} crest`}
    >
      <defs>
        <radialGradient id="brass-fill" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#D4B070" />
          <stop offset="55%" stopColor="#B08542" />
          <stop offset="100%" stopColor="#84612C" />
        </radialGradient>
        <path
          id="crest-arc-top"
          d="M 18,60 A 42,42 0 0 1 102,60"
          fill="none"
        />
        <path
          id="crest-arc-bottom"
          d="M 20,68 A 40,40 0 0 0 100,68"
          fill="none"
        />
      </defs>

      <circle cx="60" cy="60" r="56" fill="url(#brass-fill)" />
      <circle cx="60" cy="60" r="52" fill="none" stroke="#F7F1E6" strokeWidth="0.7" opacity="0.6" />
      <circle cx="60" cy="60" r="49" fill="none" stroke="#4A1724" strokeWidth="0.6" opacity="0.5" />

      <text
        fill="#F7F1E6"
        fontFamily="var(--font-display), Georgia, serif"
        fontSize="9.5"
        letterSpacing="3"
        textAnchor="middle"
      >
        <textPath href="#crest-arc-top" startOffset="50%">
          ESTABLISHED
        </textPath>
      </text>

      <text
        fill="#F7F1E6"
        fontFamily="var(--font-display), Georgia, serif"
        fontSize="8"
        letterSpacing="3"
        textAnchor="middle"
      >
        <textPath href="#crest-arc-bottom" startOffset="50%">
          KALBADEVI · MUMBAI
        </textPath>
      </text>

      <line x1="32" y1="60" x2="44" y2="60" stroke="#F7F1E6" strokeWidth="0.8" />
      <line x1="76" y1="60" x2="88" y2="60" stroke="#F7F1E6" strokeWidth="0.8" />

      <text
        x="60"
        y="78"
        fill="#F7F1E6"
        fontFamily="var(--font-display), Georgia, serif"
        fontSize="26"
        fontWeight="600"
        textAnchor="middle"
        letterSpacing="2"
      >
        {year}
      </text>
    </svg>
  );
}
