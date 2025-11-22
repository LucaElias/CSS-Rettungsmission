import React, { useEffect, useState } from 'react';
import './LevelComplete.css';

/**
 * LevelComplete Component
 *
 * Erfolgs-Screen nach Level-Abschluss mit:
 * - Konfetti-Animation (optional)
 * - Statistiken (Zeit, Hints verwendet)
 * - Performance-Badge (basierend auf Zeit und Hints)
 * - Reflexionsfragen
 * - "Zum nächsten Level" Button
 */
export default function LevelComplete({ levelData, stats, onNextLevel }) {
  const [showConfetti, setShowConfetti] = useState(true);
  const [expandedQuestion, setExpandedQuestion] = useState(null);

  useEffect(() => {
    // Konfetti nach 5 Sekunden ausblenden
    const timer = setTimeout(() => setShowConfetti(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  // Berechne Performance-Score
  const getPerformanceBadge = () => {
    const { timeSpent, hintsUsed } = stats;
    const { successMetrics } = levelData;

    if (timeSpent <= successMetrics.perfectTime && hintsUsed <= successMetrics.maxHintsForPerfect) {
      return {
        level: 'perfect',
        icon: '🏆',
        title: 'Perfekt!',
        message: 'Du hast das Level blitzschnell und ohne Hilfe gelöst!',
        color: '#fbbf24'
      };
    } else if (timeSpent <= successMetrics.goodTime) {
      return {
        level: 'good',
        icon: '⭐',
        title: 'Sehr gut!',
        message: 'Du hast das Level zügig gemeistert!',
        color: '#60a5fa'
      };
    } else {
      return {
        level: 'complete',
        icon: '✅',
        title: 'Geschafft!',
        message: 'Du hast das Level erfolgreich abgeschlossen!',
        color: '#48bb78'
      };
    }
  };

  const badge = getPerformanceBadge();

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    if (mins === 0) return `${secs} Sekunden`;
    return `${mins} Min ${secs} Sek`;
  };

  return (
    <div className="level-complete">
      {/* Konfetti */}
      {showConfetti && (
        <div className="confetti-container">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="confetti"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                backgroundColor: ['#fbbf24', '#60a5fa', '#48bb78', '#f87171', '#a78bfa'][Math.floor(Math.random() * 5)]
              }}
            />
          ))}
        </div>
      )}

      <div className="complete-container">
        {/* Success Header */}
        <div className="success-header">
          <div className="success-icon" style={{ color: badge.color }}>
            {badge.icon}
          </div>
          <h1 className="success-title">{badge.title}</h1>
          <p className="success-message">{badge.message}</p>
        </div>

        {/* Level Info */}
        <div className="level-info">
          <h2>Level {levelData.id} abgeschlossen</h2>
          <h3>{levelData.title}</h3>
        </div>

        {/* Stats */}
        <div className="stats-container">
          <div className="stat-card">
            <div className="stat-icon">⏱️</div>
            <div className="stat-content">
              <div className="stat-value">{formatTime(stats.timeSpent)}</div>
              <div className="stat-label">Benötigte Zeit</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">💡</div>
            <div className="stat-content">
              <div className="stat-value">{stats.hintsUsed}</div>
              <div className="stat-label">Hints verwendet</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">🎯</div>
            <div className="stat-content">
              <div className="stat-value">{stats.attempts}</div>
              <div className="stat-label">Versuche</div>
            </div>
          </div>
        </div>

        {/* Learning Summary */}
        <div className="learning-summary">
          <h3>Was du gelernt hast:</h3>
          <ul className="learning-list">
            {levelData.learningGoals.map((goal, index) => (
              <li key={index} className="learning-item">
                <span className="check-icon">✓</span>
                <span>{goal}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Reflection Questions */}
        <div className="reflection-section">
          <h3>Reflexion</h3>
          <p className="reflection-intro">
            Nimm dir einen Moment, um über diese Fragen nachzudenken:
          </p>
          <div className="reflection-questions">
            {levelData.reflectionQuestions.map((question, index) => (
              <div key={index} className="question-card">
                <button
                  className="question-toggle"
                  onClick={() => setExpandedQuestion(expandedQuestion === index ? null : index)}
                >
                  <span className="question-text">{question}</span>
                  <span className="question-icon">
                    {expandedQuestion === index ? '−' : '+'}
                  </span>
                </button>
                {expandedQuestion === index && (
                  <div className="question-answer">
                    <textarea
                      className="answer-input"
                      placeholder="Schreibe deine Gedanken hier..."
                      rows="4"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="complete-actions">
          {levelData.id < 10 ? (
            <button className="next-level-btn" onClick={onNextLevel}>
              <span>Zum nächsten Level</span>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M9 5L16 12L9 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
          ) : (
            <div className="course-complete">
              <h2>🎓 Gratulation! Du hast alle Levels abgeschlossen!</h2>
              <button className="restart-btn">
                Kurs neu starten
              </button>
            </div>
          )}
        </div>

        {/* Solution Reference (Optional) */}
        <details className="solution-reference">
          <summary>Beispiel-Lösungen ansehen</summary>
          <div className="solutions">
            {levelData.solutionExamples.map((solution, index) => (
              <div key={index} className="solution-card">
                <h4>{solution.title}</h4>
                <pre className="solution-code">
                  <code>{solution.css}</code>
                </pre>
                <p className="solution-explanation">{solution.explanation}</p>
              </div>
            ))}
          </div>
        </details>
      </div>
    </div>
  );
}
