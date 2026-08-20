const express = require('express');
const router = express.Router();
const {
  addLecture,
  getCourseLectures,
  updateLecture,
  deleteLecture,
} = require('../controllers/lectureController');
const { protect, authorize } = require('../middleware/authMiddleware');
const { uploadVideo } = require('../middleware/uploadMiddleware');

router.post(
  '/course/:courseId',
  protect,
  authorize('faculty', 'admin'),
  uploadVideo.single('video'),
  addLecture
);

router.get('/course/:courseId', getCourseLectures);

router.route('/:id')
  .put(protect, authorize('faculty', 'admin'), uploadVideo.single('video'), updateLecture)
  .delete(protect, authorize('faculty', 'admin'), deleteLecture);

module.exports = router;
