# Composes the film's music: bansuri over tanpura, santoor and soft tabla, in raag Bhoop (Sa Re Ga Pa Dha). Original, so free to use.
# Writes music/bansuri.wav, 35 s, 90 bpm. Accents follow the film: bells at 0, the name at 14.5 s, last note at 32 s.
import numpy as np
from pathlib import Path
from scipy.io import wavfile
from scipy.signal import butter, sosfilt, fftconvolve
SR, LEN, BEAT = 44100, 35.0, 60 / 90
N = int(SR * LEN); L = np.zeros(N + SR * 6); R = L.copy(); rng = np.random.default_rng(7)
SA = 293.66
SEMI = dict(S=0, R=2, G=4, P=7, D=9)
def hz(n): # "G", "S+" upper octave, "D-" lower
    return SA * 2 ** ((SEMI[n[0]] + 12 * (n.count('+') - n.count('-'))) / 12)
def put(x, t, gain, pan=0.0):
    i = int(t * SR); x = x[: max(0, len(L) - i)] * gain
    L[i:i + len(x)] += x * np.cos((pan + 1) * np.pi / 4); R[i:i + len(x)] += x * np.sin((pan + 1) * np.pi / 4)
def band(x, lo, hi): return sosfilt(butter(2, [lo, hi], 'band', fs=SR, output='sos'), x)
def phrase(notes): # one breath: pitch slides between notes (meend)
    total = sum(b for _, b in notes) * BEAT; n = int((total + 0.25) * SR); t = np.arange(n) / SR
    f = np.zeros(n); env = np.zeros(n); at = 0.0
    for name, beats in notes:
        a, b = int(at * SR), int((at + beats * BEAT) * SR); f[a:] = np.log2(hz(name)); at += beats * BEAT
        m = b - a; e = np.minimum(1, np.arange(m) / (0.05 * SR)) * 0.22 + 0.78; env[a:b] = e * (1 - 0.12 * np.arange(m) / m)
    k = np.hanning(int(0.07 * SR)); k /= k.sum(); pad = len(k); f = np.convolve(np.pad(f, pad, 'edge'), k, 'same')[pad:-pad]
    since = np.zeros(n); at = 0.0
    for _, beats in notes: a = int(at * SR); since[a:] = t[: n - a]; at += beats * BEAT
    vib = 0.011 * np.clip((since - 0.28) / 0.4, 0, 1) * np.sin(2 * np.pi * 5.1 * t)
    ph = 2 * np.pi * np.cumsum(2 ** (f + vib)) / SR
    tone = np.sin(ph) + 0.32 * np.sin(2 * ph + 0.4) + 0.13 * np.sin(3 * ph) + 0.04 * np.sin(4 * ph)
    env *= np.clip(t / 0.09, 0, 1) * np.clip((total + 0.2 - t) / 0.28, 0, 1); env = np.convolve(env, np.hanning(900) / np.hanning(900).sum(), 'same')
    breath = band(rng.normal(size=n), 900, 5200) * 0.1
    return (tone * (1 + 0.05 * np.sin(2 * np.pi * 5.1 * t)) + breath) * env
def pluck(f, dur, bright=1.0, decay=2.2):
    t = np.arange(int(dur * SR)) / SR; x = np.zeros(len(t))
    for h in range(1, 9):
        if f * h < 12000: x += bright ** h / h ** 1.15 * np.sin(2 * np.pi * f * h * (1 + 0.0002 * h * h) * t) * np.exp(-t * decay * (0.7 + 0.45 * h))
    return x * np.clip(t / 0.003, 0, 1)
def tanpura(f, dur=4.5): # slow bloom of the upper harmonics
    t = np.arange(int(dur * SR)) / SR; x = np.zeros(len(t))
    for h in range(1, 18): x += h ** -0.7 * np.sin(2 * np.pi * f * h * t + h) * np.exp(-t * (0.55 + 0.05 * h)) * (0.4 + 0.6 * np.clip(t * 14 / h, 0, 1))
    return x * np.clip(t / 0.02, 0, 1)
def bell(f, dur=4):
    t = np.arange(int(dur * SR)) / SR
    return sum(a * np.sin(2 * np.pi * f * r * t) * np.exp(-t * d) for r, a, d in [(1, 1, 1.1), (2.01, .6, 1.7), (2.74, .45, 2.3), (3.76, .3, 3.2), (5.4, .2, 5)]) * np.clip(t / 0.002, 0, 1)
