export const TAU = Math.PI * 2;

export const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
export const lerp = (start, end, amount) => start + (end - start) * amount;
export const rand = (min, max) => min + Math.random() * (max - min);
export const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
export const magnitude = (x, y) => Math.hypot(x, y);

export function normalize(x, y) {
  const length = magnitude(x, y) || 1;
  return { x: x / length, y: y / length };
}

export function rotateVector(x, y, radians) {
  const cos = Math.cos(radians);
  const sin = Math.sin(radians);
  return { x: x * cos - y * sin, y: x * sin + y * cos };
}
