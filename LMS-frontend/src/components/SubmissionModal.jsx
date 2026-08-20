import React, { useState } from 'react';
import { X, UploadCloud, CheckCircle, AlertCircle, FileText } from 'lucide-react';
import api from '../services/api';

const SubmissionModal = ({ assignment, onClose, onSuccess }) => {
  const [file, setFile] = useState(null);
  const [fileUrl, setFileUrl] = useState('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file && !fileUrl) {
      setError('Please choose a file to upload or provide a link.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      if (file) {
        formData.append('file', file);
      } else {
        formData.append('fileUrl', fileUrl);
      }
      formData.append('submissionNotes', notes);

      const res = await api.post(`/submissions/assignment/${assignment._id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (res.data.success) {
        if (onSuccess) onSuccess(res.data.submission);
        onClose();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit assignment.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay-custom" onClick={onClose}>
      <div className="modal-content-custom" onClick={(e) => e.stopPropagation()} style={{ padding: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <div>
            <span className="badge-custom badge-indigo" style={{ marginBottom: '0.25rem' }}>
              Assignment Submission
            </span>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>{assignment.title}</h3>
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
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}
          >
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* File Drag and Drop */}
          <div className="form-group-custom">
            <label className="form-label-custom">Upload Solution Document / Archive</label>
            <div
              style={{
                border: '2px dashed var(--border-color)',
                borderRadius: 'var(--radius-lg)',
                padding: '2rem',
                textAlign: 'center',
                background: '#f8fafc',
                cursor: 'pointer',
                transition: 'border-color 0.2s',
              }}
              onClick={() => document.getElementById('assignment-file-input').click()}
            >
              <UploadCloud size={36} color="var(--primary)" style={{ margin: '0 auto 0.75rem' }} />
              {file ? (
                <div style={{ fontWeight: 600, color: 'var(--primary)' }}>
                  <FileText size={18} style={{ display: 'inline', marginRight: '6px' }} />
                  {file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)
                </div>
              ) : (
                <>
                  <div style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
                    Click to browse or drop file here
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    Supported: PDF, DOCX, ZIP, PPT, TXT (Max 50MB)
                  </div>
                </>
              )}
              <input
                id="assignment-file-input"
                type="file"
                style={{ display: 'none' }}
                onChange={(e) => setFile(e.target.files[0])}
              />
            </div>
          </div>

          {/* Alternative File URL */}
          <div className="form-group-custom">
            <label className="form-label-custom">Or provide GitHub Repository / Drive Link</label>
            <input
              type="url"
              className="input-custom"
              placeholder="https://github.com/username/project-repo"
              value={fileUrl}
              onChange={(e) => setFileUrl(e.target.value)}
            />
          </div>

          {/* Submission Notes */}
          <div className="form-group-custom">
            <label className="form-label-custom">Submission Notes / Comments</label>
            <textarea
              className="input-custom"
              rows={3}
              placeholder="Briefly describe what you built, architecture decisions, or special testing notes..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
            <button type="button" onClick={onClose} className="btn-modern btn-outline-custom">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="btn-modern btn-primary-gradient">
              {loading ? 'Submitting...' : 'Confirm & Submit'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SubmissionModal;
