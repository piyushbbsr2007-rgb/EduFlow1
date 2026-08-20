const express = require('express');
const router = express.Router();
const {
  createQuiz,
  getCourseQuizzes,
  getQuizById,
  submitQuizAttempt,
  getMyQuizAttempts,
} = require('../controllers/quizController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.post('/course/:courseId', protect, authorize('faculty', 'admin'), createQuiz);
router.get('/course/:courseId', getCourseQuizzes);

router.get('/:id', protect, getQuizById);
router.post('/:id/attempt', protect, authorize('student', 'admin'), submitQuizAttempt);
router.get('/:id/my-attempts', protect, authorize('student', 'admin'), getMyQuizAttempts);

module.exports = router;
