import { rand } from '../utils/math.js';

let stars;
let nebulas;

export function createStarfield(count = 520) {
  stars = Array.from({ length: count }, () => ({
    x: rand(-2200, 2200),
    y: rand(-1400, 1400),
    radius: rand(0.35, 1.8),
    phase: rand(0, Math.PI * 2),
    depth: rand(0.18, 1),
  }));
  nebulas = Array.from({ length: 7 }, () => ({ x: rand(-1200, 1200), y: rand(-900, 900), r: rand(220, 520), hue: rand(190, 295) }));
}

export function drawStarfield(ctx, width, height, camera, time) {
  if (!stars) createStarfield();
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, '#020617');
  gradient.addColorStop(0.48, '#08112d');
  gradient.addColorStop(1, '#12051f');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  ctx.save();
  ctx.translate(width / 2, height / 2);
  nebulas.forEach((cloud) => {
    const x = cloud.x - camera.x * 0.035;
    const y = cloud.y - camera.y * 0.035;
    const nebula = ctx.createRadialGradient(x, y, 0, x, y, cloud.r);
    nebula.addColorStop(0, `hsla(${cloud.hue}, 100%, 64%, 0.14)`);
    nebula.addColorStop(1, 'transparent');
    ctx.fillStyle = nebula;
    ctx.beginPath();
    ctx.arc(x, y, cloud.r, 0, Math.PI * 2);
    ctx.fill();
  });

  stars.forEach((star) => {
    const twinkle = 0.45 + Math.sin(time * 0.002 + star.phase) * 0.35 + star.depth * 0.35;
    ctx.globalAlpha = twinkle;
    ctx.fillStyle = '#dbeafe';
    ctx.beginPath();
    ctx.arc(star.x - camera.x * star.depth * 0.08, star.y - camera.y * star.depth * 0.08, star.radius, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();
  ctx.globalAlpha = 1;
}
