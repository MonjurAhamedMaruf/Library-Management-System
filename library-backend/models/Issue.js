const mongoose = require('mongoose');

const issueSchema = new mongoose.Schema({
  bookTitle: { type: String, required: true },
  memberId: { type: String, required: true },
  issueDate: { type: Date, default: Date.now },
  dueDate: { type: Date, required: true },
  returnDate: { type: Date, default: null },
  fineAmount: { type: Number, default: 0 },
  status: { type: String, enum: ['Issued', 'Returned'], default: 'Issued' }
});

module.exports = mongoose.model('Issue', issueSchema);