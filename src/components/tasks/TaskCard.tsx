import { Trash2, Calendar, Tag } from 'lucide-react';
import clsx from 'clsx';
import Badge from '@/components/ui/Badge';
import styles from '@/components/tasks/TaskCard.module.css';
import { Task, TaskStatus } from '@/types';

type TaskCardProps = {
  task: Task;
  onStatusChange: (id: string, status: TaskStatus) => void;
  onDelete: (id: string) => void;
};

const priorityVariant = { low: 'success', medium: 'warning', high: 'danger' } as const;
const statusOptions: { value: TaskStatus; label: string }[] = [
  { value: 'todo', label: 'To Do' },
  { value: 'in-progress', label: 'In Progress' },
  { value: 'done', label: 'Done' },
];

export default function TaskCard({ task, onStatusChange, onDelete }: TaskCardProps) {
  const isOverdue = task.dueDate && task.status !== 'done' && new Date(task.dueDate) < new Date();

  return (
    <div className={clsx(styles.card, task.status === 'done' && styles.done)}>
      <div className={styles.top}>
        <div className={styles.meta}>
          <Badge variant={priorityVariant[task.priority]}>
            {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
          </Badge>
          {isOverdue && <Badge variant="danger">Overdue</Badge>}
        </div>
        <button
          className={styles.deleteBtn}
          onClick={() => onDelete(task.id)}
          title="Delete task"
        >
          <Trash2 size={15} />
        </button>
      </div>

      <h3 className={styles.title}>{task.title}</h3>
      {task.description && <p className={styles.description}>{task.description}</p>}

      <div className={styles.bottom}>
        <div className={styles.info}>
          {task.dueDate && (
            <span className={clsx(styles.infoItem, isOverdue && styles.overdue)}>
              <Calendar size={13} />
              {new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </span>
          )}
          {task.tags.length > 0 && (
            <span className={styles.infoItem}>
              <Tag size={13} />
              {task.tags.slice(0, 2).join(', ')}
            </span>
          )}
        </div>
        <select
          className={styles.statusSelect}
          value={task.status}
          onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
            onStatusChange(task.id, e.target.value as TaskStatus)
          }
        >
          {statusOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>
    </div>
  );
}
