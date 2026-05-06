import { useState } from 'react';
import Button from '@/components/ui/Button';
import styles from '@/components/notes/NoteEditor.module.css';
import { Note } from '@/types';

type NoteEditorProps = {
  note: Note | null;
  onSave: (id: string, updates: { title: string; content: string }) => void;
  onCreate: (data: { title: string; content: string }) => void;
  onCancel: () => void;
};

export default function NoteEditor({ note, onSave, onCreate, onCancel }: NoteEditorProps) {
  const [title, setTitle] = useState(note ? note.title : '');
  const [content, setContent] = useState(note ? note.content : '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() && !title.trim()) return;
    if (note) {
      onSave(note.id, { title: title.trim(), content: content.trim() });
    } else {
      onCreate({ title: title.trim(), content: content.trim() });
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        className={styles.titleInput}
        type="text"
        placeholder="Note title..."
        value={title}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTitle(e.target.value)}
        autoFocus
      />
      <textarea
        className={styles.contentInput}
        placeholder="Write your note here..."
        value={content}
        onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setContent(e.target.value)}
        rows={8}
      />
      <div className={styles.actions}>
        <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>
        <Button type="submit" variant="primary">
          {note ? 'Save Changes' : 'Create Note'}
        </Button>
      </div>
    </form>
  );
}
