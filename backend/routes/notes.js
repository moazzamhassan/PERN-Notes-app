// backend/routes/notes.js
// This file maps URL paths to controller functions.
// Think of routes like a menu — they say "for this URL, call this function."

const express = require('express');
const router = express.Router();
const {
  getAllNotes,
  createNote,
  updateNote,
  deleteNote,
} = require('../controllers/notesController');

// GET  /api/notes        → get all notes
// POST /api/notes        → create a new note
// PUT  /api/notes/:id    → update note with this ID
// DELETE /api/notes/:id  → delete note with this ID

router.get('/', getAllNotes);
router.post('/', createNote);
router.put('/:id', updateNote);
router.delete('/:id', deleteNote);

module.exports = router;
