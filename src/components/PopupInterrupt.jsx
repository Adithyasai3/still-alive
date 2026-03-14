import React, { useMemo } from 'react';
import './PopupInterrupt.css';

const MESSAGES = [
  "WARNING: RADIATION SPIKE DETECTED. SEAL ALL VENTS.",
  "SUPPLY SHORTAGE: WATER RATIONS DEPLETED BY 40%.",
  "FACTION ALERT: UNKNOWN MOVEMENT IN SECTOR 4.",
  "BUNKER SYSTEM FAILURE: OXYGEN FILTERS REQUIRE MAINTENANCE.",
  "PROXIMITY ALERT: HOSTILE ENTITY APPROACHING PERIMETER."
];

const PopupInterrupt = ({ onDismiss }) => {
  const randomMessage = useMemo(() => MESSAGES[Math.floor(Math.random() * MESSAGES.length)], []);

  return (
    <div className="popup-overlay">
      <div className="popup-container">
        <h2 className="popup-title">SYSTEM INTERRUPT</h2>
        <p className="popup-message">{randomMessage}</p>
        <button className="warning-btn dismiss-btn" onClick={onDismiss}>
          ACKNOWLEDGE
        </button>
      </div>
    </div>
  );
};

export default PopupInterrupt;
