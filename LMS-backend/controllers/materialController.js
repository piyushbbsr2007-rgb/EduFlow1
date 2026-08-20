const Material = require('../models/Material');
const Course = require('../models/Course');
const path = require('path');
const fs = require('fs');

// @desc    Upload study material for course
// @route   POST /api/materials/course/:courseId
// @access  Private (Faculty/Admin)
exports.uploadMaterial = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.courseId);
    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }

    if (course.instructor.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to upload materials for this course',
      });
    }

    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Please upload a file' });
    }

    const fileSizeFormatted =
      req.file.size > 1024 * 1024
        ? `${(req.file.size / (1024 * 1024)).toFixed(1)} MB`
        : `${(req.file.size / 1024).toFixed(0)} KB`;

    const fileExt = path.extname(req.file.originalname).replace('.', '').toLowerCase();

    const material = await Material.create({
      course: course._id,
      instructor: req.user.id,
      title: req.body.title || req.file.originalname,
      description: req.body.description || '',
      fileUrl: `/uploads/materials/${req.file.filename}`,
      fileType: fileExt,
      fileSize: fileSizeFormatted,
    });

    res.status(201).json({
      success: true,
      message: 'Material uploaded successfully',
      material,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get materials for a course
// @route   GET /api/materials/course/:courseId
// @access  Public / Private
exports.getCourseMaterials = async (req, res, next) => {
  try {
    const materials = await Material.find({ course: req.params.courseId }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: materials.length,
      materials,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a material
// @route   DELETE /api/materials/:id
// @access  Private (Faculty/Admin)
exports.deleteMaterial = async (req, res, next) => {
  try {
    const material = await Material.findById(req.params.id);
    if (!material) {
      return res.status(404).json({ success: false, message: 'Material not found' });
    }

    if (material.instructor.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this material',
      });
    }

    // Try removing physical file
    const filePath = path.join(__dirname, '..', material.fileUrl);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    await material.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Material deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Increment material download count
// @route   POST /api/materials/:id/download
// @access  Private
exports.downloadMaterial = async (req, res, next) => {
  try {
    const material = await Material.findByIdAndUpdate(
      req.params.id,
      { $inc: { downloadCount: 1 } },
      { new: true }
    );

    if (!material) {
      return res.status(404).json({ success: false, message: 'Material not found' });
    }

    res.status(200).json({
      success: true,
      fileUrl: material.fileUrl,
    });
  } catch (error) {
    next(error);
  }
};
