const Lecture = require('../models/Lecture');
const Course = require('../models/Course');

// @desc    Add lecture to course
// @route   POST /api/lectures/course/:courseId
// @access  Private (Faculty/Admin)
exports.addLecture = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.courseId);
    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }

    if (course.instructor.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to add lectures to this course',
      });
    }

    let videoUrl = req.body.videoUrl;
    if (req.file) {
      videoUrl = `/uploads/videos/${req.file.filename}`;
    }

    if (!videoUrl) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a video URL or upload a video file',
      });
    }

    // Determine lecture order
    const count = await Lecture.countDocuments({ course: course._id });

    const lecture = await Lecture.create({
      course: course._id,
      title: req.body.title,
      description: req.body.description || '',
      videoUrl,
      duration: req.body.duration || '12:00',
      order: req.body.order || count + 1,
      isFreePreview: req.body.isFreePreview === 'true' || req.body.isFreePreview === true,
    });

    res.status(201).json({
      success: true,
      message: 'Lecture added successfully',
      lecture,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get lectures for a course
// @route   GET /api/lectures/course/:courseId
// @access  Public / Private
exports.getCourseLectures = async (req, res, next) => {
  try {
    const lectures = await Lecture.find({ course: req.params.courseId }).sort({ order: 1 });

    res.status(200).json({
      success: true,
      count: lectures.length,
      lectures,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a lecture
// @route   PUT /api/lectures/:id
// @access  Private (Faculty/Admin)
exports.updateLecture = async (req, res, next) => {
  try {
    let lecture = await Lecture.findById(req.params.id);
    if (!lecture) {
      return res.status(404).json({ success: false, message: 'Lecture not found' });
    }

    if (req.file) {
      req.body.videoUrl = `/uploads/videos/${req.file.filename}`;
    }

    lecture = await Lecture.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      message: 'Lecture updated successfully',
      lecture,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a lecture
// @route   DELETE /api/lectures/:id
// @access  Private (Faculty/Admin)
exports.deleteLecture = async (req, res, next) => {
  try {
    const lecture = await Lecture.findById(req.params.id);
    if (!lecture) {
      return res.status(404).json({ success: false, message: 'Lecture not found' });
    }

    await lecture.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Lecture deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};
