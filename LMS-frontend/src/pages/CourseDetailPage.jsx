import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  Star,
  Clock,
  BookOpen,
  Users,
  PlayCircle,
  FileText,
  HelpCircle,
  Award,
  CheckCircle,
  Lock,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { LoadingSpinner } from '../components/LoadingSpinner';

const CourseDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [activeTab, setActiveTab] = useState('curriculum');

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const res = await api.get(`/courses/${id}`);
        if (res.data.success) {
          setCourse(res.data.course);
        }
      } catch (err) {
        console.error('Failed to load course details:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [id]);

  const isEnrolled =
    course &&
    user &&
    (course.enrolledStudents?.some(
      (s) => (s._id || s).toString() === user._id.toString()
    ) ||
      user.enrolledCourses?.some(
        (c) => (c._id || c).toString() === course._id.toString()
      ));

  const handleEnroll = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    if (isEnrolled) {
      navigate(`/learn/${course._id}`);
      return;
    }

    setEnrolling(true);
    try {
      const res = await api.post(`/courses/${course._id}/enroll`);
      if (res.data.success) {
        navigate(`/learn/${course._id}`);
      }
    } catch (err) {
      console.error('Enrollment error:', err);
    } finally {
      setEnrolling(false);
    }
  };

  if (loading) return <LoadingSpinner text="Loading course curriculum & syllabus..." />;
  if (!course) return <div style={{ padding: '5rem', textAlign: 'center' }}>Course not found</div>;

  return (
    <div style={{ background: 'var(--bg-main)', minHeight: 'calc(100vh - 72px)' }}>
      {/* Header Banner */}
      <div style={{ background: '#0f172a', color: '#ffffff', padding: '4.5rem 0 4rem' }}>
        <div className="container-custom">
          <div className="grid-3" style={{ alignItems: 'center' }}>
            <div style={{ gridColumn: 'span 2' }}>
              <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
                <span className="badge-custom badge-indigo">{course.category}</span>
                <span className="badge-custom badge-emerald">{course.level}</span>
                <span className="badge-custom badge-cyan">Certified Track</span>
              </div>

              <h1 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)', fontWeight: 800, color: '#ffffff', marginBottom: '1rem', lineHeight: 1.25 }}>
                {course.title}
              </h1>

              <p style={{ color: '#cbd5e1', fontSize: '1.05rem', lineHeight: 1.65, marginBottom: '1.5rem', maxWidth: '720px' }}>
                {course.description}
              </p>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap', fontSize: '0.9rem', color: '#94a3b8' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Star size={16} fill="#F59E0B" color="#F59E0B" />
                  <span style={{ color: '#ffffff', fontWeight: 700 }}>{course.rating || '4.9'}</span>
                  <span>({course.numReviews || 34} ratings)</span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Users size={16} />
                  <span>{course.enrolledStudents?.length || 0} enrolled students</span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Clock size={16} />
                  <span>{course.duration || '8 Weeks'}</span>
                </div>
              </div>
            </div>

            {/* Sticky Action Card */}
            <div>
              <div className="card-modern" style={{ background: '#ffffff', padding: '1.75rem', boxShadow: 'var(--shadow-xl)' }}>
                <img
                  src={
                    course.thumbnail ||
                    'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80'
                  }
                  alt={course.title}
                  style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: 'var(--radius-md)', marginBottom: '1.25rem' }}
                />

                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', marginBottom: '1.25rem' }}>
                  <span style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>
                    Free
                  </span>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', textDecoration: 'line-through' }}>
                    $199
                  </span>
                  <span className="badge-custom badge-emerald" style={{ marginLeft: 'auto' }}>
                    100% Free Access
                  </span>
                </div>

                <button
                  onClick={handleEnroll}
                  disabled={enrolling}
                  className="btn-modern btn-primary-gradient"
                  style={{ width: '100%', padding: '0.9rem', fontSize: '1rem', marginBottom: '1rem' }}
                >
                  <span>{isEnrolled ? 'Go to Course Room' : enrolling ? 'Enrolling...' : 'Enroll in Course Now'}</span>
                  <ArrowRight size={16} />
                </button>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <PlayCircle size={16} color="var(--primary)" />
                    <span>{course.lectures?.length || 4} On-Demand Video Lectures</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <FileText size={16} color="var(--accent-cyan)" />
                    <span>{course.materials?.length || 2} Downloadable Study Resources</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <BookOpen size={16} color="var(--accent-amber)" />
                    <span>{course.assignments?.length || 2} Practical Assignments</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Award size={16} color="var(--accent-emerald)" />
                    <span>Verified Certificate of Completion</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Course Content */}
      <div className="container-custom" style={{ padding: '3.5rem 0 6rem' }}>
        <div className="grid-3">
          <div style={{ gridColumn: 'span 2' }}>
            {/* Tabs */}
            <div style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid var(--border-color)', marginBottom: '2rem' }}>
              <button
                onClick={() => setActiveTab('curriculum')}
                style={{
                  padding: '0.75rem 1.25rem',
                  background: 'none',
                  border: 'none',
                  borderBottom: activeTab === 'curriculum' ? '3px solid var(--primary)' : '3px solid transparent',
                  fontWeight: 700,
                  fontSize: '1rem',
                  color: activeTab === 'curriculum' ? 'var(--primary)' : 'var(--text-secondary)',
                  cursor: 'pointer',
                }}
              >
                Curriculum & Lessons ({course.lectures?.length || 0})
              </button>

              <button
                onClick={() => setActiveTab('materials')}
                style={{
                  padding: '0.75rem 1.25rem',
                  background: 'none',
                  border: 'none',
                  borderBottom: activeTab === 'materials' ? '3px solid var(--primary)' : '3px solid transparent',
                  fontWeight: 700,
                  fontSize: '1rem',
                  color: activeTab === 'materials' ? 'var(--primary)' : 'var(--text-secondary)',
                  cursor: 'pointer',
                }}
              >
                Study Materials ({course.materials?.length || 0})
              </button>

              <button
                onClick={() => setActiveTab('instructor')}
                style={{
                  padding: '0.75rem 1.25rem',
                  background: 'none',
                  border: 'none',
                  borderBottom: activeTab === 'instructor' ? '3px solid var(--primary)' : '3px solid transparent',
                  fontWeight: 700,
                  fontSize: '1rem',
                  color: activeTab === 'instructor' ? 'var(--primary)' : 'var(--text-secondary)',
                  cursor: 'pointer',
                }}
              >
                Instructor
              </button>
            </div>

            {/* Tab: Curriculum */}
            {activeTab === 'curriculum' && (
              <div>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '1.25rem' }}>Course Syllabus</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  {course.lectures?.map((lecture, idx) => (
                    <div
                      key={lecture._id}
                      className="card-modern"
                      style={{
                        padding: '1.25rem 1.5rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div
                          style={{
                            width: '38px',
                            height: '38px',
                            borderRadius: '10px',
                            background: 'var(--primary-light)',
                            color: 'var(--primary)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <PlayCircle size={20} />
                        </div>
                        <div>
                          <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)' }}>
                            {lecture.title}
                          </div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                            Video Lecture · {lecture.duration}
                          </div>
                        </div>
                      </div>

                      {lecture.isFreePreview ? (
                        <span className="badge-custom badge-emerald">Free Preview</span>
                      ) : (
                        <Lock size={16} color="var(--text-muted)" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab: Materials */}
            {activeTab === 'materials' && (
              <div>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '1.25rem' }}>Downloadable Resources</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  {course.materials?.map((mat) => (
                    <div
                      key={mat._id}
                      className="card-modern"
                      style={{
                        padding: '1.25rem 1.5rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div
                          style={{
                            width: '38px',
                            height: '38px',
                            borderRadius: '10px',
                            background: 'var(--accent-cyan-light)',
                            color: 'var(--accent-cyan)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <FileText size={20} />
                        </div>
                        <div>
                          <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{mat.title}</div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                            {mat.fileType?.toUpperCase()} · {mat.fileSize}
                          </div>
                        </div>
                      </div>

                      {isEnrolled ? (
                        <a href={mat.fileUrl} target="_blank" rel="noreferrer" className="btn-modern btn-outline-custom btn-sm-custom">
                          Download
                        </a>
                      ) : (
                        <span className="badge-custom badge-indigo">Enroll to Access</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab: Instructor */}
            {activeTab === 'instructor' && (
              <div className="card-modern" style={{ padding: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '1.25rem' }}>
                  <img
                    src={
                      course.instructor?.avatar ||
                      `https://ui-avatars.com/api/?name=${encodeURIComponent(course.instructor?.name || 'Faculty')}&background=4F46E5&color=fff&bold=true`
                    }
                    alt={course.instructor?.name}
                    style={{ width: '64px', height: '64px', borderRadius: '50%', objectFit: 'cover' }}
                  />
                  <div>
                    <h4 style={{ fontWeight: 800, fontSize: '1.25rem' }}>{course.instructor?.name}</h4>
                    <div style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '0.9rem' }}>
                      {course.instructor?.department || 'Department Lead'}
                    </div>
                  </div>
                </div>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.65, fontSize: '0.95rem' }}>
                  {course.instructor?.bio || 'Experienced educator and researcher specialized in modern computing curricula.'}
                </p>
              </div>
            )}

            {/* What you'll learn */}
            {course.learningObjectives && course.learningObjectives.length > 0 && (
              <div style={{ marginTop: '3rem' }}>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '1.25rem' }}>What You Will Learn</h3>
                <div className="grid-2">
                  {course.learningObjectives.map((obj, i) => (
                    <div key={i} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                      <CheckCircle size={18} color="var(--accent-emerald)" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span style={{ fontSize: '0.925rem', color: 'var(--text-primary)' }}>{obj}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetailPage;
