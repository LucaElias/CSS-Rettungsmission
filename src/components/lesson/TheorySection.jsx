import React, { useState } from 'react';
import './TheorySection.css';

/**
 * TheorySection Component
 *
 * Zeigt die Theorie mit:
 * - Interaktiver Grafik der CSS-Anatomie (Selektor, Eigenschaft, Wert)
 * - Syntax-Checkliste (collapsible)
 * - Fokus auf color und background-color
 * - Weiter-zur-Praxis Button
 */
export default function TheorySection({ levelData, onContinue }) {
  const [checklistOpen, setChecklistOpen] = useState(false);
  const [hoveredAnnotation, setHoveredAnnotation] = useState(null);

  const { theory } = levelData;
  const diagram = theory.sections[0].diagram;

  return (
    <div className="theory-section">
      <div className="theory-container">
        {/* Header */}
        <div className="theory-header">
          <h1>{theory.title}</h1>
          <p className="theory-subtitle">
            Verstehe die Grundlagen, bevor du das Problem löst
          </p>
        </div>

        {/* Section 1: Anatomie einer CSS-Regel */}
        <div className="theory-block">
          <h2>{theory.sections[0].subtitle}</h2>
          <p className="section-intro">{theory.sections[0].content}</p>

          {/* Interaktive Code-Grafik */}
          <div className="css-anatomy">
            <div className="code-display">
              <pre className="code-block">
                <code>
                  <span
                    className={`code-part selector ${hoveredAnnotation === 1 ? 'highlighted' : ''}`}
                    onMouseEnter={() => setHoveredAnnotation(1)}
                    onMouseLeave={() => setHoveredAnnotation(null)}
                  >
                    .welcome-section h1
                  </span>
                  {' {\n'}
                  {'  '}
                  <span
                    className={`code-part property ${hoveredAnnotation === 2 ? 'highlighted' : ''}`}
                    onMouseEnter={() => setHoveredAnnotation(2)}
                    onMouseLeave={() => setHoveredAnnotation(null)}
                  >
                    color
                  </span>
                  {': '}
                  <span
                    className={`code-part value ${hoveredAnnotation === 3 ? 'highlighted' : ''}`}
                    onMouseEnter={() => setHoveredAnnotation(3)}
                    onMouseLeave={() => setHoveredAnnotation(null)}
                  >
                    blue
                  </span>
                  {';\n'}
                  {'  '}
                  <span className="code-part property">background-color</span>
                  {': '}
                  <span className="code-part value">yellow</span>
                  {';\n'}
                  {'}'}
                </code>
              </pre>
            </div>

            {/* Annotationen */}
            <div className="annotations">
              {diagram.annotations.map((annotation) => (
                <div
                  key={annotation.number}
                  className={`annotation annotation-${annotation.number} ${
                    hoveredAnnotation === annotation.number ? 'active' : ''
                  }`}
                  onMouseEnter={() => setHoveredAnnotation(annotation.number)}
                  onMouseLeave={() => setHoveredAnnotation(null)}
                >
                  <div className="annotation-number">{annotation.number}</div>
                  <div className="annotation-content">
                    <div className="annotation-label">{annotation.label}</div>
                    <div className="annotation-description">{annotation.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Section 2: Die wichtigsten Eigenschaften */}
        <div className="theory-block">
          <h2>{theory.sections[1].subtitle}</h2>
          <div className="properties-explanation">
            {theory.sections[1].content.split('\n\n').map((block, index) => {
              const lines = block.split('\n');
              const title = lines[0];
              const examples = lines.slice(1);

              return (
                <div key={index} className="property-card">
                  <h3>{title}</h3>
                  <ul>
                    {examples.map((example, i) => (
                      <li key={i}>{example.replace('• ', '')}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Live-Beispiel */}
          <div className="live-example">
            <div className="example-label">Probiere es aus:</div>
            <div className="example-boxes">
              <div className="example-box" style={{ color: 'black', backgroundColor: 'white' }}>
                <code>color: black; background-color: white;</code>
                <div className="example-text">Gut lesbar!</div>
              </div>
              <div className="example-box" style={{ color: 'white', backgroundColor: 'white' }}>
                <code>color: white; background-color: white;</code>
                <div className="example-text">Unsichtbar!</div>
              </div>
              <div className="example-box" style={{ color: '#4a90e2', backgroundColor: '#f0f8ff' }}>
                <code>color: #4a90e2; background-color: #f0f8ff;</code>
                <div className="example-text">Schön!</div>
              </div>
            </div>
          </div>
        </div>

        {/* Syntax-Checkliste (Collapsible) */}
        <div className="syntax-checklist-section">
          <button
            className="checklist-toggle"
            onClick={() => setChecklistOpen(!checklistOpen)}
          >
            <span className="toggle-icon">{checklistOpen ? '▼' : '▶'}</span>
            <span className="toggle-text">CSS Syntax-Checkliste</span>
            <span className="toggle-hint">(Klicke zum {checklistOpen ? 'Schließen' : 'Öffnen'})</span>
          </button>

          {checklistOpen && (
            <div className="checklist-content">
              <p className="checklist-intro">Folge diesen Schritten, um fehlerfreies CSS zu schreiben:</p>
              <ol className="checklist">
                {theory.syntaxChecklist.map((item, index) => (
                  <li key={index} className="checklist-item">
                    <span className="checklist-number">{index + 1}</span>
                    <span className="checklist-text">{item}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>

        {/* Weiter Button */}
        <div className="theory-actions">
          <button className="practice-btn" onClick={onContinue}>
            <span className="btn-icon">💻</span>
            <span>Weiter zur Praxis</span>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M7 4L13 10L7 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
