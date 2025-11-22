import React, { useEffect, useState } from 'react';
import { X, Lightbulb, Lock, ChevronRight } from 'lucide-react';
import { useHints } from '../../context/ProgressContext';
import { getHintsForLevel } from '../../data/hints';

/**
 * HintModal Component
 * Modal mit progressiven Hints für aktuelles Level
 */
const HintModal = ({ levelId, isOpen, onClose }) => {
  const { usedHints, addHint } = useHints(levelId);
  const levelHints = getHintsForLevel(levelId);
  const [currentHintIndex, setCurrentHintIndex] = useState(0);

  // Schließe Modal bei ESC
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  // Aktualisiere currentHintIndex basierend auf usedHints
  useEffect(() => {
    if (usedHints.length > 0) {
      setCurrentHintIndex(usedHints.length - 1);
    }
  }, [usedHints]);

  if (!isOpen) return null;

  const handleNextHint = () => {
    if (currentHintIndex < levelHints.hints.length - 1) {
      const nextIndex = currentHintIndex + 1;
      const nextHint = levelHints.hints[nextIndex];
      setCurrentHintIndex(nextIndex);
      addHint(nextHint.id);
    }
  };

  const hasNextHint = currentHintIndex < levelHints.hints.length - 1;
  const currentProgress = currentHintIndex + 1;
  const totalHints = levelHints.hints.length;

  // Zeige nur die Hints die bereits freigeschaltet wurden
  const visibleHints = levelHints.hints.slice(0, currentHintIndex + 1);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
          <div className="modal-title">
            <Lightbulb size={24} className="title-icon" />
            <h2>Hinweise</h2>
          </div>
          <button
            onClick={onClose}
            className="close-button"
            aria-label="Schließen"
          >
            <X size={24} />
          </button>
        </div>

        {/* Level Info */}
        <div className="level-info">
          <h3>{levelHints.title}</h3>
          <p className="progress-text">
            Hinweis {currentProgress} von {totalHints}
          </p>
        </div>

        {/* Hints Liste */}
        <div className="hints-list">
          {visibleHints.map((hint, index) => (
            <div
              key={hint.id}
              className={`hint-card ${index === currentHintIndex ? 'active' : ''}`}
            >
              <div className="hint-number">
                <Lightbulb size={16} />
                <span>Hinweis {index + 1}</span>
              </div>
              <p className="hint-text">{hint.text}</p>
            </div>
          ))}

          {/* Locked Hints */}
          {levelHints.hints.slice(currentHintIndex + 1).map((hint, index) => (
            <div key={hint.id} className="hint-card locked">
              <div className="hint-number">
                <Lock size={16} />
                <span>Hinweis {currentHintIndex + index + 2}</span>
              </div>
              <p className="hint-text locked-text">
                Klicke auf "Nächster Hinweis" um diesen Tipp freizuschalten
              </p>
            </div>
          ))}
        </div>

        {/* Footer Actions */}
        <div className="modal-footer">
          {hasNextHint ? (
            <button onClick={handleNextHint} className="next-hint-button">
              <span>Nächster Hinweis</span>
              <ChevronRight size={20} />
            </button>
          ) : (
            <div className="all-hints-used">
              Alle Hinweise angezeigt! Du schaffst das!
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.7);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2000;
          padding: 1rem;
          animation: fadeIn 0.2s ease-out;
        }

        .modal-content {
          background: white;
          border-radius: 16px;
          max-width: 600px;
          width: 100%;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          animation: slideUp 0.3s ease-out;
        }

        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.5rem;
          border-bottom: 1px solid #e2e8f0;
        }

        .modal-title {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .title-icon {
          color: #667eea;
        }

        .modal-title h2 {
          margin: 0;
          font-size: 1.5rem;
          color: #2d3748;
        }

        .close-button {
          background: none;
          border: none;
          cursor: pointer;
          color: #718096;
          padding: 0.5rem;
          border-radius: 8px;
          transition: all 0.2s;
        }

        .close-button:hover {
          background: #f7fafc;
          color: #2d3748;
        }

        .level-info {
          padding: 1.5rem;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
        }

        .level-info h3 {
          margin: 0 0 0.5rem 0;
          font-size: 1.25rem;
        }

        .progress-text {
          margin: 0;
          opacity: 0.9;
          font-size: 0.875rem;
        }

        .hints-list {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .hint-card {
          padding: 1.25rem;
          border-radius: 12px;
          border: 2px solid #e2e8f0;
          background: white;
          transition: all 0.3s;
        }

        .hint-card.active {
          border-color: #667eea;
          background: linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%);
          box-shadow: 0 4px 12px rgba(102, 126, 234, 0.1);
        }

        .hint-card.locked {
          opacity: 0.6;
          background: #f7fafc;
        }

        .hint-number {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 0.75rem;
          color: #667eea;
          font-weight: 600;
          font-size: 0.875rem;
        }

        .hint-card.locked .hint-number {
          color: #a0aec0;
        }

        .hint-text {
          margin: 0;
          color: #2d3748;
          line-height: 1.6;
          font-size: 1rem;
        }

        .locked-text {
          font-style: italic;
          color: #718096;
        }

        .modal-footer {
          padding: 1.5rem;
          border-top: 1px solid #e2e8f0;
          display: flex;
          justify-content: center;
        }

        .next-hint-button {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border: none;
          padding: 0.75rem 1.5rem;
          border-radius: 8px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          transition: all 0.2s;
        }

        .next-hint-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
        }

        .next-hint-button:active {
          transform: translateY(0);
        }

        .all-hints-used {
          color: #48bb78;
          font-weight: 600;
          text-align: center;
          padding: 0.75rem;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slideUp {
          from {
            transform: translateY(20px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        @media (max-width: 768px) {
          .modal-content {
            max-height: 95vh;
          }

          .modal-header,
          .level-info,
          .hints-list,
          .modal-footer {
            padding: 1rem;
          }
        }
      `}</style>
    </div>
  );
};

export default HintModal;
