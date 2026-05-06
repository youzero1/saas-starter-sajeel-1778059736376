import { useState } from 'react';
import { Plus, Trophy } from 'lucide-react';
import { useHabits } from '@/hooks/useHabits';
import HabitCard from '@/components/habits/HabitCard';
import HabitForm from '@/components/habits/HabitForm';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import EmptyState from '@/components/ui/EmptyState';
import styles from '@/pages/HabitsPage.module.css';

export default function HabitsPage() {
  const { habits, addHabit, deleteHabit, toggleToday, isCompletedToday } = useHabits();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const completedToday = habits.filter(isCompletedToday).length;
  const completionRate = habits.length > 0 ? Math.round((completedToday / habits.length) * 100) : 0;

  const handleAdd = (data: { name: string; description: string; icon: string; color: string; frequency: 'daily' | 'weekly' }) => {
    addHabit(data);
    setIsModalOpen(false);
  };

  return (
    <div className={styles.page}>
      <div className={styles.topBar}>
        {habits.length > 0 && (
          <div className={styles.progress}>
            <div className={styles.progressInfo}>
              <Trophy size={16} color="#f59e0b" />
              <span className={styles.progressText}>
                {completedToday} / {habits.length} completed today
              </span>
              <span className={styles.progressRate}>{completionRate}%</span>
            </div>
            <div className={styles.progressBar}>
              <div
                className={styles.progressFill}
                style={{ width: `${completionRate}%` }}
              />
            </div>
          </div>
        )}
        <Button variant="primary" onClick={() => setIsModalOpen(true)}>
          <Plus size={16} />
          New Habit
        </Button>
      </div>

      {habits.length === 0 ? (
        <EmptyState
          icon="🎯"
          title="No habits tracked yet"
          description="Build positive routines by tracking daily habits."
        />
      ) : (
        <div className={styles.list}>
          {habits.map((habit) => (
            <HabitCard
              key={habit.id}
              habit={habit}
              isCompletedToday={isCompletedToday(habit)}
              onToggle={toggleToday}
              onDelete={deleteHabit}
            />
          ))}
        </div>
      )}

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="New Habit">
        <HabitForm onSubmit={handleAdd} onCancel={() => setIsModalOpen(false)} />
      </Modal>
    </div>
  );
}
