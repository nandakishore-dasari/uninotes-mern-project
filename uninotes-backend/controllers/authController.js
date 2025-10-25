const User = require('../models/UserModel');
const jwt = require('jsonwebtoken');

// Helper function to create a token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

// @desc    Register a new user
// @route   POST /api/auth/register
exports.registerUser = async (req, res, next) => {
  try {
    const { username, email, password } = req.body;

    // 1. Validation (Syllabus Topic 6)
    if (!username || !email || !password) {
      return res.status(400).json({ message: 'Please enter all fields' }); // 400 Bad Request
    }

    // 2. Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // 3. Create new user (our 'pre-save' hook will hash the password)
    const user = await User.create({
      username,
      email,
      password,
    });

    // 4. Send response with token (Syllabus Topic 2)
    res.status(201).json({ // 201 Created
      message: 'User registered successfully',
      token: generateToken(user._id),
      username: user.username,
    });
  } catch (err) {
    res.status(500).json({ message: 'Server Error', error: err.message });
  }
};

// @desc    Authenticate a user (login)
// @route   POST /api/auth/login
exports.loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // 1. Find user by email
    const user = await User.findOne({ email });

    // 2. Check user and password
    if (user && (await user.matchPassword(password))) {
      // 3. Send token
      res.status(200).json({ // 200 OK
        message: 'Login successful',
        token: generateToken(user._id),
        username: user.username,
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' }); // 401 Unauthorized
    }
  } catch (err) {
    res.status(500).json({ message: 'Server Error', error: err.message });
  }
};