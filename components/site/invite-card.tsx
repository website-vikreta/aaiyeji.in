import type { Invite } from "@/lib/invites";
import { Motif } from "./motif";

export type Screen = "cover" | "schedule" | "rsvp";

/**
 * A coded invitation "phone screen". Sizes use container units (cqw),
 * so the card scales cleanly at any width without screenshots.
 */
/** `bare` drops the rounded card edge and shadow, for use as a full-bleed phone screen. */
export function InviteCard({ invite, screen = "cover", bare = false, className = "" }: { invite: Invite; screen?: Screen; bare?: boolean; className?: string }) {
  const { bg, fg, accent } = invite;
  return (
    <div
      aria-hidden="true"
      className={`@container relative aspect-[3/4.3] w-full select-none overflow-hidden ${bare ? "" : "rounded-[8%/5.6%] shadow-[0_10px_30px_-12px_rgb(28_23_20/0.45)]"} ${className}`}
      style={{ background: bg, color: fg }}
    >
      <div className="absolute inset-[4cqw] rounded-[4cqw] border" style={{ borderColor: `${accent}66` }} />
      {screen === "cover" && <Cover invite={invite} />}
      {screen === "schedule" && <Schedule invite={invite} />}
      {screen === "rsvp" && <Rsvp invite={invite} />}
    </div>
  );
}

function Cover({ invite }: { invite: Invite }) {
  return (
    <div className="relative flex h-full flex-col items-center px-[10cqw] pt-[13cqw] text-center">
      <Motif name={invite.motif} className="w-[24cqw]" />
      <p className="mt-[4cqw] text-[4cqw] uppercase leading-snug tracking-[0.22em]" style={{ color: invite.fg }}>
        {invite.occasion}
      </p>
      <p className="mt-[3cqw] font-serif text-[12.5cqw] italic leading-[1]">
        {invite.lines[0]}
        <br />
        <span className="text-[10cqw]">{invite.lines[1]}</span>
      </p>
      {invite.deva && <p className="mt-[3cqw] font-deva text-[5.5cqw] opacity-85">{invite.deva}</p>}
      <span className="mt-[5cqw] h-px w-[18cqw]" style={{ background: invite.accent }} />
      <p className="mt-[4cqw] text-[4.4cqw] font-semibold tracking-[0.24em]">{invite.date}</p>
      <p className="mt-[1.5cqw] text-[4.2cqw] opacity-90">{invite.venue}</p>
      <span className="absolute bottom-[10cqw] rounded-full border px-[6cqw] py-[2.2cqw] text-[4cqw] font-semibold" style={{ borderColor: invite.accent }}>
        Open invitation
      </span>
    </div>
  );
}

function Schedule({ invite }: { invite: Invite }) {
  return (
    <div className="relative flex h-full flex-col px-[10cqw] pt-[13cqw]">
      <p className="text-center text-[4cqw] uppercase tracking-[0.24em]" style={{ color: invite.accent }}>
        The celebrations
      </p>
      <p className="mt-[2cqw] text-center font-serif text-[8cqw] italic leading-tight">
        {invite.lines[0]} {invite.lines[1]}
      </p>
      <ul className="mt-[7cqw] space-y-[3.5cqw]">
        {invite.events.map(([name, when]) => (
          <li key={name} className="flex items-center justify-between rounded-[3cqw] border px-[4.5cqw] py-[3.6cqw]" style={{ borderColor: `${invite.accent}80` }}>
            <span className="text-[5cqw] font-semibold">{name}</span>
            <span className="text-[4cqw] tracking-wide opacity-75">{when}</span>
          </li>
        ))}
      </ul>
      <div className="mt-auto mb-[11cqw] flex items-center gap-[3cqw] rounded-[3cqw] px-[4.5cqw] py-[3.6cqw]" style={{ background: `${invite.accent}26` }}>
        <svg viewBox="0 0 24 24" className="w-[6cqw] shrink-0" fill="currentColor"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" /></svg>
        <span className="text-[4.2cqw] font-semibold">{invite.venue}</span>
      </div>
    </div>
  );
}

function Rsvp({ invite }: { invite: Invite }) {
  return (
    <div className="relative flex h-full flex-col items-center px-[10cqw] pt-[15cqw] text-center">
      <p className="font-serif text-[10cqw] italic leading-tight">Will you join us?</p>
      <p className="mt-[2cqw] text-[4.2cqw] opacity-70">Kindly reply by 1 week before</p>
      <div className="mt-[8cqw] grid w-full grid-cols-2 gap-[3cqw] text-[4.4cqw] font-semibold">
        <span className="rounded-full py-[3cqw]" style={{ background: invite.accent, color: invite.bg }}>Joyfully yes</span>
        <span className="rounded-full border py-[3cqw]" style={{ borderColor: `${invite.accent}80` }}>Sadly no</span>
      </div>
      <p className="mt-[8cqw] text-[4cqw] uppercase tracking-[0.2em] opacity-70">Guests</p>
      <div className="mt-[2cqw] flex items-center gap-[6cqw] font-serif text-[11cqw]">
        <span className="opacity-50">−</span>4<span className="opacity-50">+</span>
      </div>
      <span className="absolute bottom-[10cqw] w-[80%] rounded-[3cqw] py-[3.4cqw] text-[4.4cqw] font-bold" style={{ background: invite.fg, color: invite.bg }}>
        Send RSVP
      </span>
    </div>
  );
}
