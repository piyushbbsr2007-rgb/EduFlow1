import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  BookOpen,
  Video,
  Award,
  Users,
  CheckCircle,
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  Zap,
  Star,
  PlayCircle
} from 'lucide-react';
import api from '../services/api';
import CourseCard from '../components/CourseCard';

const HomePage = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedCourses = async () => {
      try {
        const res = await api.get('/courses?limit=3');
        if (res.data.success) {
          setCourses(res.data.courses || []);
        }
      } catch (err) {
        console.error('Failed to load featured courses:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedCourses();
  }, []);

  const categories = [
    { title: 'Web Development', count: '18 Courses', icon: '💻', color: 'badge-indigo' },
    { title: 'Data Science & AI', count: '14 Courses', icon: '🤖', color: 'badge-cyan' },
    { title: 'UI/UX Design', count: '9 Courses', icon: '🎨', color: 'badge-rose' },
    { title: 'Cloud & DevOps', count: '11 Courses', icon: '☁️', color: 'badge-amber' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-wrapper">
        <div className="hero-glow-1"></div>
        <div className="hero-glow-2"></div>

        <div className="container-custom" style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ maxWidth: '820px', margin: '0 auto', textAlign: 'center' }}>
            <div className="section-tag" style={{ background: 'rgba(255,255,255,0.12)', color: '#a5b4fc', border: '1px solid rgba(255,255,255,0.2)' }}>
              <Sparkles size={14} />
              <span>Next-Gen MERN Learning Management System</span>
            </div>

            <h1
              style={{
                fontSize: 'clamp(2.5rem, 5vw, 3.8rem)',
                fontWeight: 800,
                lineHeight: 1.15,
                color: '#ffffff',
                marginBottom: '1.5rem',
                letterSpacing: '-0.03em',
              }}
            >
              Master In-Demand Skills with{' '}
              <span style={{ background: 'linear-gradient(135deg, #a5b4fc 0%, #38bdf8 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Interactive Learning
              </span>
            </h1>

            <p
              style={{
                fontSize: '1.2rem',
                color: '#cbd5e1',
                lineHeight: 1.65,
                marginBottom: '2.5rem',
                maxWidth: '680px',
                margin: '0 auto 2.5rem',
              }}
            >
              Stream video lectures, access study notes, submit assignments, test your knowledge with timed quizzes, and earn verifiable credentials.
            </p>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to="/courses" className="btn-modern btn-primary-gradient" style={{ padding: '0.9rem 2rem', fontSize: '1.05rem' }}>
                <span>Explore All Courses</span>
                <ArrowRight size={18} />
              </Link>
              <Link
                to="/register"
                className="btn-modern"
                style={{
                  padding: '0.9rem 2rem',
                  fontSize: '1.05rem',
                  background: 'rgba(255,255,255,0.1)',
                  color: '#fff',
                  border: '1px solid rgba(255,255,255,0.2)',
                  backdropFilter: 'blur(10px)',
                }}
              >
                <span>Join as Student / Faculty</span>
              </Link>
            </div>

            {/* Quick Metrics Bar */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: '1.5rem',
                marginTop: '4.5rem',
                padding: '1.75rem 2rem',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                borderRadius: 'var(--radius-xl)',
                backdropFilter: 'blur(12px)',
              }}
            >
              <div>
                <div style={{ fontSize: '2rem', fontWeight: 800, color: '#ffffff', fontFamily: 'var(--font-heading)' }}>50+</div>
                <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>Curated Courses</div>
              </div>
              <div>
                <div style={{ fontSize: '2rem', fontWeight: 800, color: '#38bdf8', fontFamily: 'var(--font-heading)' }}>12,400+</div>
                <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>Enrolled Students</div>
              </div>
              <div>
                <div style={{ fontSize: '2rem', fontWeight: 800, color: '#a5b4fc', fontFamily: 'var(--font-heading)' }}>98.4%</div>
                <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>Satisfaction Rate</div>
              </div>
              <div>
                <div style={{ fontSize: '2rem', fontWeight: 800, color: '#34d399', fontFamily: 'var(--font-heading)' }}>4,800+</div>
                <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>Certificates Issued</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Highlights */}
      <section style={{ padding: '6rem 0', background: '#ffffff' }}>
        <div className="container-custom">
          <div className="section-header text-center" style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 3.5rem' }}>
            <span className="section-tag">Powerful Ecosystem</span>
            <h2 className="section-title">Everything You Need To Excel</h2>
            <p className="section-subtitle">
              Designed from the ground up for modern pedagogical workflows, supporting seamless interactions between educators and learners.
            </p>
          </div>

          <div className="grid-4">
            <div className="card-modern" style={{ padding: '2rem' }}>
              <div
                style={{
                  width: '50px',
                  height: '50px',
                  borderRadius: '12px',
                  background: 'var(--primary-light)',
                  color: 'var(--primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1.25rem',
                }}
              >
                <Video size={26} />
              </div>
              <h4 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem' }}>High-Def Lectures</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                Stream video lectures with speed controls, chapter navigation, and automatic progress resumption.
              </p>
            </div>

            <div className="card-modern" style={{ padding: '2rem' }}>
              <div
                style={{
                  width: '50px',
                  height: '50px',
                  borderRadius: '12px',
                  background: 'var(--accent-cyan-light)',
                  color: 'var(--accent-cyan)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1.25rem',
                }}
              >
                <BookOpen size={26} />
              </div>
              <h4 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem' }}>Study Materials</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                Download lecture slides, cheat sheets, curated PDFs, and code repositories directly from instructors.
              </p>
            </div>

            <div className="card-modern" style={{ padding: '2rem' }}>
              <div
                style={{
                  width: '50px',
                  height: '50px',
                  borderRadius: '12px',
                  background: 'var(--accent-amber-light)',
                  color: 'var(--accent-amber)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1.25rem',
                }}
              >
                <Zap size={26} />
              </div>
              <h4 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem' }}>Timed Assessments</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                Take interactive quizzes with real-time countdowns, automatic scoring, and detailed conceptual explanations.
              </p>
            </div>

            <div className="card-modern" style={{ padding: '2rem' }}>
              <div
                style={{
                  width: '50px',
                  height: '50px',
                  borderRadius: '12px',
                  background: 'var(--accent-emerald-light)',
                  color: 'var(--accent-emerald)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1.25rem',
                }}
              >
                <Award size={26} />
              </div>
              <h4 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem' }}>Smart Credentials</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                Earn verifiable certificates of completion with unique IDs upon achieving 100% course fulfillment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses Showcase */}
      <section style={{ padding: '6rem 0', background: 'var(--bg-main)' }}>
        <div className="container-custom">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <span className="section-tag">Featured Curriculum</span>
              <h2 className="section-title">Popular Masterclasses</h2>
            </div>
            <Link to="/courses" className="btn-modern btn-outline-custom">
              <span>View Full Catalog</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid-3">
            {courses.map((course) => (
              <CourseCard key={course._id} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section style={{ padding: '5rem 0', background: '#ffffff' }}>
        <div className="container-custom">
          <div className="section-header text-center" style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span className="section-tag">Browse by Subject</span>
            <h2 className="section-title">Explore Learning Tracks</h2>
          </div>

          <div className="grid-4">
            {categories.map((cat, idx) => (
              <Link
                key={idx}
                to={`/courses?category=${encodeURIComponent(cat.title)}`}
                className="card-modern"
                style={{ padding: '1.75rem', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '1.25rem' }}
              >
                <div style={{ fontSize: '2.2rem' }}>{cat.icon}</div>
                <div>
                  <h5 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.2rem' }}>
                    {cat.title}
                  </h5>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{cat.count}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section style={{ padding: '5rem 0', background: 'var(--grad-primary)', color: '#ffffff', textAlign: 'center' }}>
        <div className="container-custom" style={{ maxWidth: '720px' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#ffffff', marginBottom: '1rem' }}>
            Ready to Supercharge Your Career?
          </h2>
          <p style={{ fontSize: '1.15rem', color: '#e0e7ff', marginBottom: '2rem', lineHeight: 1.6 }}>
            Join thousands of students and faculty today. Start learning or publishing courses in minutes with our comprehensive MERN stack platform.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <Link to="/register" className="btn-modern" style={{ background: '#ffffff', color: 'var(--primary)', fontWeight: 700, padding: '0.9rem 2.2rem' }}>
              Create Free Account
            </Link>
            <Link to="/contact" className="btn-modern btn-outline-custom" style={{ color: '#ffffff', borderColor: 'rgba(255,255,255,0.4)', padding: '0.9rem 2.2rem' }}>
              Contact Admissions
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
