import React from 'react';
import '../styles/animations.css';
import './DancingCat.css';

const NOTES = ['♪', '♫', '♬', '♩'];

export default function DancingCat({ isPlaying, speedValue }) {
  const animDuration = speedValue;

  return (
    <div className="dancing-cat-wrapper">
      {/* 음표들 */}
      {isPlaying && NOTES.map((note, i) => (
        <span
          key={i}
          className="music-note"
          style={{
            left: `${15 + i * 20}%`,
            animationDelay: `${i * 0.4}s`,
            animationDuration: `${1.2 * animDuration}s`,
          }}
        >
          {note}
        </span>
      ))}

      {/* 별 반짝이 */}
      {isPlaying && [0, 1, 2].map(i => (
        <span
          key={i}
          className="sparkle"
          style={{
            left: `${20 + i * 30}%`,
            top: `${10 + i * 8}%`,
            animationDelay: `${i * 0.3}s`,
            animationDuration: `${0.8 * animDuration}s`,
          }}
        >
          ✦
        </span>
      ))}

      {/* 고양이 SVG */}
      <div
        className={`cat-container ${isPlaying ? 'dancing' : 'resting'}`}
        style={isPlaying ? { animationDuration: `${animDuration}s` } : {}}
        role="img"
        aria-label="춤추는 고양이"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 280" className="cat-svg">
          {/* 그림자 */}
          <ellipse
            cx="100" cy="270" rx="50" ry="10"
            fill="rgba(0,0,0,0.2)"
            className={isPlaying ? 'shadow-animate' : ''}
            style={isPlaying ? { animationDuration: `${animDuration}s` } : {}}
          />

          {/* 꼬리 */}
          <path
            d="M 130 200 Q 170 180 175 150 Q 180 120 160 110"
            stroke="#E8965A" strokeWidth="12" fill="none" strokeLinecap="round"
            className={isPlaying ? 'tail-animate' : ''}
            style={isPlaying ? { animationDuration: `${animDuration * 0.4}s` } : {}}
          />

          {/* 몸통 */}
          <ellipse cx="100" cy="190" rx="55" ry="65" fill="#F4A460" />
          {/* 배 */}
          <ellipse cx="100" cy="200" rx="35" ry="45" fill="#FDD5A0" />

          {/* 앞발 */}
          <ellipse cx="68" cy="248" rx="18" ry="12" fill="#F4A460" />
          <ellipse cx="60" cy="254" rx="8" ry="6" fill="#FDD5A0" />
          <ellipse cx="132" cy="248" rx="18" ry="12" fill="#F4A460" />
          <ellipse cx="140" cy="254" rx="8" ry="6" fill="#FDD5A0" />

          {/* 머리 */}
          <circle cx="100" cy="110" r="55" fill="#F4A460" />

          {/* 귀 왼쪽 */}
          <g
            className={isPlaying ? 'ear-animate' : ''}
            style={{
              transformOrigin: '65px 75px',
              ...(isPlaying ? { animationDuration: `${animDuration * 0.3}s` } : {}),
            }}
          >
            <polygon points="55,85 40,45 80,70" fill="#F4A460" />
            <polygon points="58,82 48,55 75,68" fill="#FFB6C1" />
          </g>

          {/* 귀 오른쪽 */}
          <g
            className={isPlaying ? 'ear-animate-reverse' : ''}
            style={{
              transformOrigin: '135px 75px',
              ...(isPlaying ? { animationDuration: `${animDuration * 0.3}s` } : {}),
            }}
          >
            <polygon points="145,85 160,45 120,70" fill="#F4A460" />
            <polygon points="142,82 152,55 125,68" fill="#FFB6C1" />
          </g>

          {/* 눈 왼쪽 */}
          <g
            className="eye-left"
            style={{ transformOrigin: '80px 105px' }}
          >
            <ellipse cx="80" cy="105" rx="13" ry="13" fill="white" />
            <ellipse
              cx="80" cy="105" rx="8" ry="8" fill="#4A4A4A"
              className={isPlaying ? 'eye-animate' : ''}
              style={isPlaying ? { animationDuration: `${animDuration * 2}s` } : {}}
            />
            <ellipse cx="83" cy="102" rx="3" ry="3" fill="white" />
          </g>

          {/* 눈 오른쪽 */}
          <g
            className="eye-right"
            style={{ transformOrigin: '120px 105px' }}
          >
            <ellipse cx="120" cy="105" rx="13" ry="13" fill="white" />
            <ellipse
              cx="120" cy="105" rx="8" ry="8" fill="#4A4A4A"
              className={isPlaying ? 'eye-animate' : ''}
              style={isPlaying ? { animationDuration: `${animDuration * 2}s` } : {}}
            />
            <ellipse cx="123" cy="102" rx="3" ry="3" fill="white" />
          </g>

          {/* 코 */}
          <polygon points="100,120 94,127 106,127" fill="#FF9999" />

          {/* 입 */}
          <path d="M 94 127 Q 100 133 106 127" stroke="#CC6666" strokeWidth="1.5" fill="none" />
          <path d="M 100 133 Q 92 140 88 137" stroke="#CC6666" strokeWidth="1.5" fill="none" />
          <path d="M 100 133 Q 108 140 112 137" stroke="#CC6666" strokeWidth="1.5" fill="none" />

          {/* 수염 */}
          <line x1="45" y1="122" x2="88" y2="125" stroke="#888" strokeWidth="1.5" opacity="0.7" />
          <line x1="42" y1="128" x2="88" y2="128" stroke="#888" strokeWidth="1.5" opacity="0.7" />
          <line x1="45" y1="134" x2="88" y2="131" stroke="#888" strokeWidth="1.5" opacity="0.7" />
          <line x1="155" y1="122" x2="112" y2="125" stroke="#888" strokeWidth="1.5" opacity="0.7" />
          <line x1="158" y1="128" x2="112" y2="128" stroke="#888" strokeWidth="1.5" opacity="0.7" />
          <line x1="155" y1="134" x2="112" y2="131" stroke="#888" strokeWidth="1.5" opacity="0.7" />

          {/* 볼 */}
          <ellipse cx="68" cy="118" rx="12" ry="8" fill="#FFB6C1" opacity="0.6" />
          <ellipse cx="132" cy="118" rx="12" ry="8" fill="#FFB6C1" opacity="0.6" />

          {/* 이마 줄무늬 */}
          <path d="M 88 68 Q 92 60 96 68" stroke="#E8965A" strokeWidth="2" fill="none" />
          <path d="M 100 65 Q 100 56 100 65" stroke="#E8965A" strokeWidth="2" fill="none" />
          <path d="M 104 68 Q 108 60 112 68" stroke="#E8965A" strokeWidth="2" fill="none" />
        </svg>
      </div>

      {/* 상태 텍스트 */}
      <p className="cat-status">
        {isPlaying ? '🎵 신나게 춤추는 중! 🎵' : '😴 쉬는 중...'}
      </p>
    </div>
  );
}
