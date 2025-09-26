import { useState } from 'react';
import catSvg from '../assets/images/cat.svg';
import '../styles/animations.css';

const DancingCat = () => {
  const [isAnimating, setIsAnimating] = useState(false);
  const [animationType, setAnimationType] = useState('catDance');

  const toggleAnimation = () => {
    setIsAnimating(!isAnimating);
  };

  const changeAnimation = (type) => {
    setAnimationType(type);
    setIsAnimating(true);
  };

  const catStyle = {
    width: '200px',
    height: '200px',
    cursor: 'pointer',
    transition: 'transform 0.3s ease',
    animation: isAnimating
      ? `${animationType} 2s infinite ease-in-out`
      : 'none',
    transformOrigin: 'center bottom'
  };

  return (
    <div className="dancing-cat-container">
      <div
        className="cat-wrapper"
        style={catStyle}
        onClick={toggleAnimation}
      >
        <img
          src={catSvg}
          alt="Dancing Cat"
          style={{ width: '100%', height: '100%' }}
        />
      </div>

      <div className="animation-controls">
        <button
          className={`control-button ${isAnimating ? 'stop' : ''}`}
          onClick={toggleAnimation}
        >
          {isAnimating ? '정지' : '춤추기'}
        </button>

        <button
          className="control-button"
          onClick={() => changeAnimation('bounce')}
        >
          점프
        </button>

        <button
          className="control-button"
          onClick={() => changeAnimation('wiggle')}
        >
          흔들기
        </button>

        <button
          className="control-button"
          onClick={() => changeAnimation('pulse')}
        >
          맥박
        </button>

        <button
          className="control-button"
          onClick={() => changeAnimation('catDance')}
        >
          댄스
        </button>
      </div>
    </div>
  );
};

export default DancingCat;