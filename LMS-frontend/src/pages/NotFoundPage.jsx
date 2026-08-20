import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, ArrowLeft, Home } from 'lucide-react';

const NotFoundPage = () => {
  return (
    <div style={{ minHeight: 'calc(100vh - 72px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '3rem 1.5rem', textAlign: 'center' }}>
      <div style={{ maxWidth: '520px' }}>
        <div
          style={{
            fontSize: '6rem',
            fontWeight: 800,
            fontFamily: 'var(--font-heading)',
            color: 'var(--primary)',
            lineHeight: 1,
            marginBottom: '1rem',
          }}
        >
          404
        </div>
        <h2 style={{ fontSize: '1.85rem', fontWeight: 800, marginBottom: '0.75rem' }}>Page Not Found</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', marginBottom: '2rem', lineHeight: 1.6 }}>
          The learning module or page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
          <Link to="/" className="btn-modern btn-primary-gradient">
            <Home size={16} />
            <span>Return to Homepage</span>
          </Link>
          <Link to="/courses" className="btn-modern btn-outline-custom">
            <span>Explore Courses</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
