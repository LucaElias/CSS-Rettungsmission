import React, { useState, useEffect } from 'react';
import { Trophy, Clock, Lightbulb, RotateCcw, CheckCircle } from 'lucide-react';
import { useProgress } from '../../context/ProgressContext';

/**
 * ProgressTracker Component
 * Zeigt Fortschritt, Hints und Zeit an
 */
const ProgressTracker = ({ currentLevelId }) => {
  const {
    currentLevel,
    completedLevels,
    levelProgress,
    stats,
    getTimeSpent,
    resetProgress
  } = useProgress();

  const [currentTime, setCurrentTime] = useState(0);

  // Update Zeit jede Sekunde
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(getTimeSpent(currentLevelId || currentLevel));
    }, 1000);

    return () => clearInterval(interval);
  }, [currentLevelId, currentLevel, getTimeSpent]);

  const totalLevels = 3;
  const completionPercentage = (completedLevels.length / totalLevels) * 100;
  const currentLevelData = levelProgress[currentLevelId || currentLevel];
  const hintsUsed = currentLevelData?.hintsUsed?.length || 0;

  // Formatiere Zeit (Sekunden zu MM:SS)
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleReset = () => {
    resetProgress();
  };

  return (
    <div className="progress-tracker">
      {/* Header */}
      <div className="tracker-header">
        <Trophy size={24} className="header-icon" />
        <h3>Dein Fortschritt</h3>
      </div>

      {/* Progress Bar */}
      <div className="progress-section">
        <div className="progress-info">
          <span className="progress-label">Level {completedLevels.length} von {totalLevels}</span>
          <span className="progress-percentage">{Math.round(completionPercentage)}%</span>
        </div>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${completionPercentage}%` }}
          >
            <div className="progress-shine"></div>
          </div>
        </div>

        {/* Level Indicators */}
        <div className="level-indicators">
          {Array.from({ length: totalLevels }, (_, i) => i + 1).map((level) => (
            <div
              key={level}
              className={`level-indicator ${
                completedLevels.includes(level) ? 'completed' : ''
              } ${level === (currentLevelId || currentLevel) ? 'current' : ''}`}
            >
              {completedLevels.includes(level) ? (
                <CheckCircle size={16} />
              ) : (
                <span>{level}</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="stats-section">
        <div className="stat-card">
          <div className="stat-icon hints">
            <Lightbulb size={20} />
          </div>
          <div className="stat-content">
            <span className="stat-label">Hinweise genutzt</span>
            <span className="stat-value">{hintsUsed}</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon time">
            <Clock size={20} />
          </div>
          <div className="stat-content">
            <span className="stat-label">Zeit verbracht</span>
            <span className="stat-value">{formatTime(currentTime)}</span>
          </div>
        </div>
      </div>

      {/* Reset Button */}
      <div className="tracker-footer">
        <button onClick={handleReset} className="reset-button">
          <RotateCcw size={16} />
          <span>Fortschritt zurücksetzen</span>
        </button>
      </div>

      <style jsx>{`
        .progress-tracker {
          background: white;
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          overflow: hidden;
        }

        .tracker-header {
          padding: 1.25rem;
          background: linear-gradient(135deg, #f6ad55 0%, #ed8936 100%);
          color: white;
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .header-icon {
          flex-shrink: 0;
        }

        .tracker-header h3 {
          margin: 0;
          font-size: 1.25rem;
        }

        .progress-section {
          padding: 1.5rem;
          border-bottom: 1px solid #e2e8f0;
        }

        .progress-info {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.75rem;
        }

        .progress-label {
          color: #2d3748;
          font-weight: 600;
          font-size: 0.95rem;
        }

        .progress-percentage {
          color: #667eea;
          font-weight: 700;
          font-size: 1.125rem;
        }

        .progress-bar {
          height: 12px;
          background: #e2e8f0;
          border-radius: 999px;
          overflow: hidden;
          position: relative;
        }

        .progress-fill {
          height: 100%;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 999px;
          transition: width 0.5s ease;
          position: relative;
          overflow: hidden;
        }

        .progress-shine {
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.3),
            transparent
          );
          animation: shine 2s infinite;
        }

        @keyframes shine {
          0% {
            left: -100%;
          }
          100% {
            left: 100%;
          }
        }

        .level-indicators {
          display: flex;
          gap: 0.75rem;
          margin-top: 1rem;
          justify-content: center;
        }

        .level-indicator {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: #e2e8f0;
          color: #718096;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          font-size: 0.875rem;
          transition: all 0.3s;
        }

        .level-indicator.completed {
          background: linear-gradient(135deg, #48bb78 0%, #38a169 100%);
          color: white;
        }

        .level-indicator.current {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.2);
          animation: pulse-ring 2s ease-in-out infinite;
        }

        @keyframes pulse-ring {
          0%, 100% {
            box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.2);
          }
          50% {
            box-shadow: 0 0 0 6px rgba(102, 126, 234, 0.1);
          }
        }

        .stats-section {
          padding: 1.5rem;
          display: flex;
          gap: 1rem;
        }

        .stat-card {
          flex: 1;
          padding: 1rem;
          background: #f7fafc;
          border-radius: 8px;
          display: flex;
          gap: 0.75rem;
          align-items: center;
        }

        .stat-icon {
          width: 40px;
          height: 40px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .stat-icon.hints {
          background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
          color: white;
        }

        .stat-icon.time {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
        }

        .stat-content {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .stat-label {
          font-size: 0.75rem;
          color: #718096;
          font-weight: 500;
        }

        .stat-value {
          font-size: 1.25rem;
          color: #2d3748;
          font-weight: 700;
        }

        .tracker-footer {
          padding: 1rem 1.5rem;
          border-top: 1px solid #e2e8f0;
          background: #f7fafc;
        }

        .reset-button {
          width: 100%;
          padding: 0.75rem;
          background: white;
          border: 2px solid #e2e8f0;
          border-radius: 8px;
          color: #718096;
          font-size: 0.875rem;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          transition: all 0.2s;
        }

        .reset-button:hover {
          background: #fff5f5;
          border-color: #feb2b2;
          color: #e53e3e;
        }

        .reset-button:active {
          transform: scale(0.98);
        }

        @media (max-width: 768px) {
          .stats-section {
            flex-direction: column;
          }

          .stat-card {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default ProgressTracker;
