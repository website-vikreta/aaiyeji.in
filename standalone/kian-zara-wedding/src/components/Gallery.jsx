import { useRef, useState } from "react";
import { gallery } from "../data/wedding";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { ArrowLeft, ArrowRight } from "./Icons";
import Lightbox from "./Lightbox";

export default function Gallery() {
  const trackRef = useRef(null);
  const dragRef = useRef({
    active: false,
    startX: 0,
    startLeft: 0,
    pointerId: null,
  });
  const suppressClickRef = useRef(false);
  const frameRef = useRef(0);
  const [progress, setProgress] = useState(0);
  const [lightbox, setLightbox] = useState(null);
  const reduced = useReducedMotion();

  const updateProgress = () => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    setProgress(max > 0 ? Math.min(Math.max(track.scrollLeft / max, 0), 1) : 1);
    frameRef.current = 0;
  };

  const onScroll = () => {
    if (frameRef.current) return;
    frameRef.current = window.requestAnimationFrame(updateProgress);
  };

  const move = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    const distance = Math.max(track.clientWidth * 0.72, 300);
    track.scrollBy({
      left: direction * distance,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  const onKeyDown = (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      move(event.key === "ArrowRight" ? 1 : -1);
    }
  };

  const onPointerDown = (event) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    const track = trackRef.current;
    if (!track) return;
    dragRef.current = {
      active: true,
      startX: event.clientX,
      startLeft: track.scrollLeft,
      pointerId: event.pointerId,
    };
  };

  const onPointerMove = (event) => {
    const drag = dragRef.current;
    const track = trackRef.current;
    if (!drag.active || !track) return;
    const distance = event.clientX - drag.startX;
    if (Math.abs(distance) > 4) {
      if (!track.hasPointerCapture(event.pointerId)) {
        track.setPointerCapture(event.pointerId);
      }
      track.classList.add("is-dragging");
      track.scrollLeft = drag.startLeft - distance;
    }
  };

  const finishDrag = (event) => {
    const drag = dragRef.current;
    const track = trackRef.current;
    if (!drag.active || !track) return;
    const distance = event.clientX - drag.startX;
    if (Math.abs(distance) > 8) {
      suppressClickRef.current = true;
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 0);
    }
    if (track.hasPointerCapture(drag.pointerId)) {
      track.releasePointerCapture(drag.pointerId);
    }
    drag.active = false;
    track.classList.remove("is-dragging");
  };

  const openPhoto = (index) => {
    if (suppressClickRef.current) return;
    setLightbox(index);
  };

  const closeLightbox = () => setLightbox(null);
  const previousPhoto = () =>
    setLightbox((current) =>
      current === null ? null : (current - 1 + gallery.length) % gallery.length,
    );
  const nextPhoto = () =>
    setLightbox((current) =>
      current === null ? null : (current + 1) % gallery.length,
    );

  return (
    <section className="gallery section" id="gallery">
      <div className="container">
        <div className="gallery__head">
          <div data-reveal>
            <p className="section-label section-label--light">
              <span>04</span>
              Postcards
            </p>
            <h2 className="section-title section-title--light">
              Scenes we keep
              <br />
              <em>coming back to.</em>
            </h2>
          </div>
          <div
            className="gallery__aside"
            data-reveal
            style={{ "--reveal-delay": "100ms" }}
          >
            <p>
              A few frames from the coast, the table, and the long way here.
              Swipe through, or make one bigger.
            </p>
            <div className="carousel-tools carousel-tools--dark">
              <button
                type="button"
                className="circle-button"
                onClick={() => move(-1)}
                aria-label="Scroll gallery left"
              >
                <ArrowLeft />
              </button>
              <button
                type="button"
                className="circle-button"
                onClick={() => move(1)}
                aria-label="Scroll gallery right"
              >
                <ArrowRight />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div
        className="gallery__track"
        ref={trackRef}
        onScroll={onScroll}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onKeyDown={onKeyDown}
        tabIndex={0}
        role="region"
        aria-label="Photo gallery. Use the left and right arrow keys to browse, or open a photo for a closer look."
        data-reveal
      >
        {gallery.map((photo, index) => (
          <button
            key={photo.src}
            type="button"
            className={`gallery-card${
              photo.size === "wide" ? " gallery-card--wide" : ""
            }`}
            onClick={() => openPhoto(index)}
            aria-label={`Open photo: ${photo.alt}`}
          >
            <span className="gallery-card__frame">
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                decoding="async"
                draggable="false"
              />
              <span className="gallery-card__view" aria-hidden="true">
                View
              </span>
            </span>
            <span className="gallery-card__meta">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <span>{photo.caption}</span>
            </span>
          </button>
        ))}
      </div>

      <div className="container">
        <div className="gallery__footer">
          <div
            className="gallery__progress"
            role="progressbar"
            aria-label="Gallery scroll position"
            aria-valuemin="0"
            aria-valuemax="100"
            aria-valuenow={Math.round(progress * 100)}
          >
            <span style={{ transform: `scaleX(${progress})` }} />
          </div>
          <span>Drag to wander · click to enlarge</span>
        </div>
      </div>

      {lightbox !== null && (
        <Lightbox
          items={gallery}
          index={lightbox}
          onClose={closeLightbox}
          onPrevious={previousPhoto}
          onNext={nextPhoto}
        />
      )}
    </section>
  );
}
