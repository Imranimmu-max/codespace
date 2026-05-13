import { rand, TAU } from '../utils/math.js';

export class ParticlePool {
  constructor(size = 2200) {
    this.particles = Array.from({ length: size }, () => ({ active: false }));
    this.cursor = 0;
  }

  spawn(config) {
    const particle = this.particles[this.cursor];
    this.cursor = (this.cursor + 1) % this.particles.length;
    Object.assign(particle, { active: true, life: 1, maxLife: 1, size: 2, color: '#fff', vx: 0, vy: 0 }, config);
    return particle;
  }

  burst(x, y, color = '#67e8f9', count = 32) {
    for (let i = 0; i < count; i += 1) {
      const angle = rand(0, TAU);
      const speed = rand(35, 220);
      this.spawn({ x, y, color, size: rand(1, 4), vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, maxLife: rand(0.45, 1.2), life: 1 });
    }
  }

  suction(x, y, tx, ty, color) {
    const dx = tx - x;
    const dy = ty - y;
    const dist = Math.hypot(dx, dy) || 1;
    this.spawn({ x, y, color, size: rand(0.8, 2.6), vx: (dx / dist) * rand(20, 120), vy: (dy / dist) * rand(20, 120), maxLife: 0.7, life: 1 });
  }

  update(dt) {
    this.particles.forEach((particle) => {
      if (!particle.active) return;
      particle.x += particle.vx * dt;
      particle.y += particle.vy * dt;
      particle.vx *= 0.992;
      particle.vy *= 0.992;
      particle.life -= dt / particle.maxLife;
      if (particle.life <= 0) particle.active = false;
    });
  }
}
