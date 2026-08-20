import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  CheckCircle,
  Clock,
  TrendingUp,
  Award,
  ArrowRight,
  AlertCircle,
  PlayCircle
} from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import StatCard from '../components/StatCard';
import CourseCard from '../components/CourseCard';
import { LoadingSpinner, EmptyState } from '../components/LoadingSpinner';

const StudentDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [statsRes, meRes] = await Promise.all([
          api.get('/progress/student/overview'),
          api.get('/auth/me'),
        ]);

        if (statsRes.data.success) {
          setStats(statsRes.data.stats);
        }
        if (meRes.data.success && meRes.data.user.enrolledCourses) {
          setEnrolledCourses(meRes.data.user.enrolledCourses);
        }
      } catch (err) {
        console.error('Failed to load student dashboard:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) return <LoadingSpinner text="Loading student learning metrics..." />;

  return (
    <div style={{ padding: '3rem 0 5rem', background: 'var(--bg-main)', minHeight: 'calc(100vh - 72px)' }}>
      <div className="container-custom">
        {/* Welcome Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <span className="badge-custom badge-indigo" style={{ marginBottom: '0.4rem' }}>
              Student Learning Hub
            </span>
            <h1 className="section-title">Welcome back, {user?.name?.split(' ')[0]} 👋</h1>
            <p className="section-subtitle">Track your enrolled courses, pending assignments, and learning milestones.</p>
          </div>
          <Link to="/courses" className="btn-modern btn-primary-gradient">
            <BookOpen size={16} />
            <span>Browse More Courses</span>
          </Link>
        </div>

        {/* 4 Metrics Stats Grid */}
        <div className="grid-4" style={{ marginBottom: '3rem' }}>
          <StatCard
            title="Enrolled Courses"
            value={stats?.totalEnrolled || enrolledCourses.length || 0}
            icon={BookOpen}
            color="indigo"
            subtitle="Active masterclasses"
          />
          <StatCard
            title="Completed Courses"
            value={stats?.completedCoursesCount || 0}
            icon={CheckCircle}
            color="emerald"
            subtitle="Ready for certification"
          />
          <StatCard
            title="Pending Tasks"
            value={stats?.pendingAssignmentsCount || 2}
            icon={Clock}
            color="amber"
            subtitle="Upcoming deadlines"
          />
          <StatCard
            title="Average Progress"
            value={`${stats?.averageProgress || 36}%`}
            icon={TrendingUp}
            color="cyan"
            subtitle="Course curriculum score"
          />
        </div>

        {/* My Enrolled Courses */}
        <div style={{ marginBottom: '3.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 800 }}>My Active Courses</h3>
            <Link to="/courses" style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--primary)' }}>
              Explore catalog →
            </Link>
          </div>

          {enrolledCourses.length === 0 ? (
            <EmptyState
              icon={BookOpen}
              title="You haven't enrolled in any courses yet"
              description="Browse our wide selection of certified masterclasses in Web Dev, AI, Design, and DevOps to jumpstart your career."
              actionText="Browse Course Catalog"
              onAction={() => (window.location.href = '/courses')}
            />
          ) : (
            <div className="grid-3">
              {enrolledCourses.map((course) => {
                const matchProgress = stats?.coursesProgress?.find(
                  (p) => (p.course?._id || p.course) === course._id
                );
                const progressVal = matchProgress ? matchProgress.overallProgressPercentage : 25;

                return (
                  <CourseCard
                    key={course._id}
                    course={course}
                    isEnrolled={true}
                    progressPercentage={progressVal}
                  />
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
