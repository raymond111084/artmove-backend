const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    category: String,
    type: String,
    duration: Number,
    price: Number,
    color: String,
    emoji: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Course", courseSchema);
