const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const cors = require('cors'); // <-- ADDED HERE, with other imports

// --- Load Config & Connect to DB ---
dotenv.config(); // Loads .env variables into process.env

// Connect to MongoDB
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1); // Exit with failure
  }
};
connectDB(); // Call the connection function (ONCE)

const app = express(); // Initialize Express (ONCE)

// --- Middlewares (Syllabus Topic 3) ---

// 1. Enable CORS for all routes
app.use(cors()); // <-- ADDED HERE, right at the top of middlewares

// 2. Built-in middleware to parse JSON request bodies
app.use(express.json());

// 3. Built-in middleware to parse URL-encoded bodies
app.use(express.urlencoded({ extended: false }));

// --- Routes (Syllabus Topic 4) ---
// Mount our routers.
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/notes', require('./routes/noteRoutes'));

// --- Basic Test Route ---
app.get('/', (req, res) => {
  res.send('UniNotes API is running...');
});

// --- Custom Error Handling Middleware (Syllabus Topic 3) ---
const errorHandler = (err, req, res, next) => {
  console.error(err.stack); // Log the error stack for debugging
  res.status(500).json({ // 500 Internal Server Error
    message: 'Something went wrong on the server!',
    error: err.message,
  });
};
app.use(errorHandler);

// --- Start Server ---
const PORT = process.env.PORT || 5000;
app.listen(
  PORT,
  console.log(`Server running on port ${PORT}`)
);