"use client";

import { DayPicker, getDefaultClassNames } from "react-day-picker";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * shadcn/ui Calendar (React DayPicker v9), restyled with the Aaiyeji tokens (wine, ink, lilac, line).
 * Replaces the browser's native date picker, which looks different in every browser.
 */
export function Calendar({ className, classNames, showOutsideDays = true, ...props }: React.ComponentProps<typeof DayPicker>) {
  const d = getDefaultClassNames();
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn("p-3 [--cell-size:2.5rem] sm:[--cell-size:2.25rem]", className)}
      classNames={{
        root: cn("w-fit font-body text-ink", d.root),
        months: cn("relative flex flex-col gap-4", d.months),
        month: cn("flex w-full flex-col gap-3", d.month),
        nav: cn("absolute inset-x-0 top-0 flex h-(--cell-size) w-full items-center justify-between", d.nav),
        button_previous: cn("grid size-(--cell-size) place-items-center rounded-full text-ink transition-colors hover:bg-lilac disabled:pointer-events-none disabled:opacity-30", d.button_previous),
        button_next: cn("grid size-(--cell-size) place-items-center rounded-full text-ink transition-colors hover:bg-lilac disabled:pointer-events-none disabled:opacity-30", d.button_next),
        month_caption: cn("flex h-(--cell-size) w-full items-center justify-center", d.month_caption),
        caption_label: cn("font-display text-base font-medium", d.caption_label),
        month_grid: cn("w-full border-collapse", d.month_grid),
        weekdays: cn("flex", d.weekdays),
        weekday: cn("flex-1 py-1 text-center text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-ink-soft", d.weekday),
        week: cn("mt-1 flex w-full", d.week),
        day: cn("group/day relative aspect-square h-(--cell-size) flex-1 select-none p-0 text-center", d.day),
        day_button: cn(
          "size-full rounded-full text-sm transition-colors hover:bg-lilac focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-wine",
          "group-data-[selected=true]/day:bg-wine group-data-[selected=true]/day:text-white group-data-[selected=true]/day:hover:bg-wine",
          "group-data-[disabled=true]/day:pointer-events-none",
          d.day_button,
        ),
        today: cn("font-bold text-wine", d.today),
        outside: cn("text-ink-soft/50", d.outside),
        disabled: cn("text-ink-soft/35", d.disabled),
        hidden: cn("invisible", d.hidden),
        ...classNames,
      }}
      components={{
        Chevron: ({ orientation, className: c }) => (orientation === "left" ? <ChevronLeft className={cn("size-4", c)} /> : <ChevronRight className={cn("size-4", c)} />),
      }}
      {...props}
    />
  );
}
