import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  PlayCircle,
  CheckCircle2,
  FileText,
  BookOpen,
  Award,
  Download,
  ChevronLeft,
  Lock,
  Sparkles,
  HelpCircle,
  Send
} from 'lucide-react';
import confetti from 'canvas-confetti';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import VideoPlayer from '../components/VideoPlayer';
import QuizPlayer from '../components/QuizPlayer';
import SubmissionModal from '../components/SubmissionModal';
import CertificateModal from '../components/CertificateModal';
import { LoadingSpinner } from '../components/LoadingSpinner';

const CoursePlayerPage = () => {
  const { id } = useParams();
  const { user } = useAuth();

  const [course, setCourse] = useState(null);
  const [progress, setProgress] = useState(null);
  const [activeLecture, setActiveLecture] = useState(null);
  const [activeQuiz, setActiveQuiz] = useState(null);
  const [activeAssignmentForSubmit, setActiveAssignmentForSubmit] = useState(null);
  const [activeTab, setActiveTab] = useState('lessons'); // 'lessons' | 'materials' | 'assignments' | 'quizzes'
  const [showCertificate, setShowCertificate] = useState(false);
  const [loading, setLoading] = useState(true);

  // Load course details & student progress
  const loadData = async () => {
    try {
      const [courseRes, progressRes] = await Promise.all([
        api.get(`/courses/${id}`),
        api.get(`/progress/course/${id}`),
      ]);

      if (courseRes.data.success) {
        setCourse(courseRes.data.course);
        if (courseRes.data.course.lectures && courseRes.data.course.lectures.length > 0) {
          setActiveLecture(courseRes.data.course.lectures[0]);
        }
      }

      if (progressRes.data.success) {
        setProgress(progressRes.data.progress);
      }
    } catch (err) {
      console.error('Failed to load course player data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [id]);

  // Toggle lecture completion
  const handleToggleComplete = async (lectureId) => {
    try {
      const res = await api.post(`/progress/course/${id}/lecture/${lectureId}/toggle`);
      if (res.data.success) {
        setProgress(res.data.progress);
        if (res.data.overallProgressPercentage === 100) {
          confetti({
            particleCount: 150,
            spread: 90,
            origin: { y: 0.6 },
          });
        }
      }
    } catch (err) {
      console.error('Error toggling lecture completion:', err);
    }
  };

  if (loading) return <LoadingSpinner text="Opening interactive course room..." />;
  if (!course) return <div style={{ padding: '5rem', textAlign: 'center' }}>Course not found</div>;

  const isLectureCompleted = (lecId) =>
    progress?.completedLectures?.some((id) => (id._id || id).toString() === lecId.toString());

  const isQuizCompleted = (quizId) =>
    progress?.completedQuizzes?.some((id) => (id._id || id).toString() === quizId.toString());

  const isAssignmentCompleted = (assignId) =>
    progress?.completedAssignments?.some((id) => (id._id || id).toString() === assignId.toString());

  const progressPercentage = progress?.overallProgressPercentage || 0;

  return (
    <div style={{ background: '#f1f5f9', minHeight: 'calc(100vh - 72px)' }}>
      {/* Top Header Progress Bar */}
      <div style={{ background: '#ffffff', borderBottom: '1px solid var(--border-color)', padding: '0.85rem 1.5rem', position: 'sticky', top: '72px', zIndex: 90 }}>
        <div className="container-fluid-custom" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Link to="/dashboard" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
              <ChevronLeft size={16} />
              <span>Back to Dashboard</span>
            </Link>
            <span style={{ color: '#cbd5e1' }}>|</span>
            <span style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)' }}>{course.title}</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', minWidth: '180px' }}>
              <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--primary)' }}>
                {progressPercentage}% Complete
              </div>
              <div className="progress-container" style={{ width: '120px' }}>
                <div className="progress-bar-fill" style={{ width: `${progressPercentage}%` }}></div>
              </div>
            </div>

            {progressPercentage >= 100 && (
              <button
                onClick={() => setShowCertificate(true)}
                className="btn-modern btn-success-custom btn-sm-custom"
                style={{ padding: '0.4rem 0.9rem' }}
              >
                <Award size={16} />
                <span>View Certificate</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Workspace Layout */}
      <div className="container-fluid-custom" style={{ padding: '1.5rem 1.5rem 4rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 380px', gap: '1.5rem' }}>
          {/* Main Stage (Left) */}
          <div>
            {activeQuiz ? (
              <div>
                <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <button
                    onClick={() => setActiveQuiz(null)}
                    className="btn-modern btn-outline-custom btn-sm-custom"
                  >
                    <ChevronLeft size={16} />
                    <span>Return to Lecture View</span>
                  </button>
                </div>
                <QuizPlayer
                  quiz={activeQuiz}
                  onFinish={() => {
                    loadData();
                  }}
                />
              </div>
            ) : (
              <VideoPlayer
                lecture={activeLecture}
                onToggleComplete={handleToggleComplete}
                isCompleted={activeLecture && isLectureCompleted(activeLecture._id)}
              />
            )}
          </div>

          {/* Sidebar Playlist & Resources (Right) */}
          <div>
            <div className="card-modern" style={{ background: '#ffffff', overflow: 'hidden' }}>
              {/* Tab Navigation */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', borderBottom: '1px solid var(--border-color)', background: '#f8fafc' }}>
                <button
                  onClick={() => { setActiveTab('lessons'); setActiveQuiz(null); }}
                  style={{
                    padding: '0.85rem 0.25rem',
                    background: activeTab === 'lessons' ? '#ffffff' : 'transparent',
                    border: 'none',
                    borderBottom: activeTab === 'lessons' ? '3px solid var(--primary)' : 'none',
                    fontWeight: 700,
                    fontSize: '0.775rem',
                    color: activeTab === 'lessons' ? 'var(--primary)' : 'var(--text-secondary)',
                    cursor: 'pointer',
                  }}
                >
                  Lessons ({course.lectures?.length || 0})
                </button>

                <button
                  onClick={() => setActiveTab('materials')}
                  style={{
                    padding: '0.85rem 0.25rem',
                    background: activeTab === 'materials' ? '#ffffff' : 'transparent',
                    border: 'none',
                    borderBottom: activeTab === 'materials' ? '3px solid var(--primary)' : 'none',
                    fontWeight: 700,
                    fontSize: '0.775rem',
                    color: activeTab === 'materials' ? 'var(--primary)' : 'var(--text-secondary)',
                    cursor: 'pointer',
                  }}
                >
                  Notes ({course.materials?.length || 0})
                </button>

                <button
                  onClick={() => setActiveTab('assignments')}
                  style={{
                    padding: '0.85rem 0.25rem',
                    background: activeTab === 'assignments' ? '#ffffff' : 'transparent',
                    border: 'none',
                    borderBottom: activeTab === 'assignments' ? '3px solid var(--primary)' : 'none',
                    fontWeight: 700,
                    fontSize: '0.775rem',
                    color: activeTab === 'assignments' ? 'var(--primary)' : 'var(--text-secondary)',
                    cursor: 'pointer',
                  }}
                >
                  Tasks ({course.assignments?.length || 0})
                </button>

                <button
                  onClick={() => setActiveTab('quizzes')}
                  style={{
                    padding: '0.85rem 0.25rem',
                    background: activeTab === 'quizzes' ? '#ffffff' : 'transparent',
                    border: 'none',
                    borderBottom: activeTab === 'quizzes' ? '3px solid var(--primary)' : 'none',
                    fontWeight: 700,
                    fontSize: '0.775rem',
                    color: activeTab === 'quizzes' ? 'var(--primary)' : 'var(--text-secondary)',
                    cursor: 'pointer',
                  }}
                >
                  Tests ({course.quizzes?.length || 0})
                </button>
              </div>

              {/* Sidebar Content */}
              <div style={{ maxHeight: '560px', overflowY: 'auto', padding: '0.75rem' }}>
                {/* 1. Lessons Playlist */}
                {activeTab === 'lessons' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {course.lectures?.map((lecture, idx) => {
                      const isSelected = activeLecture?._id === lecture._id && !activeQuiz;
                      const completed = isLectureCompleted(lecture._id);

                      return (
                        <div
                          key={lecture._id}
                          onClick={() => {
                            setActiveLecture(lecture);
                            setActiveQuiz(null);
                          }}
                          style={{
                            padding: '0.85rem',
                            borderRadius: 'var(--radius-md)',
                            border: isSelected ? '1.5px solid var(--primary)' : '1px solid #f1f5f9',
                            background: isSelected ? '#eef2ff' : completed ? '#f0fdf4' : '#ffffff',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.75rem',
                            transition: 'var(--transition-fast)',
                          }}
                        >
                          <div style={{ color: completed ? 'var(--accent-emerald)' : isSelected ? 'var(--primary)' : 'var(--text-muted)' }}>
                            {completed ? <CheckCircle2 size={20} /> : <PlayCircle size={20} />}
                          </div>

                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div
                              style={{
                                fontSize: '0.875rem',
                                fontWeight: isSelected ? 700 : 600,
                                color: 'var(--text-primary)',
                                whiteSpace: 'nowrap',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                              }}
                            >
                              {lecture.title}
                            </div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                              {lecture.duration}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* 2. Downloadable Notes & Materials */}
                {activeTab === 'materials' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                    {course.materials?.length === 0 ? (
                      <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                        No materials uploaded yet.
                      </div>
                    ) : (
                      course.materials?.map((mat) => (
                        <div
                          key={mat._id}
                          style={{
                            padding: '0.85rem',
                            borderRadius: 'var(--radius-md)',
                            border: '1px solid var(--border-color)',
                            background: '#ffffff',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '0.75rem',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                            <FileText size={18} color="var(--accent-cyan)" />
                            <div>
                              <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                                {mat.title}
                              </div>
                              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                                {mat.fileType?.toUpperCase()} · {mat.fileSize}
                              </div>
                            </div>
                          </div>

                          <a
                            href={mat.fileUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-modern btn-outline-custom btn-sm-custom"
                            style={{ padding: '0.35rem 0.65rem' }}
                          >
                            <Download size={14} />
                          </a>
                        </div>
                      ))
                    )}
                  </div>
                )}

                {/* 3. Course Assignments */}
                {activeTab === 'assignments' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {course.assignments?.length === 0 ? (
                      <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                        No assignments posted for this course.
                      </div>
                    ) : (
                      course.assignments?.map((assign) => {
                        const submitted = isAssignmentCompleted(assign._id);
                        return (
                          <div
                            key={assign._id}
                            style={{
                              padding: '1rem',
                              borderRadius: 'var(--radius-md)',
                              border: '1px solid var(--border-color)',
                              background: '#ffffff',
                            }}
                          >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.4rem' }}>
                              <h5 style={{ fontSize: '0.9rem', fontWeight: 700 }}>{assign.title}</h5>
                              {submitted ? (
                                <span className="badge-custom badge-emerald" style={{ fontSize: '0.7rem' }}>Submitted</span>
                              ) : (
                                <span className="badge-custom badge-amber" style={{ fontSize: '0.7rem' }}>Pending</span>
                              )}
                            </div>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
                              {assign.description?.slice(0, 120)}...
                            </p>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                                Due: {new Date(assign.dueDate).toLocaleDateString()}
                              </span>
                              <button
                                onClick={() => setActiveAssignmentForSubmit(assign)}
                                className="btn-modern btn-primary-gradient btn-sm-custom"
                                style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }}
                              >
                                <Send size={13} />
                                <span>{submitted ? 'Resubmit' : 'Submit Task'}</span>
                              </button>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                )}

                {/* 4. Quizzes & Tests */}
                {activeTab === 'quizzes' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {course.quizzes?.length === 0 ? (
                      <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                        No quizzes created for this course.
                      </div>
                    ) : (
                      course.quizzes?.map((quiz) => {
                        const passed = isQuizCompleted(quiz._id);
                        return (
                          <div
                            key={quiz._id}
                            style={{
                              padding: '1rem',
                              borderRadius: 'var(--radius-md)',
                              border: '1px solid var(--border-color)',
                              background: '#ffffff',
                            }}
                          >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.4rem' }}>
                              <h5 style={{ fontSize: '0.9rem', fontWeight: 700 }}>{quiz.title}</h5>
                              {passed && <span className="badge-custom badge-emerald" style={{ fontSize: '0.7rem' }}>Passed</span>}
                            </div>
                            <div style={{ fontSize: '0.775rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
                              {quiz.questions?.length || 5} Questions · {quiz.durationMinutes || 15} Mins
                            </div>
                            <button
                              onClick={() => setActiveQuiz(quiz)}
                              className="btn-modern btn-outline-custom btn-sm-custom"
                              style={{ width: '100%', justifyContent: 'center' }}
                            >
                              <HelpCircle size={14} />
                              <span>{passed ? 'Retake Assessment' : 'Start Assessment'}</span>
                            </button>
                          </div>
                        );
                      })
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Assignment Submission Modal */}
      {activeAssignmentForSubmit && (
        <SubmissionModal
          assignment={activeAssignmentForSubmit}
          onClose={() => setActiveAssignmentForSubmit(null)}
          onSuccess={() => {
            loadData();
          }}
        />
      )}

      {/* Certificate Modal */}
      {showCertificate && (
        <CertificateModal
          course={course}
          studentName={user?.name}
          certificateId={progress?.certificateId}
          completionDate={progress?.completionDate}
          onClose={() => setShowCertificate(false)}
        />
      )}
    </div>
  );
};

export default CoursePlayerPage;
