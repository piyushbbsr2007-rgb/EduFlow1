import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, HelpCircle, MessageSquare } from 'lucide-react';
import api from '../services/api';

const ContactPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await api.post('/contact', {
        name,
        email,
        subject,
        message,
      });

      if (res.data.success) {
        setSubmitted(true);
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit inquiry.');
    } finally {
      setLoading(false);
    }
  };

  const faqs = [
    {
      q: 'How does course enrollment and video streaming work?',
      a: 'Once you enroll in any course, all video lectures, study materials, quizzes, and assignments become instantly unlocked in your course learning room with progress autosave.',
    },
    {
      q: 'Are course certificates verifiable and recognized?',
      a: 'Yes! Every issued certificate includes a tamper-proof unique Credential ID that verifies your mastery and completion of the full course curriculum.',
    },
    {
      q: 'How can faculty members upload study resources and grade submissions?',
      a: 'Instructors can log into the Faculty Studio to create courses, add video lessons, upload PDF study notes, post homework tasks, and evaluate student submissions with numerical grades and feedback.',
    },
    {
      q: 'Can I retake quizzes and assessment tests?',
      a: 'Yes, interactive assessments can be retaken to improve your score and reinforce conceptual mastery.',
    },
  ];

  return (
    <div style={{ padding: '4rem 0 6rem', background: 'var(--bg-main)', minHeight: 'calc(100vh - 72px)' }}>
      <div className="container-custom">
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 3.5rem' }}>
          <span className="section-tag">Get in Touch</span>
          <h1 className="section-title">We'd Love to Hear From You</h1>
          <p className="section-subtitle">
            Have questions about courses, institutional onboarding, or technical assistance? Send us a message!
          </p>
        </div>

        <div className="grid-2" style={{ alignItems: 'flex-start', marginBottom: '4.5rem' }}>
          {/* Contact Form */}
          <div className="card-modern" style={{ padding: '2.5rem', background: '#ffffff' }}>
            <h3 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '1.5rem' }}>Send an Inquiry</h3>

            {submitted ? (
              <div style={{ padding: '2.5rem', textAlign: 'center' }}>
                <CheckCircle2 size={48} color="var(--accent-emerald)" style={{ margin: '0 auto 1rem' }} />
                <h4 style={{ fontWeight: 700, marginBottom: '0.5rem' }}>Message Dispatched!</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.925rem', marginBottom: '1.5rem' }}>
                  Thank you for reaching out. Our support team will respond to your email shortly.
                </p>
                <button onClick={() => setSubmitted(false)} className="btn-modern btn-outline-custom">
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                {error && (
                  <div style={{ padding: '0.75rem 1rem', background: 'var(--accent-rose-light)', color: 'var(--accent-rose)', borderRadius: 'var(--radius-md)', marginBottom: '1.25rem', fontSize: '0.875rem' }}>
                    {error}
                  </div>
                )}

                <div className="form-group-custom">
                  <label className="form-label-custom">Your Name *</label>
                  <input
                    type="text"
                    className="input-custom"
                    placeholder="e.g. Alex Morgan"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group-custom">
                  <label className="form-label-custom">Email Address *</label>
                  <input
                    type="email"
                    className="input-custom"
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group-custom">
                  <label className="form-label-custom">Subject *</label>
                  <input
                    type="text"
                    className="input-custom"
                    placeholder="e.g. Question regarding MERN course curriculum"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group-custom">
                  <label className="form-label-custom">Message *</label>
                  <textarea
                    className="input-custom"
                    rows={4}
                    placeholder="Describe your question or feedback in detail..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-modern btn-primary-gradient"
                  style={{ width: '100%', padding: '0.85rem' }}
                >
                  <Send size={16} />
                  <span>{loading ? 'Transmitting...' : 'Send Message'}</span>
                </button>
              </form>
            )}
          </div>

          {/* Contact Info & Office */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div className="card-modern" style={{ padding: '2rem', background: '#ffffff' }}>
              <h4 style={{ fontWeight: 800, fontSize: '1.2rem', marginBottom: '1.25rem' }}>Campus Headquarters</h4>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'var(--primary-light)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <MapPin size={20} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>Location</div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                      EduFlow LMS Building, Silicon Valley Tech Corridor, CA 94025
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'var(--accent-emerald-light)', color: 'var(--accent-emerald)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Mail size={20} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>Email Support</div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                      support@eduflow-lms.edu · admissions@eduflow.edu
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'var(--accent-cyan-light)', color: 'var(--accent-cyan)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Phone size={20} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>Telephone</div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                      +1 (800) 555-EDU-FLOW (Mon-Fri 9am-6pm PST)
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick help banner */}
            <div
              style={{
                background: 'var(--grad-hero)',
                color: '#ffffff',
                padding: '2rem',
                borderRadius: 'var(--radius-lg)',
              }}
            >
              <h4 style={{ color: '#ffffff', fontWeight: 800, marginBottom: '0.5rem' }}>Live Educator Support</h4>
              <p style={{ color: '#cbd5e1', fontSize: '0.9rem', lineHeight: 1.6 }}>
                Faculty members can schedule 1-on-1 curriculum planning and studio integration calls with our engineering specialists.
              </p>
            </div>
          </div>
        </div>

        {/* FAQs */}
        <div>
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <span className="section-tag">Frequently Asked Questions</span>
            <h2 className="section-title">Common Questions</h2>
          </div>

          <div className="grid-2">
            {faqs.map((faq, i) => (
              <div key={i} className="card-modern" style={{ padding: '1.75rem', background: '#ffffff' }}>
                <h4 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.65rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <HelpCircle size={18} color="var(--primary)" />
                  <span>{faq.q}</span>
                </h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
