// frontend/src/App.jsx
// The main component — ties everything together.
// It manages the state (the list of notes, which note is being edited)
// and passes functions down to NoteForm and NoteList.

import { useState, useEffect } from 'react';
import NoteForm from './components/NoteForm';
import NoteList from './components/NoteList';
import { fetchNotes, createNote, updateNote, deleteNote } from './api/notes';

function App() {
  const [notes, setNotes] = useState([]);       // array of all notes
  const [editingNote, setEditingNote] = useState(null); // note being edited (or null)
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Load all notes when the app first opens
  useEffect(() => {
    loadNotes();
  }, []);

  const loadNotes = async () => {
    try {
      setLoading(true);
      const data = await fetchNotes();
      setNotes(data);
    } catch (err) {
      setError('Failed to load notes. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  // Called by NoteForm when the form is submitted
  const handleSubmit = async (noteData) => {
    if (editingNote) {
      // We are editing — call update
      const updated = await updateNote(editingNote._id, noteData);
      setNotes(notes.map((n) => (n._id === updated._id ? updated : n)));
      setEditingNote(null);
    } else {
      // We are creating — call create
      const created = await createNote(noteData);
      setNotes([created, ...notes]); // add to top of list
    }
  };

  // Called by NoteList Edit button
  const handleEdit = (note) => {
    setEditingNote(note);
    window.scrollTo(0, 0); // scroll back to the form
  };

  // Called by NoteList Delete button
  const handleDelete = async (id) => {
    if (!window.confirm('Delete this note?')) return;
    await deleteNote(id);
    setNotes(notes.filter((n) => n._id !== id)); // remove from list
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        {/* Header */}
        <header style={styles.header}>
          <h1 style={styles.title}>📝 My Notes App</h1>
          <p style={styles.subtitle}>MERN Stack — powered by MongoDB + Express + React + Node.js</p>
        </header>

        {/* Error message (if backend is down or something fails) */}
        {error && (
          <div style={styles.errorBox}>
            ⚠️ {error}
            <button onClick={loadNotes} style={styles.retryBtn}>Retry</button>
          </div>
        )}

        {/* Form — for adding or editing notes */}
        <NoteForm
          editingNote={editingNote}
          onSubmit={handleSubmit}
          onCancel={() => setEditingNote(null)}
        />

        {/* Notes list */}
        {loading ? (
          <p style={{ textAlign: 'center', color: '#888' }}>Loading notes...</p>
        ) : (
          <NoteList notes={notes} onEdit={handleEdit} onDelete={handleDelete} />
        )}
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight: '100vh', background: '#f3f4f6', padding: '24px 16px' },
  container: { maxWidth: '900px', margin: '0 auto' },
  header: { marginBottom: '24px', textAlign: 'center' },
  title: { fontSize: '28px', margin: '0 0 8px', color: '#1f2937' },
  subtitle: { color: '#6b7280', fontSize: '14px', margin: 0 },
  errorBox: {
    background: '#fee2e2',
    border: '1px solid #fca5a5',
    borderRadius: '8px',
    padding: '12px 16px',
    marginBottom: '16px',
    color: '#991b1b',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  retryBtn: {
    marginLeft: 'auto',
    padding: '4px 12px',
    background: '#fff',
    border: '1px solid #fca5a5',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '13px',
    color: '#991b1b',
  },
};

export default App;
