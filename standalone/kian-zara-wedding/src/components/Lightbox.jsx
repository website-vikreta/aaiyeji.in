import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { ArrowLeft, ArrowRight, Close } from "./Icons";

export default function Lightbox({
  items,
  index,
  onClose,
  onPrevious,
  onNext,
}) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const touchRef = useRef(null);
  const item = items[index];

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => closeRef.current?.focus(), 40);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(timer);
      if (previouslyFocused instanceof HTMLElement) {
        previouslyFocused.focus({ preventScroll: true });
      }
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        onNext();
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        onPrevious();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = Array.from(
        dialogRef.current.querySelectorAll("button:not([disabled])"),
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose, onNext, onPrevious]);

  const onTouchStart = (event) => {
    touchRef.current = event.touches[0]?.clientX ?? null;
  };

  const onTouchEnd = (event) => {
    if (touchRef.current === null) return;
    const end = event.changedTouches[0]?.clientX ?? touchRef.current;
    const distance = end - touchRef.current;
    touchRef.current = null;
    if (Math.abs(distance) < 45) return;
    if (distance < 0) onNext();
    else onPrevious();
  };

  return createPortal(
    <div
      ref={dialogRef}
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Photo gallery"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="lightbox__top">
        <span className="lightbox__counter">
          {String(index + 1).padStart(2, "0")} /{" "}
          {String(items.length).padStart(2, "0")}
        </span>
        <span className="lightbox__hint">Use ← → to wander</span>
        <button
          ref={closeRef}
          type="button"
          className="lightbox__close"
          onClick={onClose}
          aria-label="Close gallery"
        >
          <Close />
        </button>
      </div>

      <div
        className="lightbox__stage"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <button
          type="button"
          className="lightbox__arrow lightbox__arrow--prev"
          onClick={onPrevious}
          aria-label="Previous photo"
        >
          <ArrowLeft />
        </button>

        <figure className="lightbox__figure" key={item.src}>
          <img src={item.src} alt={item.alt} />
          <figcaption>
            <span>{item.caption}</span>
            <span>{String(index + 1).padStart(2, "0")}</span>
          </figcaption>
        </figure>

        <button
          type="button"
          className="lightbox__arrow lightbox__arrow--next"
          onClick={onNext}
          aria-label="Next photo"
        >
          <ArrowRight />
        </button>
      </div>
    </div>,
    document.body,
  );
}
