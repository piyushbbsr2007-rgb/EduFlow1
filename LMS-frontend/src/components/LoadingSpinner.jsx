import React from 'react';

export const LoadingSpinner = ({ text = 'Loading content...' }) => {
  return (
    <div style={{ padding: '3.5rem', textAlign: 'center' }}>
      <div
        style={{
          width: '42px',
          height: '42px',
          border: '4px solid #e2e8f0',
          borderTopColor: 'var(--primary)',
          borderRadius: '50%',
          animation: 'spin 0.8s linear infinite',
          margin: '0 auto 1rem',
        }}
      />
      <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
      <div style={{ color: 'var(--text-secondary)', fontSize: '0.925rem', fontWeight: 600 }}>{text}</div>
    </div>
  );
};

export const EmptyState = ({ icon: Icon, title, description, actionText, onAction }) => {
  return (
    <div
      className="card-modern"
      style={{
        padding: '3.5rem 2rem',
        textAlign: 'center',
        background: '#ffffff',
      }}
    >
      <div
        style={{
          width: '64px',
          height: '64px',
          borderRadius: '50%',
          background: 'var(--primary-light)',
          color: 'var(--primary)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 1.25rem',
        }}
      >
        {Icon && <Icon size={30} />}
      </div>
      <h4 style={{ fontWeight: 700, marginBottom: '0.5rem' }}>{title}</h4>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.925rem', maxWidth: '420px', margin: '0 auto 1.5rem' }}>
        {description}
      </p>
      {actionText && onAction && (
        <button onClick={onAction} className="btn-modern btn-primary-gradient">
          {actionText}
        </button>
      )}
    </div>
  );
};
