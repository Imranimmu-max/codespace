import { normalize } from '../utils/math.js';

export function applyBlackHoles(bodies, particlePool, camera, dt) {
  const blackHoles = bodies.filter((body) => body.type === 'blackhole' && body.alive);
  if (!blackHoles.length) return bodies;

  blackHoles.forEach((hole) => {
    bodies.forEach((body) => {
      if (body === hole || !body.alive) return;
      const dx = hole.x - body.x;
      const dy = hole.y - body.y;
      const dist = Math.hypot(dx, dy) || 1;
      const eventHorizon = hole.radius * 1.42;
      const suctionRange = hole.radius * 12;

      if (dist < suctionRange) {
        const dir = normalize(dx, dy);
        const pull = (hole.mass / (dist * dist)) * 3.4;
        body.vx += dir.x * pull * dt;
        body.vy += dir.y * pull * dt;
        particlePool.suction(body.x, body.y, hole.x, hole.y, '#c084fc');
      }

      if (dist < eventHorizon) {
        body.alive = false;
        hole.mass += body.mass * 0.55;
        hole.radius += body.radius * 0.045;
        particlePool.burst(hole.x, hole.y, '#a855f7', 24);
        camera.shake(12);
      }
    });
  });

  return bodies.filter((body) => body.alive);
}
