import { useState } from "react";
import { Feather } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";

export function Guestbook() {
  const [notes, setNotes] = useState(weddingConfig.guestbook.sampleNotes);
  const [author, setAuthor] = useState("");
  const [text, setText] = useState("");
  const [status, setStatus] = useState("idle"); // idle | saved | unconfigured

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!author.trim() || !text.trim()) return;

    if (weddingConfig.guestbook.endpointUrl) {
      try {
        const res = await fetch(weddingConfig.guestbook.endpointUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ author: author.trim(), text: text.trim() }),
        });
        if (!res.ok) throw new Error("Failed");
        setNotes((prev) => [
          { id: String(Date.now()), author: author.trim(), text: text.trim() },
          ...prev,
        ]);
        setAuthor("");
        setText("");
        setStatus("saved");
      } catch {
        setStatus("unconfigured");
      }
      return;
    }

    setStatus("unconfigured");
  };

  return (
    <section className="botanical-paper relative overflow-hidden py-24 text-garden-charcoal md:py-32">
      <div className="mx-auto max-w-5xl px-6 sm:px-10">
        <div className="text-center">
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-garden-olive">
            {weddingConfig.guestbook.overline}
          </p>
          <h2
            className="mt-2 font-headline font-normal text-garden-charcoal"
            style={{ fontSize: "clamp(2rem, 4.5vw, 3.2rem)" }}
          >
            {weddingConfig.guestbook.heading}
          </h2>
          <p className="mx-auto mt-2 max-w-lg font-sans text-sm text-garden-charcoal/75">
            {weddingConfig.guestbook.subtitle}
          </p>
        </div>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-12">
          {/* Handwritten Notes Display */}
          <div className="space-y-6 lg:col-span-7">
            {notes.map((n, idx) => (
              <div
                key={n.id}
                className={`border border-garden-dusty/45 bg-garden-ivory/95 p-6 shadow-sm ${
                  idx % 2 === 1 ? "md:ml-8" : "md:mr-8"
                }`}
              >
                <p className="font-serif text-xl italic leading-relaxed text-garden-charcoal">
                  “{n.text}”
                </p>
                <p className="mt-3 font-script text-2xl text-garden-olive">
                  — {n.author}
                </p>
              </div>
            ))}
          </div>

          {/* Note Entry Sheet */}
          <form
            onSubmit={handleSubmit}
            className="border border-garden-dusty/55 bg-garden-ivory p-6 shadow-md lg:col-span-5"
          >
            <div className="mb-4 flex items-center gap-2 font-serif text-xl text-garden-charcoal">
              <Feather className="h-4 w-4 text-garden-olive" />
              <span>Write a Note</span>
            </div>

            <div className="space-y-4">
              <input
                type="text"
                required
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Your name"
                className="min-h-[44px] w-full border border-garden-dusty/50 bg-white/80 px-4 py-2 font-sans text-sm text-garden-charcoal focus:border-garden-olive focus:outline-none"
              />
              <textarea
                rows={3}
                required
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Your blessing or memory..."
                className="w-full border border-garden-dusty/50 bg-white/80 px-4 py-2 font-sans text-sm text-garden-charcoal focus:border-garden-olive focus:outline-none"
              />
              <button
                type="submit"
                className="min-h-[44px] w-full rounded-full border border-garden-olive bg-garden-sage/40 px-5 py-2.5 font-sans text-xs font-medium uppercase tracking-[0.2em] text-garden-charcoal transition-colors hover:bg-garden-olive hover:text-garden-ivory"
              >
                Leave a Note
              </button>

              {status === "unconfigured" && (
                <p className="font-sans text-xs leading-relaxed text-garden-olive">
                  Guestbook storage is not configured yet. Add `guestbook.endpointUrl` in `src/data/weddingConfig.js` to save guest notes.
                </p>
              )}
              {status === "saved" && (
                <p className="font-sans text-xs text-garden-olive">
                  Your note has been saved. Thank you!
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
