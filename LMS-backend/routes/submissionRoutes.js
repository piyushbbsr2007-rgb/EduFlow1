const express = require('express');
const router = express.Router();
const {
  submitAssignment,
  getSubmissionsByAssignment,
  getMySubmission,
  gradeSubmission,
} = require('../controllers/submissionController');
const { protect, authorize } = require('../middleware/authMiddleware');
const { uploadSubmission } = require('../middleware/uploadMiddleware');

router.post(
  '/assignment/:assignmentId',
  protect,
  authorize('student', 'admin'),
  uploadSubmission.single('file'),
  submitAssignment
);

router.get(
  '/assignment/:assignmentId',
  protect,
  authorize('faculty', 'admin'),
  getSubmissionsByAssignment
);

router.get('/assignment/:assignmentId/me', protect, getMySubmission);

router.put('/:id/grade', protect, authorize('faculty', 'admin'), gradeSubmission);

module.exports = router;
