/**
 * 8-Bit Web Audio API Sound Synthesizer
 * Generates clear, audible, balanced chiptune retro sound effects with a master dynamics limiter.
 */

import { bgmManager } from './bgmManager';
import boilingAudioUrl from '../boiling.mp3';
import alarmAudioUrl from '../alarm.mp3';
import failTrumpetAudioUrl from '../fail_trumpet.mp3';
import failCrowdAudioUrl from '../fail_crowd.mp3';
import tabWaterAudioUrl from '../tabwater.mp3';
import explosionAudioUrl from '../explosion.mp3';
import wetStoveAudioUrl from '../wet_stove.mp3';

class SoundEffectManager {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private isMuted: boolean = false;
  private waterAudio: HTMLAudioElement | null = null;

  constructor() {
    // Check localStorage preference
    const saved = localStorage.getItem('robot_chef_sound_muted');
    if (saved !== null) {
      this.isMuted = saved === 'true';
    }

    // Auto-warmup AudioContext on first user interaction anywhere
    if (typeof window !== 'undefined') {
      const warmup = () => {
        this.initContext();
        window.removeEventListener('pointerdown', warmup);
        window.removeEventListener('keydown', warmup);
        window.removeEventListener('touchstart', warmup);
      };
      window.addEventListener('pointerdown', warmup, { once: true });
      window.addEventListener('keydown', warmup, { once: true });
      window.addEventListener('touchstart', warmup, { once: true });
    }
  }

  public initContext() {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();

      // Master Dynamics Compressor to prevent volume spikes and clipping
      this.compressor = this.ctx.createDynamicsCompressor();
      this.compressor.threshold.setValueAtTime(-18, this.ctx.currentTime);
      this.compressor.knee.setValueAtTime(24, this.ctx.currentTime);
      this.compressor.ratio.setValueAtTime(8, this.ctx.currentTime);
      this.compressor.attack.setValueAtTime(0.003, this.ctx.currentTime);
      this.compressor.release.setValueAtTime(0.25, this.ctx.currentTime);

      // Master Gain for pleasant, clear, consistent 8-bit retro volume
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.7, this.ctx.currentTime);

      this.compressor.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    localStorage.setItem('robot_chef_sound_muted', String(this.isMuted));
    bgmManager.setMuted(this.isMuted);
    if (this.isMuted) {
      this.stopWater();
    } else {
      this.play('click');
    }
    return this.isMuted;
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  private playAudioFile(url: string, volume: number = 0.75) {
    if (this.isMuted) return;
    try {
      const audio = new Audio(url);
      audio.volume = this.isMuted ? 0 : volume;
      audio.play().catch(() => {});
    } catch {
      // AudioContext policy handled gracefully
    }
  }

  private waterStopTimer: ReturnType<typeof setTimeout> | null = null;

  public playWater(durationMs: number = 2000) {
    this.stopWater();
    if (this.isMuted) return;
    try {
      this.waterAudio = new Audio(tabWaterAudioUrl);
      this.waterAudio.volume = this.isMuted ? 0 : 0.68; // 80% volume of current (0.85 * 0.8)
      this.waterAudio.play().catch(() => {});

      // Automatically end sound exactly when water stream animation finishes (2000ms)
      this.waterStopTimer = setTimeout(() => {
        this.stopWater();
      }, durationMs);
    } catch {
      // AudioContext policy handled gracefully
    }
  }

  public stopWater() {
    if (this.waterStopTimer) {
      clearTimeout(this.waterStopTimer);
      this.waterStopTimer = null;
    }
    if (this.waterAudio) {
      this.waterAudio.pause();
      this.waterAudio.currentTime = 0;
      this.waterAudio = null;
    }
  }

