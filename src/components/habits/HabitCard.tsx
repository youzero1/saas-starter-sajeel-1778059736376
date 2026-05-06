import { Trash2, Flame } from 'lucide-react';
import clsx from 'clsx';
import styles from '@/components/habits/HabitCard.module.css';
import { Habit } from '@/types';

type HabitCardProps = {
  habit: Habit;
  isCompletedToday: boolean;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

export default function HabitCard({ habit, isCompletedToday, onToggle, onDelete }: HabitCardProps) {
  const last7 = getLast7Days();

  return (
    <div className={clsx(styles.card, isCompletedToday && styles.completed)}>
      <div className={styles.left}>
        <div className={styles.iconWrap} style={{ backgroundColor: habit.color + '22', color: habit.color }}>
          <span className={styles.icon}>{habit.icon}</span>
        </div>
        <div className={styles.info}>
          <h3 className={styles.name}>{habit.name}</h3>
          {habit.description && <p className={styles.desc}>{habit.description}</p>}
          <div className={styles.streak}>
            <Flame size={13} color="#f59e0b" />
            <span>{habit.streak} day streak</span>
          </div>
        </div>
      </div>

      <div className={styles.right}>
        <div className={styles.history}>
          {last7.map((dateStr) => {
            const done = habit.completedDates.includes(dateStr);
            return (
              <div
                key={dateStr}
                className={clsx(styles.dot, done && styles.dotDone)}
                style={done ? { backgroundColor: habit.color } : {}}
                title={dateStr}
              />
            );
          })}
        </div>
        <div className={styles.actions}>
          <button
            className={clsx(styles.checkBtn, isCompletedToday && styles.checkBtnDone)}
            onClick={() => onToggle(habit.id)}
            style={isCompletedToday ? { backgroundColor: habit.color, borderColor: habit.color } : {}}
            title={isCompletedToday ? 'Mark incomplete' : 'Mark complete'}
          >
            {isCompletedToday ? '✓' : ''}
          </button>
          <button
            className={styles.deleteBtn}
            onClick={() => onDelete(habit.id)}
            title="Delete habit"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}

function getLast7Days(): string[] {
  const days: string[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push(d.toISOString().split('T')[0]);
  }
  return days;
}
