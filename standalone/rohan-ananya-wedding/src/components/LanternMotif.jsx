export default function LanternMotif({ label = '提灯 · Chōchin Guiding Light' }) {
  return (
    <div className="mx-auto my-6 flex items-center justify-center gap-4">
      <span className="h-[1px] w-14 bg-[#c6a769]/45" />
      <div className="flex items-center gap-2.5 border border-[#c6a769]/35 bg-[#100e0d]/95 px-4 py-1.5">
        <svg viewBox="0 0 24 32" className="h-5 w-4 shrink-0" aria-hidden="true">
          <rect x="9" y="2" width="6" height="2" fill="#c6a769" />
          <ellipse cx="12" cy="16" rx="7.5" ry="11" fill="#8c1d18" stroke="#c6a769" strokeWidth="1" />
          <ellipse cx="12" cy="16" rx="4" ry="7" fill="#eabec8" opacity="0.28" />
          <line x1="5.5" y1="12" x2="18.5" y2="12" stroke="#171412" strokeWidth="0.8" />
          <line x1="5.5" y1="20" x2="18.5" y2="20" stroke="#171412" strokeWidth="0.8" />
          <rect x="9" y="27" width="6" height="2" fill="#c6a769" />
          <line x1="12" y1="29" x2="12" y2="32" stroke="#c6a769" strokeWidth="1" />
        </svg>
        <span className="text-[11px] tracking-[0.22em] text-[#c6a769] uppercase">{label}</span>
      </div>
      <span className="h-[1px] w-14 bg-[#c6a769]/45" />
    </div>
  );
}
