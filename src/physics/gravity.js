import { clamp } from '../utils/math.js';
import { buildQuadTree } from './quadtree.js';

export const GRAVITY_CONSTANT = 0.42;
const MIN_DISTANCE = 24;

export function applyGravity(bodies, settings) {
  const tree = buildQuadTree(bodies);
  const gravity = GRAVITY_CONSTANT * settings.gravityMultiplier;

  bodies.forEach((body) => {
    body.ax = 0;
    body.ay = 0;
    const reach = clamp(520 + body.mass * 0.18, 360, 1200);
    const neighbors = tree.query({ x: body.x - reach, y: body.y - reach, w: reach * 2, h: reach * 2 });

    neighbors.forEach((other) => {
      if (other === body || !other.alive) return;
      const dx = other.x - body.x;
      const dy = other.y - body.y;
      const distanceSq = Math.max(dx * dx + dy * dy, MIN_DISTANCE * MIN_DISTANCE);
      const distance = Math.sqrt(distanceSq);
      const force = (gravity * other.mass) / distanceSq;
      body.ax += (dx / distance) * force;
      body.ay += (dy / distance) * force;
    });
  });
}
