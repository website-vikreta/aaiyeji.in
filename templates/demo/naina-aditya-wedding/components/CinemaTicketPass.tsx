"use client";

import React from "react";
import { Download } from "lucide-react";
import { EXPRESS_INFO } from "../data/filmyWeddingData";

export default function CinemaTicketPass({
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
  const handleDownloadTicket = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 680;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = "#FBF4E6";
    ctx.fillRect(0, 0, 1200, 680);

    ctx.strokeStyle = "#421223";
    ctx.lineWidth = 10;
    ctx.strokeRect(24, 24, 1152, 632);

    ctx.strokeStyle = "#E6A825";
    ctx.lineWidth = 3;
    ctx.strokeRect(42, 42, 1116, 596);

    ctx.fillStyle = "#421223";
    ctx.fillRect(42, 42, 320, 596);

    ctx.fillStyle = "#E6A825";
    ctx.font = "bold 17px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("SHUBH VIVAH", 202, 130);

    ctx.fillStyle = "#FBF4E6";
    ctx.font = "italic 54px Georgia, serif";
    ctx.fillText("N & A", 202, 340);

    ctx.fillStyle = "#E6A825";
    ctx.font = "bold 16px sans-serif";
    ctx.fillText("18 - 19 DEC 2027", 202, 520);
    ctx.fillText("UDAIPUR, RAJASTHAN", 202, 552);

    ctx.textAlign = "left";
    ctx.fillStyle = "#C42F33";
    ctx.font = "bold 16px sans-serif";
    ctx.fillText("WEDDING KEEPSAKE PASS", 412, 118);

    ctx.fillStyle = "#421223";
    ctx.font = "bold 52px Georgia, serif";
    ctx.fillText(
      `${EXPRESS_INFO.brideFirst} & ${EXPRESS_INFO.groomFirst}`,
      412,
      192
    );

    ctx.strokeStyle = "#E6A825";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(412, 224);
    ctx.lineTo(1090, 224);
    ctx.stroke();

    ctx.fillStyle = "#684945";
    ctx.font = "bold 14px sans-serif";
    ctx.fillText("HONORED GUEST", 412, 274);

    ctx.fillStyle = "#2B1518";
    ctx.font = "bold 40px Georgia, serif";
    ctx.fillText(guestName, 412, 326);

    ctx.fillStyle = "#1D635D";
    ctx.font = "bold 18px sans-serif";
    ctx.fillText(
      attending === "yes"
        ? `${guests} ${guests === 1 ? "GUEST" : "GUESTS"}${dietary ? ` · ${dietary.toUpperCase()}` : ""}`
        : "BLESSINGS RECORDED WITH GRATITUDE",
      412,
      382
    );

    ctx.fillStyle = "#684945";
    ctx.font = "500 18px Georgia, serif";
    ctx.fillText(EXPRESS_INFO.venue, 412, 488);
    ctx.fillText(EXPRESS_INFO.address, 412, 518);
    ctx.fillText(EXPRESS_INFO.stayWindow, 412, 548);

    const url = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = url;
    link.download = `${guestName.replace(/[^a-z0-9]+/gi, "-")}-Shubh-Vivah-Pass.png`;
    link.click();
  };

  return (
    <div className="mx-auto mt-6 max-w-xl overflow-hidden rounded-3xl border border-marquee-gold/65 bg-cinema-cream text-left shadow-md">
      <div className="grid sm:grid-cols-12">
        <div className="sm:col-span-4 bg-midnight-reel p-6 text-cinema-cream flex flex-col justify-between">
          <span className="font-ticket text-[10px] font-bold uppercase tracking-widest text-marquee-gold">
            Shubh Vivah
          </span>
          <p className="my-4 font-script text-5xl text-marquee-gold">
            N &amp; A
          </p>
          <p className="font-ticket text-[10px] uppercase text-cinema-cream/85">
            {EXPRESS_INFO.dates}
          </p>
        </div>

        <div className="sm:col-span-8 p-6 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-poster-red">
              Wedding Celebration Pass
            </p>
            <h4 className="mt-1 font-poster text-2xl text-midnight-reel">
              {guestName}
            </h4>
            <p className="mt-1 text-xs font-semibold text-rail-mint">
              {attending === "yes"
                ? `${guests} ${guests === 1 ? "Guest" : "Guests"}${dietary ? ` · ${dietary}` : ""}`
                : "Warm Blessings Recorded"}
            </p>
            <p className="mt-2 text-xs text-reel-muted">
              {EXPRESS_INFO.venue}, {EXPRESS_INFO.city}
            </p>
          </div>

          <button
            type="button"
            onClick={handleDownloadTicket}
            className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-poster-red px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-cinema-cream shadow-sm transition hover:bg-poster-red-deep"
          >
            <Download className="h-3.5 w-3.5 text-marquee-gold" />
            Download Keepsake Pass
          </button>
        </div>
      </div>
    </div>
  );
}
