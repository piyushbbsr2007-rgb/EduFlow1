const express = require('express');
const router = express.Router();
const {
  submitContactForm,
  getAllInquiries,
  updateInquiryStatus,
} = require('../controllers/contactController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.post('/', submitContactForm);
router.get('/admin/inquiries', protect, authorize('admin'), getAllInquiries);
router.put('/admin/inquiries/:id', protect, authorize('admin'), updateInquiryStatus);

module.exports = router;
