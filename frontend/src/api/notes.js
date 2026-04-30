// frontend/src/api/notes.js
// All HTTP calls to the backend live here.
// This is the ONLY place where you hardcode "/api/notes".
// If you change the URL later, you change it in ONE place.

import axios from 'axios';

// Base URL for all note API calls
const API_URL = '/api/notes';

// Fetch all notes
export const fetchNotes = async () => {
  const response = await axios.get(API_URL);
  return response.data; // returns an array of note objects
};

// Create a new note
// noteData = { title: "...", content: "..." }
export const createNote = async (noteData) => {
  const response = await axios.post(API_URL, noteData);
  return response.data; // returns the created note object
};

// Update a note by ID
export const updateNote = async (id, noteData) => {
  const response = await axios.put(`${API_URL}/${id}`, noteData);
  return response.data;
};

// Delete a note by ID
export const deleteNote = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
};
