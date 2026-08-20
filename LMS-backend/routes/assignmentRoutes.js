const express = require('express');
const router = express.Router();
const {
  createAssignment,
  getCourseAssignments,
  getAssignmentById,
  updateAssignment,
  deleteAssignment,
} = require('../controllers/assignmentController');
const { protect, authorize } = require('../middleware/authMiddleware');
const { uploadMaterial } = require('../middleware/uploadMiddleware');

router.post(
  '/course/:courseId',
  protect,
  authorize('faculty', 'admin'),
  uploadMaterial.single('attachment'),
  createAssignment
);

router.get('/course/:courseId', getCourseAssignments);

router.route('/:id')
  .get(protect, getAssignmentById)
  .put(protect, authorize('faculty', 'admin'), uploadMaterial.single('attachment'), updateAssignment)
  .delete(protect, authorize('faculty', 'admin'), deleteAssignment);

module.exports = router;
