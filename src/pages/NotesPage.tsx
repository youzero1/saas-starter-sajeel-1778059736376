import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useNotes } from '@/hooks/useNotes';
import NoteCard from '@/components/notes/NoteCard';
import NoteEditor from '@/components/notes/NoteEditor';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import EmptyState from '@/components/ui/EmptyState';
import styles from '@/pages/NotesPage.module.css';
import { Note } from '@/types';

export default function NotesPage() {
  const { addNote, updateNote, deleteNote, togglePin, pinnedNotes, unpinnedNotes } = useNotes();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);

  const handleCreate = (data: { title: string; content: string }) => {
    addNote(data);
    setIsModalOpen(false);
  };

  const handleSave = (id: string, updates: { title: string; content: string }) => {
    updateNote(id, updates);
    setEditingNote(null);
  };

  const handleNoteClick = (note: Note) => {
    setEditingNote(note);
  };

  const totalNotes = pinnedNotes.length + unpinnedNotes.length;

  return (
    <div className={styles.page}>
      <div className={styles.topBar}>
        <p className={styles.count}>{totalNotes} note{totalNotes !== 1 ? 's' : ''}</p>
        <Button variant="primary" onClick={() => setIsModalOpen(true)}>
          <Plus size={16} />
          New Note
        </Button>
      </div>

      {totalNotes === 0 ? (
        <EmptyState
          icon="📝"
          title="No notes yet"
          description="Capture your thoughts, ideas, and reminders."
        />
      ) : (
        <>
          {pinnedNotes.length > 0 && (
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>📌 Pinned</h2>
              <div className={styles.grid}>
                {pinnedNotes.map((note) => (
                  <NoteCard
                    key={note.id}
                    note={note}
                    onDelete={deleteNote}
                    onTogglePin={togglePin}
                    onClick={handleNoteClick}
                  />
                ))}
              </div>
            </section>
          )}
          {unpinnedNotes.length > 0 && (
            <section className={styles.section}>
              {pinnedNotes.length > 0 && <h2 className={styles.sectionTitle}>All Notes</h2>}
              <div className={styles.grid}>
                {unpinnedNotes.map((note) => (
                  <NoteCard
                    key={note.id}
                    note={note}
                    onDelete={deleteNote}
                    onTogglePin={togglePin}
                    onClick={handleNoteClick}
                  />
                ))}
              </div>
            </section>
          )}
        </>
      )}

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="New Note">
        <NoteEditor
          note={null}
          onSave={handleSave}
          onCreate={handleCreate}
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>

      <Modal
        isOpen={editingNote !== null}
        onClose={() => setEditingNote(null)}
        title="Edit Note"
      >
        <NoteEditor
          note={editingNote}
          onSave={handleSave}
          onCreate={handleCreate}
          onCancel={() => setEditingNote(null)}
        />
      </Modal>
    </div>
  );
}
