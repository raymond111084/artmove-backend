const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  courseId: { type: String, required: true }, 
  studentId: { type: String, required: true }, 
  date: { type: Date, required: true }, 
  status: { 
    type: String, 
    enum: ['confirmed', 'cancelled', 'completed'], 
    default: 'confirmed' 
  },
  note: String
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);
