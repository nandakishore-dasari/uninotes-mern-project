const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a title'],
    trim: true,
  },
  description: {
    type: String,
    required: false,
  },
  subject: {
    type: String,
    required: [true, 'Please add a subject (e.g., CS101)'],
  },
  upvotes: {
    type: Number,
    default: 0,
  },
  // This is the relationship!
  // It links this note to a User model's unique ID.
  author: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User', // This 'ref' tells Mongoose to look at the 'User' model
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Note', noteSchema);