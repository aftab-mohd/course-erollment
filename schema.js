const mongoose = require('mongoose');

// ---------------------------
// Course Schema
// ---------------------------
const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  durationWeeks: {
    type: Number,
    required: true,
    min: 1
  },
  instructor: {
    type: String,
    required: true,
    trim: true
  }
});

// Compile Course model
const Course = mongoose.model('Course', courseSchema);

// ---------------------------
// Student Schema
// ---------------------------
const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email']
  },
  enrollmentDate: {
    type: Date,
    default: Date.now
  },
  courses: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Course'
  }]
});

// Compile Student model
const Student = mongoose.model('Student', studentSchema);

// Export the models
module.exports = {
  Student,
  Course
};
