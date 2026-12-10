export function SideOrnament({ chapter, label, rightSide = false }) {
  return (
    <>
      {/* Desktop vertical side rail */}
      <aside
        aria-hidden="true"
        className={`pointer-events-none absolute top-16 bottom-16 hidden w-12 flex-col items-center justify-between lg:flex ${
          rightSide ? "right-5" : "left-5"
        }`}
      >
        <span className="font-serif text-xs italic text-garden-olive">
          {chapter}
        </span>

        <div className="my-4 flex flex-1 flex-col items-center">
          <span className="h-1.5 w-1.5 rounded-full bg-garden-dusty" />
          <span className="w-px flex-1 bg-garden-dusty/45" />
          <svg
            viewBox="0 0 24 32"
            className="my-3 h-7 w-5 text-garden-olive/70"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          >
            <path d="M12 28V10M12 18C7 15 5 10 8 5c3 3 4 7 4 13ZM12 18c5-3 7-8 4-13-3 3-4 7-4 13Z" />
          </svg>
          <span className="w-px flex-1 bg-garden-dusty/45" />
          <span className="h-1.5 w-1.5 rounded-full bg-garden-dusty" />
        </div>

        <span className="vertical-rail-text font-sans text-[10px] font-medium uppercase tracking-[0.3em] text-garden-charcoal/65">
          {label}
        </span>
      </aside>

      {/* Mobile subtle horizontal corner divider */}
      <div
        aria-hidden="true"
        className="mb-6 flex items-center gap-3 lg:hidden"
      >
        <span className="font-serif text-xs italic text-garden-olive">
          {chapter}
        </span>
        <span className="h-px flex-1 bg-garden-dusty/40" />
        <span className="font-sans text-[10px] uppercase tracking-[0.26em] text-garden-charcoal/60">
          {label}
        </span>
      </div>
    </>
  );
}
