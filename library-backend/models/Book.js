const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  isbn: { type: String },
  publisher: { type: String },
  year: { type: Number },
  copies: { type: Number, required: true, default: 1 }
}, { timestamps: true });

module.exports = mongoose.model('Book', bookSchema);