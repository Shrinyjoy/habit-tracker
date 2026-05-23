import type { Habit, HabitStore } from './types';

const KEY = 'habit-tracker-v1';

export function today(): string {
  return new Date().toISOString().slice(0, 10);
}

export function loadHabits(): HabitStore {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as HabitStore) : [];
  } catch {
    return [];
  }
}

export function saveHabits(habits: HabitStore): void {
  localStorage.setItem(KEY, JSON.stringify(habits));
}

export function calcStreak(habit: Habit): number {
  const sorted = [...habit.completions].sort().reverse();
  if (sorted.length === 0) return 0;

  let streak = 0;
  let cursor = today();

  for (const date of sorted) {
    if (date === cursor) {
      streak++;
      cursor = prevDay(cursor);
    } else if (date < cursor) {
      // gap — stop
      break;
    }
  }
  return streak;
}

export function calcLongestStreak(habit: Habit): number {
  const sorted = [...new Set(habit.completions)].sort();
  if (sorted.length === 0) return 0;

  let longest = 1;
  let current = 1;
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i] === nextDay(sorted[i - 1])) {
      current++;
      longest = Math.max(longest, current);
    } else {
      current = 1;
    }
  }
  return longest;
}

function prevDay(date: string): string {
  const d = new Date(date);
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

function nextDay(date: string): string {
  const d = new Date(date);
  d.setDate(d.getDate() + 1);
  return d.toISOString().slice(0, 10);
}

export function last7Days(): string[] {
  const days: string[] = [];
  const d = new Date();
  for (let i = 6; i >= 0; i--) {
    const copy = new Date(d);
    copy.setDate(d.getDate() - i);
    days.push(copy.toISOString().slice(0, 10));
  }
  return days;
}
