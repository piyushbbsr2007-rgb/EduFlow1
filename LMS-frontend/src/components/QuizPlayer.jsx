import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { HelpCircle, CheckCircle2, XCircle, Clock, Award, ArrowRight, ArrowLeft, RotateCcw, Check } from 'lucide-react';
import api from '../services/api';

const QuizPlayer = ({ quiz, onFinish }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({}); // { [questionIndex]: selectedOptionIndex }
  const [timeLeft, setTimeLeft] = useState((quiz.durationMinutes || 15) * 60);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  // Timer countdown
  useEffect(() => {
    if (isSubmitted || timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isSubmitted, timeLeft]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSelectOption = (qIndex, optionIndex) => {
    if (isSubmitted) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [qIndex]: optionIndex,
    }));
  };

  const handleSubmit = async () => {
    if (submitting || isSubmitted) return;
    setSubmitting(true);

    try {
      const answersArray = (quiz.questions || []).map((_, index) => ({
        questionIndex: index,
        selectedOption: selectedAnswers[index] !== undefined ? selectedAnswers[index] : -1,
      }));

      const res = await api.post(`/quizzes/${quiz._id}/attempt`, { answers: answersArray });

      if (res.data.success) {
        setResult(res.data.attempt);
        setIsSubmitted(true);

        if (res.data.attempt.passed) {
          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
          });
        }

        if (onFinish) {
          onFinish(res.data.attempt);
        }
      }
    } catch (err) {
      console.error('Failed to submit quiz:', err);
    } finally {
      setSubmitting(false);
    }
  };

  const currentQuestion = quiz.questions[currentIndex];
  const totalQuestions = quiz.questions.length;
  const answeredCount = Object.keys(selectedAnswers).length;

  if (isSubmitted && result) {
    return (
      <div className="card-modern" style={{ padding: '2.5rem', textAlign: 'center' }}>
        <div
          style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            background: result.passed ? 'var(--accent-emerald-light)' : 'var(--accent-rose-light)',
            color: result.passed ? 'var(--accent-emerald)' : 'var(--accent-rose)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1.5rem',
          }}
        >
          {result.passed ? <Award size={42} /> : <XCircle size={42} />}
        </div>

        <h2 style={{ fontSize: '1.85rem', fontWeight: 800, marginBottom: '0.5rem' }}>
          {result.passed ? 'Assessment Passed! 🎉' : 'Assessment Not Passed'}
        </h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.75rem' }}>
          You scored <strong>{result.percentage}%</strong> ({result.score} out of {result.totalQuestions} questions correct). Passing score is {result.passingScore}%.
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '2.5rem' }}>
          <div style={{ background: '#f8fafc', padding: '1rem 1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Score</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary)' }}>{result.percentage}%</div>
          </div>
          <div style={{ background: '#f8fafc', padding: '1rem 1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Status</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: result.passed ? 'var(--accent-emerald)' : 'var(--accent-rose)' }}>
              {result.passed ? 'PASSED' : 'TRY AGAIN'}
            </div>
          </div>
        </div>

        {/* Question by question review */}
        <div style={{ textAlign: 'left', marginTop: '2rem' }}>
          <h4 style={{ fontWeight: 700, marginBottom: '1.25rem' }}>Detailed Answer Review</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {result.answers.map((ans, idx) => (
              <div
                key={idx}
                style={{
                  padding: '1.25rem',
                  borderRadius: 'var(--radius-md)',
                  border: `1px solid ${ans.isCorrect ? 'rgba(16, 185, 129, 0.3)' : 'rgba(244, 63, 94, 0.3)'}`,
                  background: ans.isCorrect ? '#f0fdf4' : '#fff1f2',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  {ans.isCorrect ? (
                    <CheckCircle2 size={20} color="var(--accent-emerald)" />
                  ) : (
                    <XCircle size={20} color="var(--accent-rose)" />
                  )}
                  <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>
                    Q{idx + 1}: {ans.questionText}
                  </span>
                </div>

                <div style={{ fontSize: '0.875rem', marginTop: '0.5rem', color: 'var(--text-secondary)' }}>
                  <div>Your answer: <strong>{ans.selectedOption >= 0 ? ans.options[ans.selectedOption] : 'No answer'}</strong></div>
                  {!ans.isCorrect && (
                    <div style={{ color: 'var(--accent-emerald)', marginTop: '0.2rem' }}>
                      Correct answer: <strong>{ans.options[ans.correctOptionIndex]}</strong>
                    </div>
                  )}
                  {ans.explanation && (
                    <div style={{ marginTop: '0.4rem', fontSize: '0.825rem', color: '#475569', fontStyle: 'italic' }}>
                      💡 {ans.explanation}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'center' }}>
          <button
            onClick={() => {
              setIsSubmitted(false);
              setSelectedAnswers({});
              setTimeLeft((quiz.durationMinutes || 15) * 60);
              setCurrentIndex(0);
            }}
            className="btn-modern btn-outline-custom"
          >
            <RotateCcw size={16} />
            <span>Retake Assessment</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="card-modern" style={{ padding: '2rem' }}>
      {/* Quiz Header with Timer */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '1.25rem', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <span className="badge-custom badge-indigo" style={{ marginBottom: '0.4rem' }}>
            Interactive Assessment
          </span>
          <h3 style={{ fontSize: '1.35rem', fontWeight: 700 }}>{quiz.title}</h3>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            background: timeLeft < 180 ? 'var(--accent-rose-light)' : 'var(--primary-light)',
            color: timeLeft < 180 ? 'var(--accent-rose)' : 'var(--primary)',
            padding: '0.5rem 1rem',
            borderRadius: 'var(--radius-full)',
            fontWeight: 700,
            fontSize: '0.95rem',
          }}
        >
          <Clock size={18} />
          <span>{formatTime(timeLeft)}</span>
        </div>
      </div>

      {/* Progress Dots */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.75rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
        {quiz.questions.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '8px',
              border: idx === currentIndex ? '2px solid var(--primary)' : '1px solid var(--border-color)',
              background: selectedAnswers[idx] !== undefined ? 'var(--primary-light)' : '#ffffff',
              color: selectedAnswers[idx] !== undefined ? 'var(--primary)' : 'var(--text-secondary)',
              fontWeight: 700,
              fontSize: '0.85rem',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            {idx + 1}
          </button>
        ))}
      </div>

      {/* Current Question */}
      {currentQuestion && (
        <div>
          <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
            Question {currentIndex + 1} of {totalQuestions}
          </div>
          <h4 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '1.5rem', lineHeight: 1.4 }}>
            {currentQuestion.questionText}
          </h4>

          {/* Options */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '2rem' }}>
            {currentQuestion.options.map((option, optIdx) => {
              const isSelected = selectedAnswers[currentIndex] === optIdx;
              return (
                <div
                  key={optIdx}
                  onClick={() => handleSelectOption(currentIndex, optIdx)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    padding: '1rem 1.25rem',
                    borderRadius: 'var(--radius-md)',
                    border: isSelected ? '2px solid var(--primary)' : '1px solid var(--border-color)',
                    background: isSelected ? '#f8faff' : '#ffffff',
                    cursor: 'pointer',
                    transition: 'var(--transition-fast)',
                  }}
                  onMouseEnter={(e) => {
                    if (!isSelected) e.currentTarget.style.borderColor = 'var(--primary-hover)';
                  }}
                  onMouseLeave={(e) => {
                    if (!isSelected) e.currentTarget.style.borderColor = 'var(--border-color)';
                  }}
                >
                  <div
                    style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '50%',
                      border: isSelected ? '2px solid var(--primary)' : '2px solid #cbd5e1',
                      background: isSelected ? 'var(--primary)' : 'transparent',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#fff',
                      flexShrink: 0,
                    }}
                  >
                    {isSelected && <Check size={14} />}
                  </div>
                  <span style={{ fontSize: '0.95rem', fontWeight: isSelected ? 600 : 500, color: 'var(--text-primary)' }}>
                    {option}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Nav Controls */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
            <button
              onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
              disabled={currentIndex === 0}
              className="btn-modern btn-outline-custom"
              style={{ opacity: currentIndex === 0 ? 0.5 : 1 }}
            >
              <ArrowLeft size={16} />
              <span>Previous</span>
            </button>

            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              {answeredCount} of {totalQuestions} answered
            </div>

            {currentIndex < totalQuestions - 1 ? (
              <button
                onClick={() => setCurrentIndex((prev) => Math.min(totalQuestions - 1, prev + 1))}
                className="btn-modern btn-primary-gradient"
              >
                <span>Next</span>
                <ArrowRight size={16} />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={submitting}
                className="btn-modern btn-success-custom"
                style={{ padding: '0.75rem 1.5rem' }}
              >
                <span>{submitting ? 'Submitting...' : 'Submit Assessment'}</span>
                <Award size={16} />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default QuizPlayer;
