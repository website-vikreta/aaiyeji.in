import { Spark } from "./Icons";

const words = [
  "12 June 2027",
  "Villa Cimbrone",
  "Ravello",
  "Amalfi Coast",
  "Kian & Zara",
  "Bring your appetite",
];

function MarqueeRun({ hidden = false }) {
  return (
    <span className="marquee__run" aria-hidden={hidden || undefined}>
      {words.map((word, index) => (
        <span className="marquee__item" key={`${word}-${index}`}>
          {word}
          <Spark className="marquee__spark" />
        </span>
      ))}
    </span>
  );
}

export default function Marquee() {
  return (
    <div className="marquee" aria-label="Save the date: 12 June 2027, Ravello, Amalfi Coast">
      <MarqueeRun />
      <MarqueeRun hidden />
    </div>
  );
}
