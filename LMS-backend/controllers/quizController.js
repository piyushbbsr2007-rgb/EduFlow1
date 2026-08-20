const Quiz = require('../models/Quiz');
const QuizAttempt = require('../models/QuizAttempt');
const Course = require('../models/Course');
const Progress = require('../models/Progress');

// @desc    Create a quiz
// @route   POST /api/quizzes/course/:courseId
// @access  Private (Faculty/Admin)
exports.createQuiz = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.courseId);
    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }

    if (course.instructor.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to create quizzes for this course',
      });
    }

    const { title, description, durationMinutes, passingScore, questions } = req.body;

    const quiz = await Quiz.create({
      course: course._id,
      title,
      description,
      durationMinutes: durationMinutes || 15,
      passingScore: passingScore || 70,
      questions: questions || [],
    });

    res.status(201).json({
      success: true,
      message: 'Quiz created successfully',
      quiz,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all quizzes for a course
// @route   GET /api/quizzes/course/:courseId
// @access  Public / Private
exports.getCourseQuizzes = async (req, res, next) => {
  try {
    const quizzes = await Quiz.find({ course: req.params.courseId });

    res.status(200).json({
      success: true,
      count: quizzes.length,
      quizzes,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single quiz by ID
// @route   GET /api/quizzes/:id
// @access  Private
exports.getQuizById = async (req, res, next) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) {
      return res.status(404).json({ success: false, message: 'Quiz not found' });
    }

    res.status(200).json({
      success: true,
      quiz,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Submit quiz answers and evaluate
// @route   POST /api/quizzes/:id/attempt
// @access  Private (Student)
exports.submitQuizAttempt = async (req, res, next) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) {
      return res.status(404).json({ success: false, message: 'Quiz not found' });
    }

    const { answers } = req.body; // Array of { questionIndex, selectedOption }

    if (!Array.isArray(answers)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide answers in array format',
      });
    }

    let correctCount = 0;
    const evaluatedAnswers = quiz.questions.map((question, index) => {
      const studentAnswerObj = answers.find((a) => a.questionIndex === index);
      const selectedOption = studentAnswerObj ? studentAnswerObj.selectedOption : -1;
      const isCorrect = selectedOption === question.correctOptionIndex;

      if (isCorrect) correctCount++;

      return {
        questionIndex: index,
        questionText: question.questionText,
        options: question.options,
        selectedOption,
        correctOptionIndex: question.correctOptionIndex,
        isCorrect,
        explanation: question.explanation,
      };
    });

    const totalQuestions = quiz.questions.length || 1;
    const percentage = Math.round((correctCount / totalQuestions) * 100);
    const passed = percentage >= (quiz.passingScore || 70);

    const attempt = await QuizAttempt.create({
      quiz: quiz._id,
      course: quiz.course,
      student: req.user.id,
      answers: evaluatedAnswers,
      score: correctCount,
      totalQuestions,
      percentage,
      passed,
    });

    // If passed, record quiz completion in progress
    if (passed) {
      await Progress.findOneAndUpdate(
        { student: req.user.id, course: quiz.course },
        {
          $addToSet: { completedQuizzes: quiz._id },
          lastAccessedAt: new Date(),
        },
        { upsert: true }
      );
    }

    res.status(200).json({
      success: true,
      message: passed
        ? 'Congratulations! You passed the quiz assessment.'
        : 'Quiz submitted. You did not meet the passing criteria.',
      attempt: {
        _id: attempt._id,
        score: correctCount,
        totalQuestions,
        percentage,
        passed,
        passingScore: quiz.passingScore,
        answers: evaluatedAnswers,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get user attempts for a quiz
// @route   GET /api/quizzes/:id/my-attempts
// @access  Private (Student)
exports.getMyQuizAttempts = async (req, res, next) => {
  try {
    const attempts = await QuizAttempt.find({
      quiz: req.params.id,
      student: req.user.id,
    }).sort({ completedAt: -1 });

    res.status(200).json({
      success: true,
      count: attempts.length,
      attempts,
    });
  } catch (error) {
    next(error);
  }
};
