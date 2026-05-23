import { useHabits } from './hooks/useHabits';
import AddHabitForm from './components/AddHabitForm';
import HabitCard from './components/HabitCard';
import Dashboard from './components/Dashboard';

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function formatDate() {
  const d = new Date();
  return `${DAYS[d.getDay()]}, ${MONTHS[d.getMonth()]} ${d.getDate()}`;
}

export default function App() {
  const { habits, addHabit, deleteHabit, toggleToday } = useHabits();

  return (
    <div className="app">
      <header className="app-header">
        <div>
          <h1 className="app-title">Habit Tracker</h1>
          <p className="app-date">{formatDate()}</p>
        </div>
      </header>

      <main className="app-main">
        <Dashboard habits={habits} />

        <div className="section-header">
          <h2 className="section-title">My Habits</h2>
          <AddHabitForm onAdd={addHabit} />
        </div>

        {habits.length === 0 ? (
          <div className="empty-state">
            <p>No habits yet. Add your first one above!</p>
          </div>
        ) : (
          <div className="habit-grid">
            {habits.map(h => (
              <HabitCard
                key={h.id}
                habit={h}
                onToggle={toggleToday}
                onDelete={deleteHabit}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
