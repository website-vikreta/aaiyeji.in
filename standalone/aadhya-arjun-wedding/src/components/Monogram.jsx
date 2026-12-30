export default function Monogram({ className = "h-12 w-12", stroke = "#C6A66B" }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="A and A Monogram"
    >
      {/* Botanical outer wreath ring */}
      <circle
        cx="60"
        cy="60"
        r="52"
        stroke={stroke}
        strokeWidth="1"
        strokeOpacity="0.55"
        strokeDasharray="3 4"
      />
      <circle
        cx="60"
        cy="60"
        r="46"
        stroke={stroke}
        strokeWidth="0.9"
        strokeOpacity="0.85"
      />
      {/* Delicate leaf accents */}
      <path
        d="M60 8C57 13 57 18 60 22C63 18 63 13 60 8Z"
        fill={stroke}
        fillOpacity="0.75"
      />
      <path
        d="M60 98C57 102 57 107 60 112C63 107 63 102 60 98Z"
        fill={stroke}
        fillOpacity="0.75"
      />
      {/* Intertwined A & A */}
      <text
        x="34"
        y="71"
        fill={stroke}
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontSize="42"
        fontStyle="italic"
        fontWeight="500"
      >
        A
      </text>
      <text
        x="58"
        y="77"
        fill={stroke}
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontSize="42"
        fontStyle="italic"
        fontWeight="500"
        opacity="0.9"
      >
        A
      </text>
      <text
        x="52"
        y="65"
        fill={stroke}
        fontFamily="'Allura', cursive"
        fontSize="18"
      >
        &amp;
      </text>
    </svg>
  );
}
