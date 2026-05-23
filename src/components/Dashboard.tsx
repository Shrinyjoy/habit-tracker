import type { Habit } from '../types';
import { calcStreak, today } from '../storage';

interface Props {
  habits: Habit[];
}

export default function Dashboard({ habits }: Props) {
  if (habits.length === 0) return null;

  const t = today();
  const completedToday = habits.filter(h => h.completions.includes(t)).length;
  const totalToday = habits.length;
  const pct = Math.round((completedToday / totalToday) * 100);

  const circumference = 2 * Math.PI * 36;
  const offset = circumference - (pct / 100) * circumference;

  return (
    <div className="dashboard">
      <h2 className="dashboard-title">Today's Overview</h2>

      <div className="dashboard-inner">
        {/* Ring */}
        <div className="ring-wrap">
          <svg width="100" height="100" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="36" fill="none" stroke="#e5e7eb" strokeWidth="10" />
            <circle
              cx="50" cy="50" r="36" fill="none"
              stroke={pct === 100 ? '#10b981' : '#6366f1'}
              strokeWidth="10"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
              transform="rotate(-90 50 50)"
              style={{ transition: 'stroke-dashoffset 0.5s ease' }}
            />
          </svg>
          <div className="ring-label">
            <span className="ring-pct">{pct}%</span>
            <span className="ring-sub">{completedToday}/{totalToday}</span>
          </div>
        </div>

        {/* Habit summary rows */}
        <div className="summary-list">
          {habits.map(h => {
            const done = h.completions.includes(t);
            const streak = calcStreak(h);
            return (
              <div key={h.id} className="summary-row">
                <span className="summary-dot" style={{ background: h.color }} />
                <span className="summary-name">{h.name}</span>
                <span className="summary-streak">
                  {streak > 0 ? `🔥 ${streak}d` : '—'}
                </span>
                <span className={`summary-status${done ? ' done' : ''}`}>
                  {done ? '✓' : '○'}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
