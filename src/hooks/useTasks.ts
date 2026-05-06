import { useLocalStorage } from '@/hooks/useLocalStorage';
import { Task, Priority, TaskStatus } from '@/types';

function generateId(): string {
  return Math.random().toString(36).substr(2, 9) + Date.now().toString(36);
}

export function useTasks() {
  const [tasks, setTasks] = useLocalStorage<Task[]>('focusflow_tasks', []);

  const addTask = (data: { title: string; description: string; priority: Priority; dueDate: string; tags: string[] }) => {
    const newTask: Task = {
      id: generateId(),
      title: data.title,
      description: data.description,
      priority: data.priority,
      status: 'todo',
      createdAt: new Date().toISOString(),
      dueDate: data.dueDate,
      tags: data.tags,
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  const updateTask = (id: string, updates: Partial<Task>) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...updates } : t)));
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const setStatus = (id: string, status: TaskStatus) => {
    updateTask(id, { status });
  };

  const getByStatus = (status: TaskStatus) => tasks.filter((t) => t.status === status);

  return { tasks, addTask, updateTask, deleteTask, setStatus, getByStatus };
}
