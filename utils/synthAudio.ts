// Procedural Web Audio API Synthesizer for Romantic Ambient Melodies & Soundscapes

class SynthAudioEngine {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private currentTrackId = 1;
  private tempo = 80;
  private intervalId: number | null = null;
  private masterGain: GainNode | null = null;
  private ambientGain: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private stepIndex = 0;
  private isMuted = false;
  private volume = 0.8;

  // Scales tailored for romantic Indian / Arabian fairytale moods
  // Pentatonic & Raag Yaman / Bhairavi inspired frequencies
  private scales: Record<number, number[]> = {
    // Act I: Raag Yaman / Warm Major Pentatonic (C, D, E, G, A, B)
    1: [261.63, 293.66, 329.63, 392.0, 440.0, 523.25], // Iktara
    2: [261.63, 293.66, 329.63, 349.23, 392.0, 440.0, 493.88], // Pehla Nasha
    3: [293.66, 329.63, 369.99, 440.0, 493.88, 587.33], // Tum Se Hi
    4: [220.0, 261.63, 293.66, 329.63, 392.0, 440.0], // Kaise Hua

    // Act II: Passionate & Playful (D Major / A Minor melodic)
    5: [293.66, 329.63, 369.99, 440.0, 554.37, 587.33], // Heeriye
    6: [246.94, 293.66, 329.63, 369.99, 440.0, 493.88], // Hawayein
    7: [261.63, 311.13, 349.23, 392.0, 466.16, 523.25], // Raabta
    8: [220.0, 261.63, 293.66, 329.63, 392.0, 440.0], // Apna Bana Le
    9: [293.66, 349.23, 392.0, 440.0, 523.25, 587.33], // Mast Magan

    // Act III: Divine Love (Bhairav & Yaman celestial resonance)
    10: [261.63, 277.18, 329.63, 349.23, 392.0, 415.3, 493.88], // Tujh Mein Rab Dikhta Hai
    11: [293.66, 329.63, 369.99, 440.0, 493.88, 587.33], // Tera Ban Jaunga
    12: [329.63, 369.99, 415.3, 493.88, 554.37, 659.25], // Aaj Se Teri

    // Act IV: Minor / Somber / Longing (Pilu & Kafi Raags)
    13: [220.0, 246.94, 261.63, 293.66, 329.63, 392.0], // O Maahi
    14: [196.0, 220.0, 233.08, 261.63, 293.66, 329.63], // Sajni (Rain)
    15: [220.0, 246.94, 261.63, 293.66, 349.23, 392.0], // Samjhawan
    16: [261.63, 293.66, 329.63, 392.0, 440.0, 523.25], // Main Rang Sharbaton Ka

    // Act V: Hope, Euphoria, Sunrise
    17: [293.66, 329.63, 369.99, 440.0, 493.88, 587.33], // Tere Vaaste
    18: [261.63, 293.66, 329.63, 392.0, 440.0, 523.25], // Ve Haaniyaan
    19: [220.0, 261.63, 293.66, 329.63, 392.0, 440.0], // Ranjha
    20: [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 659.25], // Tujhe Kitna Chahne Lage Hum
  };

  public init() {
    if (typeof window === "undefined") return;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.ambientGain = this.ctx.createGain();
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 128;
      this.analyser.smoothingTimeConstant = 0.8;

      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : this.volume * 0.35, this.ctx.currentTime);
      this.ambientGain.gain.setValueAtTime(this.isMuted ? 0 : 0.15, this.ctx.currentTime);

      this.masterGain.connect(this.analyser);
      this.ambientGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  public getAnalyser(): AnalyserNode | null {
    return this.analyser;
  }

  public getAudioContext(): AudioContext | null {
    return this.ctx;
  }