def ge(dur=0.45): t = np.arange(int(dur * SR)) / SR; return np.sin(2 * np.pi * np.cumsum(78 + 26 * np.exp(-t * 14)) / SR) * np.exp(-t * 8) * np.clip(t / 0.003, 0, 1)
def na(dur=0.22): t = np.arange(int(dur * SR)) / SR; return (sum(np.sin(2 * np.pi * SA * 2 * r * t) * np.exp(-t * d) for r, d in [(1, 20), (1.5, 30), (2.02, 38)]) + 0.5 * band(rng.normal(size=len(t)), 1500, 6000) * np.exp(-t * 90)) * np.clip(t / 0.001, 0, 1)
for t in (0.15, 0.95, 14.5, 32.0): put(bell(1174.7), t, 0.085, -0.3); put(bell(1568), t + 0.06, 0.04, 0.35)
for i, t in enumerate(np.arange(0, 33, BEAT)): put(tanpura([hz('P--'), hz('S-'), hz('S-'), hz('S--')][i % 4]), t, 0.034 if t < 31 else 0.02, [-.4, .4, .3, -.2][i % 4])
B = lambda b: 1.33 + b * BEAT
tune = [(0, [('G', 1), ('P', 1), ('D', .5), ('P', 1.5)]), (4.5, [('G', .5), ('R', .5), ('G', 1), ('S', 1.5)]),
  (8.5, [('S', .5), ('R', .5), ('G', 1), ('P', 1.5)]), (12.5, [('D', .5), ('S+', 1), ('D', .5), ('P', 1.5)]), (16, [('G', .5), ('P', .5), ('D', 1), ('D', 1.2)]),
  (19.75, [('S+', 2), ('R+', .5), ('S+', .5), ('D', 1), ('P', 1)]), (25.25, [('D', .5), ('P', .5), ('G', 1), ('P', 1.5)]), (29.25, [('G', .5), ('R', .5), ('S', .5), ('R', .5), ('G', 1.5)]),
  (33.5, [('P', 1), ('D', .5), ('S+', 1.5)]), (37, [('D', .5), ('P', .5), ('G', .5), ('R', .5), ('G', 1.25)]), (41, [('G', .5), ('R', .5), ('S', 1), ('R', .5), ('S', 4)])]
for b, n in tune: put(phrase(n), B(b), 0.15, 0.05)
arp = [['S', 'G', 'P', 'S+', 'P', 'G'], ['D-', 'S', 'G', 'D', 'G', 'S'], ['P-', 'R', 'P', 'D', 'P', 'R'], ['S', 'G', 'P', 'D', 'P', 'G']]
for i in range(int((31.4 - 4) / (BEAT / 2))):
    t = 4 + i * BEAT / 2; bar = arp[(i // 8) % 4]; put(pluck(hz(bar[i % 6]) * (2 if t > 14.4 and i % 2 else 1), 1.6), t + rng.normal() * 0.004, 0.05 if i % 4 else 0.07, 0.45 * np.sin(i))
for i, b in enumerate(np.arange(0, 60, 0.5)): # keherwa, entering softly with the photographs
    t = 8 + b * BEAT
    if t > 31.4: break
    vol = 0.6 if t < 14.3 else 1
    if i % 8 in (0, 3, 6): put(ge(), t, 0.13 * vol)
    if i % 8 in (1, 2, 4, 7): put(na(), t, 0.035 * vol, 0.15)
ir_n = int(2.4 * SR); tt = np.arange(ir_n) / SR; out = []
for x in (L, R): ir = band(rng.normal(size=ir_n), 250, 6500) * np.exp(-tt * 2.9); ir /= np.sqrt((ir ** 2).sum()); out.append(x + 0.3 * fftconvolve(x, ir)[: len(x)])
y = np.stack(out, 1)[:N]; y = np.tanh(y / np.abs(y).max() * 1.5) * 0.54
assert abs(len(y) / SR - LEN) < 0.01 and np.isfinite(y).all()
dest = Path(__file__).parent.parent / 'music/bansuri.wav'; wavfile.write(dest, SR, (y * 32767).astype(np.int16)); print(dest)
