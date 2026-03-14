import React from 'react';
import './CountdownTimer.css';

const CountdownTimer = ({ timeLeft }) => {
  // Determine color based on time left
  let timerClass = 'timer-safe';
  if (timeLeft <= 10) {
    timerClass = 'timer-critical';
  } else if (timeLeft <= 30) {
    timerClass = 'timer-warning';
  }

  // Format time as 00:00
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className={`countdown-container ${timerClass}`}>
      <span className="timer-label">TIME TO NEXT CHECK:</span>
      <span className={`timer-value ${timeLeft <= 10 ? 'blink' : ''}`}>
        {formatTime(timeLeft)}
      </span>
    </div>
  );
};

export default CountdownTimer;
