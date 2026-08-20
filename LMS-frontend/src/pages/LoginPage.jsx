import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogIn, Sparkles, Mail, Lock, AlertCircle, ArrowRight, ShieldCheck, UserCheck, GraduationCap } from 'lucide-react';

const LoginPage = () => {
  const { login, demoLogin, error } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [localError, setLocalError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setLocalError(null);

    const res = await login(email, password);
    setLoading(false);

    if (res.success) {
      if (res.user?.role === 'admin') navigate('/admin');
      else if (res.user?.role === 'faculty') navigate('/faculty');
      else navigate('/dashboard');
    } else {
      setLocalError(res.message);
    }
  };

  const handleDemoClick = async (role) => {
    setLoading(true);
    setLocalError(null);
    const res = await demoLogin(role);
    setLoading(false);

    if (res.success) {
      if (role === 'admin') navigate('/admin');
      else if (role === 'faculty') navigate('/faculty');
      else navigate('/dashboard');
    } else {
      setLocalError(res.message);
    }
  };

  return (
    <div style={{ minHeight: 'calc(100vh - 72px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '3rem 1.5rem', background: 'var(--bg-main)' }}>
      <div style={{ width: '100%', maxWidth: '460px' }}>
        {/* Card Header */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div
            style={{
              width: '56px',
              height: '56px',
              borderRadius: '16px',
              background: 'var(--grad-primary)',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1rem',
              boxShadow: '0 8px 20px var(--primary-glow)',
            }}
          >
            <LogIn size={28} />
          </div>
          <h2 style={{ fontSize: '1.85rem', fontWeight: 800, marginBottom: '0.4rem' }}>Welcome Back</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            Sign in to access your courses, submissions, and dashboard.
          </p>
        </div>

        {/* 1-Click Quick Demo Bar */}
        <div className="card-modern" style={{ padding: '1.25rem', marginBottom: '1.5rem', background: '#ffffff' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
            <Sparkles size={14} />
            <span>1-Click Instant Demo Login</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
            <button
              type="button"
              onClick={() => handleDemoClick('student')}
              className="btn-modern btn-sm-custom btn-secondary-custom"
              style={{ padding: '0.5rem 0.25rem', fontSize: '0.8rem', flexDirection: 'column', gap: '0.2rem' }}
            >
              <GraduationCap size={16} />
              <span>Student</span>
            </button>

            <button
              type="button"
              onClick={() => handleDemoClick('faculty')}
              className="btn-modern btn-sm-custom btn-success-custom"
              style={{ padding: '0.5rem 0.25rem', fontSize: '0.8rem', flexDirection: 'column', gap: '0.2rem' }}
            >
              <UserCheck size={16} />
              <span>Faculty</span>
            </button>

            <button
              type="button"
              onClick={() => handleDemoClick('admin')}
              className="btn-modern btn-sm-custom btn-danger-custom"
              style={{ padding: '0.5rem 0.25rem', fontSize: '0.8rem', flexDirection: 'column', gap: '0.2rem' }}
            >
              <ShieldCheck size={16} />
              <span>Admin</span>
            </button>
          </div>
        </div>

        {/* Login Form Card */}
        <div className="card-modern" style={{ padding: '2rem', background: '#ffffff' }}>
          {(localError || error) && (
            <div
              style={{
                padding: '0.85rem 1rem',
                background: 'var(--accent-rose-light)',
                color: 'var(--accent-rose)',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.875rem',
                marginBottom: '1.25rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}
            >
              <AlertCircle size={16} />
              <span>{localError || error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group-custom">
              <label className="form-label-custom">Email Address</label>
              <div style={{ position: 'relative' }}>
                <input
                  type="email"
                  className="input-custom"
                  style={{ paddingLeft: '2.6rem' }}
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <Mail size={18} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
              </div>
            </div>

            <div className="form-group-custom">
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                <label className="form-label-custom" style={{ margin: 0 }}>Password</label>
                <a href="#" style={{ fontSize: '0.8rem', color: 'var(--primary)' }}>Forgot password?</a>
              </div>
              <div style={{ position: 'relative' }}>
                <input
                  type="password"
                  className="input-custom"
                  style={{ paddingLeft: '2.6rem' }}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <Lock size={18} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-modern btn-primary-gradient"
              style={{ width: '100%', padding: '0.85rem', marginTop: '0.75rem' }}
            >
              <span>{loading ? 'Authenticating...' : 'Sign In'}</span>
              <ArrowRight size={16} />
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            Don't have an account yet?{' '}
            <Link to="/register" style={{ fontWeight: 700, color: 'var(--primary)' }}>
              Create an Account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
