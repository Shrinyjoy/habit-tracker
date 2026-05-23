import type { Habit } from '../types';
import { calcStreak, calcLongestStreak, last7Days, today } from '../storage';

interface Props {
  habit: Habit;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const DAY_LABELS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

export default function HabitCard({ habit, onToggle, onDelete }: Props) {
  const streak = calcStreak(habit);
  const longest = calcLongestStreak(habit);
  const days = last7Days();
  const completedToday = habit.completions.includes(today());

  return (
    <div className={`habit-card${completedToday ? ' done' : ''}`}>
      <div className="card-accent" style={{ background: habit.color }} />

      <div className="card-body">
        <div className="card-header">
          <span className="habit-name">{habit.name}</span>
          <button
            className="delete-btn"
            onClick={() => onDelete(habit.id)}
            aria-label="Delete habit"
          >
            ×
          </button>
        </div>

        <div className="week-dots">
          {days.map(day => {
            const done = habit.completions.includes(day);
            const isToday = day === today();
            const weekday = new Date(day + 'T12:00:00').getDay();
            return (
              <div key={day} className="dot-col">
                <span className={`dot-label${isToday ? ' today-label' : ''}`}>
                  {DAY_LABELS[weekday]}
                </span>
                <button
                  className={`day-dot${done ? ' filled' : ''}${isToday ? ' today-dot' : ''}`}
                  style={done ? { background: habit.color, borderColor: habit.color } : {}}
                  onClick={() => isToday && onToggle(habit.id)}
                  disabled={!isToday}
                  aria-label={isToday ? (done ? 'Mark incomplete' : 'Mark complete') : day}
                  title={day}
                />
              </div>
            );
          })}
        </div>

        <div className="card-stats">
          <div className="stat">
            <span className="stat-num" style={{ color: habit.color }}>{streak}</span>
            <span className="stat-label">day streak</span>
          </div>
          <div className="stat">
            <span className="stat-num">{longest}</span>
            <span className="stat-label">best streak</span>
          </div>
          <div className="stat">
            <span className="stat-num">{habit.completions.length}</span>
            <span className="stat-label">total days</span>
          </div>
          <button
            className={`check-btn${completedToday ? ' checked' : ''}`}
            style={completedToday
              ? { background: habit.color, borderColor: habit.color }
              : { borderColor: habit.color, color: habit.color }}
            onClick={() => onToggle(habit.id)}
          >
            {completedToday ? '✓ Done' : 'Mark done'}
          </button>
        </div>
      </div>
    </div>
  );
}
