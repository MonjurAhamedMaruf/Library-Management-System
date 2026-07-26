const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const User = require('./models/User');
const Book = require('./models/Book');
const Issue = require('./models/Issue'); // 👈 Issue Model Import

const app = express();
app.use(express.json());
app.use(cors());

// FIXED ADMIN CREDENTIALS
const FIXED_ADMIN_EMAIL = "admin@library.com";
const FIXED_ADMIN_PASSWORD = "adminsecretpassword123";

// MongoDB Connectivity
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Connected Successfully!'))
  .catch(err => console.error('MongoDB Connection Error:', err));

// 1. Registration Route (সবসময় student হিসেবে সেভ হবে)
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    
    if (email === FIXED_ADMIN_EMAIL) {
      return res.status(400).json({ message: 'This email is reserved for Admin!' });
    }

    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ message: 'User already exists' });

    const hashedPassword = await bcrypt.hash(password, 10);

    user = new User({
      name,
      email,
      password: hashedPassword,
      role: 'student'
    });

    await user.save();
    res.status(201).json({ message: 'User registered successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. Login Route (Admin & Student Check)
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // A. Check for Fixed Admin Credentials
    if (email === FIXED_ADMIN_EMAIL && password === FIXED_ADMIN_PASSWORD) {
      const token = jwt.sign({ id: 'fixed_admin_id', role: 'admin' }, process.env.JWT_SECRET, { expiresIn: '1d' });
      return res.json({ token, role: 'admin', name: 'System Admin' });
    }

    // B. Check Database for Student Users
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid Credentials' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid Credentials' });

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });

    res.json({ token, role: user.role, name: user.name });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. Get All Books
app.get('/api/books', async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 4. Add Book ( Both Routes Handled )
app.post(['/api/books', '/api/books/add'], async (req, res) => {
  try {
    const newBook = new Book(req.body);
    await newBook.save();
    res.status(201).json({ message: 'Book added successfully!', book: newBook });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 5. Issue Book & Fine Route
app.post('/api/issues/add', async (req, res) => {
  try {
    const newIssue = new Issue(req.body);
    await newIssue.save();
    res.status(201).json({ message: 'Book issued successfully!', issue: newIssue });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/issues', async (req, res) => {
  try {
    const issues = await Issue.find();
    res.json(issues);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));