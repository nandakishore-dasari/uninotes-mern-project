const Note = require('../models/NoteModel');

// @desc    Create a new note
// @route   POST /api/notes
exports.createNote = async (req, res) => {
  try {
    const { title, description, subject } = req.body; // Syllabus Topic 1

    if (!title || !subject) {
      return res.status(400).json({ message: 'Title and subject are required' });
    }

    const note = await Note.create({
      title,
      description,
      subject,
      author: req.user.id, // We get this from our auth middleware!
    });

    res.status(201).json(note);
  } catch (err) {
    res.status(500).json({ message: 'Server Error', error: err.message });
  }
};

// @desc    Get all notes (with filtering)
// @route   GET /api/notes
exports.getAllNotes = async (req, res) => {
  try {
    // This is how you handle query params! (Syllabus Topic 6)
    // Example: GET /api/notes?subject=CS101
    const filter = {};
    if (req.query.subject) {
      filter.subject = req.query.subject;
    }

    const notes = await Note.find(filter)
      .populate('author', 'username email') // This 'populates' the author field
      .sort({ createdAt: -1 }); // Show newest first

    res.status(200).json(notes);
  } catch (err) {
    res.status(500).json({ message: 'Server Error', error: err.message });
  }
};

// @desc    Get a single note by its ID
// @route   GET /api/notes/:id
exports.getNoteById = async (req, res) => {
  try {
    // This is how you handle route params! (Syllabus Topic 4)
    const note = await Note.findById(req.params.id).populate('author', 'username');

    if (!note) {
      return res.status(404).json({ message: 'Note not found' }); // 404 Not Found
    }

    res.status(200).json(note);
  } catch (err) {
    res.status(500).json({ message: 'Server Error', error: err.message });
  }
};

// @desc    Delete a note
// @route   DELETE /api/notes/:id
exports.deleteNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    // Authorization check: Is this the user who WROTE the note?
    if (note.author.toString() !== req.user.id) {
      return res.status(403).json({ message: 'User not authorized' }); // 403 Forbidden
    }

    await note.deleteOne(); // Use .deleteOne() or .remove()
    res.status(200).json({ message: 'Note removed' });
  } catch (err) {
    res.status(500).json({ message: 'Server Error', error: err.message });
  }
};

// @desc    Upvote a note
// @route   PUT /api/notes/:id/upvote
exports.upvoteNote = async (req, res) => {
  try {
    // Find the note and increment its 'upvotes' field by 1
    const note = await Note.findByIdAndUpdate(
      req.params.id,
      { $inc: { upvotes: 1 } }, // $inc is a MongoDB atomic operator
      { new: true } // 'new: true' returns the updated document
    );

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    res.status(200).json(note);
  } catch (err) {
    res.status(500).json({ message: 'Server Error', error: err.message });
  }
};