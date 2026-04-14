import { useState, useCallback } from 'react';

export function useAnimation() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState('normal');

  const toggle = useCallback(() => {
    setIsPlaying(prev => !prev);
  }, []);

  const changeSpeed = useCallback((newSpeed) => {
    setSpeed(newSpeed);
  }, []);

  const speedMap = {
    slow: 1.8,
    normal: 1.0,
    fast: 0.5,
  };

  return {
    isPlaying,
    speed,
    speedValue: speedMap[speed],
    toggle,
    changeSpeed,
  };
}
