const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '../.env') });

const User = require('../models/User');
const Course = require('../models/Course');
const Lecture = require('../models/Lecture');
const Material = require('../models/Material');
const Assignment = require('../models/Assignment');
const Submission = require('../models/Submission');
const Quiz = require('../models/Quiz');
const QuizAttempt = require('../models/QuizAttempt');
const Progress = require('../models/Progress');
const Notification = require('../models/Notification');
const Contact = require('../models/Contact');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/lms_database', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB for seeding');
  } catch (error) {
    console.error('❌ Connection error:', error.message);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    await connectDB();

    console.log('🧹 Clearing old data...');
    await Promise.all([
      User.deleteMany(),
      Course.deleteMany(),
      Lecture.deleteMany(),
      Material.deleteMany(),
      Assignment.deleteMany(),
      Submission.deleteMany(),
      Quiz.deleteMany(),
      QuizAttempt.deleteMany(),
      Progress.deleteMany(),
      Notification.deleteMany(),
      Contact.deleteMany(),
    ]);

    console.log('👤 Creating users...');
    const rawPassword = 'password123';

    const admin = await User.create({
      name: 'System Administrator',
      email: 'admin@lms.com',
      password: rawPassword,
      role: 'admin',
      bio: 'Platform chief administrator managing courses, faculties, and system analytics.',
      department: 'Administration',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    });

    const faculty1 = await User.create({
      name: 'Dr. Sarah Jenkins',
      email: 'faculty@lms.com',
      password: rawPassword,
      role: 'faculty',
      bio: 'Ph.D. in Computer Science with 12+ years teaching full-stack architecture and distributed systems.',
      department: 'Computer Science & Engineering',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    });

    const faculty2 = await User.create({
      name: 'Prof. Alex Rivera',
      email: 'alex.mentor@lms.com',
      password: rawPassword,
      role: 'faculty',
      bio: 'Principal AI Researcher, Google ML Developer Expert, Author of Modern Deep Learning.',
      department: 'Data Science & Artificial Intelligence',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    });

    const student1 = await User.create({
      name: 'Alex Morgan',
      email: 'student@lms.com',
      password: rawPassword,
      role: 'student',
      bio: 'Passionate student pursuing full-stack engineering and cloud software.',
      department: 'Information Technology',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
    });

    const student2 = await User.create({
      name: 'Emily Watson',
      email: 'emily.watson@lms.com',
      password: rawPassword,
      role: 'student',
      bio: 'Aspiring UI/UX designer and software developer.',
      department: 'Digital Arts & Computing',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    });

    console.log('📚 Creating courses...');
    // Course 1: Full-Stack MERN
    const course1 = await Course.create({
      title: 'Full-Stack MERN Mastery: From Zero to Production',
      description:
        'Master modern web development by building enterprise scalable applications using MongoDB, Express, React, and Node.js with state management, REST APIs, and cloud deployments.',
      category: 'Web Development',
      level: 'Intermediate',
      price: 0,
      duration: '10 Weeks',
      thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop&q=80',
      instructor: faculty1._id,
      learningObjectives: [
        'Build and deploy full-stack production MERN web apps',
        'Implement JWT authentication, authorization, and RBAC',
        'Design scalable MongoDB schemas and optimize aggregation pipelines',
        'Manage global state with React hooks and modern Context/Redux',
        'Handle multipart file uploads, cloud storage, and automated testing',
      ],
      prerequisites: [
        'Basic understanding of HTML, CSS, and modern JavaScript (ES6+)',
        'Basic familiarity with Git and terminal commands',
      ],
      enrolledStudents: [student1._id, student2._id],
      status: 'published',
      rating: 4.9,
      numReviews: 42,
    });

    // Course 2: AI & Deep Learning
    const course2 = await Course.create({
      title: 'Deep Learning & Modern AI Engineering with PyTorch',
      description:
        'A comprehensive deep dive into Neural Networks, Transformers, Computer Vision, Large Language Models (LLMs), and scalable machine learning pipelines.',
      category: 'Data Science & AI',
      level: 'Advanced',
      price: 0,
      duration: '12 Weeks',
      thumbnail: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&auto=format&fit=crop&q=80',
      instructor: faculty2._id,
      learningObjectives: [
        'Understand Backpropagation, Optimization, and Loss functions',
        'Build CNNs for Computer Vision and RNNs/Transformers for NLP',
        'Fine-tune open-weights LLMs for custom enterprise applications',
        'Deploy high-throughput AI models via FastAPI and Docker',
      ],
      prerequisites: ['Python proficiency and foundational Linear Algebra & Calculus'],
      enrolledStudents: [student1._id],
      status: 'published',
      rating: 4.8,
      numReviews: 29,
    });

    // Course 3: UI/UX Design Systems
    const course3 = await Course.create({
      title: 'UI/UX Design Systems & Figma Interactive Prototyping',
      description:
        'Learn user-centered design, accessibility (WCAG), wireframing, high-fidelity UI design systems in Figma, and design-to-code handover with modern CSS.',
      category: 'UI/UX Design',
      level: 'Beginner',
      price: 0,
      duration: '6 Weeks',
      thumbnail: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=800&auto=format&fit=crop&q=80',
      instructor: faculty1._id,
      learningObjectives: [
        'Create scalable component libraries and tokenized design systems',
        'Conduct usability testing and heuristics evaluation',
        'Master micro-interactions, responsive grids, and typography hierarchy',
      ],
      prerequisites: ['No prior design experience required'],
      enrolledStudents: [student2._id],
      status: 'published',
      rating: 4.9,
      numReviews: 35,
    });

    // Course 4: Cloud & DevOps
    const course4 = await Course.create({
      title: 'Cloud Architecture & DevOps: Docker, Kubernetes & CI/CD',
      description:
        'Architect and deploy high-availability microservices across AWS, containerize apps with Docker, manage clusters with Kubernetes, and automate workflows with GitHub Actions.',
      category: 'Cloud & DevOps',
      level: 'Intermediate',
      price: 0,
      duration: '8 Weeks',
      thumbnail: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800&auto=format&fit=crop&q=80',
      instructor: faculty2._id,
      learningObjectives: [
        'Containerize monolithic & multi-service applications with Docker',
        'Deploy, scale, and monitor applications on Kubernetes (K8s)',
        'Build production CI/CD deployment pipelines from scratch',
      ],
      prerequisites: ['Basic Linux command-line and web application fundamentals'],
      enrolledStudents: [],
      status: 'published',
      rating: 4.7,
      numReviews: 19,
    });

    // Update user enrolled courses
    await User.findByIdAndUpdate(student1._id, {
      enrolledCourses: [course1._id, course2._id],
    });
    await User.findByIdAndUpdate(student2._id, {
      enrolledCourses: [course1._id, course3._id],
    });

    console.log('🎥 Creating lectures for Course 1...');
    const l1 = await Lecture.create({
      course: course1._id,
      title: '1. Course Orientation & MERN Ecosystem Architecture',
      description: 'Introduction to Node.js, Express, MongoDB, React, and setting up the developer environment.',
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      duration: '18:40',
      order: 1,
      isFreePreview: true,
    });

    const l2 = await Lecture.create({
      course: course1._id,
      title: '2. Express.js REST API Design & Routing Architecture',
      description: 'Structuring controllers, routes, custom middleware, and status codes.',
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
      duration: '24:15',
      order: 2,
      isFreePreview: false,
    });

    const l3 = await Lecture.create({
      course: course1._id,
      title: '3. MongoDB Schema Modeling, Relationships & Indexes',
      description: 'Building robust Schemas, Virtuals, Pre-hooks, and Mongoose queries.',
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
      duration: '29:50',
      order: 3,
      isFreePreview: false,
    });

    const l4 = await Lecture.create({
      course: course1._id,
      title: '4. JWT Authentication, Hashing & Role-Based Access Control',
      description: 'Securing API endpoints, token verification, and user permission hierarchies.',
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
      duration: '32:10',
      order: 4,
      isFreePreview: false,
    });

    console.log('📄 Creating study materials for Course 1...');
    await Material.create({
      course: course1._id,
      instructor: faculty1._id,
      title: 'MERN Stack Developer Handbook & Cheatsheet (PDF)',
      description: 'Complete reference for ES6 syntax, Express middleware patterns, and Mongoose methods.',
      fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
      fileType: 'pdf',
      fileSize: '3.2 MB',
      downloadCount: 84,
    });

    await Material.create({
      course: course1._id,
      instructor: faculty1._id,
      title: 'REST API Best Practices & Security Checklist',
      description: 'Essential security guidelines covering CORS, Rate Limiting, Helmet, and Input sanitization.',
      fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
      fileType: 'pdf',
      fileSize: '1.8 MB',
      downloadCount: 62,
    });

    console.log('📝 Creating assignments for Course 1...');
    const assign1 = await Assignment.create({
      course: course1._id,
      instructor: faculty1._id,
      title: 'Assignment 1: Build a Secure User Auth REST API',
      description:
        'Develop an Express + MongoDB backend implementing user registration with bcrypt password hashing, JWT token generation, login validation, and a protected /me profile endpoint.',
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
      maxScore: 100,
      attachmentUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    });

    const assign2 = await Assignment.create({
      course: course1._id,
      instructor: faculty1._id,
      title: 'Assignment 2: Course Catalog with Filtering & Pagination',
      description:
        'Create REST endpoints for retrieving courses with category filters, keyword text search, and pagination. Connect with React frontend.',
      dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days from now
      maxScore: 100,
    });

    console.log('📤 Creating sample submission...');
    await Submission.create({
      assignment: assign1._id,
      course: course1._id,
      student: student1._id,
      fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
      submissionNotes: 'Implemented JWT auth with refresh tokens, password hashing, and unit tests.',
      submittedAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
      score: 95,
      feedback: 'Excellent clean code structure and thorough middleware error handling. Great job Alex!',
      status: 'graded',
      gradedBy: faculty1._id,
      gradedAt: new Date(),
    });

    console.log('🧠 Creating quizzes for Course 1...');
    const quiz1 = await Quiz.create({
      course: course1._id,
      title: 'Module 1 Assessment: MERN Stack Architecture & REST APIs',
      description: 'Test your understanding of HTTP methods, Express middleware, MongoDB basics, and JWT concepts.',
      durationMinutes: 15,
      passingScore: 70,
      questions: [
        {
          questionText: 'Which HTTP method should be used to partially update an existing resource in a RESTful API?',
          options: ['POST', 'GET', 'PATCH', 'PUT'],
          correctOptionIndex: 2,
          explanation: 'PATCH is specifically designed for partial updates to a resource, whereas PUT typically replaces the entire resource.',
        },
        {
          questionText: 'What is the primary role of middleware functions in Express.js?',
          options: [
            'Only to render HTML templates',
            'To execute code, modify request/response objects, and end or pass control to the next middleware in the stack',
            'To create database collections automatically',
            'To encrypt CSS files before sending to browser',
          ],
          correctOptionIndex: 1,
          explanation: 'Middleware functions have access to the request object (req), the response object (res), and the next middleware function in the application’s request-response cycle.',
        },
        {
          questionText: 'In JWT (JSON Web Token), what does the signature component verify?',
          options: [
            'The client’s internet connection speed',
            'That the sender of the JWT is who it says it is and to ensure the message wasn’t changed along the way',
            'The password in plain text',
            'The MongoDB connection string',
          ],
          correctOptionIndex: 1,
          explanation: 'The signature is used to verify that the sender of the JWT is authentic and that the payload has not been tampered with.',
        },
        {
          questionText: 'Which Mongoose method is used to populate referenced documents from other collections?',
          options: ['.join()', '.populate()', '.merge()', '.lookup()'],
          correctOptionIndex: 1,
          explanation: 'Mongoose provides .populate() to automatically replace specified paths in the document with documents from other collections.',
        },
        {
          questionText: 'Why should you never store plain-text passwords in a database?',
          options: [
            'Because databases do not allow text fields',
            'To prevent unauthorized access to credentials in the event of a data breach, using irreversible cryptographic hashing like bcrypt',
            'Because plain text takes up too much RAM',
            'Because React cannot display plain text',
          ],
          correctOptionIndex: 1,
          explanation: 'Salted cryptographic hashing ensures passwords cannot be reverse-engineered even if database storage is compromised.',
        },
      ],
    });

    console.log('📈 Creating progress for students...');
    await Progress.create({
      student: student1._id,
      course: course1._id,
      completedLectures: [l1._id, l2._id],
      completedQuizzes: [quiz1._id],
      completedAssignments: [assign1._id],
      overallProgressPercentage: 57,
      isCompleted: false,
    });

    await Progress.create({
      student: student2._id,
      course: course1._id,
      completedLectures: [l1._id],
      completedQuizzes: [],
      completedAssignments: [],
      overallProgressPercentage: 14,
      isCompleted: false,
    });

    console.log('🔔 Creating notifications...');
    await Notification.create({
      recipient: student1._id,
      sender: faculty1._id,
      title: 'Assignment Graded',
      message: 'Your submission for "Assignment 1: Build a Secure User Auth REST API" has been graded: 95/100.',
      type: 'grade',
      link: `/learn/${course1._id}`,
      isRead: false,
    });

    await Notification.create({
      recipient: student1._id,
      title: 'Welcome to Online LMS Platform!',
      message: 'Explore courses, track your learning progress, and earn completion certificates.',
      type: 'system',
      link: '/courses',
      isRead: true,
    });

    console.log('💬 Creating contact inquiries...');
    await Contact.create({
      name: 'Michael Scott',
      email: 'michael@dunder.com',
      subject: 'Inquiry regarding Enterprise Faculty Training',
      message: 'Hi LMS team, we are interested in onboarding 50 corporate learners into your cloud and fullstack tracks.',
      status: 'unread',
    });

    await Contact.create({
      name: 'Jessica Alba',
      email: 'jessica@techcorp.io',
      subject: 'Question on Course Certificate Accreditation',
      message: 'Hello, are course certificates verifiable with unique credential IDs? Thank you!',
      status: 'read',
    });

    console.log('🎉 Database seeding completed successfully!');
    console.log('----------------------------------------------------');
    console.log('Demo Credentials:');
    console.log('👑 Admin:   admin@lms.com       / password123');
    console.log('👨‍🏫 Faculty: faculty@lms.com     / password123');
    console.log('🎓 Student: student@lms.com     / password123');
    console.log('----------------------------------------------------');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
};

seedData();
