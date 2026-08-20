const Course = require('../models/Course');
const User = require('../models/User');
const Progress = require('../models/Progress');
const Notification = require('../models/Notification');

// @desc    Get all courses with search and filters
// @route   GET /api/courses
// @access  Public
exports.getAllCourses = async (req, res, next) => {
  try {
    const { keyword, category, level, sort, page = 1, limit = 12 } = req.query;

    let query = { status: 'published' };

    // Search keyword
    if (keyword) {
      query.$or = [
        { title: { $regex: keyword, $options: 'i' } },
        { description: { $regex: keyword, $options: 'i' } },
      ];
    }

    // Category filter
    if (category && category !== 'All') {
      query.category = category;
    }

    // Level filter
    if (level && level !== 'All') {
      query.level = level;
    }

    // Sorting
    let sortOption = { createdAt: -1 };
    if (sort === 'popular') {
      sortOption = { 'enrolledStudents.length': -1, rating: -1 };
    } else if (sort === 'rating') {
      sortOption = { rating: -1 };
    } else if (sort === 'oldest') {
      sortOption = { createdAt: 1 };
    }

    const skip = (Number(page) - 1) * Number(limit);
    const total = await Course.countDocuments(query);

    const courses = await Course.find(query)
      .populate('instructor', 'name avatar department')
      .populate('lectures')
      .sort(sortOption)
      .skip(skip)
      .limit(Number(limit));

    res.status(200).json({
      success: true,
      count: courses.length,
      total,
      pages: Math.ceil(total / limit) || 1,
      currentPage: Number(page),
      courses,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single course by ID
// @route   GET /api/courses/:id
// @access  Public
exports.getCourseById = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id)
      .populate('instructor', 'name email avatar bio department')
      .populate('lectures')
      .populate('materials')
      .populate('assignments')
      .populate('quizzes');

    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found',
      });
    }

    res.status(200).json({
      success: true,
      course,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new course
// @route   POST /api/courses
// @access  Private (Faculty/Admin)
exports.createCourse = async (req, res, next) => {
  try {
    // Add user as instructor
    req.body.instructor = req.user.id;

    if (req.file) {
      req.body.thumbnail = `/uploads/thumbnails/${req.file.filename}`;
    }

    // Parse arrays if sent as stringified JSON
    if (typeof req.body.learningObjectives === 'string') {
      try {
        req.body.learningObjectives = JSON.parse(req.body.learningObjectives);
      } catch (e) {
        req.body.learningObjectives = req.body.learningObjectives.split('\n').filter(Boolean);
      }
    }

    if (typeof req.body.prerequisites === 'string') {
      try {
        req.body.prerequisites = JSON.parse(req.body.prerequisites);
      } catch (e) {
        req.body.prerequisites = req.body.prerequisites.split('\n').filter(Boolean);
      }
    }

    const course = await Course.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Course created successfully',
      course,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update course
// @route   PUT /api/courses/:id
// @access  Private (Faculty/Admin)
exports.updateCourse = async (req, res, next) => {
  try {
    let course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }

    // Ensure user is course instructor or admin
    if (course.instructor.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this course',
      });
    }

    if (req.file) {
      req.body.thumbnail = `/uploads/thumbnails/${req.file.filename}`;
    }

    if (typeof req.body.learningObjectives === 'string') {
      try {
        req.body.learningObjectives = JSON.parse(req.body.learningObjectives);
      } catch (e) {
        req.body.learningObjectives = req.body.learningObjectives.split('\n').filter(Boolean);
      }
    }

    if (typeof req.body.prerequisites === 'string') {
      try {
        req.body.prerequisites = JSON.parse(req.body.prerequisites);
      } catch (e) {
        req.body.prerequisites = req.body.prerequisites.split('\n').filter(Boolean);
      }
    }

    course = await Course.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      message: 'Course updated successfully',
      course,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete course
// @route   DELETE /api/courses/:id
// @access  Private (Faculty/Admin)
exports.deleteCourse = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }

    if (course.instructor.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this course',
      });
    }

    await course.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Course removed successfully',
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Enroll in a course
// @route   POST /api/courses/:id/enroll
// @access  Private (Student)
exports.enrollCourse = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }

    const userId = req.user.id;

    // Check if already enrolled
    if (course.enrolledStudents.includes(userId)) {
      return res.status(400).json({
        success: false,
        message: 'You are already enrolled in this course',
      });
    }

    // Add to course
    course.enrolledStudents.push(userId);
    await course.save();

    // Add to user profile
    await User.findByIdAndUpdate(userId, {
      $addToSet: { enrolledCourses: course._id },
    });

    // Create initial Progress record
    await Progress.findOneAndUpdate(
      { student: userId, course: course._id },
      {
        student: userId,
        course: course._id,
        completedLectures: [],
        completedQuizzes: [],
        completedAssignments: [],
        overallProgressPercentage: 0,
      },
      { upsert: true, new: true }
    );

    // Send confirmation notification
    await Notification.create({
      recipient: userId,
      title: 'Course Enrollment Confirmed',
      message: `You have successfully enrolled in "${course.title}". Start learning right away!`,
      type: 'enrollment',
      link: `/learn/${course._id}`,
    });

    res.status(200).json({
      success: true,
      message: 'Successfully enrolled in course',
      course,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get courses created by current faculty
// @route   GET /api/courses/instructor/my-courses
// @access  Private (Faculty/Admin)
exports.getInstructorCourses = async (req, res, next) => {
  try {
    const courses = await Course.find({ instructor: req.user.id })
      .populate('enrolledStudents', 'name email avatar')
      .populate('lectures')
      .populate('assignments')
      .populate('materials')
      .populate('quizzes')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: courses.length,
      courses,
    });
  } catch (error) {
    next(error);
  }
};
