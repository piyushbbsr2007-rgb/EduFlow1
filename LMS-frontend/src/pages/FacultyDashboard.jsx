import React, { useState, useEffect } from 'react';
import {
  Plus,
  BookOpen,
  Users,
  Video,
  FileText,
  CheckCircle,
  Award,
  Trash2,
  Edit,
  ExternalLink,
  UploadCloud,
  Send,
  HelpCircle
} from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import StatCard from '../components/StatCard';
import CourseBuilderModal from '../components/CourseBuilderModal';
import GradingModal from '../components/GradingModal';
import { LoadingSpinner, EmptyState } from '../components/LoadingSpinner';

const FacultyDashboard = () => {
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [submissions, setSubmissions] = useState([]);
  const [gradingSubmission, setGradingSubmission] = useState(null);
  const [showCourseModal, setShowCourseModal] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  // Quick form states for adding lecture, material, assignment
  const [newLectureTitle, setNewLectureTitle] = useState('');
  const [newLectureVideoUrl, setNewLectureVideoUrl] = useState('');
  const [newLectureDuration, setNewLectureDuration] = useState('15:00');
  const [newMaterialTitle, setNewMaterialTitle] = useState('');
  const [newMaterialFile, setNewMaterialFile] = useState(null);
  const [newAssignmentTitle, setNewAssignmentTitle] = useState('');
  const [newAssignmentDesc, setNewAssignmentDesc] = useState('');
  const [newAssignmentDue, setNewAssignmentDue] = useState('');

  const loadFacultyCourses = async () => {
    try {
      const res = await api.get('/courses/instructor/my-courses');
      if (res.data.success) {
        setCourses(res.data.courses || []);
        if (res.data.courses.length > 0 && !selectedCourse) {
          setSelectedCourse(res.data.courses[0]);
        }
      }
    } catch (err) {
      console.error('Error fetching faculty courses:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFacultyCourses();
  }, []);

  // Fetch submissions for assignments
  useEffect(() => {
    const fetchCourseSubmissions = async () => {
      if (!selectedCourse || !selectedCourse.assignments || selectedCourse.assignments.length === 0) {
        setSubmissions([]);
        return;
      }
      try {
        const allSubs = [];
        for (const assign of selectedCourse.assignments) {
          const res = await api.get(`/submissions/assignment/${assign._id}`);
          if (res.data.success && res.data.submissions) {
            allSubs.push(
              ...res.data.submissions.map((s) => ({ ...s, assignmentTitle: assign.title }))
            );
          }
        }
        setSubmissions(allSubs);
      } catch (err) {
        console.error('Error fetching submissions:', err);
      }
    };

    fetchCourseSubmissions();
  }, [selectedCourse]);

  // Handle Add Lecture
  const handleAddLecture = async (e) => {
    e.preventDefault();
    if (!selectedCourse || !newLectureTitle || !newLectureVideoUrl) return;
    try {
      const res = await api.post(`/lectures/course/${selectedCourse._id}`, {
        title: newLectureTitle,
        videoUrl: newLectureVideoUrl,
        duration: newLectureDuration,
      });
      if (res.data.success) {
        setNewLectureTitle('');
        setNewLectureVideoUrl('');
        loadFacultyCourses();
      }
    } catch (err) {
      console.error('Failed to add lecture:', err);
    }
  };

  // Handle Add Material
  const handleAddMaterial = async (e) => {
    e.preventDefault();
    if (!selectedCourse || !newMaterialTitle) return;
    try {
      const formData = new FormData();
      formData.append('title', newMaterialTitle);
      if (newMaterialFile) formData.append('file', newMaterialFile);

      const res = await api.post(`/materials/course/${selectedCourse._id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      if (res.data.success) {
        setNewMaterialTitle('');
        setNewMaterialFile(null);
        loadFacultyCourses();
      }
    } catch (err) {
      console.error('Failed to add material:', err);
    }
  };

  // Handle Add Assignment
  const handleAddAssignment = async (e) => {
    e.preventDefault();
    if (!selectedCourse || !newAssignmentTitle || !newAssignmentDesc) return;
    try {
      const res = await api.post(`/assignments/course/${selectedCourse._id}`, {
        title: newAssignmentTitle,
        description: newAssignmentDesc,
        dueDate: newAssignmentDue || new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      });
      if (res.data.success) {
        setNewAssignmentTitle('');
        setNewAssignmentDesc('');
        setNewAssignmentDue('');
        loadFacultyCourses();
      }
    } catch (err) {
      console.error('Failed to add assignment:', err);
    }
  };

  if (loading) return <LoadingSpinner text="Opening Faculty Studio..." />;

  const totalStudents = courses.reduce(
    (acc, c) => acc + (c.enrolledStudents ? c.enrolledStudents.length : 0),
    0
  );

  return (
    <div style={{ padding: '3rem 0 5rem', background: 'var(--bg-main)', minHeight: 'calc(100vh - 72px)' }}>
      <div className="container-custom">
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <span className="badge-custom badge-emerald" style={{ marginBottom: '0.4rem' }}>
              Instructor Control Center
            </span>
            <h1 className="section-title">Faculty Studio</h1>
            <p className="section-subtitle">Manage curriculum, upload study files, inspect student assignments, and assign grades.</p>
          </div>

          <button
            onClick={() => {
              setEditingCourse(null);
              setShowCourseModal(true);
            }}
            className="btn-modern btn-primary-gradient"
          >
            <Plus size={18} />
            <span>Create New Course</span>
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid-4" style={{ marginBottom: '3rem' }}>
          <StatCard
            title="My Courses"
            value={courses.length}
            icon={BookOpen}
            color="indigo"
            subtitle="Published masterclasses"
          />
          <StatCard
            title="Total Students"
            value={totalStudents}
            icon={Users}
            color="emerald"
            subtitle="Active learners"
          />
          <StatCard
            title="Submissions Received"
            value={submissions.length}
            icon={FileText}
            color="amber"
            subtitle="Homework solutions"
          />
          <StatCard
            title="Pending Evaluations"
            value={submissions.filter((s) => s.status !== 'graded').length}
            icon={HelpCircle}
            color="rose"
            subtitle="Awaiting grade & review"
          />
        </div>

        {courses.length === 0 ? (
          <EmptyState
            icon={BookOpen}
            title="No courses published yet"
            description="Start sharing your expertise! Create your first course, add video lessons, and upload study materials."
            actionText="Create Course Now"
            onAction={() => setShowCourseModal(true)}
          />
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: '2rem' }}>
            {/* Courses Sidebar */}
            <div>
              <h4 style={{ fontWeight: 700, marginBottom: '1rem' }}>Course Studio</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {courses.map((course) => {
                  const isSelected = selectedCourse?._id === course._id;
                  return (
                    <div
                      key={course._id}
                      onClick={() => setSelectedCourse(course)}
                      className="card-modern"
                      style={{
                        padding: '1.25rem',
                        cursor: 'pointer',
                        border: isSelected ? '2px solid var(--primary)' : '1px solid var(--border-color)',
                        background: isSelected ? '#f8faff' : '#ffffff',
                      }}
                    >
                      <span className="badge-custom badge-indigo" style={{ fontSize: '0.7rem', marginBottom: '0.4rem' }}>
                        {course.category}
                      </span>
                      <h5 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.4rem' }}>{course.title}</h5>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        <span>{course.lectures?.length || 0} Lessons</span>
                        <span>{course.enrolledStudents?.length || 0} Enrolled</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Selected Course Management Studio */}
            {selectedCourse && (
              <div>
                <div className="card-modern" style={{ padding: '2rem', marginBottom: '2rem', background: '#ffffff' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
                    <div>
                      <span className="badge-custom badge-emerald" style={{ marginBottom: '0.35rem' }}>Active Studio</span>
                      <h3 style={{ fontSize: '1.4rem', fontWeight: 800 }}>{selectedCourse.title}</h3>
                    </div>
                    <div style={{ display: 'flex', gap: '0.6rem' }}>
                      <button
                        onClick={() => {
                          setEditingCourse(selectedCourse);
                          setShowCourseModal(true);
                        }}
                        className="btn-modern btn-outline-custom btn-sm-custom"
                      >
                        <Edit size={14} />
                        <span>Edit Info</span>
                      </button>
                      <Link to={`/learn/${selectedCourse._id}`} className="btn-modern btn-secondary-custom btn-sm-custom">
                        <ExternalLink size={14} />
                        <span>Student View</span>
                      </Link>
                    </div>
                  </div>

                  {/* 3 Action Tabs in studio: Lectures, Materials, Assignments */}
                  <div className="grid-3" style={{ marginTop: '1.5rem' }}>
                    {/* Add Lecture Card */}
                    <div style={{ background: '#f8fafc', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.75rem' }}>
                        <Video size={18} color="var(--primary)" />
                        <span>Quick Add Lecture</span>
                      </div>
                      <form onSubmit={handleAddLecture}>
                        <input
                          type="text"
                          className="input-custom"
                          style={{ marginBottom: '0.5rem', padding: '0.5rem 0.75rem', fontSize: '0.85rem' }}
                          placeholder="Lecture Title..."
                          value={newLectureTitle}
                          onChange={(e) => setNewLectureTitle(e.target.value)}
                          required
                        />
                        <input
                          type="url"
                          className="input-custom"
                          style={{ marginBottom: '0.5rem', padding: '0.5rem 0.75rem', fontSize: '0.85rem' }}
                          placeholder="Video MP4 / YouTube URL..."
                          value={newLectureVideoUrl}
                          onChange={(e) => setNewLectureVideoUrl(e.target.value)}
                          required
                        />
                        <button type="submit" className="btn-modern btn-primary-gradient btn-sm-custom" style={{ width: '100%' }}>
                          <Plus size={14} />
                          <span>Add Video Lesson</span>
                        </button>
                      </form>
                    </div>

                    {/* Add Material Card */}
                    <div style={{ background: '#f8fafc', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.75rem' }}>
                        <FileText size={18} color="var(--accent-cyan)" />
                        <span>Upload Study Notes</span>
                      </div>
                      <form onSubmit={handleAddMaterial}>
                        <input
                          type="text"
                          className="input-custom"
                          style={{ marginBottom: '0.5rem', padding: '0.5rem 0.75rem', fontSize: '0.85rem' }}
                          placeholder="Resource Title (e.g. Cheatsheet PDF)..."
                          value={newMaterialTitle}
                          onChange={(e) => setNewMaterialTitle(e.target.value)}
                          required
                        />
                        <input
                          type="file"
                          className="input-custom"
                          style={{ marginBottom: '0.5rem', padding: '0.4rem 0.75rem', fontSize: '0.8rem' }}
                          onChange={(e) => setNewMaterialFile(e.target.files[0])}
                        />
                        <button type="submit" className="btn-modern btn-secondary-custom btn-sm-custom" style={{ width: '100%' }}>
                          <UploadCloud size={14} />
                          <span>Upload File</span>
                        </button>
                      </form>
                    </div>

                    {/* Add Assignment Card */}
                    <div style={{ background: '#f8fafc', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.75rem' }}>
                        <Award size={18} color="var(--accent-amber)" />
                        <span>Create Assignment</span>
                      </div>
                      <form onSubmit={handleAddAssignment}>
                        <input
                          type="text"
                          className="input-custom"
                          style={{ marginBottom: '0.5rem', padding: '0.5rem 0.75rem', fontSize: '0.85rem' }}
                          placeholder="Assignment Title..."
                          value={newAssignmentTitle}
                          onChange={(e) => setNewAssignmentTitle(e.target.value)}
                          required
                        />
                        <input
                          type="text"
                          className="input-custom"
                          style={{ marginBottom: '0.5rem', padding: '0.5rem 0.75rem', fontSize: '0.85rem' }}
                          placeholder="Instructions summary..."
                          value={newAssignmentDesc}
                          onChange={(e) => setNewAssignmentDesc(e.target.value)}
                          required
                        />
                        <button type="submit" className="btn-modern btn-primary-gradient btn-sm-custom" style={{ width: '100%' }}>
                          <Plus size={14} />
                          <span>Publish Task</span>
                        </button>
                      </form>
                    </div>
                  </div>
                </div>

                {/* Submissions & Grading Table */}
                <div className="card-modern" style={{ padding: '2rem', background: '#ffffff' }}>
                  <h4 style={{ fontWeight: 800, marginBottom: '1.25rem' }}>
                    Student Submissions & Grading ({submissions.length})
                  </h4>

                  {submissions.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '2.5rem', color: 'var(--text-muted)' }}>
                      No student submissions received yet for this course.
                    </div>
                  ) : (
                    <div className="table-custom-container">
                      <table className="table-custom">
                        <thead>
                          <tr>
                            <th>Student</th>
                            <th>Task Name</th>
                            <th>Submitted At</th>
                            <th>Status</th>
                            <th>Score</th>
                            <th>Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {submissions.map((sub) => (
                            <tr key={sub._id}>
                              <td>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                                  <img
                                    src={
                                      sub.student?.avatar ||
                                      `https://ui-avatars.com/api/?name=${encodeURIComponent(sub.student?.name || 'Student')}&background=4F46E5&color=fff`
                                    }
                                    alt=""
                                    style={{ width: '30px', height: '30px', borderRadius: '50%' }}
                                  />
                                  <div>
                                    <div style={{ fontWeight: 600 }}>{sub.student?.name}</div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{sub.student?.email}</div>
                                  </div>
                                </div>
                              </td>
                              <td style={{ fontWeight: 600 }}>{sub.assignmentTitle || 'Assignment'}</td>
                              <td style={{ fontSize: '0.85rem' }}>{new Date(sub.submittedAt).toLocaleDateString()}</td>
                              <td>
                                {sub.status === 'graded' ? (
                                  <span className="badge-custom badge-emerald">Graded</span>
                                ) : (
                                  <span className="badge-custom badge-amber">Pending</span>
                                )}
                              </td>
                              <td style={{ fontWeight: 700 }}>
                                {sub.score !== null && sub.score !== undefined ? `${sub.score}/100` : '—'}
                              </td>
                              <td>
                                <button
                                  onClick={() => setGradingSubmission(sub)}
                                  className="btn-modern btn-primary-gradient btn-sm-custom"
                                  style={{ padding: '0.35rem 0.75rem' }}
                                >
                                  {sub.status === 'graded' ? 'Edit Grade' : 'Grade Solution'}
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Course Builder Modal */}
      {showCourseModal && (
        <CourseBuilderModal
          course={editingCourse}
          onClose={() => setShowCourseModal(false)}
          onSaved={() => {
            loadFacultyCourses();
          }}
        />
      )}

      {/* Grading Modal */}
      {gradingSubmission && (
        <GradingModal
          submission={gradingSubmission}
          onClose={() => setGradingSubmission(null)}
          onGraded={() => {
            loadFacultyCourses();
          }}
        />
      )}
    </div>
  );
};

export default FacultyDashboard;
