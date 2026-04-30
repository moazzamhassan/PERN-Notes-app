// frontend/src/components/NoteList.jsx
// Renders all notes. Each note has Edit and Delete buttons.

function NoteList({ notes, onEdit, onDelete }) {
  if (notes.length === 0) {
    return (
      <div style={styles.empty}>
        <p>No notes yet. Add your first note above!</p>
      </div>
    );
  }

  return (
    <div>
      <h2 style={styles.heading}>📋 All Notes ({notes.length})</h2>
      <div style={styles.grid}>
        {notes.map((note) => (
          <div key={note._id} style={styles.card}>
            <h3 style={styles.title}>{note.title}</h3>
            <p style={styles.content}>{note.content}</p>
            <p style={styles.date}>
              {new Date(note.createdAt).toLocaleDateString()}
            </p>
            <div style={styles.buttons}>
              <button
                onClick={() => onEdit(note)}
                style={styles.btnEdit}
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(note._id)}
                style={styles.btnDelete}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  heading: { fontSize: '18px', color: '#333', marginBottom: '16px' },
  empty: { textAlign: 'center', padding: '40px', color: '#888', background: '#f9f9f9', borderRadius: '8px' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' },
  card: {
    background: '#fff',
    border: '1px solid #e5e7eb',
    borderRadius: '8px',
    padding: '16px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
  },
  title: { margin: '0 0 8px', fontSize: '16px', color: '#111' },
  content: { margin: '0 0 8px', fontSize: '14px', color: '#555', lineHeight: '1.5' },
  date: { margin: '0 0 12px', fontSize: '12px', color: '#9ca3af' },
  buttons: { display: 'flex', gap: '8px' },
  btnEdit: {
    padding: '6px 12px',
    background: '#f59e0b',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '13px',
  },
  btnDelete: {
    padding: '6px 12px',
    background: '#ef4444',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '13px',
  },
};

export default NoteList;
