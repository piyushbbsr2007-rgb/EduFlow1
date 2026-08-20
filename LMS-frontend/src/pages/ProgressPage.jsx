import React, { useState, useEffect } from 'react';
import { Award, CheckCircle2, BookOpen, Clock, Download, Sparkles } from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import CertificateModal from '../components/CertificateModal';
import { LoadingSpinner } from '../components/LoadingSpinner';

const ProgressPage = () => {
  const { user } = useAuth();
  const [progressList, setProgressList] = useState([]);
  const [selectedCourseForCert, setSelectedCourseForCert] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProgress = async () => {
      try {
        const res = await api.get('/progress/student/overview');
        if (res.data.success) {
          setProgressList(res.data.stats?.coursesProgress || []);
        }
      } catch (err) {
        console.error('Failed to load progress list:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProgress();
  }, []);

  if (loading) return <LoadingSpinner text="Fetching your certified credentials..." />;

  const completedTracks = progressList.filter((p) => (p.overallProgressPercentage || 0) >= 100);

  return (
    <div style={{ padding: '3.5rem 0 5rem', background: 'var(--bg-main)', minHeight: 'calc(100vh - 72px)' }}>
      <div className="container-custom">
        {/* Header */}
        <div style={{ marginBottom: '2.5rem' }}>
          <span className="badge-custom badge-indigo" style={{ marginBottom: '0.4rem' }}>
            Accreditation & Achievements
          </span>
          <h1 className="section-title">My Progress & Certificates</h1>
          <p className="section-subtitle">
            View course completion rates, earned badges, and download verifiable course certificates.
          </p>
        </div>

        {/* Certificate Cards */}
        <div style={{ marginBottom: '3.5rem' }}>
          <h3 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '1.25rem' }}>
            Earned Certificates ({completedTracks.length})
          </h3>

          {completedTracks.length === 0 ? (
            <div className="card-modern" style={{ padding: '3rem', textAlign: 'center', background: '#ffffff' }}>
              <Award size={48} color="var(--primary)" style={{ margin: '0 auto 1rem' }} />
              <h4 style={{ fontWeight: 700, marginBottom: '0.5rem' }}>No Certificates Earned Yet</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.925rem', maxWidth: '460px', margin: '0 auto 1.5rem' }}>
                Complete 100% of your course curriculum, finish video lessons, pass quizzes, and submit assignments to generate your verified certificate.
              </p>
            </div>
          ) : (
            <div className="grid-3">
              {completedTracks.map((p) => (
                <div key={p._id} className="card-modern" style={{ padding: '1.75rem', background: '#ffffff', borderTop: '4px solid var(--accent-emerald)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <span className="badge-custom badge-emerald">Verified Credential</span>
                    <Award size={24} color="var(--accent-emerald)" />
                  </div>
                  <h4 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: '0.75rem' }}>
                    {p.course?.title || 'Certified Specialization'}
                  </h4>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
                    Credential ID: <strong>{p.certificateId || 'LMS-CERT-DEMO'}</strong>
                  </div>
                  <button
                    onClick={() => setSelectedCourseForCert(p)}
                    className="btn-modern btn-primary-gradient btn-sm-custom"
                    style={{ width: '100%' }}
                  >
                    <Download size={14} />
                    <span>View & Download Certificate</span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Detailed Course Progress List */}
        <div>
          <h3 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '1.25rem' }}>
            Course Progress Breakdown
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {progressList.map((p) => {
              const pct = p.overallProgressPercentage || 0;
              return (
                <div key={p._id} className="card-modern" style={{ padding: '1.5rem', background: '#ffffff' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <h4 style={{ fontSize: '1.1rem', fontWeight: 700 }}>{p.course?.title}</h4>
                    <span style={{ fontWeight: 800, fontSize: '1.1rem', color: pct === 100 ? 'var(--accent-emerald)' : 'var(--primary)' }}>
                      {pct}% Completed
                    </span>
                  </div>

                  <div className="progress-container" style={{ marginBottom: '1rem', height: '10px' }}>
                    <div
                      className={`progress-bar-fill ${pct === 100 ? 'progress-bar-emerald' : ''}`}
                      style={{ width: `${pct}%` }}
                    ></div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    <div>
                      Completed: <strong>{p.completedLectures?.length || 0}</strong> lessons · <strong>{p.completedQuizzes?.length || 0}</strong> quizzes · <strong>{p.completedAssignments?.length || 0}</strong> tasks
                    </div>
                    {pct === 100 && (
                      <button
                        onClick={() => setSelectedCourseForCert(p)}
                        style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: 700, cursor: 'pointer' }}
                      >
                        Claim Certificate →
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {selectedCourseForCert && (
        <CertificateModal
          course={selectedCourseForCert.course}
          studentName={user?.name}
          certificateId={selectedCourseForCert.certificateId}
          completionDate={selectedCourseForCert.completionDate}
          onClose={() => setSelectedCourseForCert(null)}
        />
      )}
    </div>
  );
};

export default ProgressPage;
