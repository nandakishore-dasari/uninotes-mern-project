const express = require('express');
const router = express.Router();
const {
  createNote,
  getAllNotes,
  getNoteById,
  deleteNote,
  upvoteNote,
} = require('../controllers/noteController');

// Import our auth middleware
const { protect } = require('../middleware/authMiddleware');

// --- Public Routes ---
// Anyone can see all notes or a single note
router.get('/', getAllNotes);
router.get('/:id', getNoteById);

// --- Protected Routes ---
// You must be logged in to create, delete, or upvote.
// The 'protect' middleware will run first.
router.post('/', protect, createNote);
router.delete('/:id', protect, deleteNote);
router.put('/:id/upvote', protect, upvoteNote);

module.exports = router;