import { gsap } from "gsap";

/**
 * Snap a doubled row of equal items one item at a time, pausing between moves, with one item centred.
 * dir 1 = left to right, -1 = right to left. Returns a stop function.
 */
export function stepSlide(row: HTMLElement, { dir = 1, pause = 1.6, duration = 0.7 } = {}) {
  const [first, second] = row.children as unknown as HTMLElement[];
  if (!second) return () => {};
  const a = first.getBoundingClientRect();
  const step = second.getBoundingClientRect().left - a.left;
  const half = (row.children.length / 2) * step;
  const off = ((row.parentElement!.clientWidth - a.width) / 2) % step;
  const wrap = gsap.utils.wrap(-half - step + off, -step + off);
  let alive = true;
  gsap.set(row, { x: wrap(-half + off) });
  const next = () => {
    if (!alive) return;
    gsap.to(row, { x: `+=${dir * step}`, duration, ease: "expo.inOut", modifiers: { x: gsap.utils.unitize(wrap) }, onComplete: () => void gsap.delayedCall(pause, next) });
  };
  gsap.delayedCall(pause, next);
  return () => {
    alive = false;
  };
}
