export class AudioSystem {
  constructor() {
    this.context = null;
    this.enabled = false;
  }

  async start() {
    if (!this.context) this.context = new AudioContext();
    await this.context.resume();
    this.enabled = true;
    this.playTone(70, 0.08, 'sine', 0.03);
  }

  click() { this.playTone(420, 0.05, 'triangle', 0.04); }
  impact() { this.playTone(52, 0.18, 'sawtooth', 0.08); }
  blackHole() { this.playTone(34, 0.28, 'sine', 0.05); }

  playTone(frequency, duration, type, gainValue) {
    if (!this.enabled || !this.context) return;
    const oscillator = this.context.createOscillator();
    const gain = this.context.createGain();
    oscillator.frequency.value = frequency;
    oscillator.type = type;
    gain.gain.setValueAtTime(gainValue, this.context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, this.context.currentTime + duration);
    oscillator.connect(gain).connect(this.context.destination);
    oscillator.start();
    oscillator.stop(this.context.currentTime + duration);
  }
}