  public setVolume(val: number) {
    this.volume = val;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : val * 0.35, this.ctx.currentTime);
    }
  }

  public setMute(muted: boolean) {
    this.isMuted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(muted ? 0 : this.volume * 0.35, this.ctx.currentTime);
    }
  }

  public playTrack(trackId: number, tempo = 80) {
    this.init();
    this.stop();
    this.currentTrackId = trackId;
    this.tempo = tempo;
    this.isPlaying = true;
    this.stepIndex = 0;

    const intervalMs = (60 / this.tempo) * 1000 * 0.5; // 8th note tempo
    this.playStep();
    this.intervalId = window.setInterval(() => {
      this.playStep();
    }, intervalMs);
  }

  public stop() {
    this.isPlaying = false;
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  private playStep() {
    if (!this.ctx || !this.masterGain || !this.isPlaying) return;

    const scale = this.scales[this.currentTrackId] || this.scales[1];
    const time = this.ctx.currentTime;

    // Arpeggio & Melody sequence
    const notePattern = [0, 2, 4, 1, 3, 5, 2, 4];
    const octaveMultiplier = this.stepIndex % 16 === 0 ? 0.5 : 1;
    const noteIndex = notePattern[this.stepIndex % notePattern.length] % scale.length;
    const freq = scale[noteIndex] * octaveMultiplier;

    // Pluck / Bell Voice (Chime/Harp like tone)
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = this.currentTrackId === 10 ? "triangle" : this.currentTrackId % 2 === 0 ? "sine" : "triangle";
    osc.frequency.setValueAtTime(freq, time);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1800, time);
    filter.frequency.exponentialRampToValueAtTime(400, time + 0.8);

    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(0.2, time + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 1.2);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(time);
    osc.stop(time + 1.3);

    // Warm chord pad on 1st beat of every 8 steps
    if (this.stepIndex % 8 === 0) {
      this.playPadChord(scale, time);
    }

    // Special Act III Temple Bell & Chimes
    if (this.currentTrackId === 10 && this.stepIndex % 16 === 0) {
      this.playTempleBell(time);
    }

    this.stepIndex++;
  }

  private playPadChord(scale: number[], time: number) {
    if (!this.ctx || !this.masterGain) return;
    const chordNotes = [scale[0] * 0.5, scale[2 % scale.length] * 0.5, scale[4 % scale.length] * 0.5];

    chordNotes.forEach((freq) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, time);

      gain.gain.setValueAtTime(0.001, time);
      gain.gain.linearRampToValueAtTime(0.07, time + 1.0);
      gain.gain.linearRampToValueAtTime(0.001, time + 4.0);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(time);
      osc.stop(time + 4.2);
    });
  }

  private playTempleBell(time: number) {
    if (!this.ctx || !this.masterGain) return;
    const bellFrequencies = [523.25, 1046.5, 1567.98];
    bellFrequencies.forEach((f, idx) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(f, time);

      gain.gain.setValueAtTime(0.001, time);
      gain.gain.linearRampToValueAtTime(0.1 / (idx + 1), time + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + 3.5);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(time);
      osc.stop(time + 3.6);
    });
  }

  // Play a soft sparkle sound when clicking stars
  public playSparkle() {
    this.init();
    if (!this.ctx || !this.masterGain) return;
    const time = this.ctx.currentTime;
    const notes = [880, 1174.66, 1318.51, 1760];
    notes.forEach((freq, i) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, time + i * 0.05);

      gain.gain.setValueAtTime(0.001, time + i * 0.05);
      gain.gain.linearRampToValueAtTime(0.08, time + i * 0.05 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + i * 0.05 + 0.4);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(time + i * 0.05);
      osc.stop(time + i * 0.05 + 0.45);
    });
  }

  // Double click moon chord chime
  public playMoonChime() {
    this.init();
    if (!this.ctx || !this.masterGain) return;
    const time = this.ctx.currentTime;
    const chord = [523.25, 659.25, 783.99, 1046.5];
    chord.forEach((freq, idx) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, time + idx * 0.08);

      gain.gain.setValueAtTime(0.001, time + idx * 0.08);
      gain.gain.linearRampToValueAtTime(0.12, time + idx * 0.08 + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + idx * 0.08 + 2.5);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(time + idx * 0.08);
      osc.stop(time + idx * 0.08 + 2.6);
    });
  }
}

export const synthEngine = new SynthAudioEngine();
