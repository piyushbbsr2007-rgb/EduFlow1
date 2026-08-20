import React, { useState } from 'react';
import { X, CheckCircle, ExternalLink, Award, FileText } from 'lucide-react';
import api from '../services/api';

const GradingModal = ({ submission, onClose, onGraded }) => {
  const [score, setScore] = useState(submission.score !== null ? submission.score : '');
  const [feedback, setFeedback] = useState(submission.feedback || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleGrade = async (e) => {
    e.preventDefault();
    if (score === '') {
      setError('Please enter a numerical score.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await api.put(`/submissions/${submission._id}/grade`, {
        score: Number(score),
        feedback,
      });

      if (res.data.success) {
        if (onGraded) onGraded(res.data.submission);
        onClose();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save grade.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay-custom" onClick={onClose}>
      <div className="modal-content-custom" onClick={(e) => e.stopPropagation()} style={{ padding: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <div>
            <span className="badge-custom badge-emerald" style={{ marginBottom: '0.25rem' }}>
              Faculty Grading Portal
            </span>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>
              Grading: {submission.student?.name || 'Student Submission'}
            </h3>
          </div>
          <button
            onClick={onClose}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
          >
            <X size={22} />
          </button>
        </div>

        {error && (
          <div
            style={{
              padding: '0.75rem 1rem',
              background: 'var(--accent-rose-light)',
              color: 'var(--accent-rose)',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.875rem',
              marginBottom: '1rem',
            }}
          >
            {error}
          </div>
        )}

        {/* Student Submission details */}
        <div style={{ background: '#f8fafc', padding: '1.25rem', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem', border: '1px solid var(--border-color)' }}>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>
            Submitted on {new Date(submission.submittedAt).toLocaleString()}
          </div>
          {submission.submissionNotes && (
            <div style={{ fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: '0.75rem' }}>
              <strong>Student Notes:</strong> "{submission.submissionNotes}"
            </div>
          )}
          {submission.fileUrl && (
            <a
              href={submission.fileUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-modern btn-outline-custom btn-sm-custom"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', textDecoration: 'none' }}
            >
              <FileText size={16} />
              <span>Inspect Submitted File / Link</span>
              <ExternalLink size={14} />
            </a>
          )}
        </div>

        <form onSubmit={handleGrade}>
          <div className="form-group-custom">
            <label className="form-label-custom">Score (Out of 100)</label>
            <input
              type="number"
              min="0"
              max="100"
              className="input-custom"
              placeholder="e.g. 95"
              value={score}
              onChange={(e) => setScore(e.target.value)}
              required
            />
          </div>

          <div className="form-group-custom">
            <label className="form-label-custom">Instructor Feedback & Comments</label>
            <textarea
              className="input-custom"
              rows={4}
              placeholder="Provide constructive feedback, praise strong components, or point out areas for improvement..."
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
            <button type="button" onClick={onClose} className="btn-modern btn-outline-custom">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="btn-modern btn-success-custom">
              <CheckCircle size={16} />
              <span>{loading ? 'Submitting...' : 'Save & Publish Grade'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default GradingModal;
