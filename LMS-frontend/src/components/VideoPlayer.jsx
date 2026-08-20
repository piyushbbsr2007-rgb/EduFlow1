import React, { useRef, useState } from 'react';
import { Play, Pause, CheckCircle, RotateCcw, Volume2, VolumeX, Maximize, FastForward } from 'lucide-react';

const VideoPlayer = ({ lecture, onToggleComplete, isCompleted = false }) => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [isMuted, setIsMuted] = useState(false);

  if (!lecture) {
    return (
      <div
        style={{
          height: '420px',
          background: '#0f172a',
          borderRadius: 'var(--radius-lg)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#94a3b8',
          flexDirection: 'column',
          gap: '0.75rem',
        }}
      >
        <Play size={48} color="#64748b" />
        <div>Select a lecture from the curriculum to begin learning</div>
      </div>
    );
  }

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleSpeedChange = () => {
    const speeds = [1, 1.25, 1.5, 2];
    const nextIndex = (speeds.indexOf(playbackSpeed) + 1) % speeds.length;
    const nextSpeed = speeds[nextIndex];
    setPlaybackSpeed(nextSpeed);
    if (videoRef.current) {
      videoRef.current.playbackRate = nextSpeed;
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const toggleFullscreen = () => {
    if (videoRef.current) {
      if (videoRef.current.requestFullscreen) {
        videoRef.current.requestFullscreen();
      }
    }
  };

  const isEmbed =
    lecture.videoUrl &&
    (lecture.videoUrl.includes('youtube.com') ||
      lecture.videoUrl.includes('youtu.be') ||
      lecture.videoUrl.includes('vimeo.com'));

  return (
    <div style={{ background: '#ffffff', borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-md)' }}>
      {/* Video Container */}
      <div style={{ position: 'relative', width: '100%', background: '#0a0f1d', aspectRatio: '16/9', maxHeight: '520px' }}>
        {isEmbed ? (
          <iframe
            src={
              lecture.videoUrl.includes('watch?v=')
                ? lecture.videoUrl.replace('watch?v=', 'embed/')
                : lecture.videoUrl
            }
            title={lecture.title}
            style={{ width: '100%', height: '100%', border: 'none' }}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <video
            ref={videoRef}
            src={lecture.videoUrl}
            style={{ width: '100%', height: '100%', objectFit: 'contain' }}
            controls
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={() => {
              setIsPlaying(false);
              if (!isCompleted && onToggleComplete) {
                onToggleComplete(lecture._id);
              }
            }}
          />
        )}
      </div>

      {/* Lecture Details & Completion Bar */}
      <div style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ flex: 1, minWidth: '280px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
            <span className="badge-custom badge-indigo">Lesson {lecture.order || 1}</span>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Duration: {lecture.duration}</span>
          </div>
          <h3 style={{ fontSize: '1.35rem', fontWeight: 700, marginBottom: '0.5rem' }}>{lecture.title}</h3>
          {lecture.description && (
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.925rem', lineHeight: 1.6 }}>
              {lecture.description}
            </p>
          )}
        </div>

        {/* Action button: Toggle complete */}
        {onToggleComplete && (
          <button
            onClick={() => onToggleComplete(lecture._id)}
            className={`btn-modern ${isCompleted ? 'btn-success-custom' : 'btn-primary-gradient'}`}
            style={{ padding: '0.75rem 1.25rem' }}
          >
            <CheckCircle size={18} />
            <span>{isCompleted ? 'Lesson Completed' : 'Mark as Complete'}</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default VideoPlayer;
