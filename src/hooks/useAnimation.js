import { useState, useEffect, useCallback } from 'react';

const useAnimation = (initialState = false) => {
  const [isAnimating, setIsAnimating] = useState(initialState);
  const [animationType, setAnimationType] = useState('catDance');
  const [animationSpeed, setAnimationSpeed] = useState(2);

  const toggleAnimation = useCallback(() => {
    setIsAnimating(prev => !prev);
  }, []);

  const startAnimation = useCallback((type = 'catDance') => {
    setAnimationType(type);
    setIsAnimating(true);
  }, []);

  const stopAnimation = useCallback(() => {
    setIsAnimating(false);
  }, []);

  const changeAnimationType = useCallback((type) => {
    setAnimationType(type);
    if (isAnimating) {
      setIsAnimating(false);
      setTimeout(() => setIsAnimating(true), 100);
    }
  }, [isAnimating]);

  const changeSpeed = useCallback((speed) => {
    setAnimationSpeed(Math.max(0.5, Math.min(5, speed)));
  }, []);

  useEffect(() => {
    const handleKeyPress = (event) => {
      switch(event.key) {
        case ' ':
          event.preventDefault();
          toggleAnimation();
          break;
        case '1':
          changeAnimationType('catDance');
          break;
        case '2':
          changeAnimationType('bounce');
          break;
        case '3':
          changeAnimationType('wiggle');
          break;
        case '4':
          changeAnimationType('pulse');
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [toggleAnimation, changeAnimationType]);

  return {
    isAnimating,
    animationType,
    animationSpeed,
    toggleAnimation,
    startAnimation,
    stopAnimation,
    changeAnimationType,
    changeSpeed
  };
};

export default useAnimation;