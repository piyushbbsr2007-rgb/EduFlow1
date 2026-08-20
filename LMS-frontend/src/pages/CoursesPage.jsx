import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, SlidersHorizontal, BookOpen } from 'lucide-react';
import api from '../services/api';
import CourseCard from '../components/CourseCard';
import { LoadingSpinner, EmptyState } from '../components/LoadingSpinner';

const CoursesPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [keyword, setKeyword] = useState('');
  const [category, setCategory] = useState(initialCategory);
  const [level, setLevel] = useState('All');
  const [sort, setSort] = useState('newest');

  const categories = [
    'All',
    'Web Development',
    'Data Science & AI',
    'UI/UX Design',
    'Cloud & DevOps',
    'Mobile Development',
    'Cybersecurity',
    'Software Engineering',
  ];

  const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  useEffect(() => {
    const fetchCourses = async () => {
      setLoading(true);
      try {
        const params = {
          keyword: keyword || undefined,
          category: category !== 'All' ? category : undefined,
          level: level !== 'All' ? level : undefined,
          sort,
        };
        const res = await api.get('/courses', { params });
        if (res.data.success) {
          setCourses(res.data.courses || []);
        }
      } catch (err) {
        console.error('Failed to load courses:', err);
      } finally {
        setLoading(false);
      }
    };

    const delayDebounce = setTimeout(() => {
      fetchCourses();
    }, 250);

    return () => clearTimeout(delayDebounce);
  }, [keyword, category, level, sort]);

  return (
    <div style={{ padding: '3.5rem 0 5rem', background: 'var(--bg-main)', minHeight: 'calc(100vh - 72px)' }}>
      <div className="container-custom">
        {/* Header */}
        <div style={{ marginBottom: '2.5rem' }}>
          <span className="section-tag">Course Catalog</span>
          <h1 className="section-title">Explore All Masterclasses</h1>
          <p className="section-subtitle">
            Upgrade your capabilities with industry-standard curriculum taught by veteran faculty.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="card-modern" style={{ padding: '1.5rem', marginBottom: '2.5rem', background: '#ffffff' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {/* Search Input & Sort */}
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <div style={{ position: 'relative', flex: 1, minWidth: '260px' }}>
                <input
                  type="text"
                  className="input-custom"
                  style={{ paddingLeft: '2.6rem' }}
                  placeholder="Search by course title, keywords, or topics..."
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                />
                <Search size={18} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
              </div>

              <div style={{ minWidth: '180px' }}>
                <select className="input-custom" value={sort} onChange={(e) => setSort(e.target.value)}>
                  <option value="newest">Sort: Newest First</option>
                  <option value="popular">Sort: Most Popular</option>
                  <option value="rating">Sort: Highest Rated</option>
                  <option value="oldest">Sort: Oldest First</option>
                </select>
              </div>
            </div>

            {/* Category Pills */}
            <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '0.35rem' }}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  style={{
                    padding: '0.45rem 1rem',
                    borderRadius: 'var(--radius-full)',
                    border: category === cat ? '1px solid var(--primary)' : '1px solid var(--border-color)',
                    background: category === cat ? 'var(--primary)' : '#ffffff',
                    color: category === cat ? '#ffffff' : 'var(--text-secondary)',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                    transition: 'var(--transition-fast)',
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Level Pills */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.875rem' }}>
              <span style={{ fontWeight: 700, color: 'var(--text-secondary)' }}>Level:</span>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {levels.map((lvl) => (
                  <button
                    key={lvl}
                    onClick={() => setLevel(lvl)}
                    style={{
                      padding: '0.3rem 0.85rem',
                      borderRadius: 'var(--radius-sm)',
                      border: level === lvl ? '1px solid var(--text-primary)' : '1px solid var(--border-color)',
                      background: level === lvl ? 'var(--text-primary)' : 'transparent',
                      color: level === lvl ? '#ffffff' : 'var(--text-secondary)',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Results */}
        {loading ? (
          <LoadingSpinner text="Searching educational catalog..." />
        ) : courses.length === 0 ? (
          <EmptyState
            icon={BookOpen}
            title="No courses matched your query"
            description="Try adjusting your keywords, categories, or level filters to find what you are looking for."
            actionText="Reset Filters"
            onAction={() => {
              setKeyword('');
              setCategory('All');
              setLevel('All');
            }}
          />
        ) : (
          <div>
            <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.5rem', fontWeight: 600 }}>
              Showing {courses.length} courses
            </div>
            <div className="grid-3">
              {courses.map((course) => (
                <CourseCard key={course._id} course={course} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CoursesPage;
