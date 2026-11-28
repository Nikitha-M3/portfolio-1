import { useCallback, useRef } from 'react';
import type { WorldId } from '../types';

export type SfxType = 'hover' | 'select' | 'coin' | 'unlock' | 'mission' | 'transition';

export function useAudio(enabled: boolean, _mode: 'intro' | WorldId) {
  const ctxRef = useRef<AudioContext | null>(null);

  const ensureContext = useCallback(() => {
    if (typeof window === 'undefined') return null;
    if (!ctxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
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
    (freq: number, duration: number, volume = 0.025, delay = 0) => {
      const ctx = ensureContext();
      if (!ctx) return;

      const start = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(volume, start + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(start);
      osc.stop(start + duration + 0.02);
    },
    [ensureContext]
  );

  const playSfx = useCallback(
    (sfx: SfxType) => {
      if (!enabled) return;
      switch (sfx) {
        case 'hover':
          playTone(540, 0.035, 0.012);
          break;
        case 'select':
        case 'transition':
          playTone(587.33, 0.06, 0.02, 0);
          playTone(880, 0.08, 0.018, 0.04);
          break;
        case 'coin':
        case 'unlock':
        case 'mission':
          playTone(659.25, 0.07, 0.02, 0);
          playTone(987.77, 0.12, 0.022, 0.05);
          break;
      }
    },
    [enabled, playTone]
  );

  return { playSfx };
}
