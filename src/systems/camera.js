import { lerp } from '../utils/math.js';

export class Camera {
  constructor() {
    this.x = 0;
    this.y = 0;
    this.zoom = 1;
    this.targetX = 0;
    this.targetY = 0;
    this.targetZoom = 1;
    this.shakePower = 0;
  }

  update(dt) {
    const smooth = 1 - Math.exp(-dt * 5.5);
    this.x = lerp(this.x, this.targetX, smooth);
    this.y = lerp(this.y, this.targetY, smooth);
    this.zoom = lerp(this.zoom, this.targetZoom, smooth);
    this.shakePower *= Math.exp(-dt * 5);
  }

  shake(amount) {
    this.shakePower = Math.max(this.shakePower, amount);
  }

  screenToWorld(clientX, clientY, width, height) {
    return {
      x: (clientX - width / 2) / this.zoom + this.x,
      y: (clientY - height / 2) / this.zoom + this.y,
    };
  }

  apply(ctx, width, height) {
    const shakeX = (Math.random() - 0.5) * this.shakePower;
    const shakeY = (Math.random() - 0.5) * this.shakePower;
    ctx.translate(width / 2 + shakeX, height / 2 + shakeY);
    ctx.scale(this.zoom, this.zoom);
    ctx.translate(-this.x, -this.y);
  }
}
