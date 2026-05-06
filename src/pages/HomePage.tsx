import { useState } from 'react';
import { Plus, CheckCircle, Clock, Circle } from 'lucide-react';
import { useTasks } from '@/hooks/useTasks';
import TaskCard from '@/components/tasks/TaskCard';
import TaskForm from '@/components/tasks/TaskForm';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import EmptyState from '@/components/ui/EmptyState';
import styles from '@/pages/HomePage.module.css';
import { Priority } from '@/types';

type FilterTab = 'all' | 'todo' | 'in-progress' | 'done';

export default function HomePage() {
  const { tasks, addTask, deleteTask, setStatus } = useTasks();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<FilterTab>('all');

  const filteredTasks = activeTab === 'all' ? tasks : tasks.filter((t) => t.status === activeTab);

  const counts = {
    all: tasks.length,
    todo: tasks.filter((t) => t.status === 'todo').length,
    'in-progress': tasks.filter((t) => t.status === 'in-progress').length,
    done: tasks.filter((t) => t.status === 'done').length,
  };

  const handleAdd = (data: { title: string; description: string; priority: Priority; dueDate: string; tags: string[] }) => {
    addTask(data);
    setIsModalOpen(false);
  };

  const tabs: { key: FilterTab; label: string; icon: React.ReactNode }[] = [
    { key: 'all', label: 'All', icon: <Circle size={14} /> },
    { key: 'todo', label: 'To Do', icon: <Circle size={14} /> },
    { key: 'in-progress', label: 'In Progress', icon: <Clock size={14} /> },
    { key: 'done', label: 'Done', icon: <CheckCircle size={14} /> },
  ];

  return (
    <div className={styles.page}>
      <div className={styles.topBar}>
        <div className={styles.statsRow}>
          <div className={styles.stat}>
            <span className={styles.statNum}>{counts.all}</span>
            <span className={styles.statLabel}>Total</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNum}>{counts.todo}</span>
            <span className={styles.statLabel}>To Do</span>
          </div>
          <div className={styles.stat}>
            <span className={`${styles.statNum} ${styles.inProgress}`}>{counts['in-progress']}</span>
            <span className={styles.statLabel}>In Progress</span>
          </div>
          <div className={styles.stat}>
            <span className={`${styles.statNum} ${styles.done}`}>{counts.done}</span>
            <span className={styles.statLabel}>Done</span>
          </div>
        </div>
        <Button variant="primary" onClick={() => setIsModalOpen(true)}>
          <Plus size={16} />
          New Task
        </Button>
      </div>

      <div className={styles.tabs}>
        {tabs.map(({ key, label, icon }) => (
          <button
            key={key}
            className={`${styles.tab} ${activeTab === key ? styles.tabActive : ''}`}
            onClick={() => setActiveTab(key)}
          >
            {icon}
            <span>{label}</span>
            <span className={styles.tabCount}>{counts[key]}</span>
          </button>
        ))}
      </div>

      {filteredTasks.length === 0 ? (
        <EmptyState
          icon="📋"
          title="No tasks here"
          description={activeTab === 'all' ? 'Add your first task to get started!' : `No tasks with status "${activeTab}".`}
        />
      ) : (
        <div className={styles.grid}>
          {filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onStatusChange={setStatus}
              onDelete={deleteTask}
            />
          ))}
        </div>
      )}

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add New Task">
        <TaskForm onSubmit={handleAdd} onCancel={() => setIsModalOpen(false)} />
      </Modal>
    </div>
  );
}
