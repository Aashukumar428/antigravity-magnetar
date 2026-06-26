import React, { forwardRef, useState, useEffect } from 'react';
import './PredictionCard.css';

const PredictionCard = forwardRef(({ value, confidence, onAccept, isFocused, isNotFound }, ref) => {
  const [animateState, setAnimateState] = useState('');

  useEffect(() => {
    if (isNotFound) {
      setAnimateState('animate-shake');
      const timer = setTimeout(() => setAnimateState(''), 200);
      return () => clearTimeout(timer);
    }
  }, [isNotFound]);

  const handleAccept = () => {
    setAnimateState('animate-accept');
    setTimeout(() => {
      onAccept();
    }, 300);
  };

  const getRingClass = (c) => {
    if (c >= 0.95) return 'certain';
    if (c >= 0.80) return 'likely';
    if (c >= 0.60) return 'possible';
    if (c >= 0.40) return 'uncertain';
    return 'guess';
  };

  return (
    <div 
      ref={ref}
      className={`prediction-card ${isFocused ? 'focused' : ''} ${confidence >= 0.95 ? 'auto-accepted' : ''} ${animateState}`}
      onClick={handleAccept}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          handleAccept();
        }
      }}
    >
      <span className={`confidence-ring ${getRingClass(confidence)}`} />
      <span className="card-value">{value}</span>
      <span className="confidence-score">{Math.round(confidence * 100)}%</span>
    </div>
  );
});

export default PredictionCard;
