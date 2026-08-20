const express = require('express');
const router = express.Router();
const {
  uploadMaterial,
  getCourseMaterials,
  deleteMaterial,
  downloadMaterial,
} = require('../controllers/materialController');
const { protect, authorize } = require('../middleware/authMiddleware');
const { uploadMaterial: multerUpload } = require('../middleware/uploadMiddleware');

router.post(
  '/course/:courseId',
  protect,
  authorize('faculty', 'admin'),
  multerUpload.single('file'),
  uploadMaterial
);

router.get('/course/:courseId', getCourseMaterials);
router.delete('/:id', protect, authorize('faculty', 'admin'), deleteMaterial);
router.post('/:id/download', protect, downloadMaterial);

module.exports = router;
