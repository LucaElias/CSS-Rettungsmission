import React, { useState } from 'react';
import { ChevronDown, ChevronUp, BookOpen, Code } from 'lucide-react';

/**
 * SyntaxCheatsheet Component
 * Collapsible Panel mit CSS-Syntax-Regeln und Beispielen
 */
const SyntaxCheatsheet = () => {
  const [isOpen, setIsOpen] = useState(false);

  const syntaxRules = [
    {
      id: 1,
      title: 'Grundlegende CSS-Syntax',
      rule: 'selektor { eigenschaft: wert; }',
      description: 'Jede CSS-Regel besteht aus einem Selektor und einem Deklarationsblock.',
      examples: [
        { code: 'h1 { color: blue; }', desc: 'Macht alle h1-Überschriften blau' },
        { code: 'p { font-size: 16px; }', desc: 'Setzt Schriftgröße für Absätze' }
      ]
    },
    {
      id: 2,
      title: 'Semikolon nicht vergessen!',
      rule: 'eigenschaft: wert;',
      description: 'Jede CSS-Eigenschaft muss mit einem Semikolon enden.',
      examples: [
        { code: 'color: red; background: white;', desc: 'Richtig ✓', isCorrect: true },
        { code: 'color: red background: white', desc: 'Falsch ✗', isCorrect: false }
      ]
    },
    {
      id: 3,
      title: 'Farben definieren',
      rule: 'Verschiedene Formate möglich',
      description: 'CSS unterstützt mehrere Farbformate.',
      examples: [
        { code: 'color: red;', desc: 'Keyword (Farbname)' },
        { code: 'color: #ff0000;', desc: 'Hex-Code' },
        { code: 'color: rgb(255, 0, 0);', desc: 'RGB-Wert' },
        { code: 'color: rgba(255, 0, 0, 0.5);', desc: 'RGBA mit Transparenz' }
      ]
    },
    {
      id: 4,
      title: 'Wichtige Properties',
      rule: 'Häufig verwendete Eigenschaften',
      description: 'Diese Properties werden am häufigsten verwendet.',
      examples: [
        { code: 'color: black;', desc: 'Textfarbe' },
        { code: 'background-color: white;', desc: 'Hintergrundfarbe' },
        { code: 'font-size: 16px;', desc: 'Schriftgröße' },
        { code: 'margin: 10px;', desc: 'Außenabstand' },
        { code: 'padding: 10px;', desc: 'Innenabstand' },
        { code: 'display: block;', desc: 'Anzeigemodus' }
      ]
    }
  ];

  return (
    <div className="syntax-cheatsheet">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="cheatsheet-toggle"
        aria-expanded={isOpen}
      >
        <div className="toggle-header">
          <BookOpen size={20} />
          <span>CSS Syntax-Hilfe</span>
        </div>
        {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
      </button>

      {isOpen && (
        <div className="cheatsheet-content">
          <div className="cheatsheet-intro">
            <Code size={24} className="intro-icon" />
            <p>
              Hier findest du die wichtigsten CSS-Syntax-Regeln auf einen Blick.
              Diese helfen dir beim Debuggen deines Codes!
            </p>
          </div>

          <div className="rules-list">
            {syntaxRules.map((rule) => (
              <div key={rule.id} className="rule-card">
                <h4 className="rule-title">{rule.title}</h4>
                <div className="rule-syntax">
                  <code>{rule.rule}</code>
                </div>
                <p className="rule-description">{rule.description}</p>

                <div className="examples">
                  {rule.examples.map((example, idx) => (
                    <div
                      key={idx}
                      className={`example ${
                        example.isCorrect === false ? 'incorrect' : ''
                      } ${example.isCorrect === true ? 'correct' : ''}`}
                    >
                      <code className="example-code">{example.code}</code>
                      <span className="example-desc">{example.desc}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="cheatsheet-footer">
            <p>💡 Tipp: Achte besonders auf Semikolons und geschweifte Klammern!</p>
          </div>
        </div>
      )}

      <style jsx>{`
        .syntax-cheatsheet {
          margin: 1rem 0;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }

        .cheatsheet-toggle {
          width: 100%;
          padding: 1rem 1.25rem;
          background: linear-gradient(135deg, #48bb78 0%, #38a169 100%);
          border: none;
          cursor: pointer;
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: white;
          font-size: 1rem;
          font-weight: 600;
          transition: all 0.2s;
        }

        .cheatsheet-toggle:hover {
          background: linear-gradient(135deg, #38a169 0%, #2f855a 100%);
        }

        .toggle-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .cheatsheet-content {
          background: white;
          animation: slideDown 0.3s ease-out;
        }

        .cheatsheet-intro {
          padding: 1.5rem;
          background: linear-gradient(135deg, rgba(72, 187, 120, 0.1) 0%, rgba(56, 161, 105, 0.1) 100%);
          border-bottom: 1px solid #e2e8f0;
          display: flex;
          gap: 1rem;
          align-items: flex-start;
        }

        .intro-icon {
          color: #48bb78;
          flex-shrink: 0;
          margin-top: 0.25rem;
        }

        .cheatsheet-intro p {
          margin: 0;
          color: #2d3748;
          line-height: 1.6;
        }

        .rules-list {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .rule-card {
          padding: 1.25rem;
          border: 2px solid #e2e8f0;
          border-radius: 8px;
          background: #f7fafc;
        }

        .rule-title {
          margin: 0 0 0.75rem 0;
          color: #2d3748;
          font-size: 1.125rem;
        }

        .rule-syntax {
          margin-bottom: 0.75rem;
          padding: 0.75rem;
          background: #2d3748;
          border-radius: 6px;
        }

        .rule-syntax code {
          color: #68d391;
          font-family: 'Courier New', monospace;
          font-size: 0.95rem;
        }

        .rule-description {
          margin: 0 0 1rem 0;
          color: #4a5568;
          line-height: 1.6;
        }

        .examples {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .example {
          padding: 0.75rem;
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 6px;
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .example.correct {
          border-color: #48bb78;
          background: rgba(72, 187, 120, 0.05);
        }

        .example.incorrect {
          border-color: #f56565;
          background: rgba(245, 101, 101, 0.05);
        }

        .example-code {
          font-family: 'Courier New', monospace;
          color: #2d3748;
          font-size: 0.9rem;
          background: rgba(0, 0, 0, 0.05);
          padding: 0.25rem 0.5rem;
          border-radius: 4px;
          display: inline-block;
        }

        .example.correct .example-code {
          background: rgba(72, 187, 120, 0.1);
        }

        .example.incorrect .example-code {
          background: rgba(245, 101, 101, 0.1);
        }

        .example-desc {
          font-size: 0.875rem;
          color: #718096;
        }

        .example.correct .example-desc {
          color: #38a169;
          font-weight: 600;
        }

        .example.incorrect .example-desc {
          color: #e53e3e;
          font-weight: 600;
        }

        .cheatsheet-footer {
          padding: 1rem 1.5rem;
          background: #edf2f7;
          border-top: 1px solid #e2e8f0;
        }

        .cheatsheet-footer p {
          margin: 0;
          color: #4a5568;
          font-size: 0.875rem;
          text-align: center;
        }

        @keyframes slideDown {
          from {
            max-height: 0;
            opacity: 0;
          }
          to {
            max-height: 2000px;
            opacity: 1;
          }
        }

        @media (max-width: 768px) {
          .cheatsheet-toggle {
            padding: 0.875rem 1rem;
            font-size: 0.9rem;
          }

          .rules-list {
            padding: 1rem;
          }

          .rule-card {
            padding: 1rem;
          }
        }
      `}</style>
    </div>
  );
};

export default SyntaxCheatsheet;
