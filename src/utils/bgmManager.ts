import titleAudioUrl from '../title.mp3';
import mainAudioUrl from '../main.mp3';
import successAudioUrl from '../success.mp3';

export type BgmTrack = 'title' | 'main' | 'success';

class BgmManager {
  private currentTrack: BgmTrack | null = null;
  private audio: HTMLAudioElement | null = null;
  private isMuted: boolean = false;
  private volume: number = 0.45; // Balanced volume with retro sound effects

  constructor() {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('robot_chef_sound_muted');
      if (saved !== null) {
        this.isMuted = saved === 'true';
      }

      this.initAudio();

      // Ultra-sensitive listeners to unlock audio on ANY first interaction or cursor entrance
      const wakeAudio = () => {
        if (this.currentTrack && this.audio && this.audio.paused && !this.isMuted) {
          this.audio.play().catch(() => {});
        }
      };

      const events = [
        'pointerdown',
        'pointermove',
        'mousemove',
        'mouseenter',
        'touchstart',
        'keydown',
        'focus',
        'wheel',
        'click',
      ];

      events.forEach((evt) => {
        window.addEventListener(evt, wakeAudio, { passive: true });
        document.addEventListener(evt, wakeAudio, { passive: true });
      });
    }
  }

  private initAudio() {
    if (!this.audio && typeof window !== 'undefined') {
      this.audio = new Audio();
      this.audio.loop = true;
      this.audio.preload = 'auto';
      this.audio.volume = this.isMuted ? 0 : this.volume;
    }
  }

  private getTrackUrl(track: BgmTrack): string {
    switch (track) {
      case 'title':
        return titleAudioUrl;
      case 'main':
        return mainAudioUrl;
      case 'success':
        return successAudioUrl;
    }
  }

  private getTrackVolume(track: BgmTrack): number {
    switch (track) {
      case 'main':
        return 0.36; // 80% volume of standard base (0.45 * 0.8)
      case 'title':
        return 0.45;
      case 'success':
        return 0.45;
    }
  }

  public play(track: BgmTrack) {
    this.initAudio();
    if (!this.audio) return;

    const audioUrl = this.getTrackUrl(track);
    const targetVolume = this.getTrackVolume(track);

    if (this.currentTrack === track && !this.audio.paused) {
      // Update volume in case it changed
      this.audio.volume = this.isMuted ? 0 : targetVolume;
      return; // Already playing this track
    }

    this.currentTrack = track;

    // Update source if needed
    if (this.audio.src !== audioUrl && !this.audio.src.endsWith(audioUrl)) {
      this.audio.src = audioUrl;
    }

    this.audio.loop = true;
    this.audio.volume = this.isMuted ? 0 : targetVolume;

    const playPromise = this.audio.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Will start automatically upon any pointer move/hover/gesture
      });
    }
  }

  public stop() {
    this.currentTrack = null;
    if (this.audio) {
      this.audio.pause();
      this.audio.currentTime = 0;
    }
  }

  public pause() {
    if (this.audio) {
      this.audio.pause();
    }
  }

  public resume() {
    if (this.currentTrack) {
      this.play(this.currentTrack);
    }
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (this.audio) {
      this.audio.volume = muted
        ? 0
        : this.currentTrack
        ? this.getTrackVolume(this.currentTrack)
        : 0.45;
    }
    if (!muted && this.currentTrack && this.audio && this.audio.paused) {
      this.audio.play().catch(() => {});
    }
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  public getCurrentTrack(): BgmTrack | null {
    return this.currentTrack;
  }
}

export const bgmManager = new BgmManager();

