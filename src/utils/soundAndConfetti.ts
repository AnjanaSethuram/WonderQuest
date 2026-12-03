let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playTone(
  frequency: number,
  durationMs: number,
  type: OscillatorType = 'sine',
  volume = 0.08,
  delayMs = 0
) {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const startTime = ctx.currentTime + delayMs / 1000;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, startTime);
    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + durationMs / 1000);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + durationMs / 1000 + 0.02);
  } catch {
    // Ignore audio errors on restricted devices
  }
}

export function playSoundEffect(
  kind: 'success' | 'error' | 'click' | 'fanfare',
  enabled: boolean
) {
  if (!enabled) return;
  if (kind === 'click') {
    playTone(540, 70, 'triangle', 0.05);
  } else if (kind === 'success') {
    playTone(523.25, 110, 'triangle', 0.08, 0);
    playTone(659.25, 140, 'triangle', 0.08, 80);
  } else if (kind === 'error') {
    playTone(260, 140, 'sine', 0.06, 0);
    playTone(210, 180, 'sine', 0.06, 100);
  } else if (kind === 'fanfare') {
    playTone(523.25, 130, 'triangle', 0.09, 0);
    playTone(659.25, 130, 'triangle', 0.09, 100);
    playTone(783.99, 150, 'triangle', 0.09, 200);
    playTone(1046.5, 280, 'triangle', 0.1, 320);
  }
}
