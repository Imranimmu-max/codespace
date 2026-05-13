export default function HUD({ stats }) {
  return (
    <section className="hud glass-panel">
      <div><span>FPS</span><strong>{stats.fps}</strong></div>
      <div><span>Bodies</span><strong>{stats.bodies}</strong></div>
      <div><span>Gravity</span><strong>{stats.gravityMultiplier.toFixed(1)}×</strong></div>
      <div><span>Time</span><strong>{stats.timeScale.toFixed(1)}×</strong></div>
    </section>
  );
}
