import { Maximize2, Pause, Play, Volume2, Waves } from 'lucide-react';

export default function Controls({ settings, onSettingsChange, onFullscreen, onAudio }) {
  const update = (key, value) => onSettingsChange({ ...settings, [key]: value });

  return (
    <section className="controls glass-panel">
      <header>
        <div>
          <span className="eyebrow">Simulation Core</span>
          <h2>Gravity Control</h2>
        </div>
        <button className="icon-button" onClick={() => update('paused', !settings.paused)} type="button">
          {settings.paused ? <Play size={18} /> : <Pause size={18} />}
        </button>
      </header>
      <label>
        <span>Time Scale</span>
        <input min="0.1" max="3" step="0.1" type="range" value={settings.timeScale} onChange={(event) => update('timeScale', Number(event.target.value))} />
      </label>
      <label>
        <span>Gravity</span>
        <input min="0.2" max="4" step="0.1" type="range" value={settings.gravityMultiplier} onChange={(event) => update('gravityMultiplier', Number(event.target.value))} />
      </label>
      <label>
        <span>Spawn Mass</span>
        <input min="0.5" max="3" step="0.1" type="range" value={settings.massScale} onChange={(event) => update('massScale', Number(event.target.value))} />
      </label>
      <div className="toggle-row">
        <button className={settings.trails ? 'pill active' : 'pill'} onClick={() => update('trails', !settings.trails)} type="button"><Waves size={16} /> Trails</button>
        <button className={settings.predictions ? 'pill active' : 'pill'} onClick={() => update('predictions', !settings.predictions)} type="button">Orbit Prediction</button>
      </div>
      <div className="toggle-row">
        <button className="pill" onClick={onAudio} type="button"><Volume2 size={16} /> Audio</button>
        <button className="pill" onClick={onFullscreen} type="button"><Maximize2 size={16} /> Fullscreen</button>
      </div>
    </section>
  );
}
