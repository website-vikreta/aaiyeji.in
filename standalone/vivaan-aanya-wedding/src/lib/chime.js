let audioContext = null

function getContext() {
  if (typeof window === 'undefined') return null
  const AudioCtor = window.AudioContext || window.webkitAudioContext
  if (!AudioCtor) return null
  if (!audioContext) audioContext = new AudioCtor()
  return audioContext
}

export function primeChime() {
  try {
    const context = getContext()
    if (context && context.state === 'suspended') context.resume().catch(() => {})
  } catch {
    /* audio is a bonus, never a blocker */
  }
}

export function playChime() {
  try {
    const context = getContext()
    if (!context) return
    if (context.state === 'suspended') context.resume().catch(() => {})

    const start = context.currentTime + 0.02
    const notes = [
      { frequency: 523.25, delay: 0, length: 1.1, gain: 0.055 },
      { frequency: 659.25, delay: 0.13, length: 1.2, gain: 0.045 },
      { frequency: 783.99, delay: 0.28, length: 1.35, gain: 0.035 },
    ]

    notes.forEach(({ frequency, delay, length, gain }) => {
      const oscillator = context.createOscillator()
      const volume = context.createGain()
      oscillator.type = 'sine'
      oscillator.frequency.value = frequency
      volume.gain.setValueAtTime(0.0001, start + delay)
      volume.gain.exponentialRampToValueAtTime(gain, start + delay + 0.04)
      volume.gain.exponentialRampToValueAtTime(0.0001, start + delay + length)
      oscillator.connect(volume)
      volume.connect(context.destination)
      oscillator.start(start + delay)
      oscillator.stop(start + delay + length + 0.05)
    })
  } catch {
    /* silently ignore blocked or unavailable audio */
  }
}
