import { Bomb, Orbit, PlusCircle, RadioTower, RotateCcw, Sparkles } from 'lucide-react';
import Tooltip from './Tooltip.jsx';

const tools = [
  { id: 'planet', label: 'Planet', icon: PlusCircle },
  { id: 'star', label: 'Star', icon: Sparkles },
  { id: 'meteor', label: 'Meteor', icon: Bomb },
  { id: 'blackhole', label: 'Black Hole', icon: RadioTower },
];

export default function Toolbar({ activeTool, onSelectTool, onReset, onGenerateSystem }) {
  return (
    <aside className="toolbar glass-panel">
      <div className="brand-mark">GP</div>
      {tools.map(({ id, label, icon: Icon }) => (
        <Tooltip key={id} label={`Spawn ${label}`}>
          <button className={activeTool === id ? 'tool active' : 'tool'} onClick={() => onSelectTool(id)} type="button">
            <Icon size={20} />
            <span>{label}</span>
          </button>
        </Tooltip>
      ))}
      <div className="toolbar-separator" />
      <Tooltip label="Generate orbital system">
        <button className="tool wide" onClick={onGenerateSystem} type="button"><Orbit size={20} /><span>Solar</span></button>
      </Tooltip>
      <Tooltip label="Reset simulation">
        <button className="tool wide danger" onClick={onReset} type="button"><RotateCcw size={20} /><span>Reset</span></button>
      </Tooltip>
    </aside>
  );
}
