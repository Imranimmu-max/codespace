export function drawBodies(ctx, bodies, time) {
  bodies.forEach((body) => {
    if (body.type === 'blackhole') return;
    ctx.save();
    ctx.translate(body.x, body.y);
    ctx.rotate(body.rotation);
    ctx.shadowColor = body.colors[1];
    ctx.shadowBlur = body.glow;

    const gradient = ctx.createRadialGradient(-body.radius * 0.35, -body.radius * 0.45, body.radius * 0.1, 0, 0, body.radius);
    gradient.addColorStop(0, body.colors[0]);
    gradient.addColorStop(0.58, body.colors[1]);
    gradient.addColorStop(1, body.colors[2]);
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(0, 0, body.radius, 0, Math.PI * 2);
    ctx.fill();

    if (body.type === 'star') {
      ctx.globalAlpha = 0.3 + Math.sin(time * 0.004) * 0.08;
      ctx.strokeStyle = body.colors[0];
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, body.radius * 1.8, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.globalAlpha = 0.22;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(0, 0, body.radius * 1.08, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  });
}
