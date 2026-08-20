import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Github, Twitter, Linkedin, Heart, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={{ background: '#0f172a', color: '#94a3b8', borderTop: '1px solid #1e293b', paddingTop: '4rem', paddingBottom: '2.5rem' }}>
      <div className="container-custom">
        <div className="grid-4" style={{ marginBottom: '3.5rem' }}>
          {/* Brand Col */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <div
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '10px',
                  background: 'var(--grad-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                }}
              >
                <GraduationCap size={22} />
              </div>
              <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.35rem', fontWeight: 800, color: '#ffffff' }}>
                EduFlow<span style={{ color: 'var(--primary)' }}>.</span>
              </span>
            </div>
            <p style={{ fontSize: '0.9rem', lineHeight: 1.6, color: '#94a3b8', marginBottom: '1.25rem' }}>
              Empowering global learners and educators with a next-generation MERN learning management platform.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <a
                href="#"
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '8px',
                  background: '#1e293b',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#cbd5e1',
                }}
              >
                <Twitter size={16} />
              </a>
              <a
                href="#"
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '8px',
                  background: '#1e293b',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#cbd5e1',
                }}
              >
                <Github size={16} />
              </a>
              <a
                href="#"
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '8px',
                  background: '#1e293b',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#cbd5e1',
                }}
              >
                <Linkedin size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h6 style={{ color: '#ffffff', fontWeight: 700, marginBottom: '1.25rem', fontSize: '1rem' }}>Platform</h6>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.9rem' }}>
              <Link to="/courses" style={{ color: '#94a3b8' }}>Browse Catalog</Link>
              <Link to="/courses?category=Web+Development" style={{ color: '#94a3b8' }}>Web Development</Link>
              <Link to="/courses?category=Data+Science+%26+AI" style={{ color: '#94a3b8' }}>AI & Machine Learning</Link>
              <Link to="/courses?category=UI%2FUX+Design" style={{ color: '#94a3b8' }}>UI/UX Design</Link>
              <Link to="/courses?category=Cloud+%26+DevOps" style={{ color: '#94a3b8' }}>Cloud & DevOps</Link>
            </div>
          </div>

          {/* Dashboards */}
          <div>
            <h6 style={{ color: '#ffffff', fontWeight: 700, marginBottom: '1.25rem', fontSize: '1rem' }}>Dashboards</h6>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.9rem' }}>
              <Link to="/dashboard" style={{ color: '#94a3b8' }}>Student Portal</Link>
              <Link to="/faculty" style={{ color: '#94a3b8' }}>Faculty Studio</Link>
              <Link to="/admin" style={{ color: '#94a3b8' }}>Admin Center</Link>
              <Link to="/progress" style={{ color: '#94a3b8' }}>Certificates</Link>
              <Link to="/contact" style={{ color: '#94a3b8' }}>Help & Support</Link>
            </div>
          </div>

          {/* Contact Details */}
          <div>
            <h6 style={{ color: '#ffffff', fontWeight: 700, marginBottom: '1.25rem', fontSize: '1rem' }}>Contact Info</h6>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem', color: '#94a3b8' }}>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <Mail size={16} color="var(--primary)" />
                <span>support@eduflow-lms.edu</span>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <Phone size={16} color="var(--accent-emerald)" />
                <span>+1 (800) 555-LMS-EDU</span>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <MapPin size={16} color="var(--accent-rose)" />
                <span>San Francisco, CA & Silicon Valley</span>
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            borderTop: '1px solid #1e293b',
            paddingTop: '2rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
            fontSize: '0.85rem',
          }}
        >
          <div>© {new Date().getFullYear()} EduFlow LMS. Built with MongoDB, Express, React & Node.js.</div>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <a href="#" style={{ color: '#64748b' }}>Privacy Policy</a>
            <a href="#" style={{ color: '#64748b' }}>Terms of Service</a>
            <a href="#" style={{ color: '#64748b' }}>Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
