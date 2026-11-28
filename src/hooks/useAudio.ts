import { useEffect, useRef, useCallback } from 'react';
import type { WorldId } from '../types';

export type SfxType = 'hover' | 'select' | 'coin' | 'unlock' | 'mission' | 'transition';

// Distinct retro arpeggio note sequences (Hz) for each mode
const MUSIC_PATTERNS: Record<'intro' | WorldId, { notes: number[]; tempoMs: number; wave: OscillatorType }> = {
  intro: {
    notes: [220, 277.18, 329.63, 440, 329.63, 277.18, 246.94, 329.63],
    tempoMs: 360,
    wave: 'triangle',
  },
  'software-tester': {
    // Crisp cyber synth pulse
    notes: [196, 233.08, 293.66, 392, 293.66, 261.63, 233.08, 196],
    tempoMs: 280,
    wave: 'sawtooth',
  },
  'laravel-developer': {
    // Upbeat 8-bit platformer kingdom arpeggio
    notes: [261.63, 329.63, 392, 523.25, 392, 440, 392, 329.63],
    tempoMs: 240,
    wave: 'square',
  },
  'data-scientist': {
    // Deep cosmic harmonic sequence
    notes: [174.61, 220, 261.63, 349.23, 329.63, 261.63, 220, 196],
    tempoMs: 420,
    wave: 'sine',
  },
};

export function useAudio(enabled: boolean, mode: 'intro' | WorldId) {
  const ctxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);
  const stepRef = useRef(0);

  const ensureContext = useCallback(() => {
    if (typeof window === 'undefined') return null;
    if (!ctxRef.current) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        ctxRef.current = new AudioCtx();
      }
    }
    if (ctxRef.current && ctxRef.current.state === 'suspended') {
      ctxRef.current.resume().catch(() => {});
    }
    return ctxRef.current;
  }, []);

  const playTone = useCallback(
    (freq: number, duration: number, type: OscillatorType = 'triangle', volume = 0.04, delay = 0) => {
      const ctx = ensureContext();
      if (!ctx) return;

      const start = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1800, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(volume, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(start);
      osc.stop(start + duration + 0.02);
    },
    [ensureContext]
  );

  // Background retro music loop — ONLY runs when user explicitly enables sound (never autoplays)
  useEffect(() => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }

    if (!enabled) {
      if (ctxRef.current && ctxRef.current.state === 'running') {
        ctxRef.current.suspend().catch(() => {});
      }
      return;
    }

    ensureContext();
    const pattern = MUSIC_PATTERNS[mode];
    stepRef.current = 0;

    timerRef.current = window.setInterval(() => {
      const freq = pattern.notes[stepRef.current % pattern.notes.length];
      stepRef.current += 1;
      playTone(freq, pattern.tempoMs / 1000 * 0.85, pattern.wave, 0.022);
    }, pattern.tempoMs);

    return () => {
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [enabled, mode, ensureContext, playTone]);

  const playSfx = useCallback(
    (sfx: SfxType) => {
      if (!enabled) return;
      switch (sfx) {
        case 'hover':
          playTone(620, 0.05, 'sine', 0.025);
          break;
        case 'select':
          playTone(523.25, 0.08, 'square', 0.035, 0);
          playTone(783.99, 0.14, 'square', 0.035, 0.06);
          break;
        case 'coin':
          playTone(987.77, 0.07, 'square', 0.04, 0);
          playTone(1318.51, 0.18, 'square', 0.04, 0.07);
          break;
        case 'unlock':
          playTone(440, 0.09, 'triangle', 0.045, 0);
          playTone(554.37, 0.09, 'triangle', 0.045, 0.08);
          playTone(659.25, 0.18, 'triangle', 0.05, 0.16);
          break;
        case 'mission':
          playTone(523.25, 0.1, 'triangle', 0.04, 0);
          playTone(659.25, 0.1, 'triangle', 0.04, 0.09);
          playTone(783.99, 0.1, 'triangle', 0.04, 0.18);
          playTone(1046.5, 0.25, 'triangle', 0.05, 0.27);
          break;
        case 'transition':
          playTone(260, 0.15, 'sawtooth', 0.03, 0);
          playTone(420, 0.2, 'triangle', 0.03, 0.08);
          break;
      }
    },
    [enabled, playTone]
  );

  return { playSfx };
}
