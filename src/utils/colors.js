export const BODY_PALETTES = {
  planet: ['#5ee7ff', '#3478ff', '#a855f7'],
  star: ['#fff8b5', '#ffb347', '#ff4d8d'],
  meteor: ['#d1d5db', '#64748b', '#f97316'],
  blackhole: ['#020617', '#7c3aed', '#e879f9'],
};

export const withAlpha = (hex, alpha) => {
  const normalized = hex.replace('#', '');
  const value = Number.parseInt(normalized, 16);
  const r = (value >> 16) & 255;
  const g = (value >> 8) & 255;
  const b = value & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};
