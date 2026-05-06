import { useState } from 'react';
import Button from '@/components/ui/Button';
import styles from '@/components/habits/HabitForm.module.css';

type HabitFormProps = {
  onSubmit: (data: { name: string; description: string; icon: string; color: string; frequency: 'daily' | 'weekly' }) => void;
  onCancel: () => void;
};

const ICONS = ['💪', '📚', '🏃', '🧘', '💧', '🥗', '😴', '✍️', '🎯', '🎵', '🌿', '🛠️'];
const COLORS = ['#7c6ff7', '#22c55e', '#f59e0b', '#ef4444', '#3b82f6', '#ec4899', '#14b8a6', '#f97316'];

export default function HabitForm({ onSubmit, onCancel }: HabitFormProps) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [icon, setIcon] = useState('💪');
  const [color, setColor] = useState('#7c6ff7');
  const [frequency, setFrequency] = useState<'daily' | 'weekly'>('daily');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSubmit({ name: name.trim(), description: description.trim(), icon, color, frequency });
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.field}>
        <label className={styles.label}>Habit Name *</label>
        <input
          className={styles.input}
          type="text"
          placeholder="e.g. Morning Exercise"
          value={name}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
          autoFocus
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Description</label>
        <input
          className={styles.input}
          type="text"
          placeholder="Brief description..."
          value={description}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDescription(e.target.value)}
        />
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label}>Icon</label>
          <div className={styles.iconGrid}>
            {ICONS.map((ic) => (
              <button
                key={ic}
                type="button"
                className={`${styles.iconBtn} ${icon === ic ? styles.iconBtnActive : ''}`}
                onClick={() => setIcon(ic)}
              >
                {ic}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Color</label>
          <div className={styles.colorGrid}>
            {COLORS.map((c) => (
              <button
                key={c}
                type="button"
                className={`${styles.colorBtn} ${color === c ? styles.colorBtnActive : ''}`}
                style={{ backgroundColor: c }}
                onClick={() => setColor(c)}
                title={c}
              />
            ))}
          </div>
        </div>
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Frequency</label>
        <div className={styles.freqGroup}>
          {(['daily', 'weekly'] as const).map((f) => (
            <button
              key={f}
              type="button"
              className={`${styles.freqBtn} ${frequency === f ? styles.freqBtnActive : ''}`}
              onClick={() => setFrequency(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.actions}>
        <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>
        <Button type="submit" variant="primary">Add Habit</Button>
      </div>
    </form>
  );
}
