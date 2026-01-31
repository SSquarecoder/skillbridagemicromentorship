const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Course title is required'],
  },
  description: {
    type: String,
    required: [true, 'Course description is required'],
  },
  mentorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Mentor ID is required'],
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    default: 0,
  },
  content: {
    type: String,
    required: [true, 'Course content is required'],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Course', courseSchema);
