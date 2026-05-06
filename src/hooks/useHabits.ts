import { useLocalStorage } from '@/hooks/useLocalStorage';
import { Habit } from '@/types';

function generateId(): string {
  return Math.random().toString(36).substr(2, 9) + Date.now().toString(36);
}

function getTodayStr(): string {
  return new Date().toISOString().split('T')[0];
}

export function useHabits() {
  const [habits, setHabits] = useLocalStorage<Habit[]>('focusflow_habits', []);

  const addHabit = (data: { name: string; description: string; icon: string; color: string; frequency: 'daily' | 'weekly' }) => {
    const newHabit: Habit = {
      id: generateId(),
      name: data.name,
      description: data.description,
      icon: data.icon,
      color: data.color,
      frequency: data.frequency,
      completedDates: [],
      createdAt: new Date().toISOString(),
      streak: 0,
    };
    setHabits((prev) => [newHabit, ...prev]);
  };

  const deleteHabit = (id: string) => {
    setHabits((prev) => prev.filter((h) => h.id !== id));
  };

  const toggleToday = (id: string) => {
    const today = getTodayStr();
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id !== id) return h;
        const already = h.completedDates.includes(today);
        const newDates = already
          ? h.completedDates.filter((d) => d !== today)
          : [...h.completedDates, today];
        const streak = calculateStreak(newDates);
        return { ...h, completedDates: newDates, streak };
      })
    );
  };

  const isCompletedToday = (habit: Habit): boolean => {
    return habit.completedDates.includes(getTodayStr());
  };

  return { habits, addHabit, deleteHabit, toggleToday, isCompletedToday };
}

function calculateStreak(dates: string[]): number {
  if (dates.length === 0) return 0;
  const sorted = [...dates].sort((a, b) => b.localeCompare(a));
  const today = getTodayStr();
  let streak = 0;
  let current = today;
  for (const d of sorted) {
    if (d === current) {
      streak++;
      const dt = new Date(current);
      dt.setDate(dt.getDate() - 1);
      current = dt.toISOString().split('T')[0];
    } else {
      break;
    }
  }
  return streak;
}
