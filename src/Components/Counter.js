import React, { useState, useEffect } from 'react';

const Counter = () => {
  const [count, setCount] = useState(() => {
    const last = localStorage.getItem('counter');
    return last !== null ? parseInt(last, 10) : 0;
  });
  
  const [customValue, setCustomValue] = useState('');
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  useEffect(() => {
    localStorage.setItem('counter', count.toString());
  }, [count]);

  const increment = () => setCount(c => c + 1);
  const decrement = () => setCount(c => Math.max(0, c - 1));
  
  const handleSetValue = () => {
    const num = parseInt(customValue, 10);
    if (!isNaN(num) && num >= 0) {
      setCount(num);
      setCustomValue('');
    }
  };

  const resetCounter = () => {
    setCount(0);
    setCustomValue('');
    setShowResetConfirm(false);
  };

  return (
    <div className="counter-app">
      <h1 className="app-title">Counter</h1>
      
      <div className="counter-display">
        <div className="circle-button left" onClick={decrement}>
          <div className="minus-line"></div>
        </div>
        
        <div className="count-value">{count}</div>
        
        <div className="circle-button right" onClick={increment}>
          <div className="plus-horizontal"></div>
          <div className="plus-vertical"></div>
        </div>
      </div>

      <div className="custom-controls">
        <input
          type="number"
          value={customValue}
          onChange={(e) => setCustomValue(e.target.value.replace(/[^0-9]/g, ''))}
          onKeyPress={(e) => e.key === 'Enter' && handleSetValue()}
          placeholder="Set value"
          min="0"
          className="custom-input"
        />
        <button 
          onClick={handleSetValue}
          disabled={!customValue.trim()}
          className="set-button"
        >
          Set
        </button>
      </div>

      <div className="reset-section">
        <button 
          className="reset-button"
          onClick={() => setShowResetConfirm(true)}
          aria-label="Reset counter"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z" fill="#666" />
          </svg>
        </button>
      </div>

      {showResetConfirm && (
        <div className="reset-modal">
          <div className="modal-content">
            <p>Reset counter to zero?</p>
            <div className="modal-actions">
              <button 
                className="confirm-btn"
                onClick={resetCounter}
              >
                Yes
              </button>
              <button 
                className="cancel-btn"
                onClick={() => setShowResetConfirm(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Counter;