import { useState } from 'react';

const COLORS = [
  '#6366f1', '#ec4899', '#f59e0b', '#10b981',
  '#3b82f6', '#ef4444', '#8b5cf6', '#14b8a6',
];

interface Props {
  onAdd: (name: string, color: string) => void;
}

export default function AddHabitForm({ onAdd }: Props) {
  const [name, setName] = useState('');
  const [color, setColor] = useState(COLORS[0]);
  const [open, setOpen] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    onAdd(name, color);
    setName('');
    setColor(COLORS[0]);
    setOpen(false);
  }

  if (!open) {
    return (
      <button className="add-btn" onClick={() => setOpen(true)}>
        + Add Habit
      </button>
    );
  }

  return (
    <form className="add-form" onSubmit={submit}>
      <input
        autoFocus
        type="text"
        placeholder="Habit name…"
        value={name}
        maxLength={60}
        onChange={e => setName(e.target.value)}
      />
      <div className="color-row">
        {COLORS.map(c => (
          <button
            key={c}
            type="button"
            className={`color-dot${c === color ? ' selected' : ''}`}
            style={{ background: c }}
            onClick={() => setColor(c)}
            aria-label={`color ${c}`}
          />
        ))}
      </div>
      <div className="form-actions">
        <button type="submit" className="primary-btn">Save</button>
        <button type="button" className="ghost-btn" onClick={() => setOpen(false)}>
          Cancel
        </button>
      </div>
    </form>
  );
}
