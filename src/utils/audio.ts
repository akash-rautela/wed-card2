/**
 * Graceful, zero-license-risk background music controller.
 * - If `src` is provided in wedding config, plays the licensed audio file with smooth fade-in.
 * - Otherwise synthesizes a whisper-soft Raag Yaman inspired Indian tanpura drone
 *   with delicate bansuri-like pentatonic chimes via Web Audio API.
 * - Starts ONLY on explicit user interaction (door tap).
 * - Automatically pauses when the browser tab becomes hidden and resumes if unmuted.
 */
export class InvitationAudioController {
  private src?: string;
  private targetVolume: number;
  private audioEl: HTMLAudioElement | null = null;
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private oscNodes: OscillatorNode[] = [];
  private chimeTimer: number | null = null;
  private isPlaying = false;
  private isMuted = true;
  private started = false;
  private fadeTimer: number | null = null;
  private visibilityListener: (() => void) | null = null;

  constructor(options: { src?: string; volume?: number }) {
    this.src = options.src;
    this.targetVolume = Math.max(0.05, Math.min(0.6, options.volume ?? 0.22));
    this.visibilityListener = () => this.handleVisibilityChange();
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', this.visibilityListener);
    }
  }

  private handleVisibilityChange() {
    if (!this.started) return;
    if (document.hidden) {
      this.pauseInternal();
    } else if (!this.isMuted) {
      this.resumeInternal();
    }
  }

  private clearFadeTimer() {
    if (this.fadeTimer !== null) {
      window.clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }
  }

  async start(): Promise<boolean> {
    this.started = true;
    this.isMuted = false;

    if (this.src) {
      try {
        if (!this.audioEl) {
          this.audioEl = new Audio(this.src);
          this.audioEl.loop = true;
          this.audioEl.preload = 'none';
          this.audioEl.volume = 0;
        }
        await this.audioEl.play();
        this.isPlaying = true;
        this.fadeElementVolume(this.targetVolume, 1800);
        return true;
      } catch {
        this.isPlaying = false;
        return false;
      }
    }

    // Fallback: Built-in Web Audio API gentle ambient Indian drone + chimes
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return false;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        await this.ctx.resume();
      }
      if (!this.masterGain) {
        this.setupAmbientSynth(this.ctx);
      }
      const now = this.ctx.currentTime;
      this.masterGain!.gain.cancelScheduledValues(now);
      this.masterGain!.gain.setValueAtTime(0.0001, now);
      this.masterGain!.gain.exponentialRampToValueAtTime(this.targetVolume, now + 2.2);
      this.isPlaying = true;
      this.scheduleChimes();
      return true;
    } catch {
      this.isPlaying = false;
      return false;
    }
  }

  private setupAmbientSynth(ctx: AudioContext) {
    const master = ctx.createGain();
    master.gain.value = 0.0001;

    // Gentle lowpass filter for warm acoustic courtyard tone
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 540;
    filter.Q.value = 0.6;

    master.connect(filter);
    filter.connect(ctx.destination);
    this.masterGain = master;

    // Tanpura-inspired drone (C3, G3, C4 slightly detuned for gentle shimmer)
    const freqs = [130.81, 196.0, 261.63, 262.15];
    const gains = [0.22, 0.14, 0.1, 0.06];

    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.value = f;
      oscGain.gain.value = gains[idx];

      // Slow subtle breathing LFO
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = 0.09 + idx * 0.03;
      lfoGain.gain.value = gains[idx] * 0.25;
      lfo.connect(lfoGain);
      lfoGain.connect(oscGain.gain);
      lfo.start();

      osc.connect(oscGain);
      oscGain.connect(master);
      osc.start();
      this.oscNodes.push(osc, lfo);
    });
  }

  private scheduleChimes() {
    if (this.chimeTimer !== null) return;
    // Soft Raag Yaman inspired notes: Sa, Re, Ga, Ma#, Pa, Dha, Ni, Sa'
    const scale = [261.63, 293.66, 329.63, 369.99, 392.0, 440.0, 493.88, 523.25];
    let step = 0;
    const motif = [4, 2, 3, 4, 6, 7, 4, 2, 1, 0];

    const playNote = () => {
      if (!this.ctx || !this.masterGain || this.isMuted || document.hidden) return;
      const now = this.ctx.currentTime;
      const noteFreq = scale[motif[step % motif.length]];
      step += 1;

      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(noteFreq, now);

      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(0.14, now + 0.55);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 4.4);

      osc.connect(env);
      env.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 4.6);
    };

    playNote();
    this.chimeTimer = window.setInterval(playNote, 3600);
  }

  private stopChimes() {
    if (this.chimeTimer !== null) {
      window.clearInterval(this.chimeTimer);
      this.chimeTimer = null;
    }
  }

  private fadeElementVolume(target: number, durationMs: number) {
    this.clearFadeTimer();
    const el = this.audioEl;
    if (!el) return;
    const startVol = el.volume;
    const steps = 24;
    const interval = durationMs / steps;
    let current = 0;
    this.fadeTimer = window.setInterval(() => {
      current += 1;
      const progress = Math.min(1, current / steps);
      el.volume = Math.max(0, Math.min(1, startVol + (target - startVol) * progress));
      if (progress >= 1) {
        this.clearFadeTimer();
        if (target === 0 && !this.isPlaying) {
          el.pause();
        }
      }
    }, interval);
  }

  private pauseInternal() {
    if (this.audioEl) {
      this.audioEl.pause();
    }
    if (this.ctx && this.ctx.state === 'running') {
      this.ctx.suspend().catch(() => undefined);
    }
    this.stopChimes();
    this.isPlaying = false;
  }

  private resumeInternal() {
    if (this.audioEl) {
      this.audioEl.play().catch(() => undefined);
      this.fadeElementVolume(this.targetVolume, 900);
      this.isPlaying = true;
      return;
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => undefined);
      this.scheduleChimes();
      this.isPlaying = true;
    }
  }

  async toggle(): Promise<boolean> {
    if (!this.started || this.isMuted) {
      return this.start();
    }
    this.mute();
    return false;
  }

  mute() {
    this.isMuted = true;
    this.isPlaying = false;
    this.stopChimes();
    if (this.audioEl) {
      this.fadeElementVolume(0, 450);
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
      window.setTimeout(() => {
        if (this.isMuted && this.ctx && this.ctx.state === 'running') {
          this.ctx.suspend().catch(() => undefined);
        }
      }, 480);
    }
  }

  dispose() {
    this.clearFadeTimer();
    this.stopChimes();
    if (this.visibilityListener && typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', this.visibilityListener);
      this.visibilityListener = null;
    }
    if (this.audioEl) {
      this.audioEl.pause();
      this.audioEl = null;
    }
    this.oscNodes.forEach((node) => {
      try {
        node.stop();
      } catch {
        // ignore
      }
    });
    this.oscNodes = [];
    if (this.ctx) {
      this.ctx.close().catch(() => undefined);
      this.ctx = null;
    }
    this.masterGain = null;
  }
}
