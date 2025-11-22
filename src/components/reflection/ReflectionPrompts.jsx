import React, { useState, useEffect } from 'react';
import { MessageSquare, Save, SkipForward, CheckCircle } from 'lucide-react';
import { useReflection, useProgress } from '../../context/ProgressContext';

/**
 * ReflectionPrompts Component
 * 4 Textfelder mit Reflexionsfragen inkl. Auto-Save
 */
const ReflectionPrompts = ({ levelId, onComplete, onSkip }) => {
  const { answers, saveAnswer, getAnswer } = useReflection(levelId);
  const { completeLevel } = useProgress();

  const [localAnswers, setLocalAnswers] = useState({
    q1: '',
    q2: '',
    q3: '',
    q4: ''
  });
  const [saveStatus, setSaveStatus] = useState({});

  // Fragen für Level 1
  const questions = [
    {
      id: 'q1',
      question: 'Erkläre in eigenen Worten: Was macht color? Was macht background-color?',
      placeholder: 'Deine Erklärung...'
    },
    {
      id: 'q2',
      question: 'Nenne ein Alltagsbeispiel für schlechten Kontrast',
      placeholder: 'Beispiel aus dem Alltag...'
    },
    {
      id: 'q3',
      question: 'Welche Strategie hast du verwendet, um das Problem zu lösen?',
      placeholder: 'Deine Strategie...'
    },
    {
      id: 'q4',
      question: 'Transfer: Eine Restaurant-Webseite hat weiße Schrift auf gelbem Hintergrund. Welche Farbkombination würdest du empfehlen?',
      placeholder: 'Deine Empfehlung...'
    }
  ];

  // Lade gespeicherte Antworten beim Mount
  useEffect(() => {
    const loaded = {};
    questions.forEach(q => {
      loaded[q.id] = getAnswer(q.id);
    });
    setLocalAnswers(loaded);
  }, [levelId]);

  // Auto-Save mit Debounce
  useEffect(() => {
    const timeouts = {};

    Object.keys(localAnswers).forEach(questionId => {
      if (timeouts[questionId]) {
        clearTimeout(timeouts[questionId]);
      }

      timeouts[questionId] = setTimeout(() => {
        if (localAnswers[questionId] !== getAnswer(questionId)) {
          saveAnswer(questionId, localAnswers[questionId]);
          setSaveStatus(prev => ({ ...prev, [questionId]: 'saved' }));

          // Verstecke "Gespeichert" nach 2 Sekunden
          setTimeout(() => {
            setSaveStatus(prev => ({ ...prev, [questionId]: null }));
          }, 2000);
        }
      }, 1000);
    });

    return () => {
      Object.values(timeouts).forEach(clearTimeout);
    };
  }, [localAnswers]);

  const handleChange = (questionId, value) => {
    setLocalAnswers(prev => ({
      ...prev,
      [questionId]: value
    }));
    setSaveStatus(prev => ({ ...prev, [questionId]: 'saving' }));
  };

  const handleComplete = () => {
    completeLevel(levelId);
    if (onComplete) {
      onComplete();
    }
  };

  const handleSkip = () => {
    completeLevel(levelId);
    if (onSkip) {
      onSkip();
    }
  };

  // Prüfe ob alle Fragen beantwortet wurden
  const allAnswered = questions.every(q => localAnswers[q.id]?.trim().length > 0);

  return (
    <div className="reflection-prompts">
      <div className="reflection-header">
        <MessageSquare size={24} className="header-icon" />
        <div>
          <h2>Reflexion & Transfer</h2>
          <p>Nimm dir einen Moment Zeit, um über deine Lösung nachzudenken</p>
        </div>
      </div>

      <div className="questions-list">
        {questions.map((question, index) => (
          <div key={question.id} className="question-card">
            <label htmlFor={question.id} className="question-label">
              <span className="question-number">{index + 1}</span>
              <span className="question-text">{question.question}</span>
            </label>

            <textarea
              id={question.id}
              value={localAnswers[question.id]}
              onChange={(e) => handleChange(question.id, e.target.value)}
              placeholder={question.placeholder}
              className="answer-textarea"
              rows={3}
            />

            {saveStatus[question.id] && (
              <div className={`save-indicator ${saveStatus[question.id]}`}>
                <Save size={14} />
                <span>
                  {saveStatus[question.id] === 'saving' ? 'Speichert...' : 'Gespeichert'}
                </span>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="reflection-footer">
        <div className="footer-info">
          <p>
            {allAnswered
              ? '✅ Alle Fragen beantwortet! Bereit für das nächste Level?'
              : `${questions.filter(q => localAnswers[q.id]?.trim().length > 0).length} von ${questions.length} Fragen beantwortet`
            }
          </p>
        </div>

        <div className="footer-actions">
          <button onClick={handleSkip} className="skip-button">
            <SkipForward size={18} />
            <span>Überspringen</span>
          </button>

          <button
            onClick={handleComplete}
            className={`complete-button ${allAnswered ? 'ready' : ''}`}
            disabled={!allAnswered}
          >
            <CheckCircle size={18} />
            <span>Level abschließen</span>
          </button>
        </div>
      </div>

      <style jsx>{`
        .reflection-prompts {
          background: white;
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          overflow: hidden;
        }

        .reflection-header {
          padding: 1.5rem;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          display: flex;
          gap: 1rem;
          align-items: flex-start;
        }

        .header-icon {
          flex-shrink: 0;
          margin-top: 0.25rem;
        }

        .reflection-header h2 {
          margin: 0 0 0.5rem 0;
          font-size: 1.5rem;
        }

        .reflection-header p {
          margin: 0;
          opacity: 0.95;
          font-size: 0.95rem;
        }

        .questions-list {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .question-card {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .question-label {
          display: flex;
          gap: 0.75rem;
          align-items: flex-start;
          cursor: pointer;
        }

        .question-number {
          flex-shrink: 0;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          font-size: 0.875rem;
        }

        .question-text {
          color: #2d3748;
          font-weight: 600;
          line-height: 1.6;
        }

        .answer-textarea {
          width: 100%;
          padding: 0.875rem;
          border: 2px solid #e2e8f0;
          border-radius: 8px;
          font-size: 1rem;
          font-family: inherit;
          line-height: 1.6;
          resize: vertical;
          transition: all 0.2s;
        }

        .answer-textarea:focus {
          outline: none;
          border-color: #667eea;
          box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
        }

        .answer-textarea::placeholder {
          color: #a0aec0;
        }

        .save-indicator {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.875rem;
          color: #718096;
        }

        .save-indicator.saved {
          color: #48bb78;
        }

        .reflection-footer {
          padding: 1.5rem;
          border-top: 1px solid #e2e8f0;
          background: #f7fafc;
        }

        .footer-info {
          margin-bottom: 1rem;
        }

        .footer-info p {
          margin: 0;
          color: #4a5568;
          font-size: 0.95rem;
          text-align: center;
        }

        .footer-actions {
          display: flex;
          gap: 1rem;
          justify-content: center;
        }

        .skip-button,
        .complete-button {
          padding: 0.75rem 1.5rem;
          border: none;
          border-radius: 8px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          transition: all 0.2s;
        }

        .skip-button {
          background: white;
          color: #718096;
          border: 2px solid #e2e8f0;
        }

        .skip-button:hover {
          background: #f7fafc;
          border-color: #cbd5e0;
        }

        .complete-button {
          background: #e2e8f0;
          color: #a0aec0;
          cursor: not-allowed;
        }

        .complete-button.ready {
          background: linear-gradient(135deg, #48bb78 0%, #38a169 100%);
          color: white;
          cursor: pointer;
        }

        .complete-button.ready:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(72, 187, 120, 0.3);
        }

        .complete-button.ready:active {
          transform: translateY(0);
        }

        @media (max-width: 768px) {
          .reflection-header {
            padding: 1.25rem;
          }

          .questions-list {
            padding: 1.25rem;
          }

          .footer-actions {
            flex-direction: column;
          }

          .skip-button,
          .complete-button {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </div>
  );
};

export default ReflectionPrompts;
