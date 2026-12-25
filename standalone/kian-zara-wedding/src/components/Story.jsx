import { useRef, useState } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { story } from "../data/wedding";
import { ArrowLeft, ArrowRight, LemonBranch } from "./Icons";

export default function Story() {
  const trackRef = useRef(null);
  const frameRef = useRef(0);
  const dragRef = useRef({
    active: false,
    startX: 0,
    startLeft: 0,
    pointerId: null,
  });
  const [progress, setProgress] = useState(0);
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
    const card = track.querySelector(".story-card");
    const styles = window.getComputedStyle(track);
    const gap = parseFloat(styles.columnGap || styles.gap || "0") || 0;
    const distance = (card?.getBoundingClientRect().width || 340) + gap;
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
    track.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event) => {
    const drag = dragRef.current;
    const track = trackRef.current;
    if (!drag.active || !track) return;
    const distance = event.clientX - drag.startX;
    if (Math.abs(distance) > 4) {
      track.classList.add("is-dragging");
      track.scrollLeft = drag.startLeft - distance;
    }
  };

  const finishDrag = () => {
    const drag = dragRef.current;
    const track = trackRef.current;
    if (!drag.active || !track) return;
    if (track.hasPointerCapture(drag.pointerId)) {
      track.releasePointerCapture(drag.pointerId);
    }
    drag.active = false;
    track.classList.remove("is-dragging");
  };

  return (
    <section className="story section" id="story">
      <div className="container">
        <div className="story__head">
          <div data-reveal>
            <p className="section-label">
              <span>02</span>
              The long way here
            </p>
            <h2 className="section-title story__title">
              Not love at first sight.
              <br />
              More like <em>a very good detour.</em>
            </h2>
          </div>

          <div
            className="story__aside"
            data-reveal
            style={{ "--reveal-delay": "100ms" }}
          >
            <p>
              Seven years, one wrong train, a borrowed umbrella, and a
              proposal that was over before it began. Here’s the short
              version.
            </p>
            <div className="carousel-tools">
              <button
                type="button"
                className="circle-button"
                onClick={() => move(-1)}
                aria-label="Previous story chapter"
              >
                <ArrowLeft />
              </button>
              <button
                type="button"
                className="circle-button"
                onClick={() => move(1)}
                aria-label="Next story chapter"
              >
                <ArrowRight />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div
        className="story__track"
        ref={trackRef}
        onScroll={onScroll}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        tabIndex={0}
        role="region"
        aria-label="Our story, in four chapters. Use the left and right arrow keys to browse."
        data-reveal
      >
        {story.map((chapter, index) => (
          <article
            className={`story-card${index === 0 ? " story-card--note" : ""}`}
            key={chapter.title}
          >
            <div className="story-card__top">
              <span>0{index + 1}</span>
              <span>{chapter.kicker}</span>
            </div>

            {index === 0 ? (
              <div className="story-card__note-frame">
                <LemonBranch className="story-card__branch" />
                <strong>7:52</strong>
                <span>Platform 3, somewhere in Mumbai</span>
              </div>
            ) : (
              <figure className="story-card__frame">
                <img
                  src={chapter.image}
                  alt={chapter.alt}
                  loading="lazy"
                  decoding="async"
                  draggable="false"
                />
              </figure>
            )}

            <div className="story-card__body">
              <h3>{chapter.title}</h3>
              <p>{chapter.body}</p>
              <span className="story-card__note">{chapter.note}</span>
            </div>
          </article>
        ))}
      </div>

      <div className="container">
        <div className="story__footer">
          <div
            className="story__progress"
            role="progressbar"
            aria-label="Story scroll position"
            aria-valuemin="0"
            aria-valuemax="100"
            aria-valuenow={Math.round(progress * 100)}
          >
            <span style={{ transform: `scaleX(${progress})` }} />
          </div>
          <span className="story__hint">Drag, swipe, or use the arrows</span>
        </div>
      </div>
    </section>
  );
}
