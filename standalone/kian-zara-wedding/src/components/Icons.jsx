const baseProps = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true",
  focusable: "false",
};

export function ArrowRight({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" {...baseProps}>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

export function ArrowLeft({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" {...baseProps}>
      <path d="M20 12H5M11 18l-6-6 6-6" />
    </svg>
  );
}

export function ArrowUp({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" {...baseProps}>
      <path d="M12 20V5M6 11l6-6 6 6" />
    </svg>
  );
}

export function ArrowDown({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" {...baseProps}>
      <path d="M12 4v15M18 13l-6 6-6-6" />
    </svg>
  );
}

export function Close({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" {...baseProps}>
      <path d="M5 5l14 14M19 5L5 19" />
    </svg>
  );
}

export function Plus({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" {...baseProps}>
      <path d="M12 4v16M4 12h16" />
    </svg>
  );
}

export function Calendar({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" {...baseProps}>
      <rect x="3" y="5" width="18" height="16" rx="1" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </svg>
  );
}

export function MapPin({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" {...baseProps}>
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.6" />
    </svg>
  );
}

export function Mail({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" {...baseProps}>
      <rect x="3" y="5" width="18" height="14" rx="1" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

export function Sun({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" {...baseProps}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42" />
    </svg>
  );
}

export function Moon({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" {...baseProps}>
      <path d="M20 15.3A8.5 8.5 0 0 1 8.7 4a8.5 8.5 0 1 0 11.3 11.3Z" />
    </svg>
  );
}

export function Spark({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12 0c.8 7.2 4.8 11.2 12 12-7.2.8-11.2 4.8-12 12C11.2 16.8 7.2 12.8 0 12 7.2 11.2 11.2 7.2 12 0Z" />
    </svg>
  );
}

export function LemonSlice({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="100" cy="100" r="92" fill="currentColor" />
      <circle
        cx="100"
        cy="100"
        r="78"
        stroke="var(--lemon-line, #17304e)"
        strokeOpacity=".42"
        strokeWidth="2"
      />
      <circle
        cx="100"
        cy="100"
        r="11"
        fill="var(--lemon-line, #17304e)"
        fillOpacity=".14"
      />
      {Array.from({ length: 8 }, (_, index) => (
        <path
          key={index}
          d="M100 30v59"
          transform={`rotate(${index * 45} 100 100)`}
          stroke="var(--lemon-line, #17304e)"
          strokeOpacity=".38"
          strokeWidth="2"
        />
      ))}
      <path
        d="M157 35c18-17 33-14 43-7-10 17-26 25-43 7Z"
        fill="var(--leaf, #5d7444)"
      />
      <path
        d="M151 42c9-11 20-19 33-25"
        stroke="var(--lemon-line, #17304e)"
        strokeOpacity=".5"
        strokeWidth="2"
      />
    </svg>
  );
}

export function LemonBranch({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 320 220"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M18 182C78 159 131 121 173 69c18-22 35-38 56-49"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M99 139c-4-32 10-54 40-59 4 29-10 51-40 59Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M168 89c15-27 39-37 67-28-11 28-33 39-67 28Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M211 48c1-19 11-30 30-33 1 19-10 30-30 33Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M126 147c-23-9-41-5-55 12 20 17 42 14 55-12Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <ellipse
        cx="257"
        cy="71"
        rx="34"
        ry="26"
        transform="rotate(-16 257 71)"
        fill="currentColor"
        fillOpacity=".86"
      />
      <path
        d="M237 58c14-4 28-2 40 9"
        stroke="var(--lemon-line, #17304e)"
        strokeOpacity=".48"
        strokeWidth="1.7"
      />
    </svg>
  );
}
