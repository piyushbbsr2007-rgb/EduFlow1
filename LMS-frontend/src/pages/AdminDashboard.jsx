import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  Users,
  BookOpen,
  Mail,
  Trash2,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  Award,
  Layers,
  Search
} from 'lucide-react';
import api from '../services/api';
import StatCard from '../components/StatCard';
import { LoadingSpinner } from '../components/LoadingSpinner';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [adminCourses, setAdminCourses] = useState([]);
  const [activeTab, setActiveTab] = useState('users'); // 'users' | 'courses' | 'inquiries'
  const [userRoleFilter, setUserRoleFilter] = useState('All');
  const [loading, setLoading] = useState(true);

  const loadAdminData = async () => {
    try {
      const [statsRes, usersRes, inqRes, coursesRes] = await Promise.all([
        api.get('/admin/stats'),
        api.get('/admin/users'),
        api.get('/contact/admin/inquiries'),
        api.get('/admin/courses'),
      ]);

      if (statsRes.data.success) setStats(statsRes.data.stats);
      if (usersRes.data.success) setUsers(usersRes.data.users || []);
      if (inqRes.data.success) setInquiries(inqRes.data.inquiries || []);
      if (coursesRes.data.success) setAdminCourses(coursesRes.data.courses || []);
    } catch (err) {
      console.error('Failed to load admin telemetry:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAdminData();
  }, []);

  // Update User Role
  const handleRoleChange = async (userId, newRole) => {
    try {
      const res = await api.put(`/admin/users/${userId}`, { role: newRole });
      if (res.data.success) {
        setUsers((prev) => prev.map((u) => (u._id === userId ? { ...u, role: newRole } : u)));
      }
    } catch (err) {
      console.error('Role update error:', err);
    }
  };

  // Toggle user active status
  const handleToggleUserActive = async (userId, currentStatus) => {
    try {
      const res = await api.put(`/admin/users/${userId}`, { isActive: !currentStatus });
      if (res.data.success) {
        setUsers((prev) =>
          prev.map((u) => (u._id === userId ? { ...u, isActive: !currentStatus } : u))
        );
      }
    } catch (err) {
      console.error('Status toggle error:', err);
    }
  };

  // Delete User
  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user permanently?')) return;
    try {
      const res = await api.delete(`/admin/users/${userId}`);
      if (res.data.success) {
        setUsers((prev) => prev.filter((u) => u._id !== userId));
      }
    } catch (err) {
      console.error('Delete user error:', err);
    }
  };

  if (loading) return <LoadingSpinner text="Connecting to Admin telemetry..." />;

  const filteredUsers =
    userRoleFilter === 'All'
      ? users
      : users.filter((u) => u.role.toLowerCase() === userRoleFilter.toLowerCase());

  return (
    <div style={{ padding: '3rem 0 5rem', background: 'var(--bg-main)', minHeight: 'calc(100vh - 72px)' }}>
      <div className="container-custom">
        {/* Header */}
        <div style={{ marginBottom: '2.5rem' }}>
          <span className="badge-custom badge-rose" style={{ marginBottom: '0.4rem' }}>
            System Administrator
          </span>
          <h1 className="section-title">Admin Command Center</h1>
          <p className="section-subtitle">
            Platform metrics, user role permissions, curriculum moderation, and support inquiries.
          </p>
        </div>

        {/* Metric Cards */}
        <div className="grid-4" style={{ marginBottom: '3rem' }}>
          <StatCard
            title="Total Users"
            value={stats?.totalUsers || users.length || 0}
            icon={Users}
            color="indigo"
            subtitle={`${stats?.totalStudents || 0} Students · ${stats?.totalFaculty || 0} Faculty`}
          />
          <StatCard
            title="Total Enrollments"
            value={stats?.totalEnrollments || 18}
            icon={TrendingUp}
            color="emerald"
            subtitle="Across all courses"
          />
          <StatCard
            title="Active Courses"
            value={stats?.totalCourses || adminCourses.length || 0}
            icon={BookOpen}
            color="cyan"
            subtitle="Verified tracks"
          />
          <StatCard
            title="Inquiries"
            value={stats?.unreadInquiries || inquiries.filter((i) => i.status === 'unread').length}
            icon={Mail}
            color="rose"
            subtitle="Support messages"
          />
        </div>

        {/* Tabs Bar */}
        <div className="card-modern" style={{ background: '#ffffff', padding: '1.5rem', marginBottom: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button
                onClick={() => setActiveTab('users')}
                className={`btn-modern btn-sm-custom ${activeTab === 'users' ? 'btn-primary-gradient' : 'btn-outline-custom'}`}
              >
                <Users size={16} />
                <span>User Management ({users.length})</span>
              </button>

              <button
                onClick={() => setActiveTab('courses')}
                className={`btn-modern btn-sm-custom ${activeTab === 'courses' ? 'btn-primary-gradient' : 'btn-outline-custom'}`}
              >
                <BookOpen size={16} />
                <span>Course Directory ({adminCourses.length})</span>
              </button>

              <button
                onClick={() => setActiveTab('inquiries')}
                className={`btn-modern btn-sm-custom ${activeTab === 'inquiries' ? 'btn-primary-gradient' : 'btn-outline-custom'}`}
              >
                <Mail size={16} />
                <span>Contact Messages ({inquiries.length})</span>
              </button>
            </div>

            {activeTab === 'users' && (
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>Role:</span>
                {['All', 'Student', 'Faculty', 'Admin'].map((r) => (
                  <button
                    key={r}
                    onClick={() => setUserRoleFilter(r)}
                    style={{
                      padding: '0.35rem 0.8rem',
                      borderRadius: 'var(--radius-sm)',
                      border: userRoleFilter === r ? '1px solid var(--primary)' : '1px solid var(--border-color)',
                      background: userRoleFilter === r ? 'var(--primary)' : '#ffffff',
                      color: userRoleFilter === r ? '#ffffff' : 'var(--text-secondary)',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    {r}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Tab 1: User Management Table */}
        {activeTab === 'users' && (
          <div className="table-custom-container">
            <table className="table-custom">
              <thead>
                <tr>
                  <th>User Details</th>
                  <th>Department</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Role Assignment</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((u) => (
                  <tr key={u._id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <img
                          src={
                            u.avatar ||
                            `https://ui-avatars.com/api/?name=${encodeURIComponent(u.name)}&background=4F46E5&color=fff`
                          }
                          alt=""
                          style={{ width: '36px', height: '36px', borderRadius: '50%' }}
                        />
                        <div>
                          <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{u.name}</div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{u.email}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ fontSize: '0.85rem' }}>{u.department || 'General'}</td>
                    <td>
                      <span
                        className={`badge-custom ${
                          u.role === 'admin'
                            ? 'badge-rose'
                            : u.role === 'faculty'
                            ? 'badge-emerald'
                            : 'badge-indigo'
                        }`}
                      >
                        {u.role.toUpperCase()}
                      </span>
                    </td>
                    <td>
                      {u.isActive !== false ? (
                        <span className="badge-custom badge-emerald">Active</span>
                      ) : (
                        <span className="badge-custom badge-rose">Suspended</span>
                      )}
                    </td>
                    <td>
                      <select
                        className="input-custom"
                        style={{ padding: '0.35rem 0.6rem', fontSize: '0.8rem', width: '130px' }}
                        value={u.role}
                        onChange={(e) => handleRoleChange(u._id, e.target.value)}
                      >
                        <option value="student">Student</option>
                        <option value="faculty">Faculty</option>
                        <option value="admin">Admin</option>
                      </select>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button
                          onClick={() => handleToggleUserActive(u._id, u.isActive !== false)}
                          className="btn-modern btn-outline-custom btn-sm-custom"
                          style={{ padding: '0.3rem 0.6rem', fontSize: '0.75rem' }}
                        >
                          {u.isActive !== false ? 'Suspend' : 'Activate'}
                        </button>
                        <button
                          onClick={() => handleDeleteUser(u._id)}
                          className="btn-modern btn-danger-custom btn-sm-custom"
                          style={{ padding: '0.3rem 0.6rem', fontSize: '0.75rem' }}
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Tab 2: Course Directory */}
        {activeTab === 'courses' && (
          <div className="table-custom-container">
            <table className="table-custom">
              <thead>
                <tr>
                  <th>Course Title</th>
                  <th>Category</th>
                  <th>Instructor</th>
                  <th>Level</th>
                  <th>Enrolled</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {adminCourses.map((c) => (
                  <tr key={c._id}>
                    <td style={{ fontWeight: 700 }}>{c.title}</td>
                    <td><span className="badge-custom badge-indigo">{c.category}</span></td>
                    <td style={{ fontSize: '0.9rem' }}>{c.instructor?.name || 'Faculty Member'}</td>
                    <td><span className="badge-custom badge-emerald">{c.level}</span></td>
                    <td style={{ fontWeight: 700 }}>{c.enrolledStudents?.length || 0}</td>
                    <td><span className="badge-custom badge-emerald">{c.status || 'published'}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Tab 3: Contact Messages */}
        {activeTab === 'inquiries' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {inquiries.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                No contact inquiries received.
              </div>
            ) : (
              inquiries.map((inq) => (
                <div key={inq._id} className="card-modern" style={{ padding: '1.5rem', background: '#ffffff' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <h5 style={{ fontWeight: 700, fontSize: '1.05rem' }}>{inq.subject}</h5>
                    <span className={`badge-custom ${inq.status === 'unread' ? 'badge-rose' : 'badge-emerald'}`}>
                      {inq.status.toUpperCase()}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
                    From: <strong>{inq.name}</strong> ({inq.email}) · {new Date(inq.createdAt).toLocaleString()}
                  </div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.925rem', lineHeight: 1.6, background: '#f8fafc', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                    "{inq.message}"
                  </p>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
