"use client";

import React, { useState } from "react";
import { PANGAT_DISHES } from "../data/marathiWeddingData";

export default function BananaLeafPangat() {
  const [activeId, setActiveId] = useState(PANGAT_DISHES[0].id);
  const selected =
    PANGAT_DISHES.find((d) => d.id === activeId) ?? PANGAT_DISHES[0];

  return (
    <div className="rounded-[36px] border border-zari-amber/55 bg-honey-ivory p-7 sm:p-9 shadow-[0_18px_48px_rgba(92,11,43,0.08)] flex flex-col justify-between">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full bg-peacock-teal/12 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-peacock-teal">
            Sunday Night Feast
          </span>
          <span className="font-marathi text-sm font-medium text-tangerine">
            केळीच्या पानावरची पंगत
          </span>
        </div>

        <h3 className="mt-4 font-serif text-3xl font-semibold text-espresso-ink">
          Interactive Pangat Platter
        </h3>
        <p className="mt-1 text-xs text-tamarind-muted">
          Tap any golden bowl on the banana leaf below to preview Saee &amp;
          Atharva&apos;s festive wedding thali.
        </p>

        {/* Illustrated Curved Keli-Paan (Banana Leaf) Platter */}
        <div className="mt-5">
          <svg
            viewBox="0 0 420 220"
            className="w-full h-auto select-none"
            role="img"
            aria-label="Interactive Marathi banana leaf wedding thali platter"
          >
            {/* Organic Curved Banana Leaf Silhouette */}
            <path
              d="M36 112 C42 42 136 24 235 28 C332 32 386 68 394 114 C386 164 328 194 226 196 C126 198 42 174 36 112 Z"
              fill="#286F4D"
              stroke="#C78B1E"
              strokeWidth="2"
            />
            {/* Central Leaf Vein & Ribs */}
            <path
              d="M42 114 Q218 110 388 114"
              stroke="#52A476"
              strokeWidth="2.4"
              fill="none"
            />
            <path
              d="M110 112 Q125 65 148 38 M190 112 Q208 62 232 32 M270 112 Q290 66 314 44 M110 114 Q126 162 148 188 M190 114 Q208 164 232 190 M270 114 Q290 160 314 182"
              stroke="#469669"
              strokeWidth="1.2"
              strokeOpacity="0.6"
              fill="none"
            />

            {/* Salt & Pinch of Halad-Kunkum Dot Tradition */}
            <circle cx="80" cy="112" r="7" fill="#FFF7EA" stroke="#C78B1E" strokeWidth="1" />
            <circle cx="348" cy="112" r="6.5" fill="#981D4D" stroke="#F7D5B2" strokeWidth="1" />

            {/* Clickable Silver-Gold Katori Dish Medallions */}
            {PANGAT_DISHES.map((dish, idx) => {
              const active = dish.id === selected.id;
              return (
                <g
                  key={dish.id}
                  transform={`translate(${dish.cx} ${dish.cy})`}
                  onClick={() => setActiveId(dish.id)}
                  className="cursor-pointer"
                >
                  {active && (
                    <circle
                      r="33"
                      fill="none"
                      stroke="#FFF7EA"
                      strokeWidth="2"
                      strokeDasharray="3 3"
                    />
                  )}
                  <circle
                    r="27"
                    fill="#FFF7EA"
                    stroke={active ? "#D95D24" : "#C78B1E"}
                    strokeWidth={active ? "3" : "1.8"}
                  />
                  <circle r="21" fill={dish.color} fillOpacity={active ? "0.95" : "0.78"} />
                  <text
                    x="0"
                    y="4"
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="700"
                    fill="#FFF7EA"
                  >
                    0{idx + 1}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Selected Dish Description Pill Card */}
      <div
        key={selected.id}
        className="mt-4 rounded-3xl border border-zari-amber/50 bg-mango-mist/75 p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-peacock-teal">
            {selected.course}
          </span>
          <span className="font-marathi text-sm font-medium text-rani-magenta">
            {selected.marathi}
          </span>
        </div>
        <h4 className="mt-1 font-serif text-xl font-semibold text-espresso-ink">
          {selected.name}
        </h4>
        <p className="mt-1 text-xs leading-relaxed text-tamarind-muted">
          {selected.note}
        </p>
      </div>
    </div>
  );
}
