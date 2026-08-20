import React, { useState } from 'react';
import { X, Plus, Trash2, Video, FileText, HelpCircle, BookOpen } from 'lucide-react';
import api from '../services/api';

const CourseBuilderModal = ({ course = null, onClose, onSaved }) => {
  const [title, setTitle] = useState(course?.title || '');
  const [description, setDescription] = useState(course?.description || '');
  const [category, setCategory] = useState(course?.category || 'Web Development');
  const [level, setLevel] = useState(course?.level || 'Beginner');
  const [duration, setDuration] = useState(course?.duration || '8 Weeks');
  const [thumbnailUrl, setThumbnailUrl] = useState(course?.thumbnail || '');
  const [thumbnailFile, setThumbnailFile] = useState(null);
  const [learningObjectives, setLearningObjectives] = useState(
    course?.learningObjectives?.join('\n') || ''
  );
  const [prerequisites, setPrerequisites] = useState(
    course?.prerequisites?.join('\n') || ''
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('title', title);
      formData.append('description', description);
      formData.append('category', category);
      formData.append('level', level);
      formData.append('duration', duration);
      formData.append(
        'learningObjectives',
        JSON.stringify(learningObjectives.split('\n').filter(Boolean))
      );
      formData.append(
        'prerequisites',
        JSON.stringify(prerequisites.split('\n').filter(Boolean))
      );

      if (thumbnailFile) {
        formData.append('thumbnail', thumbnailFile);
      } else if (thumbnailUrl) {
        formData.append('thumbnail', thumbnailUrl);
      }

      let res;
      if (course?._id) {
        res = await api.put(`/courses/${course._id}`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
      } else {
        res = await api.post('/courses', formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
      }

      if (res.data.success) {
        if (onSaved) onSaved(res.data.course);
        onClose();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save course details.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay-custom" onClick={onClose}>
      <div className="modal-content-custom" onClick={(e) => e.stopPropagation()} style={{ padding: '2.5rem', maxWidth: '720px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <div>
            <span className="badge-custom badge-indigo" style={{ marginBottom: '0.35rem' }}>
              Course Management Studio
            </span>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 800 }}>
              {course ? 'Edit Course Details' : 'Create New Course'}
            </h3>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
            <X size={24} />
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
              marginBottom: '1.25rem',
            }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Title */}
          <div className="form-group-custom">
            <label className="form-label-custom">Course Title *</label>
            <input
              type="text"
              className="input-custom"
              placeholder="e.g. Full-Stack MERN Mastery: From Zero to Production"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          {/* Grid Category & Level */}
          <div className="grid-2">
            <div className="form-group-custom">
              <label className="form-label-custom">Category *</label>
              <select
                className="input-custom"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="Web Development">Web Development</option>
                <option value="Data Science & AI">Data Science & AI</option>
                <option value="Mobile Development">Mobile Development</option>
                <option value="UI/UX Design">UI/UX Design</option>
                <option value="Cloud & DevOps">Cloud & DevOps</option>
                <option value="Cybersecurity">Cybersecurity</option>
                <option value="Software Engineering">Software Engineering</option>
                <option value="Business & Tech">Business & Tech</option>
              </select>
            </div>

            <div className="form-group-custom">
              <label className="form-label-custom">Difficulty Level</label>
              <select
                className="input-custom"
                value={level}
                onChange={(e) => setLevel(e.target.value)}
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
                <option value="All Levels">All Levels</option>
              </select>
            </div>
          </div>

          {/* Duration & Thumbnail URL */}
          <div className="grid-2">
            <div className="form-group-custom">
              <label className="form-label-custom">Estimated Duration</label>
              <input
                type="text"
                className="input-custom"
                placeholder="e.g. 8 Weeks (40 Hours)"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
              />
            </div>

            <div className="form-group-custom">
              <label className="form-label-custom">Thumbnail Image URL / Upload</label>
              <input
                type="text"
                className="input-custom"
                placeholder="https://images.unsplash.com/..."
                value={thumbnailUrl}
                onChange={(e) => setThumbnailUrl(e.target.value)}
              />
            </div>
          </div>

          {/* Description */}
          <div className="form-group-custom">
            <label className="form-label-custom">Course Description *</label>
            <textarea
              className="input-custom"
              rows={4}
              placeholder="Provide a comprehensive summary of what students will learn, projects built, and industry relevance..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          {/* Learning Objectives */}
          <div className="form-group-custom">
            <label className="form-label-custom">Key Learning Outcomes (One per line)</label>
            <textarea
              className="input-custom"
              rows={3}
              placeholder="Build production REST APIs with Node.js&#10;Design MongoDB schemas&#10;Deploy on cloud platforms"
              value={learningObjectives}
              onChange={(e) => setLearningObjectives(e.target.value)}
            />
          </div>

          {/* Prerequisites */}
          <div className="form-group-custom">
            <label className="form-label-custom">Prerequisites (One per line)</label>
            <textarea
              className="input-custom"
              rows={2}
              placeholder="Basic JavaScript syntax&#10;Familiarity with Git"
              value={prerequisites}
              onChange={(e) => setPrerequisites(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.75rem' }}>
            <button type="button" onClick={onClose} className="btn-modern btn-outline-custom">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="btn-modern btn-primary-gradient">
              {loading ? 'Saving Course...' : course ? 'Update Course' : 'Publish Course'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CourseBuilderModal;
