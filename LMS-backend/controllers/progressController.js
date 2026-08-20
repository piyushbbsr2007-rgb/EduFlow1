const Progress = require('../models/Progress');
const Course = require('../models/Course');
const Lecture = require('../models/Lecture');
const Quiz = require('../models/Quiz');
const Assignment = require('../models/Assignment');
const Submission = require('../models/Submission');
const User = require('../models/User');

// Helper to recalculate course progress percentage
const calculateProgress = async (studentId, courseId) => {
  const [totalLectures, totalQuizzes, totalAssignments, progress] = await Promise.all([
    Lecture.countDocuments({ course: courseId }),
    Quiz.countDocuments({ course: courseId }),
    Assignment.countDocuments({ course: courseId }),
    Progress.findOne({ student: studentId, course: courseId }),
  ]);

  const totalItems = totalLectures + totalQuizzes + totalAssignments;
  if (totalItems === 0) return 0;

  const completedLecturesCount = progress?.completedLectures?.length || 0;
  const completedQuizzesCount = progress?.completedQuizzes?.length || 0;
  const completedAssignmentsCount = progress?.completedAssignments?.length || 0;

  const totalCompleted = completedLecturesCount + completedQuizzesCount + completedAssignmentsCount;
  const percentage = Math.min(100, Math.round((totalCompleted / totalItems) * 100));

  if (progress) {
    progress.overallProgressPercentage = percentage;
    if (percentage === 100 && !progress.isCompleted) {
      progress.isCompleted = true;
      progress.completionDate = new Date();
      progress.certificateIssued = true;
      progress.certificateId = `LMS-CERT-${Date.now().toString(36).toUpperCase()}-${Math.floor(
        1000 + Math.random() * 9000
      )}`;

      // Update User completedCourses
      await User.findByIdAndUpdate(studentId, {
        $addToSet: { completedCourses: courseId },
      });
    }
    await progress.save();
  }

  return percentage;
};

// @desc    Get progress for a course
// @route   GET /api/progress/course/:courseId
// @access  Private (Student)
exports.getCourseProgress = async (req, res, next) => {
  try {
    let progress = await Progress.findOne({
      student: req.user.id,
      course: req.params.courseId,
    });

    if (!progress) {
      progress = await Progress.create({
        student: req.user.id,
        course: req.params.courseId,
        completedLectures: [],
        completedQuizzes: [],
        completedAssignments: [],
        overallProgressPercentage: 0,
      });
    }

    const percentage = await calculateProgress(req.user.id, req.params.courseId);
    progress.overallProgressPercentage = percentage;

    res.status(200).json({
      success: true,
      progress,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Toggle lecture complete/incomplete
// @route   POST /api/progress/course/:courseId/lecture/:lectureId/toggle
// @access  Private (Student)
exports.toggleLectureCompletion = async (req, res, next) => {
  try {
    let progress = await Progress.findOne({
      student: req.user.id,
      course: req.params.courseId,
    });

    if (!progress) {
      progress = await Progress.create({
        student: req.user.id,
        course: req.params.courseId,
        completedLectures: [],
        completedQuizzes: [],
        completedAssignments: [],
      });
    }

    const lectureId = req.params.lectureId;
    const isCompleted = progress.completedLectures.includes(lectureId);

    if (isCompleted) {
      progress.completedLectures = progress.completedLectures.filter(
        (id) => id.toString() !== lectureId.toString()
      );
    } else {
      progress.completedLectures.push(lectureId);
    }

    progress.lastAccessedAt = new Date();
    await progress.save();

    const percentage = await calculateProgress(req.user.id, req.params.courseId);

    res.status(200).json({
      success: true,
      message: isCompleted ? 'Lecture marked as incomplete' : 'Lecture marked as completed',
      progress,
      overallProgressPercentage: percentage,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get student overall dashboard statistics
// @route   GET /api/progress/student/overview
// @access  Private (Student)
exports.getStudentOverviewStats = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).populate({
      path: 'enrolledCourses',
      populate: { path: 'instructor', select: 'name' },
    });

    const enrolledCourseIds = user.enrolledCourses.map((c) => c._id);

    const [allProgress, pendingSubmissionsCount, allAssignments] = await Promise.all([
      Progress.find({ student: req.user.id }).populate('course', 'title thumbnail category'),
      Submission.countDocuments({ student: req.user.id, status: 'submitted' }),
      Assignment.find({ course: { $in: enrolledCourseIds }, status: 'active' }),
    ]);

    const totalEnrolled = user.enrolledCourses.length;
    const completedCoursesCount = user.completedCourses ? user.completedCourses.length : 0;

    let avgProgress = 0;
    if (allProgress.length > 0) {
      const sum = allProgress.reduce((acc, p) => acc + (p.overallProgressPercentage || 0), 0);
      avgProgress = Math.round(sum / allProgress.length);
    }

    res.status(200).json({
      success: true,
      stats: {
        totalEnrolled,
        completedCoursesCount,
        pendingAssignmentsCount: Math.max(0, allAssignments.length - pendingSubmissionsCount),
        averageProgress: avgProgress,
        coursesProgress: allProgress,
      },
    });
  } catch (error) {
    next(error);
  }
};