  public play(type: string) {
    if (this.isMuted) return;

    // MP3-based dedicated sound effects
    if (type === 'water' || type === 'splash') {
      this.playWater();
      return;
    }

    if (type === 'explosion') {
      this.playAudioFile(explosionAudioUrl, 0.85);
      return;
    }

    if (type === 'boil') {
      this.playAudioFile(boilingAudioUrl, 0.8);
      return;
    }

    if (type === 'alarm') {
      this.playAudioFile(alarmAudioUrl, 0.85);
      return;
    }

    if (type === 'wet_stove') {
      this.playAudioFile(wetStoveAudioUrl, 0.85);
      return;
    }

    if (type === 'fail_result') {
      // Play fail trumpet and fail crowd simultaneously at 90% volume of previous level (0.72 * 0.9 = 0.65)
      this.playAudioFile(failTrumpetAudioUrl, 0.65);
      this.playAudioFile(failCrowdAudioUrl, 0.65);
      return;
    }

    try {
      this.initContext();
      if (!this.ctx || !this.compressor) return;

      const now = this.ctx.currentTime;
      const destination = this.compressor;

      switch (type) {
        case 'start': {
          // Energetic 8-bit game start chime (C5 -> G5 -> C6)
          const notes = [
            { f: 523.25, d: 0.08 },
            { f: 659.25, d: 0.08 },
            { f: 1046.5, d: 0.18 },
          ];
          let time = now;
          notes.forEach((n) => {
            if (!this.ctx) return;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'square';
            osc.frequency.setValueAtTime(n.f, time);
            gain.gain.setValueAtTime(0.25, time);
            gain.gain.exponentialRampToValueAtTime(0.01, time + n.d);
            osc.connect(gain);
            gain.connect(destination);
            osc.start(time);
            osc.stop(time + n.d);
            time += n.d;
          });
          break;
        }

        case 'click': {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'square';
          osc.frequency.setValueAtTime(480, now);
          osc.frequency.exponentialRampToValueAtTime(800, now + 0.06);
          gain.gain.setValueAtTime(0.24, now);
          gain.gain.exponentialRampToValueAtTime(0.01, now + 0.06);
          osc.connect(gain);
          gain.connect(destination);
          osc.start(now);
          osc.stop(now + 0.06);
          break;
        }

        case 'place': {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(300, now);
          osc.frequency.exponentialRampToValueAtTime(520, now + 0.09);
          gain.gain.setValueAtTime(0.26, now);
          gain.gain.exponentialRampToValueAtTime(0.01, now + 0.09);
          osc.connect(gain);
          gain.connect(destination);
          osc.start(now);
          osc.stop(now + 0.09);
          break;
        }

        case 'pot': {
          // Metallic clink
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(340, now);
          osc.frequency.exponentialRampToValueAtTime(180, now + 0.12);
          gain.gain.setValueAtTime(0.28, now);
          gain.gain.exponentialRampToValueAtTime(0.01, now + 0.12);
          osc.connect(gain);
          gain.connect(destination);
          osc.start(now);
          osc.stop(now + 0.12);
          break;
        }

        case 'water':
        case 'splash': {
          // Trickling water bubble sound
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(400, now);
          osc.frequency.linearRampToValueAtTime(600, now + 0.07);
          osc.frequency.linearRampToValueAtTime(380, now + 0.14);
          osc.frequency.linearRampToValueAtTime(540, now + 0.2);
          gain.gain.setValueAtTime(0.24, now);
          gain.gain.exponentialRampToValueAtTime(0.01, now + 0.22);
          osc.connect(gain);
          gain.connect(destination);
          osc.start(now);
          osc.stop(now + 0.22);
          break;
        }

        case 'fire':
        case 'boil': {
          // Warm whoosh
          const bufferSize = this.ctx.sampleRate * 0.25;
          const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
          const data = buffer.getChannelData(0);
          for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
          }
          const noise = this.ctx.createBufferSource();
          noise.buffer = buffer;
          const filter = this.ctx.createBiquadFilter();
          filter.type = 'bandpass';
          filter.frequency.setValueAtTime(600, now);
          filter.Q.setValueAtTime(3, now);
          const gain = this.ctx.createGain();
          gain.gain.setValueAtTime(0.22, now);
          gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
          noise.connect(filter);
          filter.connect(gain);
          gain.connect(destination);
          noise.start(now);
          break;
        }

        case 'ramen': {
          // Noodle drop sound
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(280, now);
          osc.frequency.exponentialRampToValueAtTime(440, now + 0.06);
          osc.frequency.exponentialRampToValueAtTime(180, now + 0.15);
          gain.gain.setValueAtTime(0.26, now);
          gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
          osc.connect(gain);
          gain.connect(destination);
          osc.start(now);
          osc.stop(now + 0.15);
          break;
        }

        case 'spark_fail': {
          // Click click fail
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(120, now);
          osc.frequency.exponentialRampToValueAtTime(60, now + 0.12);
          gain.gain.setValueAtTime(0.22, now);
          gain.gain.exponentialRampToValueAtTime(0.01, now + 0.12);
          osc.connect(gain);
          gain.connect(destination);
          osc.start(now);
          osc.stop(now + 0.12);
          break;
        }

        case 'alarm': {
          // 8-bit alarm
          const notes = [800, 560, 800, 560];
          notes.forEach((freq, idx) => {
            if (!this.ctx || !this.compressor) return;
            const startTime = now + idx * 0.08;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'square';
            osc.frequency.setValueAtTime(freq, startTime);
            gain.gain.setValueAtTime(0.2, startTime);
            gain.gain.exponentialRampToValueAtTime(0.01, startTime + 0.07);
            osc.connect(gain);
            gain.connect(this.compressor);
            osc.start(startTime);
            osc.stop(startTime + 0.07);
          });
          break;
        }

        case 'success_fanfare': {
          // Victory melody
          const notes = [
            { f: 523.25, d: 0.1 }, // C5
            { f: 659.25, d: 0.1 }, // E5
            { f: 783.99, d: 0.1 }, // G5
            { f: 1046.5, d: 0.28 }, // C6
          ];
          let time = now;
          notes.forEach((n) => {
            if (!this.ctx || !this.compressor) return;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'square';
            osc.frequency.setValueAtTime(n.f, time);
            gain.gain.setValueAtTime(0.22, time);
            gain.gain.exponentialRampToValueAtTime(0.01, time + n.d);
            osc.connect(gain);
            gain.connect(this.compressor);
            osc.start(time);
            osc.stop(time + n.d);
            time += n.d;
          });
          break;
        }

        case 'robot_error': {
          // Distinct 8-bit Robot Error / Glitch Alert (Descending dual square + sawtooth alarm)
          const notes = [
            { f: 320, d: 0.09, type: 'sawtooth' as OscillatorType },
            { f: 200, d: 0.11, type: 'square' as OscillatorType },
            { f: 120, d: 0.22, type: 'sawtooth' as OscillatorType },
          ];
          let time = now;
          notes.forEach((n) => {
            if (!this.ctx || !this.compressor) return;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = n.type;
            osc.frequency.setValueAtTime(n.f, time);
            gain.gain.setValueAtTime(0.25, time);
            gain.gain.exponentialRampToValueAtTime(0.01, time + n.d);
            osc.connect(gain);
            gain.connect(this.compressor);
            osc.start(time);
            osc.stop(time + n.d);
            time += n.d * 0.85;
          });
          break;
        }

        case 'error_buzz': {
          // Game over buzz
          const notes = [200, 160, 120];
          let time = now;
          notes.forEach((freq) => {
            if (!this.ctx || !this.compressor) return;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(freq, time);
            gain.gain.setValueAtTime(0.22, time);
            gain.gain.exponentialRampToValueAtTime(0.01, time + 0.12);
            osc.connect(gain);
            gain.connect(this.compressor);
            osc.start(time);
            osc.stop(time + 0.12);
            time += 0.13;
          });
          break;
        }
      }
    } catch {
      // AudioContext policy handled gracefully
    }
  }
}

export const soundManager = new SoundEffectManager();
