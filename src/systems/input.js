export function attachCanvasInput(canvas, camera, callbacks, viewportRef) {
  let dragging = false;
  let lastX = 0;
  let lastY = 0;

  const pointerDown = (event) => {
    dragging = event.button === 1 || event.altKey || event.metaKey;
    lastX = event.clientX;
    lastY = event.clientY;
    if (!dragging) callbacks.spawnAt(event);
  };

  const pointerMove = (event) => {
    if (!dragging) return;
    const dx = event.clientX - lastX;
    const dy = event.clientY - lastY;
    camera.targetX -= dx / camera.zoom;
    camera.targetY -= dy / camera.zoom;
    lastX = event.clientX;
    lastY = event.clientY;
  };

  const pointerUp = () => { dragging = false; };
  const wheel = (event) => {
    event.preventDefault();
    camera.targetZoom = Math.min(2.6, Math.max(0.32, camera.targetZoom * (event.deltaY > 0 ? 0.9 : 1.1)));
  };

  canvas.addEventListener('pointerdown', pointerDown);
  window.addEventListener('pointermove', pointerMove);
  window.addEventListener('pointerup', pointerUp);
  canvas.addEventListener('wheel', wheel, { passive: false });

  return () => {
    canvas.removeEventListener('pointerdown', pointerDown);
    window.removeEventListener('pointermove', pointerMove);
    window.removeEventListener('pointerup', pointerUp);
    canvas.removeEventListener('wheel', wheel);
  };
}
