import { distance } from '../utils/math.js';

export function resolveCollisions(bodies, particlePool, camera) {
  const events = [];

  for (let i = 0; i < bodies.length; i += 1) {
    for (let j = i + 1; j < bodies.length; j += 1) {
      const a = bodies[i];
      const b = bodies[j];
      if (!a.alive || !b.alive) continue;
      const impactDistance = a.radius + b.radius;
      if (distance(a, b) > impactDistance) continue;

      const primary = a.mass >= b.mass ? a : b;
      const secondary = primary === a ? b : a;
      const mass = primary.mass + secondary.mass;
      primary.vx = (primary.vx * primary.mass + secondary.vx * secondary.mass) / mass;
      primary.vy = (primary.vy * primary.mass + secondary.vy * secondary.mass) / mass;
      primary.mass = mass;
      primary.radius = Math.sqrt(primary.radius ** 2 + secondary.radius ** 2) * 0.92;
      primary.glow += secondary.glow * 0.08;
      secondary.alive = false;

      particlePool.burst((primary.x + secondary.x) / 2, (primary.y + secondary.y) / 2, primary.colors[1], 42);
      camera.shake(Math.min(26, secondary.mass * 0.08));
      events.push({ type: 'collision', x: primary.x, y: primary.y, strength: secondary.mass });
    }
  }

  return { bodies: bodies.filter((body) => body.alive), events };
}
