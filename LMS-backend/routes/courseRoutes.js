const express = require('express');
const router = express.Router();
const {
  getAllCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
  enrollCourse,
  getInstructorCourses,
} = require('../controllers/courseController');
const { protect, authorize } = require('../middleware/authMiddleware');
const { uploadThumbnail } = require('../middleware/uploadMiddleware');

router.route('/')
  .get(getAllCourses)
  .post(protect, authorize('faculty', 'admin'), uploadThumbnail.single('thumbnail'), createCourse);

router.get('/instructor/my-courses', protect, authorize('faculty', 'admin'), getInstructorCourses);

router.route('/:id')
  .get(getCourseById)
  .put(protect, authorize('faculty', 'admin'), uploadThumbnail.single('thumbnail'), updateCourse)
  .delete(protect, authorize('faculty', 'admin'), deleteCourse);

router.post('/:id/enroll', protect, authorize('student', 'admin'), enrollCourse);

module.exports = router;
