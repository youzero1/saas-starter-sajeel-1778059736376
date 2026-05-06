import { NavLink } from 'react-router-dom';
import { CheckSquare, StickyNote, Target, Zap } from 'lucide-react';
import styles from '@/components/layout/Sidebar.module.css';

const navItems = [
  { to: '/', label: 'Tasks', icon: CheckSquare, end: true },
  { to: '/notes', label: 'Notes', icon: StickyNote, end: false },
  { to: '/habits', label: 'Habits', icon: Target, end: false },
];

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>
        <div className={styles.brandIcon}>
          <Zap size={20} />
        </div>
        <span className={styles.brandName}>FocusFlow</span>
      </div>

      <nav className={styles.nav}>
        {navItems.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              isActive ? `${styles.navItem} ${styles.navItemActive}` : styles.navItem
            }
          >
            <Icon size={18} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className={styles.footer}>
        <p className={styles.footerText}>All data saved locally</p>
        <p className={styles.footerText}>🔒 Private & secure</p>
      </div>
    </aside>
  );
}
