import { clamp } from '../utils/math.js';

export function integrateBodies(bodies, dt, settings) {
  const scaledDt = clamp(dt, 0, 1 / 30) * settings.timeScale;

  bodies.forEach((body) => {
    if (!body.alive) return;
    body.vx += body.ax * scaledDt;
    body.vy += body.ay * scaledDt;
    body.x += body.vx * scaledDt;
    body.y += body.vy * scaledDt;
    body.rotation += body.spin * scaledDt;

    body.trail.push({ x: body.x, y: body.y, life: 1 });
    if (body.trail.length > 120) body.trail.shift();
    body.trail.forEach((point) => { point.life -= scaledDt * 0.18; });
    body.trail = body.trail.filter((point) => point.life > 0);
  });
}
