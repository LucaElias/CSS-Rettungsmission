import React from 'react';
import { Lightbulb } from 'lucide-react';
import { useHints } from '../../context/ProgressContext';
import { getHintsForLevel } from '../../data/hints';

/**
 * HintButton Component
 * Sticky Button rechts unten mit Badge für verfügbare Hints
 */
const HintButton = ({ levelId, onClick }) => {
  const { usedHints } = useHints(levelId);
  const levelHints = getHintsForLevel(levelId);

  // Berechne verfügbare Hints (erste ist immer verfügbar, danach nur freigeschaltete)
  const availableHintsCount = usedHints.length > 0 ? usedHints.length + 1 : 1;
  const totalHints = levelHints.hints.length;

  // Prüfe ob alle Hints verwendet wurden
  const allHintsUsed = usedHints.length >= totalHints;

  return (
    <button
      onClick={onClick}
      className="hint-button"
      aria-label="Hinweise anzeigen"
      title={`${availableHintsCount} von ${totalHints} Hinweisen verfügbar`}
    >
      <Lightbulb
        size={24}
        className={allHintsUsed ? 'hint-icon-used' : 'hint-icon'}
      />

      {availableHintsCount > 0 && (
        <span className="hint-badge" aria-label={`${availableHintsCount} verfügbare Hinweise`}>
          {availableHintsCount}
        </span>
      )}

      <style jsx>{`
        .hint-button {
          position: fixed;
          bottom: 2rem;
          right: 2rem;
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border: none;
          box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
          z-index: 1000;
        }

        .hint-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(102, 126, 234, 0.5);
        }

        .hint-button:active {
          transform: translateY(0);
          box-shadow: 0 2px 8px rgba(102, 126, 234, 0.3);
        }

        .hint-icon {
          color: #fff;
          animation: pulse 2s ease-in-out infinite;
        }

        .hint-icon-used {
          color: #fff;
          opacity: 0.7;
        }

        .hint-badge {
          position: absolute;
          top: -5px;
          right: -5px;
          background: #f56565;
          color: white;
          border-radius: 50%;
          width: 24px;
          height: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          font-weight: bold;
          border: 2px solid white;
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.1);
          }
        }

        @media (max-width: 768px) {
          .hint-button {
            bottom: 1rem;
            right: 1rem;
            width: 50px;
            height: 50px;
          }

          .hint-badge {
            width: 20px;
            height: 20px;
            font-size: 11px;
          }
        }
      `}</style>
    </button>
  );
};

export default HintButton;
