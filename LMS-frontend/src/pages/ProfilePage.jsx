import React, { useState } from 'react';
import { User, Mail, Briefcase, Lock, CheckCircle2, Shield, Camera } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const ProfilePage = () => {
  const { user, updateProfile } = useAuth();

  const [name, setName] = useState(user?.name || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [department, setDepartment] = useState(user?.department || '');
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(user?.avatar || '');

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [profileSuccess, setProfileSuccess] = useState(false);
  const [passwordSuccess, setPasswordSuccess] = useState(false);
  const [profileLoading, setProfileLoading] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAvatarFile(file);
      setAvatarPreview(URL.createObjectURL(file));
    }
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setProfileLoading(true);
    setProfileSuccess(false);
    setError(null);

    const formData = new FormData();
    formData.append('name', name);
    formData.append('bio', bio);
    formData.append('department', department);
    if (avatarFile) {
      formData.append('avatar', avatarFile);
    }

    const res = await updateProfile(formData);
    setProfileLoading(false);

    if (res.success) {
      setProfileSuccess(true);
      setTimeout(() => setProfileSuccess(false), 4000);
    } else {
      setError(res.message);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setError('New passwords do not match');
      return;
    }

    setPasswordLoading(true);
    setPasswordSuccess(false);
    setError(null);

    try {
      const res = await api.put('/auth/updatepassword', {
        currentPassword,
        newPassword,
      });

      if (res.data.success) {
        setPasswordSuccess(true);
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
        setTimeout(() => setPasswordSuccess(false), 4000);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update password');
    } finally {
      setPasswordLoading(false);
    }
  };

  return (
    <div style={{ padding: '3.5rem 0 5rem', background: 'var(--bg-main)', minHeight: 'calc(100vh - 72px)' }}>
      <div className="container-custom" style={{ maxWidth: '840px' }}>
        <div style={{ marginBottom: '2.5rem' }}>
          <span className="badge-custom badge-indigo" style={{ marginBottom: '0.4rem' }}>
            Account Settings
          </span>
          <h1 className="section-title">My User Profile</h1>
          <p className="section-subtitle">Manage personal information, department affiliation, and security credentials.</p>
        </div>

        {error && (
          <div style={{ padding: '0.85rem 1.25rem', background: 'var(--accent-rose-light)', color: 'var(--accent-rose)', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem' }}>
            {error}
          </div>
        )}

        {/* Profile Card */}
        <div className="card-modern" style={{ padding: '2.5rem', background: '#ffffff', marginBottom: '2rem' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '1.5rem' }}>Personal Information</h3>

          {profileSuccess && (
            <div style={{ padding: '0.85rem 1rem', background: 'var(--accent-emerald-light)', color: 'var(--accent-emerald)', borderRadius: 'var(--radius-md)', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <CheckCircle2 size={18} />
              <span>Profile information updated successfully!</span>
            </div>
          )}

          <form onSubmit={handleProfileSubmit}>
            {/* Avatar Row */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
              <div style={{ position: 'relative' }}>
                <img
                  src={
                    avatarPreview ||
                    `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || 'User')}&background=4F46E5&color=fff&bold=true`
                  }
                  alt=""
                  style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', border: '3px solid #eef2ff' }}
                />
                <button
                  type="button"
                  onClick={() => document.getElementById('avatar-upload').click()}
                  style={{
                    position: 'absolute',
                    bottom: '0',
                    right: '0',
                    background: 'var(--primary)',
                    color: '#fff',
                    border: '2px solid #fff',
                    borderRadius: '50%',
                    width: '28px',
                    height: '28px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                  }}
                >
                  <Camera size={14} />
                </button>
                <input
                  id="avatar-upload"
                  type="file"
                  accept="image/*"
                  style={{ display: 'none' }}
                  onChange={handleAvatarChange}
                />
              </div>

              <div>
                <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>{user?.name}</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{user?.email}</div>
                <div style={{ marginTop: '0.35rem' }}>
                  <span className="badge-custom badge-indigo">{user?.role?.toUpperCase()}</span>
                </div>
              </div>
            </div>

            <div className="grid-2">
              <div className="form-group-custom">
                <label className="form-label-custom">Full Name</label>
                <input
                  type="text"
                  className="input-custom"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group-custom">
                <label className="form-label-custom">Department / Affiliation</label>
                <input
                  type="text"
                  className="input-custom"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group-custom">
              <label className="form-label-custom">About Me / Bio</label>
              <textarea
                className="input-custom"
                rows={3}
                placeholder="Share your background, research interests, or learning goals..."
                value={bio}
                onChange={(e) => setBio(e.target.value)}
              />
            </div>

            <button type="submit" disabled={profileLoading} className="btn-modern btn-primary-gradient">
              {profileLoading ? 'Saving...' : 'Save Profile Changes'}
            </button>
          </form>
        </div>

        {/* Password Security Card */}
        <div className="card-modern" style={{ padding: '2.5rem', background: '#ffffff' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Shield size={20} color="var(--primary)" />
            <span>Security & Password</span>
          </h3>

          {passwordSuccess && (
            <div style={{ padding: '0.85rem 1rem', background: 'var(--accent-emerald-light)', color: 'var(--accent-emerald)', borderRadius: 'var(--radius-md)', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <CheckCircle2 size={18} />
              <span>Password updated successfully!</span>
            </div>
          )}

          <form onSubmit={handlePasswordSubmit}>
            <div className="form-group-custom">
              <label className="form-label-custom">Current Password</label>
              <input
                type="password"
                className="input-custom"
                placeholder="••••••••"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                required
              />
            </div>

            <div className="grid-2">
              <div className="form-group-custom">
                <label className="form-label-custom">New Password</label>
                <input
                  type="password"
                  className="input-custom"
                  placeholder="••••••••"
                  minLength={6}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                />
              </div>

              <div className="form-group-custom">
                <label className="form-label-custom">Confirm New Password</label>
                <input
                  type="password"
                  className="input-custom"
                  placeholder="••••••••"
                  minLength={6}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <button type="submit" disabled={passwordLoading} className="btn-modern btn-outline-custom">
              {passwordLoading ? 'Updating...' : 'Update Password'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
