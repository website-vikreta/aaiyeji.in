import { cn } from "@/lib/utils";

/**
 * Aaiyeji logo: the heart-infinity mark (public/brand-assets/aaiyeji-mark-108.webp, lossless)
 * on its own maroon tile, so it reads on light and dark surfaces alike.
 * The wordmark is styled HTML for crispness at every size.
 */

export function AaiyejiSymbol({ className }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- tiny static brand mark
    <img src="/brand-assets/aaiyeji-mark-108.webp" alt="" width={64} height={64} className={cn("rounded-[22%]", className)} />
  );
}

export function Logo({
  tone = "light",
  className,
  symbolClassName = "h-9 w-9",
}: {
  tone?: "light" | "dark";
  className?: string;
  symbolClassName?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <AaiyejiSymbol className={symbolClassName} />
      <span
        className={cn(
          "font-display text-[1.25rem] font-bold leading-none tracking-[0.16em]",
          tone === "dark" ? "text-ivory" : "text-wine"
        )}
      >
        AAIYEJI
      </span>
    </span>
  );
}
