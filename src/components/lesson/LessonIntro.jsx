import React, { useState } from 'react';
import './LessonIntro.css';

/**
 * LessonIntro Component
 *
 * Zeigt die Einführung eines Levels mit:
 * - Lernzielen (anfangs transparent, werden nach Animation sichtbar)
 * - Hook (Haus-Analogie für HTML vs CSS)
 * - Weiter-Button zur Theorie
 */
export default function LessonIntro({ levelData, onContinue }) {
  const [goalsRevealed, setGoalsRevealed] = useState(false);

  const handleRevealGoals = () => {
    setGoalsRevealed(true);
  };

  return (
    <div className="lesson-intro">
      <div className="intro-container">
        {/* Header mit Icon */}
        <div className="intro-header">
          <div className="level-icon">
            <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
              <circle cx="40" cy="40" r="35" fill="#4A90E2" opacity="0.2"/>
              <circle cx="40" cy="40" r="30" fill="#4A90E2"/>
              <text x="40" y="50" textAnchor="middle" fill="white" fontSize="32" fontWeight="bold">
                1
              </text>
            </svg>
          </div>
          <h1>{levelData.title}</h1>
          <div className="level-meta">
            <span className="difficulty">{levelData.difficulty}</span>
            <span className="separator">•</span>
            <span className="time">{levelData.estimatedTime}</span>
          </div>
        </div>

        {/* Lernziele - anfangs transparent */}
        <div className="learning-goals-section">
          <h2>Was du lernen wirst:</h2>
          <div className={`learning-goals ${goalsRevealed ? 'revealed' : 'hidden'}`}>
            {levelData.learningGoals.map((goal, index) => (
              <div
                key={index}
                className="goal-item"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <span className="goal-bullet">▸</span>
                <span className="goal-text">{goal}</span>
              </div>
            ))}
          </div>
          {!goalsRevealed && (
            <button className="reveal-btn" onClick={handleRevealGoals}>
              Lernziele anzeigen 👁️
            </button>
          )}
        </div>

        {/* Hook: HTML vs CSS Analogie */}
        <div className="hook-section">
          <div className="hook-icon">🏠</div>
          <h2>{levelData.hook.title}</h2>
          <div className="hook-content">
            {levelData.hook.content.split('\n\n').map((paragraph, index) => (
              <p key={index} className="hook-paragraph">
                {paragraph.split('\n').map((line, i) => (
                  <React.Fragment key={i}>
                    {line}
                    {i < paragraph.split('\n').length - 1 && <br />}
                  </React.Fragment>
                ))}
              </p>
            ))}
          </div>
        </div>

        {/* Weiter Button */}
        <div className="intro-actions">
          <button className="continue-btn" onClick={onContinue}>
            Weiter zur Theorie
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M7 4L13 10L7 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
