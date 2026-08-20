const Submission = require('../models/Submission');
const Assignment = require('../models/Assignment');
const Progress = require('../models/Progress');
const Notification = require('../models/Notification');

// @desc    Submit an assignment
// @route   POST /api/submissions/assignment/:assignmentId
// @access  Private (Student)
exports.submitAssignment = async (req, res, next) => {
  try {
    const assignment = await Assignment.findById(req.params.assignmentId).populate('course');
    if (!assignment) {
      return res.status(404).json({ success: false, message: 'Assignment not found' });
    }

    if (!req.file && !req.body.fileUrl) {
      return res.status(400).json({
        success: false,
        message: 'Please attach a submission file or provide file link',
      });
    }

    const fileUrl = req.file ? `/uploads/submissions/${req.file.filename}` : req.body.fileUrl;

    const submission = await Submission.findOneAndUpdate(
      { assignment: assignment._id, student: req.user.id },
      {
        assignment: assignment._id,
        course: assignment.course._id,
        student: req.user.id,
        fileUrl,
        submissionNotes: req.body.submissionNotes || '',
        submittedAt: new Date(),
        status: 'submitted',
      },
      { upsert: true, new: true, runValidators: true }
    );

    // Update student course progress
    await Progress.findOneAndUpdate(
      { student: req.user.id, course: assignment.course._id },
      {
        $addToSet: { completedAssignments: assignment._id },
        lastAccessedAt: new Date(),
      },
      { upsert: true }
    );

    // Notify instructor
    await Notification.create({
      recipient: assignment.instructor,
      sender: req.user.id,
      title: 'New Assignment Submission',
      message: `${req.user.name} submitted assignment "${assignment.title}" for ${assignment.course.title}`,
      type: 'assignment',
      link: `/faculty`,
    });

    res.status(200).json({
      success: true,
      message: 'Assignment submitted successfully',
      submission,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all submissions for an assignment (Faculty view)
// @route   GET /api/submissions/assignment/:assignmentId
// @access  Private (Faculty/Admin)
exports.getSubmissionsByAssignment = async (req, res, next) => {
  try {
    const submissions = await Submission.find({ assignment: req.params.assignmentId })
      .populate('student', 'name email avatar department')
      .sort({ submittedAt: -1 });

    res.status(200).json({
      success: true,
      count: submissions.length,
      submissions,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get student's own submission for an assignment
// @route   GET /api/submissions/assignment/:assignmentId/me
// @access  Private (Student)
exports.getMySubmission = async (req, res, next) => {
  try {
    const submission = await Submission.findOne({
      assignment: req.params.assignmentId,
      student: req.user.id,
    }).populate('gradedBy', 'name');

    res.status(200).json({
      success: true,
      submission,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Grade a student submission
// @route   PUT /api/submissions/:id/grade
// @access  Private (Faculty/Admin)
exports.gradeSubmission = async (req, res, next) => {
  try {
    const { score, feedback } = req.body;

    if (score === undefined || score === null) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a numerical score',
      });
    }

    const submission = await Submission.findById(req.params.id)
      .populate('assignment')
      .populate('course');

    if (!submission) {
      return res.status(404).json({ success: false, message: 'Submission not found' });
    }

    submission.score = Number(score);
    submission.feedback = feedback || '';
    submission.status = 'graded';
    submission.gradedBy = req.user.id;
    submission.gradedAt = new Date();

    await submission.save();

    // Send notification to student
    await Notification.create({
      recipient: submission.student,
      sender: req.user.id,
      title: 'Assignment Graded',
      message: `Your submission for "${submission.assignment?.title}" has been graded: ${score}/${submission.assignment?.maxScore || 100}`,
      type: 'grade',
      link: `/learn/${submission.course?._id}`,
    });

    res.status(200).json({
      success: true,
      message: 'Submission graded successfully',
      submission,
    });
  } catch (error) {
    next(error);
  }
};
