export interface Habit {
  id: string;
  name: string;
  color: string;
  createdAt: string; // ISO date string YYYY-MM-DD
  completions: string[]; // ISO date strings of completed days
}

export type HabitStore = Habit[];
