import React from 'react';
import { X, Award, Download, Share2, CheckCircle } from 'lucide-react';

const CertificateModal = ({ course, studentName, certificateId, completionDate, onClose }) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="modal-overlay-custom" onClick={onClose}>
      <div
        className="modal-content-custom"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '850px', padding: '2rem', background: '#0f172a' }}
      >
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
          <button
            onClick={onClose}
            style={{ background: '#1e293b', border: 'none', borderRadius: '50%', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', cursor: 'pointer' }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Certificate Paper */}
        <div
          id="certificate-print-area"
          style={{
            background: '#ffffff',
            color: '#0f172a',
            borderRadius: 'var(--radius-lg)',
            padding: '3.5rem 3rem',
            textAlign: 'center',
            border: '8px double #cbd5e1',
            position: 'relative',
            boxShadow: '0 20px 25px -5px rgba(0,0,0,0.5)',
          }}
        >
          {/* Certificate Badge icon */}
          <div
            style={{
              width: '70px',
              height: '70px',
              borderRadius: '50%',
              background: 'var(--grad-primary)',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.5rem',
              boxShadow: '0 4px 15px rgba(79, 70, 229, 0.4)',
            }}
          >
            <Award size={38} />
          </div>

          <div style={{ textTransform: 'uppercase', letterSpacing: '0.2em', fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 800 }}>
            Certificate of Completion
          </div>

          <h1
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '2.5rem',
              fontWeight: 800,
              color: 'var(--text-primary)',
              margin: '1rem 0 0.5rem',
            }}
          >
            EduFlow Academy
          </h1>

          <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', fontStyle: 'italic', marginBottom: '1.5rem' }}>
            This hereby verifies that
          </p>

          <div
            style={{
              fontSize: '2rem',
              fontFamily: 'var(--font-heading)',
              fontWeight: 800,
              color: 'var(--primary)',
              borderBottom: '2px solid #e2e8f0',
              display: 'inline-block',
              padding: '0 2rem 0.5rem',
              marginBottom: '1.5rem',
            }}
          >
            {studentName || 'Learner Name'}
          </div>

          <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', maxWidth: '540px', margin: '0 auto 2rem' }}>
            has successfully fulfilled all curriculum requirements, submitted all assignments, passed assessments, and demonstrated mastery in
          </p>

          <h3
            style={{
              fontSize: '1.45rem',
              fontWeight: 800,
              color: '#0f172a',
              marginBottom: '2rem',
            }}
          >
            {course?.title || 'Advanced Full-Stack Engineering'}
          </h3>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              borderTop: '1px solid #e2e8f0',
              paddingTop: '1.5rem',
              marginTop: '1rem',
              fontSize: '0.85rem',
              color: 'var(--text-secondary)',
            }}
          >
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
                {new Date(completionDate || Date.now()).toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Date of Issue</div>
            </div>

            <div>
              <div style={{ fontWeight: 700, color: 'var(--primary)', letterSpacing: '0.05em' }}>
                {certificateId || `LMS-CERT-${Date.now().toString(36).toUpperCase()}`}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Credential ID</div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>EduFlow Accreditation Board</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Authorized Signature</div>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '1.5rem' }}>
          <button onClick={handlePrint} className="btn-modern btn-primary-gradient">
            <Download size={18} />
            <span>Download / Print Certificate</span>
          </button>
          <button onClick={onClose} className="btn-modern btn-outline-custom" style={{ color: '#fff', borderColor: '#334155' }}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default CertificateModal;
