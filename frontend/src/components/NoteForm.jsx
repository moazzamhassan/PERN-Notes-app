// frontend/src/components/NoteForm.jsx
// This component renders the form for adding/editing notes.
// It receives an "onSubmit" function from the parent (App.jsx)
// and calls it when the form is submitted.

import { useState, useEffect } from 'react';

// editingNote: if provided, we are in "edit mode" — the form pre-fills
// onSubmit: called with { title, content } when the form is submitted
// onCancel: called when the user cancels editing
function NoteForm({ editingNote, onSubmit, onCancel }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // If editingNote changes (user clicked Edit on a note),
  // pre-fill the form with that note's data
  useEffect(() => {
    if (editingNote) {
      setTitle(editingNote.title);
      setContent(editingNote.content);
    } else {
      setTitle('');
      setContent('');
    }
  }, [editingNote]);

  const handleSubmit = async (e) => {
    e.preventDefault(); // prevent page reload on form submit
    setError('');

    if (!title.trim() || !content.trim()) {
      setError('Both title and content are required');
      return;
    }

    setLoading(true);
    try {
      await onSubmit({ title: title.trim(), content: content.trim() });
      // Clear form after successful submit
      setTitle('');
      setContent('');
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>
        {editingNote ? '✏️ Edit Note' : '➕ Add New Note'}
      </h2>

      {error && <p style={styles.error}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <div style={styles.field}>
          <label style={styles.label}>Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter note title..."
            style={styles.input}
            disabled={loading}
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Content</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Enter note content..."
            rows={4}
            style={{ ...styles.input, resize: 'vertical' }}
            disabled={loading}
          />
        </div>

        <div style={styles.buttons}>
          <button type="submit" style={styles.btnPrimary} disabled={loading}>
            {loading ? 'Saving...' : editingNote ? 'Update Note' : 'Add Note'}
          </button>

          {editingNote && (
            <button
              type="button"
              onClick={onCancel}
              style={styles.btnSecondary}
              disabled={loading}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

const styles = {
  container: {
    background: '#ffffff',
    border: '1px solid #e0e0e0',
    borderRadius: '8px',
    padding: '24px',
    marginBottom: '24px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
  },
  heading: { margin: '0 0 16px', fontSize: '18px', color: '#333' },
  field: { marginBottom: '12px' },
  label: { display: 'block', marginBottom: '4px', fontWeight: '500', color: '#555', fontSize: '14px' },
  input: {
    width: '100%',
    padding: '10px 12px',
    border: '1px solid #ccc',
    borderRadius: '6px',
    fontSize: '14px',
    boxSizing: 'border-box',
    fontFamily: 'inherit',
  },
  error: { color: '#c0392b', background: '#fdf0ed', padding: '8px 12px', borderRadius: '4px', fontSize: '13px', marginBottom: '12px' },
  buttons: { display: 'flex', gap: '8px', marginTop: '16px' },
  btnPrimary: {
    padding: '10px 20px',
    background: '#2563eb',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
  },
  btnSecondary: {
    padding: '10px 20px',
    background: '#f3f4f6',
    color: '#374151',
    border: '1px solid #d1d5db',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
  },
};

export default NoteForm;
