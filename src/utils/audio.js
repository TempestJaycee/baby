/**
 * Romantic Music Controller
 * Attempts to play the configured audio file in `public/music/`.
 * If the file is missing or cannot play, smoothly falls back to a gentle
 * Web Audio API music-box lullaby so the gift never breaks or errors.
 */

const MELODY_FREQS = [
  523.25, 659.25, 783.99, 659.25, // C5 E5 G5 E5
  587.33, 698.46, 880.0, 698.46,  // D5 F5 A5 F5
  523.25, 659.25, 783.99, 1046.5, // C5 E5 G5 C6
  987.77, 783.99, 659.25, 587.33, // B5 G5 E5 D5
];

export function createMusicController({ src, volume = 0.45, onStateChange }) {
  let audio = null;
  let audioCtx = null;
  let chimeTimer = null;
  let noteIdx = 0;
  let isPlaying = false;
  let usingFallback = false;

  const notify = () => {
    onStateChange?.({ isPlaying, usingFallback });
  };

  const playChimeNote = () => {
    if (!isPlaying || !audioCtx) return;
    try {
      const now = audioCtx.currentTime;
      const freq = MELODY_FREQS[noteIdx % MELODY_FREQS.length];
      noteIdx += 1;

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      const peak = Math.min(0.08, Math.max(0.02, volume * 0.12));
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(peak, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.35);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 1.4);
    } catch {
      // Ignore Web Audio scheduling errors on locked devices
    }
  };

  const startChimeFallback = () => {
    usingFallback = true;
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) {
        notify();
        return;
      }
      if (!audioCtx) {
        audioCtx = new AudioContextClass();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }
      if (chimeTimer) {
        clearInterval(chimeTimer);
      }
      playChimeNote();
      chimeTimer = setInterval(playChimeNote, 720);
      notify();
    } catch {
      notify();
    }
  };

  const stopChimeFallback = () => {
    if (chimeTimer) {
      clearInterval(chimeTimer);
      chimeTimer = null;
    }
  };

  const ensureAudio = () => {
    if (audio || !src) return;
    audio = new Audio(src);
    audio.loop = true;
    audio.volume = volume;
    audio.preload = 'none';
    audio.addEventListener('error', () => {
      if (isPlaying) {
        startChimeFallback();
      } else {
        usingFallback = true;
        notify();
      }
    });
  };

  const play = async () => {
    if (isPlaying) return;
    isPlaying = true;
    notify();

    if (usingFallback || !src) {
      startChimeFallback();
      return;
    }

    ensureAudio();
    if (!audio) {
      startChimeFallback();
      return;
    }

    try {
      await audio.play();
      usingFallback = false;
      notify();
    } catch {
      // File missing or blocked — activate soft music-box fallback
      startChimeFallback();
    }
  };

  const pause = () => {
    isPlaying = false;
    stopChimeFallback();
    if (audio) {
      try {
        audio.pause();
      } catch {
        // Ignore pause errors
      }
    }
    notify();
  };

  const toggle = () => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  };

  const destroy = () => {
    pause();
    if (audioCtx && audioCtx.state !== 'closed') {
      audioCtx.close().catch(() => {});
    }
  };

  return { play, pause, toggle, destroy };
}
