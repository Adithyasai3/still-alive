import React from 'react';
import './RestoreButton.css';

const RestoreButton = ({ onRestore, hasBackup }) => {
  if (!hasBackup) return null;

  return (
    <div className="restore-container">
      <button className="amber-btn restore-btn" onClick={onRestore}>
        [RESTORE DELETED LOG]
      </button>
    </div>
  );
};

export default RestoreButton;
