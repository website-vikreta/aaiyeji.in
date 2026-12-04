"use client";

import React from "react";
import { Download } from "lucide-react";
import { MARATHI_INVITE } from "../data/marathiWeddingData";

export default function AkshataPassCard({
  guestName,
  guests,
  attending,
  dietary,
}: {
  guestName: string;
  guests: number;
  attending: "yes" | "no";
  dietary?: string;
}) {
  const handleDownloadPass = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 680;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = "#FFF7EA";
    ctx.fillRect(0, 0, 1200, 680);

    ctx.strokeStyle = "#981D4D";
    ctx.lineWidth = 10;
    ctx.strokeRect(24, 24, 1152, 632);

    ctx.strokeStyle = "#C78B1E";
    ctx.lineWidth = 2;
    ctx.strokeRect(42, 42, 1116, 596);

    ctx.fillStyle = "#981D4D";
    ctx.fillRect(42, 42, 310, 596);

    ctx.fillStyle = "#ECA427";
    ctx.font = "600 17px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("SHUBHMANGAL", 197, 130);

    ctx.fillStyle = "#FFF7EA";
    ctx.font = "italic 54px Georgia, serif";
    ctx.fillText("S & A", 197, 338);

    ctx.fillStyle = "#FCEAD0";
    ctx.font = "600 16px sans-serif";
    ctx.fillText(MARATHI_INVITE.dates.toUpperCase(), 197, 515);
    ctx.fillText("MULSHI, PUNE", 197, 545);

    ctx.textAlign = "left";
    ctx.fillStyle = "#D95D24";
    ctx.font = "600 16px sans-serif";
    ctx.fillText("LAGNA PATRIKA PASS", 412, 120);

    ctx.fillStyle = "#981D4D";
    ctx.font = "600 50px Georgia, serif";
    ctx.fillText(
      `${MARATHI_INVITE.brideFirst} & ${MARATHI_INVITE.groomFirst}`,
      412,
      190
    );

    ctx.strokeStyle = "#C78B1E";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(412, 222);
    ctx.lineTo(1090, 222);
    ctx.stroke();

    ctx.fillStyle = "#724943";
    ctx.font = "600 14px sans-serif";
    ctx.fillText("WELCOMING", 412, 274);

    ctx.fillStyle = "#321618";
    ctx.font = "600 40px Georgia, serif";
    ctx.fillText(guestName, 412, 326);

    ctx.fillStyle = "#155D63";
    ctx.font = "600 18px sans-serif";
    ctx.fillText(
      attending === "yes"
        ? `${guests} ${guests === 1 ? "GUEST" : "GUESTS"}${dietary ? ` · ${dietary.toUpperCase()}` : ""}`
        : "BLESSINGS RECORDED",
      412,
      380
    );

    ctx.fillStyle = "#724943";
    ctx.font = "500 18px Georgia, serif";
    ctx.fillText(MARATHI_INVITE.venue, 412, 488);
    ctx.fillText(MARATHI_INVITE.address, 412, 518);
    ctx.fillText(MARATHI_INVITE.muhurat, 412, 548);

    const url = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = url;
    link.download = `${guestName.replace(/[^a-z0-9]+/gi, "-")}-Patrika-Pass.png`;
    link.click();
  };

  return (
    <div className="mx-auto mt-6 max-w-xl overflow-hidden rounded-[28px] border border-zari-amber/70 bg-honey-ivory text-left shadow-md">
      <div className="grid sm:grid-cols-12">
        <div className="sm:col-span-4 bg-paithani-rani p-6 text-honey-ivory flex flex-col justify-between">
          <span className="text-[10px] uppercase tracking-[0.24em] text-mango-mist">
            Patrika Pass
          </span>
          <p className="my-4 font-serif text-3xl italic text-halad-gold">
            S &amp; A
          </p>
          <p className="text-[10px] uppercase tracking-[0.2em] text-mango-mist/85">
            {MARATHI_INVITE.dates}
          </p>
        </div>

        <div className="sm:col-span-8 p-6 flex flex-col justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.24em] text-tangerine font-semibold">
              Sasneh Nimantran
            </p>
            <h4 className="mt-1 font-serif text-2xl font-semibold text-rani-magenta">
              {guestName}
            </h4>
            <p className="mt-1 text-xs uppercase tracking-wider text-tamarind-muted">
              {attending === "yes"
                ? `${guests} ${guests === 1 ? "Guest" : "Guests"}${dietary ? ` · ${dietary}` : ""}`
                : "Warm Blessings Shared"}
            </p>
            <p className="mt-2 text-xs text-tamarind-muted">
              {MARATHI_INVITE.venue} · {MARATHI_INVITE.city}
            </p>
          </div>

          <button
            type="button"
            onClick={handleDownloadPass}
            className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-paithani-rani px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-honey-ivory transition hover:bg-rani-deep"
          >
            <Download className="h-3.5 w-3.5 text-halad-gold" />
            Download Pass
          </button>
        </div>
      </div>
    </div>
  );
}
