import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserPlus, Mail, Lock, User, Briefcase, AlertCircle, ArrowRight, CheckCircle2 } from 'lucide-react';

const RegisterPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [role, setRole] = useState('student');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [department, setDepartment] = useState('Computer Science & IT');
  const [bio, setBio] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const res = await register({
      name,
      email,
      password,
      role,
      department,
      bio,
    });

    setLoading(false);

    if (res.success) {
      if (role === 'faculty') navigate('/faculty');
      else navigate('/dashboard');
    } else {
      setError(res.message);
    }
  };

  return (
    <div style={{ minHeight: 'calc(100vh - 72px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '3rem 1.5rem', background: 'var(--bg-main)' }}>
      <div style={{ width: '100%', maxWidth: '520px' }}>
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
            <UserPlus size={28} />
          </div>
          <h2 style={{ fontSize: '1.85rem', fontWeight: 800, marginBottom: '0.4rem' }}>Create Your Account</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            Join our global educational community today.
          </p>
        </div>

        <div className="card-modern" style={{ padding: '2.25rem', background: '#ffffff' }}>
          {error && (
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
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {/* Role Selection */}
            <div className="form-group-custom">
              <label className="form-label-custom">Select Your Role</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <button
                  type="button"
                  onClick={() => setRole('student')}
                  style={{
                    padding: '0.85rem',
                    borderRadius: 'var(--radius-md)',
                    border: role === 'student' ? '2px solid var(--primary)' : '1px solid var(--border-color)',
                    background: role === 'student' ? 'var(--primary-light)' : '#ffffff',
                    color: role === 'student' ? 'var(--primary)' : 'var(--text-secondary)',
                    fontWeight: 700,
                    fontSize: '0.925rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                  }}
                >
                  🎓 Student Learner
                </button>

                <button
                  type="button"
                  onClick={() => setRole('faculty')}
                  style={{
                    padding: '0.85rem',
                    borderRadius: 'var(--radius-md)',
                    border: role === 'faculty' ? '2px solid var(--accent-emerald)' : '1px solid var(--border-color)',
                    background: role === 'faculty' ? 'var(--accent-emerald-light)' : '#ffffff',
                    color: role === 'faculty' ? 'var(--accent-emerald)' : 'var(--text-secondary)',
                    fontWeight: 700,
                    fontSize: '0.925rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                  }}
                >
                  👨‍🏫 Course Instructor
                </button>
              </div>
            </div>

            {/* Name */}
            <div className="form-group-custom">
              <label className="form-label-custom">Full Name</label>
              <div style={{ position: 'relative' }}>
                <input
                  type="text"
                  className="input-custom"
                  style={{ paddingLeft: '2.6rem' }}
                  placeholder="e.g. Alex Morgan"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                <User size={18} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
              </div>
            </div>

            {/* Email */}
            <div className="form-group-custom">
              <label className="form-label-custom">Email Address</label>
              <div style={{ position: 'relative' }}>
                <input
                  type="email"
                  className="input-custom"
                  style={{ paddingLeft: '2.6rem' }}
                  placeholder="name@university.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <Mail size={18} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
              </div>
            </div>

            {/* Department */}
            <div className="form-group-custom">
              <label className="form-label-custom">Department / Major</label>
              <div style={{ position: 'relative' }}>
                <input
                  type="text"
                  className="input-custom"
                  style={{ paddingLeft: '2.6rem' }}
                  placeholder="e.g. Computer Science & Engineering"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                />
                <Briefcase size={18} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
              </div>
            </div>

            {/* Password */}
            <div className="form-group-custom">
              <label className="form-label-custom">Password (Min 6 characters)</label>
              <div style={{ position: 'relative' }}>
                <input
                  type="password"
                  className="input-custom"
                  style={{ paddingLeft: '2.6rem' }}
                  placeholder="••••••••"
                  minLength={6}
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
              <span>{loading ? 'Creating Account...' : 'Complete Registration'}</span>
              <ArrowRight size={16} />
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ fontWeight: 700, color: 'var(--primary)' }}>
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
