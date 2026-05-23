import { useState, useCallback } from 'react';
import type { Habit } from '../types';
import { loadHabits, saveHabits, today } from '../storage';

function persist(habits: Habit[]): Habit[] {
  saveHabits(habits);
  return habits;
}

export function useHabits() {
  const [habits, setHabits] = useState<Habit[]>(() => loadHabits());

  const addHabit = useCallback((name: string, color: string) => {
    const habit: Habit = {
      id: crypto.randomUUID(),
      name: name.trim(),
      color,
      createdAt: today(),
      completions: [],
    };
    setHabits(prev => persist([...prev, habit]));
  }, []);

  const deleteHabit = useCallback((id: string) => {
    setHabits(prev => persist(prev.filter(h => h.id !== id)));
  }, []);

  const toggleToday = useCallback((id: string) => {
    const t = today();
    setHabits(prev =>
      persist(
        prev.map(h => {
          if (h.id !== id) return h;
          const done = h.completions.includes(t);
          return {
            ...h,
            completions: done
              ? h.completions.filter(d => d !== t)
              : [...h.completions, t],
          };
        }),
      ),
    );
  }, []);

  return { habits, addHabit, deleteHabit, toggleToday };
}
