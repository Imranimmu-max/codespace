import { BODY_PALETTES } from '../utils/colors.js';
import { createId } from '../utils/helpers.js';
import { rand, TAU } from '../utils/math.js';

const BASES = {
  planet: { radius: 13, mass: 70, glow: 18 },
  star: { radius: 28, mass: 950, glow: 48 },
  meteor: { radius: 7, mass: 18, glow: 8 },
  blackhole: { radius: 24, mass: 1800, glow: 72 },
};

export function createBody(type, options = {}) {
  const base = BASES[type] ?? BASES.planet;
  const palette = BODY_PALETTES[type] ?? BODY_PALETTES.planet;
  const radius = options.radius ?? base.radius * rand(0.82, 1.28);

  return {
    id: createId(type),
    type,
    x: options.x ?? 0,
    y: options.y ?? 0,
    vx: options.vx ?? rand(-18, 18),
    vy: options.vy ?? rand(-18, 18),
    ax: 0,
    ay: 0,
    radius,
    mass: options.mass ?? base.mass * (radius / base.radius) ** 2,
    colors: options.colors ?? palette,
    glow: options.glow ?? base.glow,
    rotation: rand(0, TAU),
    spin: rand(-0.8, 0.8),
    trail: [],
    alive: true,
  };
}

export function createSolarSystem(centerX, centerY) {
  const star = createBody('star', { x: centerX, y: centerY, vx: 0, vy: 0, radius: 34, mass: 1400 });
  const bodies = [star];
  const rings = [90, 145, 210, 285, 370];

  rings.forEach((orbit, index) => {
    const angle = rand(0, TAU);
    const speed = Math.sqrt((0.42 * star.mass) / orbit) * 18;
    bodies.push(createBody(index === 4 ? 'meteor' : 'planet', {
      x: centerX + Math.cos(angle) * orbit,
      y: centerY + Math.sin(angle) * orbit,
      vx: -Math.sin(angle) * speed,
      vy: Math.cos(angle) * speed,
      radius: index === 4 ? 8 : rand(10, 18),
    }));
  });

  return bodies;
}
