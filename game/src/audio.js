// audio.js — tiny WebAudio chimes, synthesized offline: a soft tick-tock
// heartbeat, a bell for each find, a dull thunk for a wrong guess, and
// a signature sound for the last three worlds — bubbles, anvil, ice bells.

let context = null;
let muted = false;
let tickParity = false;

function ensureContext() {
  if (!context) {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;
    context = new AudioCtor();
  }
  if (context.state === 'suspended') context.resume();
  return context;
}

function tone(frequency, startAt, duration, type, gain) {
  const ctx = ensureContext();
  if (!ctx || muted) return;
  const oscillator = ctx.createOscillator();
  const envelope = ctx.createGain();
  oscillator.type = type;
  oscillator.frequency.value = frequency;
  envelope.gain.setValueAtTime(0, startAt);
  envelope.gain.linearRampToValueAtTime(gain, startAt + 0.012);
  envelope.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);
  oscillator.connect(envelope).connect(ctx.destination);
  oscillator.start(startAt);
  oscillator.stop(startAt + duration + 0.05);
}

export function playFindChime(combo) {
  const ctx = ensureContext();
  if (!ctx) return;
  const base = 660 * Math.pow(1.059, Math.min(combo, 8));
  tone(base, ctx.currentTime, 0.34, 'sine', 0.16);
  tone(base * 1.5, ctx.currentTime + 0.07, 0.42, 'sine', 0.12);
  tone(base * 2, ctx.currentTime + 0.14, 0.5, 'triangle', 0.07);
  // A hot streak earns a rising arpeggio over the chime — the flame
  // in the header should be audible, not just visible.
  if (combo >= 3) {
    const steps = Math.min(combo, 7);
    for (let i = 0; i < steps; i++) {
      tone(base * Math.pow(1.335, i / 2), ctx.currentTime + 0.2 + i * 0.055, 0.3, 'triangle', 0.06);
    }
  }
}

/** A low, bubbling arpeggio for entering the Sunken Archive. */
export function playArchiveBubbles() {
  const ctx = ensureContext();
  if (!ctx) return;
  for (let i = 0; i < 6; i++) {
    tone(320 + i * 90, ctx.currentTime + i * 0.09, 0.22, 'sine', 0.07);
  }
}

/** An anvil clang and low fire-rumble for entering the Ember Forge. */
export function playForgeClang() {
  const ctx = ensureContext();
  if (!ctx) return;
  for (const [freq, delay, gain] of [[2093, 0, 0.09], [1568, 0.02, 0.07], [2637, 0.05, 0.05]]) {
    tone(freq, ctx.currentTime + delay, 0.7, 'triangle', gain);
  }
  tone(73, ctx.currentTime, 0.9, 'sine', 0.14);
  tone(98, ctx.currentTime + 0.12, 0.8, 'sine', 0.1);
}

/** Ice-bell chimes for entering the Frostbound Station. */
export function playFrostChime() {
  const ctx = ensureContext();
  if (!ctx) return;
  // High glassy bells over a soft low shimmer, like icicles in wind.
  for (const [freq, delay, gain] of [
    [1568, 0, 0.08], [2093, 0.11, 0.07], [2637, 0.23, 0.06], [3136, 0.37, 0.045],
  ]) {
    tone(freq, ctx.currentTime + delay, 0.85, 'sine', gain);
    tone(freq * 2.76, ctx.currentTime + delay, 0.3, 'sine', gain * 0.32);
  }
  tone(392, ctx.currentTime, 1.1, 'triangle', 0.05);
  tone(587, ctx.currentTime + 0.18, 0.9, 'triangle', 0.035);
}

export function playWrongThunk() {
  const ctx = ensureContext();
  if (!ctx) return;
  tone(140, ctx.currentTime, 0.22, 'triangle', 0.14);
  tone(96, ctx.currentTime + 0.05, 0.3, 'sine', 0.12);
}

export function playHintSparkle() {
  const ctx = ensureContext();
  if (!ctx) return;
  for (let i = 0; i < 4; i++) {
    tone(1180 + i * 240, ctx.currentTime + i * 0.06, 0.3, 'sine', 0.07);
  }
}

export function playSceneComplete() {
  const ctx = ensureContext();
  if (!ctx) return;
  [523, 659, 784, 1046].forEach((note, i) => {
    tone(note, ctx.currentTime + i * 0.13, 0.55, 'triangle', 0.13);
  });
}

export function playUrgentTick() {
  const ctx = ensureContext();
  if (!ctx) return;
  // Two alternating pitches, like a real escapement: tick, then tock.
  tickParity = !tickParity;
  tone(tickParity ? 1040 : 880, ctx.currentTime, 0.07, 'square', 0.035);
}

export function toggleMute() {
  muted = !muted;
  return muted;
}

export function isMuted() {
  return muted;
}
