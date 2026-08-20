import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Clock, BookOpen, Users, ArrowRight, CheckCircle2 } from 'lucide-react';

const CourseCard = ({ course, isEnrolled = false, progressPercentage = null }) => {
  const getCategoryColor = (category) => {
    switch (category) {
      case 'Web Development':
        return 'badge-indigo';
      case 'Data Science & AI':
        return 'badge-cyan';
      case 'UI/UX Design':
        return 'badge-rose';
      case 'Cloud & DevOps':
        return 'badge-amber';
      default:
        return 'badge-indigo';
    }
  };

  const getLevelColor = (level) => {
    switch (level) {
      case 'Beginner':
        return 'badge-emerald';
      case 'Intermediate':
        return 'badge-indigo';
      case 'Advanced':
        return 'badge-rose';
      default:
        return 'badge-cyan';
    }
  };

  return (
    <div className="card-modern" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Thumbnail with overlay badge */}
      <div style={{ position: 'relative', height: '190px', background: '#1e293b', overflow: 'hidden' }}>
        <img
          src={
            course.thumbnail ||
            'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80'
          }
          alt={course.title}
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s ease' }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
        />
        <div style={{ position: 'absolute', top: '12px', left: '12px', display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
          <span className={`badge-custom ${getCategoryColor(course.category)}`} style={{ boxShadow: '0 2px 6px rgba(0,0,0,0.1)' }}>
            {course.category}
          </span>
          <span className={`badge-custom ${getLevelColor(course.level)}`} style={{ boxShadow: '0 2px 6px rgba(0,0,0,0.1)' }}>
            {course.level}
          </span>
        </div>
      </div>

      {/* Card Content */}
      <div style={{ padding: '1.4rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Rating & Stats */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.65rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Star size={16} fill="#F59E0B" color="#F59E0B" />
            <span style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)' }}>
              {course.rating || '4.9'}
            </span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              ({course.numReviews || 24})
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            <Clock size={14} />
            <span>{course.duration || '8 Weeks'}</span>
          </div>
        </div>

        {/* Title */}
        <h4
          style={{
            fontSize: '1.15rem',
            fontWeight: 700,
            marginBottom: '0.6rem',
            lineHeight: 1.35,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {course.title}
        </h4>

        {/* Description Snippet */}
        <p
          style={{
            fontSize: '0.875rem',
            color: 'var(--text-secondary)',
            marginBottom: '1rem',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            lineHeight: 1.5,
          }}
        >
          {course.description}
        </p>

        {/* Instructor */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem', marginTop: 'auto' }}>
          <img
            src={
              course.instructor?.avatar ||
              `https://ui-avatars.com/api/?name=${encodeURIComponent(course.instructor?.name || 'Faculty')}&background=e0e7ff&color=4338ca`
            }
            alt={course.instructor?.name}
            style={{ width: '32px', height: '32px', borderRadius: '50%', objectFit: 'cover' }}
          />
          <div style={{ fontSize: '0.85rem' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Instructor</span>
            <div style={{ fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.1 }}>
              {course.instructor?.name || 'Faculty Member'}
            </div>
          </div>
        </div>

        {/* Progress bar if enrolled */}
        {isEnrolled && progressPercentage !== null && (
          <div style={{ marginBottom: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.35rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Course Progress</span>
              <span style={{ color: 'var(--primary)' }}>{progressPercentage}%</span>
            </div>
            <div className="progress-container">
              <div className="progress-bar-fill" style={{ width: `${progressPercentage}%` }}></div>
            </div>
          </div>
        )}

        {/* Action Button */}
        <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.825rem', color: 'var(--text-muted)' }}>
            <Users size={15} />
            <span>{course.enrolledStudents?.length || 0} enrolled</span>
          </div>

          <Link
            to={isEnrolled ? `/learn/${course._id}` : `/courses/${course._id}`}
            className={`btn-modern btn-sm-custom ${isEnrolled ? 'btn-primary-gradient' : 'btn-outline-custom'}`}
            style={{ textDecoration: 'none' }}
          >
            <span>{isEnrolled ? 'Continue Study' : 'View Course'}</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
