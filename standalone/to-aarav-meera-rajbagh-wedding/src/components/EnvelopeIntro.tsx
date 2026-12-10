import { useCallback, useEffect, useRef, useState } from 'react';
import { wedding } from '../config/wedding';
import { chime } from '../hooks/useAmbientAudio';

type Props = {
  guest: string;
  greeting?: string;
  visible: boolean;
  opened: boolean;
  onPrime: () => void;
  onOpen: () => void;
  reduced: boolean;
};

export default function EnvelopeIntro({ guest, greeting = 'Welcome', visible, opened, onPrime, onOpen, reduced }: Props) {
  const [stage, setStage] = useState<'sealed' | 'breaking' | 'open' | 'out' | 'doors' | 'done'>('sealed');
  const [progress, setProgress] = useState(0);
  const rafRef = useRef<number>(0);
  const startRef = useRef<number | null>(null);
  const doneRef = useRef(false);
  const timers = useRef<number[]>([]);

  const clearTimers = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  const later = (fn: () => void, ms: number) => { const t = window.setTimeout(fn, ms); timers.current.push(t); };

  useEffect(() => () => { cancelAnimationFrame(rafRef.current); clearTimers(); }, []);

  const finish = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    setProgress(1);
    setStage('breaking');
    try { navigator.vibrate?.([30, 40, 60]); } catch {}
    chime();
    const d = reduced ? 50 : 1;
    later(() => setStage('open'), 300 * d);
    later(() => setStage('out'), 850 * d);
    later(() => setStage('doors'), 1400 * d);
    later(() => { setStage('done'); onOpen(); }, 2600 * d);
  }, [onOpen, reduced]);

  const stopHold = useCallback(() => {
    if (startRef.current === null || doneRef.current) return;
    startRef.current = null;
    cancelAnimationFrame(rafRef.current);
    // ease back down
    setProgress((p) => (p > 0.98 ? 1 : 0));
  }, []);

  const tick = useCallback((now: number) => {
    if (startRef.current === null || doneRef.current) return;
    const elapsed = now - startRef.current;
    const p = Math.min(1, elapsed / 1100); // 1.1s hold
    setProgress(p);
    if (p >= 1) {
      finish();
      return;
    }
    rafRef.current = requestAnimationFrame(tick);
  }, [finish]);

  const startHold = useCallback((e: React.PointerEvent | React.KeyboardEvent) => {
    if (doneRef.current) return;
    e.preventDefault();
    onPrime(); // music starts only after this touch
    if (startRef.current !== null) return;
    startRef.current = performance.now();
    try { navigator.vibrate?.(15); } catch {}
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(tick);
  }, [onPrime, tick]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onPrime();
      finish();
    }
  };

  const circumference = 2 * Math.PI * 48;
  const dash = circumference * (1 - progress);
  const doorOpen = stage === 'doors' || stage === 'done';

  return (
    <>
      <section className={`envelope-scene ${opened ? 'opened' : ''}`} aria-label="Invitation opening" style={{ display: visible ? undefined : 'none' }}>
        <div className="envelope-bg-arch" aria-hidden="true" />
        <div className="envelope-mandala" aria-hidden="true" />
        <div className="envelope-inner">
          <p className="envelope-auspicious">{wedding.auspicious}</p>
          <p className="envelope-kicker">{wedding.copy.introSub}</p>
          <h1 className="envelope-title">
            {wedding.couple.groomShort}
            <span className="amp">&amp;</span>
            {wedding.couple.brideShort}
          </h1>
          <p className="envelope-from">
            {wedding.family.invitationLine}
            <span className="from-names">{wedding.family.invitationFrom}</span>
          </p>
          <div className="guest-pill" aria-label={`For ${guest}`}>
            <span className="for">{greeting}, specially for</span>
            {guest}
          </div>

          {stage === 'sealed' && (
            <p className="seal-instruction" aria-hidden="true">
              Press and hold the seal below to open ↓
            </p>
          )}

          <div className="env-wrap">
            <div className={`env ${stage === 'open' ? 'stage-open' : ''} ${stage === 'out' || stage === 'doors' || stage === 'done' ? 'stage-open stage-out' : ''}`}>
              <div
                className="env-body"
                role="button"
                tabIndex={stage === 'sealed' ? 0 : -1}
                aria-label="Open the invitation"
                onClick={() => {
                  if (stage === 'sealed') { onPrime(); finish(); }
                }}
                onKeyDown={(e) => {
                  if (stage === 'sealed' && (e.key === 'Enter' || e.key === ' ')) {
                    e.preventDefault();
                    onPrime();
                    finish();
                  }
                }}
              >
                <div className="env-liner" />
                <div className="env-letter" aria-hidden="true">
                  <div className="monogram">
                    {wedding.couple.groomShort.charAt(0)}
                    <span>&amp;</span>
                    {wedding.couple.brideShort.charAt(0)}
                  </div>
                  <div className="line" />
                  <div className="date">{wedding.displayDate}</div>
                  <div style={{ marginTop: 10, fontSize: 13, color: '#7A5A4A', letterSpacing: '0.12em', textTransform: 'uppercase' }}>{wedding.venue.city}</div>
                </div>
                <div className="env-pocket"><div className="env-pocket-bottom" /></div>
                <div className="env-flap">
                  <div className="env-flap-face" />
                  <div className="env-flap-face back" />
                </div>
              </div>

              <button
                className={`seal-btn ${stage !== 'sealed' ? 'broken' : ''}`}
                aria-label="Press and hold, or tap, to open the invitation"
                onPointerDown={startHold}
                onPointerUp={stopHold}
                onPointerLeave={stopHold}
                onPointerCancel={stopHold}
                onKeyDown={onKeyDown}
                onClick={() => {
                  if (stage === 'sealed') { onPrime(); finish(); }
                }}
                onContextMenu={(e) => e.preventDefault()}
              >
                <svg className="seal-progress" viewBox="0 0 100 100" aria-hidden="true">
                  <circle className="track" cx="50" cy="50" r="48" />
                  <circle className="bar" cx="50" cy="50" r="48" strokeDasharray={circumference} strokeDashoffset={dash} />
                </svg>
                <span className="seal-inner">
                  {wedding.couple.groomShort.charAt(0)}&amp;{wedding.couple.brideShort.charAt(0)}
                  <small>Open</small>
                </span>
              </button>
            </div>
          </div>

          <p className="hold-hint" aria-live="polite">
            {stage === 'sealed' ? (
              <><strong>Press and hold</strong> the royal seal to open</>
            ) : stage === 'done' ? (
              'Welcome to the celebration'
            ) : (
              'Opening your invitation...'
            )}
          </p>
          {stage === 'sealed' && (
            <button
              className="tap-open-link"
              onClick={() => { onPrime(); finish(); }}
            >
              Prefer a tap? Open invitation
            </button>
          )}
        </div>
      </section>

      {/* Palace doors */}
      <div className={`doors ${stage === 'doors' ? 'show' : ''} ${doorOpen ? 'open' : ''} ${stage === 'done' ? 'finished' : ''}`} aria-hidden="true">
        <div className="door door-left">
          <img src={wedding.images.palaceDoors} alt="" loading="eager" />
          <div className="door-arch" />
        </div>
        <div className="door door-right">
          <img src={wedding.images.palaceDoors} alt="" loading="eager" style={{ transform: 'scaleX(-1)' }} />
          <div className="door-arch" />
        </div>
        <div className="doors-glow" />
      </div>
    </>
  );
}
