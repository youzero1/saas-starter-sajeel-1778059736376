import { Trash2, Pin } from 'lucide-react';
import clsx from 'clsx';
import styles from '@/components/notes/NoteCard.module.css';
import { Note } from '@/types';

type NoteCardProps = {
  note: Note;
  onDelete: (id: string) => void;
  onTogglePin: (id: string) => void;
  onClick: (note: Note) => void;
};

export default function NoteCard({ note, onDelete, onTogglePin, onClick }: NoteCardProps) {
  const updated = new Date(note.updatedAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div
      className={styles.card}
      style={{ backgroundColor: note.color }}
      onClick={() => onClick(note)}
    >
      <div className={styles.top}>
        <h3 className={styles.title}>{note.title || 'Untitled'}</h3>
        <div className={styles.actions} onClick={(e) => e.stopPropagation()}>
          <button
            className={clsx(styles.iconBtn, note.pinned && styles.pinned)}
            onClick={() => onTogglePin(note.id)}
            title={note.pinned ? 'Unpin' : 'Pin'}
          >
            <Pin size={14} />
          </button>
          <button
            className={clsx(styles.iconBtn, styles.deleteBtn)}
            onClick={() => onDelete(note.id)}
            title="Delete note"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>
      <p className={styles.content}>{note.content}</p>
      <span className={styles.date}>{updated}</span>
    </div>
  );
}
