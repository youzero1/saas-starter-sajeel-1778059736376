import { useLocation } from 'react-router-dom';
import styles from '@/components/layout/Header.module.css';

const pageTitles: Record<string, { title: string; subtitle: string }> = {
  '/': { title: 'Task Manager', subtitle: 'Stay focused and get things done' },
  '/notes': { title: 'Quick Notes', subtitle: 'Capture your thoughts instantly' },
  '/habits': { title: 'Habit Tracker', subtitle: 'Build lasting daily routines' },
};

export default function Header() {
  const { pathname } = useLocation();
  const page = pageTitles[pathname] ?? { title: 'FocusFlow', subtitle: '' };

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <h1 className={styles.title}>{page.title}</h1>
        <p className={styles.subtitle}>{page.subtitle}</p>
      </div>
      <div className={styles.right}>
        <span className={styles.date}>{today}</span>
      </div>
    </header>
  );
}
