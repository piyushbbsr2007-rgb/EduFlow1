# EduFlow LMS · Online Learning Management System

> A comprehensive, modern, production-ready Learning Management System built with the **MERN Stack** (MongoDB, Express.js, React.js, Node.js).

---

## 🌟 Key Modules & Features

### 🎓 1. Student Portal
- **Course Enrollment & Discovery**: Search, filter by category/level, sort by rating/popularity.
- **Interactive Course Room (`/learn/:id`)**:
  - HD Video lecture streaming with playback speed adjustment (1x, 1.25x, 1.5x, 2x).
  - Downloadable study notes, cheatsheets, and resources (PDF, DOCX, ZIP).
  - Homework assignment submission with file upload or link + submission notes.
  - Interactive timed assessments with countdown timer, automated score calculation, and detailed answer explanations.
  - Live progress tracking with auto-calculation upon completing lessons, assignments, and quizzes.
  - Verifiable Certificate generation with unique Credential IDs and print/download support.

### 👨‍🏫 2. Faculty Studio
- **Course Studio**: Create, edit, and publish masterclasses with rich descriptions, learning objectives, and prerequisites.
- **Curriculum Management**: Upload video lectures, add downloadable materials, and post assignments with due dates.
- **Submissions & Grading**: Review student homework files, assign scores out of 100, and provide constructive feedback.

### 👑 3. Admin Command Center
- **System Telemetry**: Track total platform users, courses, enrollments, materials, quizzes, and inquiries.
- **User Management**: Role assignment (Student, Faculty, Admin), account status toggle (Active/Suspended), and deletion.
- **Course Moderation**: Review all published and draft courses.
- **Support Inbox**: Review and respond to public contact messages and questions.

---

## 🛠️ Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React 18, Vite, React Router v6, Axios, Lucide Icons, Canvas Confetti |
| **Styling** | Custom CSS Design System, Google Fonts (Plus Jakarta Sans, Outfit), Glassmorphism |
| **Backend** | Node.js, Express.js, Multer (file handling), Morgan, Helmet, CORS |
| **Database** | MongoDB & Mongoose ODM |
| **Security & Auth** | JWT (JSON Web Tokens), Bcrypt.js password hashing, Role-Based Access Control (RBAC) |

---

## 🚀 Getting Started

### 1. Prerequisites
- [Node.js](https://nodejs.org/) (v16+ recommended)
- [MongoDB](https://www.mongodb.com/) running locally on port `27017` or a MongoDB Atlas URI

### 2. Backend Setup
```bash
cd LMS-backend
npm install
node utils/seeder.js   # Seed demo accounts and courses
npm start              # Runs on http://localhost:5001
```

### 3. Frontend Setup
```bash
cd ../LMS-frontend
npm install
npm run dev            # Runs on http://localhost:5173
```

---

## 🔑 Demo Login Credentials

The application supports **1-Click Demo Login** directly from the top navigation bar, or via `/login`:

| Role | Email | Password |
| :--- | :--- | :--- |
| 🎓 **Student** | `student@lms.com` | `password123` |
| 👨‍🏫 **Faculty** | `faculty@lms.com` | `password123` |
| 👑 **Admin** | `admin@lms.com` | `password123` |

---

## 📁 Repository Structure

```
EduFlow/
├── LMS-backend/
│   ├── config/          # Database connection
│   ├── controllers/     # Business logic for all 11 modules
│   ├── middleware/      # JWT auth, RBAC, Multer upload, error handling
│   ├── models/          # Mongoose schemas (User, Course, Quiz, Assignment, etc.)
│   ├── routes/          # Express REST API routes
│   ├── uploads/         # Uploaded materials, videos, submissions
│   ├── utils/           # Database seeder
│   └── server.js        # Server entry point
│
├── LMS-frontend/
│   ├── src/
│   │   ├── components/  # Navbar, VideoPlayer, QuizPlayer, Modals, Cards
│   │   ├── context/     # AuthContext & NotificationContext
│   │   ├── pages/       # Home, Catalog, Player, Dashboards, Progress, Contact
│   │   ├── services/    # Axios instance with interceptors
│   │   └── styles/      # Design system CSS
│   ├── index.html
│   └── vite.config.js
└── README.md
```

---

## 📄 License
Licensed under the [MIT License](LICENSE).
