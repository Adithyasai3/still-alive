import React, { useState, useEffect, useRef } from 'react';
import JournalEditor from './components/JournalEditor';
import CountdownTimer from './components/CountdownTimer';
import StillAliveButton from './components/StillAliveButton';
import PopupInterrupt from './components/PopupInterrupt';
import RestoreButton from './components/RestoreButton';
import './App.css';

function App() {
  const [content, setContent] = useState(() => localStorage.getItem('journal_content') || '');
  const [checkpoint, setCheckpoint] = useState(() => localStorage.getItem('journal_content') || '');
  const [backup, setBackup] = useState(() => localStorage.getItem('journal_backup') || '');
  
  const [timeLeft, setTimeLeft] = useState(60);
  const [showInterrupt, setShowInterrupt] = useState(false);
  const [pendingAction, setPendingAction] = useState(null); // 'RESTORE', 'MANUAL_SAVE'
  const [buttonVisible, setButtonVisible] = useState(false);

  // Refs for intervals to clear them
  const timerRef = useRef(null);
  
  // Autosave every 5 seconds without popup
  useEffect(() => {
    const autosave = setInterval(() => {
      localStorage.setItem('journal_content', content);
    }, 5000);
    return () => clearInterval(autosave);
  }, [content]);

  // Timer logic
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          // Timer expired! Execute auto-deletion
          executeDeletion();
          return 60; // Reset timer
        }
        // Show button in the last 15 seconds to simulate "Evevry 60 seconds a button must appear"
        // Actually prompt says "Every 60 seconds a Still Alive button must appear... click before timer expires"
        // Let's make it appear when timer <= 60 (always) or maybe <= 20
        if (prev <= 60) {
           setButtonVisible(true);
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [checkpoint, content]);

  const executeDeletion = () => {
    // Save current content to backup before deleting
    setBackup(content);
    localStorage.setItem('journal_backup', content);
    
    // Revert to checkpoint (content from 60 seconds ago)
    setContent(checkpoint);
    localStorage.setItem('journal_content', checkpoint);
  };

  const handleStillAlive = () => {
    // Reset timer and update checkpoint
    setTimeLeft(60);
    setCheckpoint(content);
    // Move button by hiding and showing? 
    // The component itself randomizes position on mount, so we can force remount
    setButtonVisible(false);
    setTimeout(() => setButtonVisible(true), 10);
  };

  const requestAction = (action) => {
    setPendingAction(action);
    setShowInterrupt(true);
  };

  const handleDismissInterrupt = () => {
    setShowInterrupt(false);
    
    // Execute pending action
    if (pendingAction === 'RESTORE') {
      setContent(backup);
      setCheckpoint(backup);
      setBackup('');
      localStorage.removeItem('journal_backup');
    } else if (pendingAction === 'MANUAL_SAVE') {
      // Manual save just updates local storage and checkpoint
      localStorage.setItem('journal_content', content);
      setCheckpoint(content);
    } else if (pendingAction === 'STILL_ALIVE') {
      handleStillAlive();
    }
    setPendingAction(null);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-title">
          <h1>STILL ALIVE // SURVIVOR'S LOG</h1>
          <p className="subtitle">TERMINAL ONLINE</p>
        </div>
        <div className="header-controls">
          <button className="amber-btn" onClick={() => requestAction('MANUAL_SAVE')}>
            [MANUAL SAVE]
          </button>
          <CountdownTimer timeLeft={timeLeft} />
        </div>
      </header>

      <main className="app-main">
        <JournalEditor 
          content={content} 
          onChange={setContent}
          onInteract={() => {}} 
        />
        
        <RestoreButton 
          hasBackup={!!backup} 
          onRestore={() => requestAction('RESTORE')} 
        />
      </main>

      {buttonVisible && (
        <StillAliveButton onConfirm={() => requestAction('STILL_ALIVE')} />
      )}

      {showInterrupt && (
        <PopupInterrupt onDismiss={handleDismissInterrupt} />
      )}
    </div>
  );
}

export default App;
