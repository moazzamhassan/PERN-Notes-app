// backend/controllers/notesController.js
// Controllers using Sequelize for PostgreSQL

const Note = require('../models/Note');

// GET /api/notes — fetch all notes
const getAllNotes = async (req, res) => {
  try {
    const notes = await Note.findAll({
      order: [['created_at', 'DESC']] // newest first
    });
    res.status(200).json(notes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST /api/notes — create a new note
const createNote = async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: 'Title and content are required' });
    }

    const note = await Note.create({
      title: title.trim(),
      content: content.trim()
    });

    res.status(201).json(note);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// PUT /api/notes/:id — update a note by ID
const updateNote = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content } = req.body;

    // Find the note
    const note = await Note.findByPk(id); // findByPk = find by primary key

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    // Update fields
    note.title = title.trim();
    note.content = content.trim();
    
    // Save changes
    await note.save();

    res.status(200).json(note);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE /api/notes/:id — delete a note by ID
const deleteNote = async (req, res) => {
  try {
    const { id } = req.params;

    const note = await Note.findByPk(id);

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    await note.destroy(); // Sequelize's delete method

    res.status(200).json({ message: 'Note deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAllNotes, createNote, updateNote, deleteNote };