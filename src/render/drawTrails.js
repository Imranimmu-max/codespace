export function drawTrails(ctx, bodies) {
  ctx.save();
  ctx.lineCap = 'round';
  bodies.forEach((body) => {
    if (body.trail.length < 3) return;
    ctx.beginPath();
    body.trail.forEach((point, index) => {
      if (index === 0) ctx.moveTo(point.x, point.y);
      else ctx.lineTo(point.x, point.y);
    });
    ctx.strokeStyle = body.colors[1];
    ctx.globalAlpha = body.type === 'meteor' ? 0.42 : 0.28;
    ctx.shadowColor = body.colors[1];
    ctx.shadowBlur = 12;
    ctx.lineWidth = Math.max(1, body.radius * 0.12);
    ctx.stroke();
  });
  ctx.restore();
  ctx.globalAlpha = 1;
}
