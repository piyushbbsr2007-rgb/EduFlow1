const Assignment = require('../models/Assignment');
const Course = require('../models/Course');
const Notification = require('../models/Notification');

// @desc    Create an assignment
// @route   POST /api/assignments/course/:courseId
// @access  Private (Faculty/Admin)
exports.createAssignment = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.courseId);
    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }

    if (course.instructor.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to create assignments for this course',
      });
    }

    let attachmentUrl = '';
    if (req.file) {
      attachmentUrl = `/uploads/materials/${req.file.filename}`;
    }

    const assignment = await Assignment.create({
      course: course._id,
      instructor: req.user.id,
      title: req.body.title,
      description: req.body.description,
      dueDate: req.body.dueDate,
      maxScore: req.body.maxScore || 100,
      attachmentUrl,
    });

    // Notify enrolled students
    if (course.enrolledStudents && course.enrolledStudents.length > 0) {
      const notifications = course.enrolledStudents.map((studentId) => ({
        recipient: studentId,
        sender: req.user.id,
        title: 'New Assignment Published',
        message: `A new assignment "${assignment.title}" has been posted in ${course.title}. Due on ${new Date(assignment.dueDate).toLocaleDateString()}`,
        type: 'assignment',
        link: `/courses/${course._id}`,
      }));
      await Notification.insertMany(notifications);
    }

    res.status(201).json({
      success: true,
      message: 'Assignment created successfully',
      assignment,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get assignments for a course
// @route   GET /api/assignments/course/:courseId
// @access  Private / Public
exports.getCourseAssignments = async (req, res, next) => {
  try {
    const assignments = await Assignment.find({ course: req.params.courseId }).sort({
      dueDate: 1,
    });

    res.status(200).json({
      success: true,
      count: assignments.length,
      assignments,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single assignment by ID
// @route   GET /api/assignments/:id
// @access  Private
exports.getAssignmentById = async (req, res, next) => {
  try {
    const assignment = await Assignment.findById(req.params.id)
      .populate('course', 'title category instructor')
      .populate('instructor', 'name email avatar');

    if (!assignment) {
      return res.status(404).json({ success: false, message: 'Assignment not found' });
    }

    res.status(200).json({
      success: true,
      assignment,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update assignment
// @route   PUT /api/assignments/:id
// @access  Private (Faculty/Admin)
exports.updateAssignment = async (req, res, next) => {
  try {
    let assignment = await Assignment.findById(req.params.id);
    if (!assignment) {
      return res.status(404).json({ success: false, message: 'Assignment not found' });
    }

    if (assignment.instructor.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this assignment',
      });
    }

    if (req.file) {
      req.body.attachmentUrl = `/uploads/materials/${req.file.filename}`;
    }

    assignment = await Assignment.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      message: 'Assignment updated successfully',
      assignment,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete assignment
// @route   DELETE /api/assignments/:id
// @access  Private (Faculty/Admin)
exports.deleteAssignment = async (req, res, next) => {
  try {
    const assignment = await Assignment.findById(req.params.id);
    if (!assignment) {
      return res.status(404).json({ success: false, message: 'Assignment not found' });
    }

    await assignment.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Assignment deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};
