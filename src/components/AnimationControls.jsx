import React from 'react';
import './AnimationControls.css';

const SPEEDS = [
  { key: 'slow', label: '🐢 느리게' },
  { key: 'normal', label: '😺 보통' },
  { key: 'fast', label: '⚡ 빠르게' },
];

export default function AnimationControls({ isPlaying, speed, onToggle, onSpeedChange }) {
  return (
    <div className="controls-wrapper">
      {/* 재생/정지 버튼 */}
      <button
        className={`toggle-btn ${isPlaying ? 'playing' : 'paused'}`}
        onClick={onToggle}
        aria-label={isPlaying ? '애니메이션 정지' : '애니메이션 시작'}
        tabIndex={0}
        onKeyDown={e => e.key === 'Enter' && onToggle()}
      >
        <span className="btn-icon">{isPlaying ? '⏸' : '▶'}</span>
        <span className="btn-text">{isPlaying ? '정지' : '시작'}</span>
      </button>

      {/* 속도 선택 */}
      <div className="speed-controls" role="group" aria-label="속도 선택">
        <span className="speed-label">속도</span>
        <div className="speed-buttons">
          {SPEEDS.map(({ key, label }) => (
            <button
              key={key}
              className={`speed-btn ${speed === key ? 'active' : ''}`}
              onClick={() => onSpeedChange(key)}
              aria-pressed={speed === key}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
