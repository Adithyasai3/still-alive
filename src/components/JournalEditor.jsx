import React, { useEffect } from 'react';
import './JournalEditor.css';

const JournalEditor = ({ content, onChange, onInteract }) => {

  // Handle textarea change
  const handleChange = (e) => {
    onChange(e.target.value);
  };

  return (
    <div className="editor-container" onClick={onInteract}>
      <div className="editor-header">
        <span className="status-label">SYS_LOG_ACTIVE // RECORDING...</span>
        <span className="cursor-blink">_</span>
      </div>
      <textarea
        className="journal-textarea"
        value={content}
        onChange={handleChange}
        placeholder="Enter text here... (Subject to auto-deletion if unconfirmed)"
        spellCheck="false"
      />
    </div>
  );
};

export default JournalEditor;
