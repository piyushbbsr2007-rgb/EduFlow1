const User = require('../models/User');
const Course = require('../models/Course');
const Assignment = require('../models/Assignment');
const Submission = require('../models/Submission');
const Quiz = require('../models/Quiz');
const QuizAttempt = require('../models/QuizAttempt');
const Material = require('../models/Material');
const Contact = require('../models/Contact');

// @desc    Get complete system analytics and stats
// @route   GET /api/admin/stats
// @access  Private (Admin)
exports.getDashboardStats = async (req, res, next) => {
  try {
    const [
      totalUsers,
      totalStudents,
      totalFaculty,
      totalCourses,
      totalMaterials,
      totalAssignments,
      totalSubmissions,
      totalQuizzes,
      totalInquiries,
      recentUsers,
      recentCourses,
    ] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ role: 'student' }),
      User.countDocuments({ role: 'faculty' }),
      Course.countDocuments(),
      Material.countDocuments(),
      Assignment.countDocuments(),
      Submission.countDocuments(),
      Quiz.countDocuments(),
      Contact.countDocuments({ status: 'unread' }),
      User.find().sort({ createdAt: -1 }).limit(5).select('-password'),
      Course.find()
        .populate('instructor', 'name email')
        .sort({ createdAt: -1 })
        .limit(5),
    ]);

    // Calculate total enrollments
    const courses = await Course.find().select('enrolledStudents');
    const totalEnrollments = courses.reduce(
      (acc, curr) => acc + (curr.enrolledStudents ? curr.enrolledStudents.length : 0),
      0
    );

    res.status(200).json({
      success: true,
      stats: {
        totalUsers,
        totalStudents,
        totalFaculty,
        totalCourses,
        totalEnrollments,
        totalMaterials,
        totalAssignments,
        totalSubmissions,
        totalQuizzes,
        unreadInquiries: totalInquiries,
      },
      recentUsers,
      recentCourses,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all users with filter
// @route   GET /api/admin/users
// @access  Private (Admin)
exports.getAllUsers = async (req, res, next) => {
  try {
    const { role, keyword } = req.query;
    let query = {};

    if (role && role !== 'All') {
      query.role = role;
    }

    if (keyword) {
      query.$or = [
        { name: { $regex: keyword, $options: 'i' } },
        { email: { $regex: keyword, $options: 'i' } },
      ];
    }

    const users = await User.find(query).select('-password').sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: users.length,
      users,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update user role or status
// @route   PUT /api/admin/users/:id
// @access  Private (Admin)
exports.updateUser = async (req, res, next) => {
  try {
    const { role, isActive, department } = req.body;

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role, isActive, department },
      { new: true, runValidators: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.status(200).json({
      success: true,
      message: 'User updated successfully',
      user,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete user
// @route   DELETE /api/admin/users/:id
// @access  Private (Admin)
exports.deleteUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Prevent deleting own admin account
    if (user._id.toString() === req.user.id) {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete your own active admin account',
      });
    }

    await user.deleteOne();

    res.status(200).json({
      success: true,
      message: 'User deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Admin view all courses with moderation controls
// @route   GET /api/admin/courses
// @access  Private (Admin)
exports.getAllCoursesAdmin = async (req, res, next) => {
  try {
    const courses = await Course.find()
      .populate('instructor', 'name email department')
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

// @desc    Update course status (publish / archive)
// @route   PUT /api/admin/courses/:id/status
// @access  Private (Admin)
exports.updateCourseStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const course = await Course.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).populate('instructor', 'name email');

    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }

    res.status(200).json({
      success: true,
      message: `Course status updated to ${status}`,
      course,
    });
  } catch (error) {
    next(error);
  }
};
