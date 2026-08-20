import React from 'react';

const StatCard = ({ title, value, icon: Icon, color = 'indigo', subtitle = '', trend = null }) => {
  const colorMap = {
    indigo: {
      bg: 'var(--primary-light)',
      text: 'var(--primary)',
      border: 'rgba(79, 70, 229, 0.2)',
    },
    emerald: {
      bg: 'var(--accent-emerald-light)',
      text: 'var(--accent-emerald)',
      border: 'rgba(16, 185, 129, 0.2)',
    },
    amber: {
      bg: 'var(--accent-amber-light)',
      text: 'var(--accent-amber)',
      border: 'rgba(245, 158, 11, 0.2)',
    },
    rose: {
      bg: 'var(--accent-rose-light)',
      text: 'var(--accent-rose)',
      border: 'rgba(244, 63, 94, 0.2)',
    },
    cyan: {
      bg: 'var(--accent-cyan-light)',
      text: 'var(--accent-cyan)',
      border: 'rgba(6, 182, 212, 0.2)',
    },
  };

  const scheme = colorMap[color] || colorMap.indigo;

  return (
    <div
      className="card-modern"
      style={{
        padding: '1.5rem',
        display: 'flex',
        alignItems: 'center',
        gap: '1.25rem',
        borderLeft: `4px solid ${scheme.text}`,
      }}
    >
      <div
        style={{
          width: '52px',
          height: '52px',
          borderRadius: 'var(--radius-md)',
          background: scheme.bg,
          color: scheme.text,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        {Icon && <Icon size={26} />}
      </div>

      <div style={{ flex: 1 }}>
        <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.2rem' }}>
          {title}
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
          <span style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>
            {value}
          </span>
          {trend && (
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent-emerald)' }}>
              {trend}
            </span>
          )}
        </div>
        {subtitle && (
          <div style={{ fontSize: '0.775rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
            {subtitle}
          </div>
        )}
      </div>
    </div>
  );
};

export default StatCard;
