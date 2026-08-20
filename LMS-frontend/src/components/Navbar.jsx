import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';
import {
  GraduationCap,
  Bell,
  User,
  LogOut,
  LayoutDashboard,
  BookOpen,
  CheckCircle2,
  ShieldCheck,
  Briefcase,
  Menu,
  X,
  Sparkles,
  ChevronDown,
  Mail,
  Award
} from 'lucide-react';

const Navbar = () => {
  const { user, isAuthenticated, logout, demoLogin } = useAuth();
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();
  const navigate = useNavigate();
  const location = useLocation();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isDemoMenuOpen, setIsDemoMenuOpen] = useState(false);

  const notifRef = useRef(null);
  const userMenuRef = useRef(null);
  const demoMenuRef = useRef(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setIsNotifOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setIsUserMenuOpen(false);
      }
      if (demoMenuRef.current && !demoMenuRef.current.contains(event.target)) {
        setIsDemoMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleQuickDemo = async (role) => {
    setIsDemoMenuOpen(false);
    const res = await demoLogin(role);
    if (res.success) {
      if (role === 'admin') navigate('/admin');
      else if (role === 'faculty') navigate('/faculty');
      else navigate('/dashboard');
    }
  };

  return (
    <header
      style={{
        background: '#ffffff',
        borderBottom: '1px solid var(--border-color)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        boxShadow: 'var(--shadow-sm)',
      }}
    >
      <div className="container-custom" style={{ height: '72px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Brand Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
          <div
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '12px',
              background: 'var(--grad-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              boxShadow: '0 4px 12px var(--primary-glow)',
            }}
          >
            <GraduationCap size={24} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
                EduFlow<span style={{ color: 'var(--primary)' }}>.</span>
              </span>
              <span className="badge-custom badge-indigo" style={{ fontSize: '0.65rem', padding: '0.15rem 0.5rem' }}>
                LMS v2.0
              </span>
            </div>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav style={{ display: 'none', gap: '1.75rem', alignItems: 'center' }} className="d-lg-flex">
          <Link
            to="/"
            style={{
              fontWeight: 600,
              fontSize: '0.95rem',
              color: location.pathname === '/' ? 'var(--primary)' : 'var(--text-secondary)',
            }}
          >
            Home
          </Link>
          <Link
            to="/courses"
            style={{
              fontWeight: 600,
              fontSize: '0.95rem',
              color: location.pathname.startsWith('/courses') ? 'var(--primary)' : 'var(--text-secondary)',
            }}
          >
            Browse Courses
          </Link>

          {/* Dynamic Role-Based Links */}
          {isAuthenticated && user?.role === 'student' && (
            <>
              <Link
                to="/dashboard"
                style={{
                  fontWeight: 600,
                  fontSize: '0.95rem',
                  color: location.pathname === '/dashboard' ? 'var(--primary)' : 'var(--text-secondary)',
                }}
              >
                My Dashboard
              </Link>
              <Link
                to="/progress"
                style={{
                  fontWeight: 600,
                  fontSize: '0.95rem',
                  color: location.pathname === '/progress' ? 'var(--primary)' : 'var(--text-secondary)',
                }}
              >
                Progress & Certs
              </Link>
            </>
          )}

          {isAuthenticated && user?.role === 'faculty' && (
            <Link
              to="/faculty"
              style={{
                fontWeight: 600,
                fontSize: '0.95rem',
                color: location.pathname === '/faculty' ? 'var(--primary)' : 'var(--text-secondary)',
              }}
            >
              Faculty Studio
            </Link>
          )}

          {isAuthenticated && user?.role === 'admin' && (
            <Link
              to="/admin"
              style={{
                fontWeight: 600,
                fontSize: '0.95rem',
                color: location.pathname === '/admin' ? 'var(--primary)' : 'var(--text-secondary)',
              }}
            >
              Admin Center
            </Link>
          )}

          <Link
            to="/contact"
            style={{
              fontWeight: 600,
              fontSize: '0.95rem',
              color: location.pathname === '/contact' ? 'var(--primary)' : 'var(--text-secondary)',
            }}
          >
            Contact
          </Link>
        </nav>

        {/* Right Section / Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
          {/* Quick Demo Switcher Dropdown */}
          <div style={{ position: 'relative' }} ref={demoMenuRef}>
            <button
              onClick={() => setIsDemoMenuOpen(!isDemoMenuOpen)}
              className="btn-modern btn-secondary-custom btn-sm-custom"
              title="Switch demo login role instantly"
            >
              <Sparkles size={16} />
              <span>Demo Roles</span>
              <ChevronDown size={14} />
            </button>

            {isDemoMenuOpen && (
              <div
                style={{
                  position: 'absolute',
                  right: 0,
                  top: '110%',
                  width: '240px',
                  background: '#fff',
                  borderRadius: 'var(--radius-md)',
                  boxShadow: 'var(--shadow-xl)',
                  border: '1px solid var(--border-color)',
                  padding: '0.5rem',
                  zIndex: 200,
                }}
              >
                <div style={{ padding: '0.4rem 0.6rem', fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                  1-Click Role Switch
                </div>
                <button
                  onClick={() => handleQuickDemo('student')}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    width: '100%',
                    padding: '0.6rem 0.75rem',
                    background: 'transparent',
                    border: 'none',
                    borderRadius: '8px',
                    textAlign: 'left',
                    cursor: 'pointer',
                    fontSize: '0.875rem',
                    color: 'var(--text-primary)',
                    fontWeight: 600,
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = '#f8fafc')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                >
                  <span className="badge-custom badge-indigo" style={{ padding: '0.2rem 0.5rem' }}>Student</span>
                  <span>Alex Morgan</span>
                </button>

                <button
                  onClick={() => handleQuickDemo('faculty')}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    width: '100%',
                    padding: '0.6rem 0.75rem',
                    background: 'transparent',
                    border: 'none',
                    borderRadius: '8px',
                    textAlign: 'left',
                    cursor: 'pointer',
                    fontSize: '0.875rem',
                    color: 'var(--text-primary)',
                    fontWeight: 600,
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = '#f8fafc')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                >
                  <span className="badge-custom badge-emerald" style={{ padding: '0.2rem 0.5rem' }}>Faculty</span>
                  <span>Dr. Sarah Jenkins</span>
                </button>

                <button
                  onClick={() => handleQuickDemo('admin')}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    width: '100%',
                    padding: '0.6rem 0.75rem',
                    background: 'transparent',
                    border: 'none',
                    borderRadius: '8px',
                    textAlign: 'left',
                    cursor: 'pointer',
                    fontSize: '0.875rem',
                    color: 'var(--text-primary)',
                    fontWeight: 600,
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = '#f8fafc')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                >
                  <span className="badge-custom badge-rose" style={{ padding: '0.2rem 0.5rem' }}>Admin</span>
                  <span>System Admin</span>
                </button>
              </div>
            )}
          </div>

          {isAuthenticated ? (
            <>
              {/* Notifications Dropdown */}
              <div style={{ position: 'relative' }} ref={notifRef}>
                <button
                  onClick={() => setIsNotifOpen(!isNotifOpen)}
                  style={{
                    background: isNotifOpen ? 'var(--primary-light)' : '#f8fafc',
                    border: '1px solid var(--border-color)',
                    width: '40px',
                    height: '40px',
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    position: 'relative',
                    color: isNotifOpen ? 'var(--primary)' : 'var(--text-secondary)',
                    transition: 'var(--transition-fast)',
                  }}
                >
                  <Bell size={18} />
                  {unreadCount > 0 && (
                    <span
                      style={{
                        position: 'absolute',
                        top: '-4px',
                        right: '-4px',
                        background: 'var(--accent-rose)',
                        color: '#fff',
                        fontSize: '0.65rem',
                        fontWeight: 800,
                        width: '18px',
                        height: '18px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '2px solid #fff',
                      }}
                    >
                      {unreadCount}
                    </span>
                  )}
                </button>

                {/* Notifications Dropdown Menu */}
                {isNotifOpen && (
                  <div
                    style={{
                      position: 'absolute',
                      right: 0,
                      top: '110%',
                      width: '340px',
                      background: '#fff',
                      borderRadius: 'var(--radius-lg)',
                      boxShadow: 'var(--shadow-xl)',
                      border: '1px solid var(--border-color)',
                      overflow: 'hidden',
                      zIndex: 200,
                    }}
                  >
                    <div
                      style={{
                        padding: '1rem',
                        borderBottom: '1px solid var(--border-color)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <h6 style={{ margin: 0, fontWeight: 700 }}>Notifications</h6>
                      {unreadCount > 0 && (
                        <button
                          onClick={markAllAsRead}
                          style={{
                            background: 'none',
                            border: 'none',
                            fontSize: '0.75rem',
                            color: 'var(--primary)',
                            fontWeight: 600,
                            cursor: 'pointer',
                          }}
                        >
                          Mark all as read
                        </button>
                      )}
                    </div>

                    <div style={{ maxHeight: '320px', overflowY: 'auto' }}>
                      {notifications.length === 0 ? (
                        <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                          No notifications yet
                        </div>
                      ) : (
                        notifications.map((notif) => (
                          <div
                            key={notif._id}
                            onClick={() => {
                              markAsRead(notif._id);
                              if (notif.link) navigate(notif.link);
                              setIsNotifOpen(false);
                            }}
                            style={{
                              padding: '0.85rem 1rem',
                              borderBottom: '1px solid #f1f5f9',
                              background: notif.isRead ? '#ffffff' : '#f8faff',
                              cursor: 'pointer',
                              display: 'flex',
                              gap: '0.75rem',
                              transition: 'background 0.15s ease',
                            }}
                            onMouseEnter={(e) => (e.currentTarget.style.background = '#f1f5f9')}
                            onMouseLeave={(e) =>
                              (e.currentTarget.style.background = notif.isRead ? '#ffffff' : '#f8faff')
                            }
                          >
                            <div style={{ marginTop: '2px' }}>
                              {notif.type === 'grade' ? (
                                <CheckCircle2 size={18} color="var(--accent-emerald)" />
                              ) : notif.type === 'assignment' ? (
                                <BookOpen size={18} color="var(--accent-amber)" />
                              ) : (
                                <Bell size={18} color="var(--primary)" />
                              )}
                            </div>
                            <div style={{ flex: 1 }}>
                              <div style={{ fontSize: '0.85rem', fontWeight: notif.isRead ? 600 : 700, color: 'var(--text-primary)' }}>
                                {notif.title}
                              </div>
                              <div style={{ fontSize: '0.775rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                                {notif.message}
                              </div>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* User Avatar Menu */}
              <div style={{ position: 'relative' }} ref={userMenuRef}>
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '0.25rem',
                  }}
                >
                  <img
                    src={
                      user?.avatar ||
                      `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || 'User')}&background=4F46E5&color=fff&bold=true`
                    }
                    alt={user?.name}
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      objectFit: 'cover',
                      border: '2px solid #eef2ff',
                    }}
                  />
                  <div style={{ textAlign: 'left', display: 'none' }} className="d-md-block">
                    <div style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.2 }}>
                      {user?.name?.split(' ')[0]}
                    </div>
                    <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)', textTransform: 'capitalize' }}>
                      {user?.role}
                    </div>
                  </div>
                </button>

                {isUserMenuOpen && (
                  <div
                    style={{
                      position: 'absolute',
                      right: 0,
                      top: '110%',
                      width: '230px',
                      background: '#fff',
                      borderRadius: 'var(--radius-lg)',
                      boxShadow: 'var(--shadow-xl)',
                      border: '1px solid var(--border-color)',
                      padding: '0.5rem',
                      zIndex: 200,
                    }}
                  >
                    <div style={{ padding: '0.75rem 0.85rem', borderBottom: '1px solid var(--border-color)', marginBottom: '0.35rem' }}>
                      <div style={{ fontWeight: 700, fontSize: '0.925rem' }}>{user?.name}</div>
                      <div style={{ fontSize: '0.775rem', color: 'var(--text-muted)' }}>{user?.email}</div>
                      <div style={{ marginTop: '0.4rem' }}>
                        <span
                          className={`badge-custom ${
                            user?.role === 'admin'
                              ? 'badge-rose'
                              : user?.role === 'faculty'
                              ? 'badge-emerald'
                              : 'badge-indigo'
                          }`}
                        >
                          {user?.role.toUpperCase()}
                        </span>
                      </div>
                    </div>

                    {user?.role === 'student' && (
                      <>
                        <Link
                          to="/dashboard"
                          className="sidebar-link"
                          onClick={() => setIsUserMenuOpen(false)}
                          style={{ padding: '0.6rem 0.75rem', borderRadius: '8px' }}
                        >
                          <LayoutDashboard size={16} />
                          <span>Student Dashboard</span>
                        </Link>
                        <Link
                          to="/progress"
                          className="sidebar-link"
                          onClick={() => setIsUserMenuOpen(false)}
                          style={{ padding: '0.6rem 0.75rem', borderRadius: '8px' }}
                        >
                          <Award size={16} />
                          <span>Progress & Certs</span>
                        </Link>
                      </>
                    )}

                    {user?.role === 'faculty' && (
                      <Link
                        to="/faculty"
                        className="sidebar-link"
                        onClick={() => setIsUserMenuOpen(false)}
                        style={{ padding: '0.6rem 0.75rem', borderRadius: '8px' }}
                      >
                        <Briefcase size={16} />
                        <span>Faculty Studio</span>
                      </Link>
                    )}

                    {user?.role === 'admin' && (
                      <Link
                        to="/admin"
                        className="sidebar-link"
                        onClick={() => setIsUserMenuOpen(false)}
                        style={{ padding: '0.6rem 0.75rem', borderRadius: '8px' }}
                      >
                        <ShieldCheck size={16} />
                        <span>Admin Console</span>
                      </Link>
                    )}

                    <Link
                      to="/profile"
                      className="sidebar-link"
                      onClick={() => setIsUserMenuOpen(false)}
                      style={{ padding: '0.6rem 0.75rem', borderRadius: '8px' }}
                    >
                      <User size={16} />
                      <span>Account Settings</span>
                    </Link>

                    <div style={{ borderTop: '1px solid var(--border-color)', margin: '0.35rem 0' }}></div>

                    <button
                      onClick={handleLogout}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        width: '100%',
                        padding: '0.6rem 0.75rem',
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--accent-rose)',
                        fontWeight: 600,
                        fontSize: '0.875rem',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        textAlign: 'left',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = '#fff1f2')}
                      onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                    >
                      <LogOut size={16} />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <Link to="/login" className="btn-modern btn-outline-custom btn-sm-custom">
                Log In
              </Link>
              <Link to="/register" className="btn-modern btn-primary-gradient btn-sm-custom">
                Get Started
              </Link>
            </div>
          )}

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            style={{
              background: '#f8fafc',
              border: '1px solid var(--border-color)',
              width: '40px',
              height: '40px',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
            className="d-lg-none"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div
          style={{
            background: '#fff',
            borderTop: '1px solid var(--border-color)',
            padding: '1.25rem 1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem',
          }}
          className="d-lg-none"
        >
          <Link to="/" className="sidebar-link">
            Home
          </Link>
          <Link to="/courses" className="sidebar-link">
            Browse Courses
          </Link>
          {isAuthenticated && user?.role === 'student' && (
            <>
              <Link to="/dashboard" className="sidebar-link">
                Student Dashboard
              </Link>
              <Link to="/progress" className="sidebar-link">
                My Progress
              </Link>
            </>
          )}
          {isAuthenticated && user?.role === 'faculty' && (
            <Link to="/faculty" className="sidebar-link">
              Faculty Studio
            </Link>
          )}
          {isAuthenticated && user?.role === 'admin' && (
            <Link to="/admin" className="sidebar-link">
              Admin Dashboard
            </Link>
          )}
          <Link to="/contact" className="sidebar-link">
            Contact
          </Link>
        </div>
      )}
    </header>
  );
};

export default Navbar;
