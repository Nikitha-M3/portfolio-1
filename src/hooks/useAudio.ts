import { useCallback, useEffect, useRef } from 'react';
import type { WorldId } from '../types';

export type SfxType = 'hover' | 'select' | 'coin' | 'unlock' | 'mission' | 'transition';
export type AudioMode = 'intro' | WorldId;

interface BgmTrack {
  bpm: number;
  leadWave: OscillatorType;
  bassWave: OscillatorType;
  leadVol: number;
  bassVol: number;
  arpVol: number;
  /** 16-step MIDI note numbers (0 = rest) */
  lead: readonly number[];
  /** 16-step MIDI note numbers (0 = rest) */
  bass: readonly number[];
  /** 16-step MIDI note numbers (0 = rest) */
  arp: readonly number[];
  /** 16-step soft hi-hat triggers */
  hat: readonly number[];
}

// MIDI to Hz
function midiToHz(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

const BGM_TRACKS: Record<AudioMode, BgmTrack> = {
  // Stage Select: Warm arcade synthwave in C minor / Eb major (104 BPM)
  intro: {
    bpm: 104,
    leadWave: 'triangle',
    bassWave: 'triangle',
    leadVol: 0.045,
    bassVol: 0.055,
    arpVol: 0.024,
    lead: [72, 0, 75, 0, 79, 0, 75, 74, 72, 0, 70, 0, 74, 0, 75, 0],
    bass: [36, 0, 36, 0, 43, 0, 43, 0, 41, 0, 41, 0, 43, 0, 39, 0],
    arp: [60, 63, 67, 72, 60, 63, 67, 72, 58, 62, 65, 70, 55, 58, 62, 67],
    hat: [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, 0],
  },
  // QA World: Tactical cyberpunk pulse in D minor (118 BPM)
  'software-tester': {
    bpm: 118,
    leadWave: 'square',
    bassWave: 'sawtooth',
    leadVol: 0.022,
    bassVol: 0.036,
    arpVol: 0.02,
    lead: [62, 0, 65, 69, 0, 67, 65, 0, 64, 0, 67, 72, 0, 69, 67, 65],
    bass: [38, 38, 0, 38, 41, 41, 0, 41, 43, 43, 0, 43, 45, 0, 43, 41],
    arp: [62, 65, 69, 74, 62, 65, 69, 74, 60, 64, 67, 72, 65, 69, 72, 77],
    hat: [1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 1],
  },
  // Laravel World: Upbeat chiptune adventure in G major (124 BPM)
  'laravel-developer': {
    bpm: 124,
    leadWave: 'square',
    bassWave: 'triangle',
    leadVol: 0.024,
    bassVol: 0.052,
    arpVol: 0.022,
    lead: [67, 0, 71, 74, 79, 0, 74, 0, 76, 74, 71, 69, 67, 0, 71, 0],
    bass: [43, 0, 55, 0, 43, 0, 55, 0, 40, 0, 52, 0, 45, 0, 50, 0],
    arp: [67, 71, 74, 79, 67, 71, 74, 79, 64, 67, 71, 76, 62, 66, 69, 74],
    hat: [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, 0],
  },
  // Data Universe: Cosmic ambient synth in A minor / F major (94 BPM)
  'data-scientist': {
    bpm: 94,
    leadWave: 'sine',
    bassWave: 'sine',
    leadVol: 0.052,
    bassVol: 0.065,
    arpVol: 0.028,
    lead: [69, 0, 0, 72, 76, 0, 79, 0, 77, 0, 76, 0, 72, 0, 71, 0],
    bass: [45, 0, 0, 0, 41, 0, 0, 0, 48, 0, 0, 0, 43, 0, 0, 0],
    arp: [69, 72, 76, 81, 65, 69, 72, 77, 60, 64, 67, 72, 67, 71, 74, 79],
    hat: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
  },
};

export function useAudio(soundEnabled: boolean, bgmEnabled: boolean, mode: AudioMode) {
  const ctxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const sfxGainRef = useRef<GainNode | null>(null);
  const bgmGainRef = useRef<GainNode | null>(null);
  const noiseBufferRef = useRef<AudioBuffer | null>(null);

  const schedulerTimerRef = useRef<number | null>(null);
  const nextStepTimeRef = useRef<number>(0);
  const stepIndexRef = useRef<number>(0);
  const modeRef = useRef<AudioMode>(mode);
  const activeBgmRef = useRef<boolean>(false);

  modeRef.current = mode;

  const ensureContext = useCallback((): AudioContext | null => {
    if (typeof window === 'undefined') return null;

    if (!ctxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;

      const ctx = new AudioCtx();
      const master = ctx.createGain();
      const sfxGain = ctx.createGain();
      const bgmGain = ctx.createGain();
      const bgmFilter = ctx.createBiquadFilter();

      master.gain.value = 1;
      sfxGain.gain.value = 1;
      bgmGain.gain.value = 0.0001;

      bgmFilter.type = 'lowpass';
      bgmFilter.frequency.value = 2600;
      bgmFilter.Q.value = 0.7;

      sfxGain.connect(master);
      bgmGain.connect(bgmFilter);
      bgmFilter.connect(master);
      master.connect(ctx.destination);

      // Prebuild 0.25s white noise buffer for hi-hats & warp whoosh
      const sampleRate = ctx.sampleRate;
      const length = Math.floor(sampleRate * 0.25);
      const buffer = ctx.createBuffer(1, length, sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      ctxRef.current = ctx;
      masterGainRef.current = master;
      sfxGainRef.current = sfxGain;
      bgmGainRef.current = bgmGain;
      noiseBufferRef.current = buffer;
    }

    if (ctxRef.current.state === 'suspended') {
      ctxRef.current.resume().catch(() => {});
    }

    return ctxRef.current;
  }, []);

  const scheduleBgmStep = useCallback((ctx: AudioContext, stepTime: number, step: number) => {
    const bgmGain = bgmGainRef.current;
    if (!bgmGain) return;

    const track = BGM_TRACKS[modeRef.current];
    const stepDuration = 60 / track.bpm / 4; // 16th note

    const playVoice = (
      midi: number,
      wave: OscillatorType,
      vol: number,
      dur: number,
      attack = 0.008
    ) => {
      if (!midi) return;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();

      osc.type = wave;
      osc.frequency.setValueAtTime(midiToHz(midi), stepTime);

      g.gain.setValueAtTime(0.0001, stepTime);
      g.gain.linearRampToValueAtTime(vol, stepTime + attack);
      g.gain.exponentialRampToValueAtTime(0.0001, stepTime + dur);

      osc.connect(g);
      g.connect(bgmGain);

      osc.start(stepTime);
      osc.stop(stepTime + dur + 0.02);
    };

    const s = step % 16;
    playVoice(track.lead[s], track.leadWave, track.leadVol, stepDuration * 1.65, 0.01);
    playVoice(track.bass[s], track.bassWave, track.bassVol, stepDuration * 1.35, 0.006);
    playVoice(track.arp[s], 'triangle', track.arpVol, stepDuration * 0.85, 0.005);

    if (track.hat[s] && noiseBufferRef.current) {
      const noise = ctx.createBufferSource();
      noise.buffer = noiseBufferRef.current;

      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 6500;

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, stepTime);
      g.gain.linearRampToValueAtTime(0.012, stepTime + 0.003);
      g.gain.exponentialRampToValueAtTime(0.0001, stepTime + 0.04);

      noise.connect(hp);
      hp.connect(g);
      g.connect(bgmGain);

      noise.start(stepTime);
      noise.stop(stepTime + 0.05);
    }
  }, []);

  const stopScheduler = useCallback(() => {
    if (schedulerTimerRef.current !== null) {
      window.clearInterval(schedulerTimerRef.current);
      schedulerTimerRef.current = null;
    }
    activeBgmRef.current = false;
    const ctx = ctxRef.current;
    const bgmGain = bgmGainRef.current;
    if (ctx && bgmGain) {
      const now = ctx.currentTime;
      bgmGain.gain.cancelScheduledValues(now);
      bgmGain.gain.setTargetAtTime(0.0001, now, 0.06);
    }
  }, []);

  const startScheduler = useCallback(() => {
    const ctx = ensureContext();
    const bgmGain = bgmGainRef.current;
    if (!ctx || !bgmGain || ctx.state !== 'running') return;

    const now = ctx.currentTime;
    bgmGain.gain.cancelScheduledValues(now);
    bgmGain.gain.setTargetAtTime(0.85, now, 0.25);

    if (schedulerTimerRef.current !== null) return;

    activeBgmRef.current = true;
    nextStepTimeRef.current = now + 0.05;

    schedulerTimerRef.current = window.setInterval(() => {
      const currentCtx = ctxRef.current;
      if (!currentCtx || currentCtx.state !== 'running') return;

      const lookAhead = 0.14;
      while (nextStepTimeRef.current < currentCtx.currentTime + lookAhead) {
        scheduleBgmStep(currentCtx, nextStepTimeRef.current, stepIndexRef.current);
        const track = BGM_TRACKS[modeRef.current];
        const stepDuration = 60 / track.bpm / 4;
        nextStepTimeRef.current += stepDuration;
        stepIndexRef.current = (stepIndexRef.current + 1) % 16;
      }
    }, 45);
  }, [ensureContext, scheduleBgmStep]);

  // Call synchronously inside user click/key handlers to unlock browser AudioContext
  const unlockAudio = useCallback(() => {
    const ctx = ensureContext();
    if (!ctx) return;
    if (soundEnabled && bgmEnabled) {
      if (ctx.state === 'running') {
        startScheduler();
      } else {
        ctx
          .resume()
          .then(() => {
            if (soundEnabled && bgmEnabled) startScheduler();
          })
          .catch(() => {});
      }
    }
  }, [ensureContext, soundEnabled, bgmEnabled, startScheduler]);

  // Sync BGM playback with soundEnabled / bgmEnabled / tab visibility
  useEffect(() => {
    const shouldPlay = soundEnabled && bgmEnabled && !document.hidden;

    if (!shouldPlay) {
      stopScheduler();
      return;
    }

    const ctx = ctxRef.current;
    if (ctx && ctx.state === 'running') {
      startScheduler();
    }

    const onFirstGesture = () => {
      unlockAudio();
    };

    const onVisibility = () => {
      if (document.hidden) {
        stopScheduler();
      } else if (soundEnabled && bgmEnabled) {
        unlockAudio();
      }
    };

    window.addEventListener('pointerdown', onFirstGesture, { passive: true });
    window.addEventListener('keydown', onFirstGesture, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      window.removeEventListener('pointerdown', onFirstGesture);
      window.removeEventListener('keydown', onFirstGesture);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [soundEnabled, bgmEnabled, startScheduler, stopScheduler, unlockAudio]);

  // Reset step phrase on world switch for a clean musical downbeat
  useEffect(() => {
    stepIndexRef.current = 0;
  }, [mode]);

  // Cleanup AudioContext on unmount
  useEffect(() => {
    return () => {
      if (schedulerTimerRef.current !== null) {
        window.clearInterval(schedulerTimerRef.current);
      }
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
        ctxRef.current = null;
      }
    };
  }, []);

  const playTone = useCallback(
    (
      freq: number,
      duration: number,
      volume = 0.04,
      delay = 0,
      wave: OscillatorType = 'triangle',
      endFreq?: number
    ) => {
      const ctx = ensureContext();
      const sfxGain = sfxGainRef.current;
      if (!ctx || !sfxGain) return;

      const start = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = wave;
      osc.frequency.setValueAtTime(freq, start);
      if (endFreq) {
        osc.frequency.exponentialRampToValueAtTime(endFreq, start + duration);
      }

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(volume, start + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

      osc.connect(gain);
      gain.connect(sfxGain);

      osc.start(start);
      osc.stop(start + duration + 0.02);
    },
    [ensureContext]
  );

  const playSfx = useCallback(
    (sfx: SfxType) => {
      if (!soundEnabled) return;
      switch (sfx) {
        case 'hover':
          playTone(720, 0.032, 0.018, 0, 'triangle', 960);
          break;
        case 'select':
          playTone(587.33, 0.055, 0.032, 0, 'square');
          playTone(880, 0.09, 0.035, 0.04, 'triangle');
          break;
        case 'coin':
          playTone(987.77, 0.065, 0.035, 0, 'square');
          playTone(1318.51, 0.16, 0.04, 0.055, 'triangle');
          break;
        case 'unlock':
          playTone(523.25, 0.08, 0.032, 0, 'square');
          playTone(659.25, 0.08, 0.032, 0.065, 'square');
          playTone(783.99, 0.08, 0.035, 0.13, 'square');
          playTone(1046.5, 0.24, 0.045, 0.195, 'triangle');
          break;
        case 'mission':
          playTone(587.33, 0.075, 0.03, 0, 'triangle');
          playTone(739.99, 0.075, 0.032, 0.06, 'triangle');
          playTone(880, 0.08, 0.035, 0.12, 'triangle');
          playTone(1174.66, 0.22, 0.04, 0.18, 'sine');
          break;
        case 'transition': {
          playTone(220, 0.22, 0.04, 0, 'sawtooth', 660);
          playTone(440, 0.24, 0.035, 0.05, 'triangle', 880);
          const ctx = ensureContext();
          const sfxGain = sfxGainRef.current;
          if (ctx && sfxGain && noiseBufferRef.current) {
            const now = ctx.currentTime;
            const noise = ctx.createBufferSource();
            noise.buffer = noiseBufferRef.current;

            const bp = ctx.createBiquadFilter();
            bp.type = 'bandpass';
            bp.frequency.setValueAtTime(400, now);
            bp.frequency.exponentialRampToValueAtTime(2800, now + 0.22);

            const g = ctx.createGain();
            g.gain.setValueAtTime(0.0001, now);
            g.gain.linearRampToValueAtTime(0.035, now + 0.04);
            g.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);

            noise.connect(bp);
            bp.connect(g);
            g.connect(sfxGain);

            noise.start(now);
            noise.stop(now + 0.25);
          }
          break;
        }
      }
    },
    [soundEnabled, playTone, ensureContext]
  );

  return { playSfx, unlockAudio };
}
