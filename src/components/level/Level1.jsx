import React, { useState, useEffect } from 'react';
import LessonIntro from '../lesson/LessonIntro.jsx';
import TheorySection from '../lesson/TheorySection.jsx';
import LevelComplete from './LevelComplete.jsx';
import { level1Data } from '../../data/levels.js';
import './Level1.css';

/**
 * Level1 Component
 *
 * Haupt-Container für Level 1, der den gesamten Ablauf orchestriert:
 * 1. Intro (Lernziele + Hook)
 * 2. Theory (CSS Anatomie)
 * 3. Editor (Praktische Übung)
 * 4. Reflection (Erfolgsmeldung)
 *
 * Verwaltet State für:
 * - Aktueller Schritt im Workflow
 * - CSS-Code vom Nutzer
 * - Statistiken (Zeit, Hints, Versuche)
 * - Validierungs-Ergebnisse
 */
export default function Level1({ onLevelComplete }) {
  // Workflow State
  const [currentPhase, setCurrentPhase] = useState('intro'); // intro | theory | editor | complete

  // Editor State
  const [cssCode, setCssCode] = useState(level1Data.defectiveCSS);
  const [validationResult, setValidationResult] = useState(null);

  // Stats State
  const [stats, setStats] = useState({
    startTime: Date.now(),
    timeSpent: 0,
    hintsUsed: 0,
    attempts: 0
  });

  const [currentHintIndex, setCurrentHintIndex] = useState(-1);

  // Timer Effect
  useEffect(() => {
    if (currentPhase === 'editor') {
      const interval = setInterval(() => {
        setStats(prev => ({
          ...prev,
          timeSpent: Math.floor((Date.now() - prev.startTime) / 1000)
        }));
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [currentPhase]);

  // Phase Handlers
  const handleIntroComplete = () => {
    setCurrentPhase('theory');
  };

  const handleTheoryComplete = () => {
    setCurrentPhase('editor');
    setStats(prev => ({ ...prev, startTime: Date.now() }));
  };

  // Code Edit Handler
  const handleCodeChange = (newCode) => {
    setCssCode(newCode);
    // Clear previous validation when editing
    if (validationResult) {
      setValidationResult(null);
    }
  };

  // Validation Handler
  const handleValidate = () => {
    setStats(prev => ({ ...prev, attempts: prev.attempts + 1 }));

    const result = level1Data.validate(cssCode);
    setValidationResult(result);

    if (result.success) {
      // Calculate final time
      const finalTime = Math.floor((Date.now() - stats.startTime) / 1000);
      setStats(prev => ({ ...prev, timeSpent: finalTime }));

      // Show complete screen after short delay
      setTimeout(() => {
        setCurrentPhase('complete');
      }, 1500);
    }
  };

  // Hint Handler
  const handleRequestHint = () => {
    const nextIndex = currentHintIndex + 1;
    if (nextIndex < level1Data.hints.length) {
      setCurrentHintIndex(nextIndex);
      setStats(prev => ({ ...prev, hintsUsed: prev.hintsUsed + 1 }));
      return level1Data.hints[nextIndex];
    }
    return null;
  };

  // Reset Handler
  const handleReset = () => {
    setCssCode(level1Data.defectiveCSS);
    setValidationResult(null);
  };

  // Next Level Handler
  const handleNextLevel = () => {
    if (onLevelComplete) {
      onLevelComplete(2); // Nächstes Level (Level 2)
    }
  };

  // Render based on current phase
  switch (currentPhase) {
    case 'intro':
      return (
        <LessonIntro
          levelData={level1Data}
          onContinue={handleIntroComplete}
        />
      );

    case 'theory':
      return (
        <TheorySection
          levelData={level1Data}
          onContinue={handleTheoryComplete}
        />
      );

    case 'editor':
      return (
        <div className="level1-editor">
          <EditorView
            levelData={level1Data}
            cssCode={cssCode}
            onCodeChange={handleCodeChange}
            onValidate={handleValidate}
            onReset={handleReset}
            onRequestHint={handleRequestHint}
            validationResult={validationResult}
            currentHint={currentHintIndex >= 0 ? level1Data.hints[currentHintIndex] : null}
            stats={stats}
            hasMoreHints={currentHintIndex < level1Data.hints.length - 1}
          />
        </div>
      );

    case 'complete':
      return (
        <LevelComplete
          levelData={level1Data}
          stats={stats}
          onNextLevel={handleNextLevel}
        />
      );

    default:
      return null;
  }
}

/**
 * EditorView Component
 * Der eigentliche Code-Editor mit Preview
 */
function EditorView({
  levelData,
  cssCode,
  onCodeChange,
  onValidate,
  onReset,
  onRequestHint,
  validationResult,
  currentHint,
  stats,
  hasMoreHints
}) {
  const [previewKey, setPreviewKey] = useState(0);

  // Update preview when code changes
  useEffect(() => {
    setPreviewKey(prev => prev + 1);
  }, [cssCode]);

  return (
    <div className="editor-container">
      {/* Header */}
      <div className="editor-header">
        <div className="level-title">
          <h1>Level {levelData.id}: {levelData.title}</h1>
          <div className="stats-bar">
            <span className="stat">⏱️ {formatTime(stats.timeSpent)}</span>
            <span className="stat">🎯 {stats.attempts} Versuche</span>
            <span className="stat">💡 {stats.hintsUsed} Hints</span>
          </div>
        </div>
      </div>

      {/* Main Content: Split View */}
      <div className="editor-content">
        {/* Left: Code Editor */}
        <div className="editor-panel">
          <div className="panel-header">
            <h2>CSS Editor</h2>
            <button className="reset-btn" onClick={onReset} title="Code zurücksetzen">
              ↻ Zurücksetzen
            </button>
          </div>
          <textarea
            className="code-editor"
            value={cssCode}
            onChange={(e) => onCodeChange(e.target.value)}
            spellCheck="false"
          />
          <div className="editor-actions">
            <button className="validate-btn" onClick={onValidate}>
              ✓ Code prüfen
            </button>
            {hasMoreHints && (
              <button className="hint-btn" onClick={onRequestHint}>
                💡 Hint anfordern
              </button>
            )}
          </div>
        </div>

        {/* Right: Preview + Feedback */}
        <div className="preview-panel">
          <div className="panel-header">
            <h2>Live-Vorschau</h2>
          </div>
          <div className="preview-frame" key={previewKey}>
            <style>{cssCode}</style>
            <div dangerouslySetInnerHTML={{ __html: levelData.html }} />
          </div>

          {/* Validation Feedback */}
          {validationResult && (
            <div className={`validation-feedback ${validationResult.success ? 'success' : 'error'}`}>
              <div className="feedback-message">{validationResult.feedback}</div>
              {validationResult.details.issues.length > 0 && (
                <ul className="feedback-issues">
                  {validationResult.details.issues.map((issue, i) => (
                    <li key={i}>{issue}</li>
                  ))}
                </ul>
              )}
              {validationResult.success && validationResult.details.h1Contrast && (
                <div className="contrast-info">
                  <small>
                    Kontrast h1: {validationResult.details.h1Contrast}:1 |
                    Kontrast p: {validationResult.details.pContrast}:1
                  </small>
                </div>
              )}
            </div>
          )}

          {/* Current Hint */}
          {currentHint && (
            <div className="hint-display">
              <div className="hint-header">Hint {currentHint.level}:</div>
              <div className="hint-text">{currentHint.text}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}
