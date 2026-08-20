const express = require('express');
const router = express.Router();
const {
  getCourseProgress,
  toggleLectureCompletion,
  getStudentOverviewStats,
} = require('../controllers/progressController');
const { protect } = require('../middleware/authMiddleware');

router.get('/course/:courseId', protect, getCourseProgress);
router.post('/course/:courseId/lecture/:lectureId/toggle', protect, toggleLectureCompletion);
router.get('/student/overview', protect, getStudentOverviewStats);

module.exports = router;
