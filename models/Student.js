const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true }, 
  name: { type: String, required: true },
  phone: String,
  balance: { type: Number, default: 0 }, 
  notes: String,
}, { timestamps: true });

module.exports = mongoose.model('Student', studentSchema);
