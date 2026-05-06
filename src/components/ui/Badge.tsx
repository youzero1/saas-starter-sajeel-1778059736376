import clsx from 'clsx';
import styles from '@/components/ui/Badge.module.css';

type BadgeVariant = 'primary' | 'success' | 'warning' | 'danger' | 'neutral';

type BadgeProps = {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
};

export default function Badge({ children, variant = 'neutral', className }: BadgeProps) {
  return (
    <span className={clsx(styles.badge, styles[variant], className)}>
      {children}
    </span>
  );
}
