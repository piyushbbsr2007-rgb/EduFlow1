const mongoose = require('mongoose');

const CourseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please add a course title'],
      trim: true,
      maxlength: [120, 'Title cannot be more than 120 characters'],
    },
    description: {
      type: String,
      required: [true, 'Please add a course description'],
    },
    category: {
      type: String,
      required: [true, 'Please specify a category'],
      enum: [
        'Web Development',
        'Data Science & AI',
        'Mobile Development',
        'UI/UX Design',
        'Cloud & DevOps',
        'Cybersecurity',
        'Software Engineering',
        'Business & Tech',
      ],
      default: 'Web Development',
    },
    level: {
      type: String,
      enum: ['Beginner', 'Intermediate', 'Advanced', 'All Levels'],
      default: 'Beginner',
    },
    price: {
      type: Number,
      default: 0,
    },
    duration: {
      type: String,
      default: '8 Weeks',
    },
    thumbnail: {
      type: String,
      default: '',
    },
    instructor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    learningObjectives: [
      {
        type: String,
      },
    ],
    prerequisites: [
      {
        type: String,
      },
    ],
    enrolledStudents: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    status: {
      type: String,
      enum: ['published', 'draft', 'archived'],
      default: 'published',
    },
    rating: {
      type: Number,
      default: 4.8,
      min: [1, 'Rating must be at least 1'],
      max: [5, 'Rating cannot be more than 5'],
    },
    numReviews: {
      type: Number,
      default: 18,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Virtual for lectures
CourseSchema.virtual('lectures', {
  ref: 'Lecture',
  localField: '_id',
  foreignField: 'course',
  justOne: false,
});

// Virtual for materials
CourseSchema.virtual('materials', {
  ref: 'Material',
  localField: '_id',
  foreignField: 'course',
  justOne: false,
});

// Virtual for assignments
CourseSchema.virtual('assignments', {
  ref: 'Assignment',
  localField: '_id',
  foreignField: 'course',
  justOne: false,
});

// Virtual for quizzes
CourseSchema.virtual('quizzes', {
  ref: 'Quiz',
  localField: '_id',
  foreignField: 'course',
  justOne: false,
});

module.exports = mongoose.model('Course', CourseSchema);
