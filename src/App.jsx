import { useCallback, useEffect, useRef, useState } from 'react';
import Controls from './components/Controls.jsx';
import HUD from './components/HUD.jsx';
import IntroFlash from './components/IntroFlash.jsx';
import Toolbar from './components/Toolbar.jsx';
import { applyBlackHoles } from './physics/blackholes.js';
import { createBody, createSolarSystem } from './physics/bodyFactory.js';
import { resolveCollisions } from './physics/collisions.js';
import { applyGravity } from './physics/gravity.js';
import { integrateBodies } from './physics/integrator.js';
import { drawBlackHoles } from './render/drawBlackHole.js';
import { drawBodies } from './render/drawBodies.js';
import { drawParticles } from './render/drawParticles.js';
import { drawStarfield } from './render/drawStarfield.js';
import { drawTrails } from './render/drawTrails.js';
import { AudioSystem } from './systems/audio.js';
import { Camera } from './systems/camera.js';
import { attachCanvasInput } from './systems/input.js';
import { ParticlePool } from './systems/particles.js';
import { resizeCanvas } from './utils/helpers.js';

const initialSettings = {
  timeScale: 1,
  gravityMultiplier: 1,
  massScale: 1,
  trails: true,
  predictions: false,
  paused: false,
};

export default function App() {
  const canvasRef = useRef(null);
  const viewportRef = useRef({ width: window.innerWidth, height: window.innerHeight });
  const bodiesRef = useRef([]);
  const settingsRef = useRef(initialSettings);
  const cameraRef = useRef(new Camera());
  const particlePoolRef = useRef(new ParticlePool());
  const audioRef = useRef(new AudioSystem());
  const activeToolRef = useRef('planet');
  const [activeTool, setActiveTool] = useState('planet');
  const [settings, setSettings] = useState(initialSettings);
  const [stats, setStats] = useState({ fps: 0, bodies: 0, gravityMultiplier: 1, timeScale: 1 });

  const setTool = useCallback((tool) => {
    activeToolRef.current = tool;
    setActiveTool(tool);
    audioRef.current.click();
  }, []);

  const reset = useCallback(() => {
    bodiesRef.current = createSolarSystem(0, 0);
    particlePoolRef.current.burst(0, 0, '#38bdf8', 80);
    cameraRef.current.targetX = 0;
    cameraRef.current.targetY = 0;
    cameraRef.current.targetZoom = 1;
  }, []);

  const generateSystem = useCallback(() => {
    bodiesRef.current.push(...createSolarSystem(cameraRef.current.x, cameraRef.current.y));
    particlePoolRef.current.burst(cameraRef.current.x, cameraRef.current.y, '#facc15', 96);
    audioRef.current.click();
  }, []);

  const updateSettings = useCallback((nextSettings) => {
    settingsRef.current = nextSettings;
    setSettings(nextSettings);
  }, []);

  const spawnAt = useCallback((event) => {
    const camera = cameraRef.current;
    const { width, height } = viewportRef.current;
    const point = camera.screenToWorld(event.clientX, event.clientY, width, height);
    const body = createBody(activeToolRef.current, { x: point.x, y: point.y });
    body.mass *= settingsRef.current.massScale;
    body.radius *= Math.sqrt(settingsRef.current.massScale);
    if (activeToolRef.current === 'meteor') {
      body.vx += (Math.random() - 0.5) * 220;
      body.vy += (Math.random() - 0.5) * 220;
    }
    bodiesRef.current.push(body);
    particlePoolRef.current.burst(point.x, point.y, body.colors[1], activeToolRef.current === 'blackhole' ? 80 : 26);
    if (activeToolRef.current === 'blackhole') audioRef.current.blackHole();
    else audioRef.current.click();
  }, []);

  useEffect(() => {
    reset();
  }, [reset]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    viewportRef.current = resizeCanvas(canvas);
    const onResize = () => { viewportRef.current = resizeCanvas(canvas); };
    window.addEventListener('resize', onResize);
    const detachInput = attachCanvasInput(canvas, cameraRef.current, { spawnAt }, viewportRef);

    let animationId;
    let last = performance.now();
    let fpsAverage = 60;
    let statsTimer = 0;

    const frame = (now) => {
      const rawDt = (now - last) / 1000;
      last = now;
      const dt = Math.min(0.05, rawDt * 0.85 + (1 / Math.max(1, fpsAverage)) * 0.15);
      const { width, height } = viewportRef.current;
      const settingsSnapshot = settingsRef.current;
      const camera = cameraRef.current;
      const particles = particlePoolRef.current;

      if (!settingsSnapshot.paused) {
        applyGravity(bodiesRef.current, settingsSnapshot);
        integrateBodies(bodiesRef.current, dt, settingsSnapshot);
        bodiesRef.current = applyBlackHoles(bodiesRef.current, particles, camera, dt);
        const collisionResult = resolveCollisions(bodiesRef.current, particles, camera);
        if (collisionResult.events.length) audioRef.current.impact();
        bodiesRef.current = collisionResult.bodies;
        particles.update(dt);
      }

      camera.update(dt);
      drawStarfield(ctx, width, height, camera, now);
      ctx.save();
      camera.apply(ctx, width, height);
      if (settingsSnapshot.trails) drawTrails(ctx, bodiesRef.current);
      drawBlackHoles(ctx, bodiesRef.current, now);
      drawBodies(ctx, bodiesRef.current, now);
      drawParticles(ctx, particles.particles);
      ctx.restore();

      fpsAverage = fpsAverage * 0.92 + (1 / Math.max(rawDt, 0.001)) * 0.08;
      statsTimer += dt;
      if (statsTimer > 0.2) {
        statsTimer = 0;
        setStats({
          fps: Math.round(fpsAverage),
          bodies: bodiesRef.current.length,
          gravityMultiplier: settingsSnapshot.gravityMultiplier,
          timeScale: settingsSnapshot.timeScale,
        });
      }

      animationId = requestAnimationFrame(frame);
    };

    animationId = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(animationId);
      detachInput();
      window.removeEventListener('resize', onResize);
    };
  }, [spawnAt]);

  return (
    <main className="app-shell">
      <canvas ref={canvasRef} className="cosmos-canvas" aria-label="Gravity playground simulation" />
      <Toolbar activeTool={activeTool} onSelectTool={setTool} onReset={reset} onGenerateSystem={generateSystem} />
      <HUD stats={stats} />
      <Controls
        settings={settings}
        onSettingsChange={updateSettings}
        onAudio={() => audioRef.current.start()}
        onFullscreen={() => document.documentElement.requestFullscreen?.()}
      />
      <IntroFlash />
    </main>
  );
}
