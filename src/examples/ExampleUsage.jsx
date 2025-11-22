import React, { useState } from 'react';
import { ProgressProvider } from '../context';
import { HintButton, HintModal, SyntaxCheatsheet } from '../components/help';
import { ReflectionPrompts, ProgressTracker } from '../components/reflection';
import { useProgress } from '../context';

/**
 * Beispiel: Komplette Level-Ansicht mit allen Help & Progress Komponenten
 */
function LevelView() {
  const { currentLevel, completeLevel } = useProgress();
  const [showHints, setShowHints] = useState(false);
  const [showReflection, setShowReflection] = useState(false);

  const handleLevelComplete = () => {
    setShowReflection(true);
  };

  const handleNextLevel = () => {
    const nextLevel = currentLevel + 1;
    if (nextLevel <= 3) {
      setShowReflection(false);
      // setCurrentLevel(nextLevel); würde man hier aufrufen
    } else {
      alert('Glückwunsch! Alle Levels abgeschlossen!');
    }
  };

  return (
    <div className="level-view">
      {/* Header mit Progress */}
      <header className="level-header">
        <h1>CSS Rettungsmission - Level {currentLevel}</h1>
        <ProgressTracker currentLevelId={currentLevel} />
      </header>

      {/* Haupt-Content-Bereich */}
      <main className="level-content">
        {!showReflection ? (
          <>
            {/* CSS Editor würde hier hin */}
            <div className="editor-section">
              <h2>CSS Editor</h2>
              <p>Hier würde der Monaco Editor eingebunden werden...</p>

              {/* Syntax-Hilfe */}
              <SyntaxCheatsheet />

              {/* Temporärer "Level gelöst" Button für Demo */}
              <button
                onClick={handleLevelComplete}
                className="solve-button"
              >
                Level gelöst! (Demo)
              </button>
            </div>

            {/* Preview würde hier hin */}
            <div className="preview-section">
              <h2>Vorschau</h2>
              <p>Hier würde die Live-Vorschau angezeigt werden...</p>
            </div>

            {/* Hint Button (Sticky) */}
            <HintButton
              levelId={currentLevel}
              onClick={() => setShowHints(true)}
            />

            {/* Hint Modal */}
            <HintModal
              levelId={currentLevel}
              isOpen={showHints}
              onClose={() => setShowHints(false)}
            />
          </>
        ) : (
          /* Reflexion nach Level-Abschluss */
          <div className="reflection-section">
            <ReflectionPrompts
              levelId={currentLevel}
              onComplete={handleNextLevel}
              onSkip={handleNextLevel}
            />
          </div>
        )}
      </main>

      <style jsx>{`
        .level-view {
          min-height: 100vh;
          background: #f7fafc;
        }

        .level-header {
          padding: 2rem;
          background: white;
          border-bottom: 1px solid #e2e8f0;
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 2rem;
        }

        .level-header h1 {
          margin: 0;
          color: #2d3748;
          font-size: 2rem;
        }

        .level-content {
          padding: 2rem;
          max-width: 1400px;
          margin: 0 auto;
        }

        .editor-section,
        .preview-section {
          background: white;
          padding: 2rem;
          border-radius: 12px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
          margin-bottom: 2rem;
        }

        .editor-section h2,
        .preview-section h2 {
          margin: 0 0 1rem 0;
          color: #2d3748;
        }

        .solve-button {
          margin-top: 1rem;
          padding: 1rem 2rem;
          background: linear-gradient(135deg, #48bb78 0%, #38a169 100%);
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }

        .solve-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(72, 187, 120, 0.3);
        }

        .reflection-section {
          max-width: 800px;
          margin: 0 auto;
        }

        @media (max-width: 768px) {
          .level-header {
            flex-direction: column;
          }

          .level-content {
            padding: 1rem;
          }
        }
      `}</style>
    </div>
  );
}

/**
 * App Root mit ProgressProvider
 */
function ExampleApp() {
  return (
    <ProgressProvider>
      <LevelView />
    </ProgressProvider>
  );
}

export default ExampleApp;
