import React, { useState, useEffect } from 'react';
import './StillAliveButton.css';

const StillAliveButton = ({ onConfirm }) => {
  const [position, setPosition] = useState({ top: '50%', left: '50%' });

  // Randomize position on amount
  useEffect(() => {
    // Keep it within standard viewport viewing bounds (10% to 90%)
    const randomTop = Math.floor(Math.random() * 80) + 10;
    const randomLeft = Math.floor(Math.random() * 80) + 10;
    setPosition({ top: `${randomTop}%`, left: `${randomLeft}%` });
  }, []);

  return (
    <div 
      className="still-alive-container"
      style={{ top: position.top, left: position.left }}
    >
      <button className="still-alive-btn pulse-glow" onClick={onConfirm}>
        I AM STILL ALIVE
      </button>
    </div>
  );
};

export default StillAliveButton;
