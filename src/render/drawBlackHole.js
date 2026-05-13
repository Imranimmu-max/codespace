export function drawBlackHoles(ctx, bodies, time) {
  bodies.filter((body) => body.type === 'blackhole').forEach((hole) => {
    ctx.save();
    ctx.translate(hole.x, hole.y);
    ctx.rotate(time * 0.0008 + hole.rotation);

    const halo = ctx.createRadialGradient(0, 0, hole.radius * 0.3, 0, 0, hole.radius * 4.6);
    halo.addColorStop(0, 'rgba(168, 85, 247, 0.45)');
    halo.addColorStop(0.28, 'rgba(59, 130, 246, 0.16)');
    halo.addColorStop(1, 'transparent');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, 0, hole.radius * 4.6, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#e879f9';
    ctx.shadowColor = '#c084fc';
    ctx.shadowBlur = 28;
    for (let i = 0; i < 4; i += 1) {
      ctx.globalAlpha = 0.25 - i * 0.04;
      ctx.lineWidth = 3 - i * 0.4;
      ctx.beginPath();
      ctx.ellipse(0, 0, hole.radius * (2 + i * 0.42), hole.radius * (0.52 + i * 0.08), 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#00030a';
    ctx.beginPath();
    ctx.arc(0, 0, hole.radius * 1.05, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(216, 180, 254, 0.75)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  });
}
