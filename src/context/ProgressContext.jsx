import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

/**
 * LocalStorage Key
 */
const STORAGE_KEY = 'css-rettungsmission-progress';

/**
 * Initialer State
 */
const initialState = {
  currentLevel: 1,
  completedLevels: [],
  levelProgress: {
    1: { complete: false, hintsUsed: [], reflectionAnswers: {}, code: '', startTime: null },
    2: { complete: false, hintsUsed: [], reflectionAnswers: {}, code: '', startTime: null },
    3: { complete: false, hintsUsed: [], reflectionAnswers: {}, code: '', startTime: null }
  },
  stats: {
    totalHintsUsed: 0,
    totalTimeSpent: 0,
    completionRate: 0
  }
};

/**
 * Progress Context
 */
const ProgressContext = createContext(undefined);

/**
 * Progress Provider Component
 */
export const ProgressProvider = ({ children }) => {
  const [state, setState] = useState(() => {
    // Versuche State aus LocalStorage zu laden
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return { ...initialState, ...parsed };
      }
    } catch (error) {
      console.error('Error loading progress from localStorage:', error);
    }
    return initialState;
  });

  // Synchronisiere State mit LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.error('Error saving progress to localStorage:', error);
    }
  }, [state]);

  /**
   * Setze aktuelles Level
   */
  const setCurrentLevel = useCallback((levelId) => {
    setState(prev => {
      const newState = { ...prev, currentLevel: levelId };

      // Initialisiere Level wenn nötig
      if (!newState.levelProgress[levelId]) {
        newState.levelProgress[levelId] = {
          complete: false,
          hintsUsed: [],
          reflectionAnswers: {},
          code: '',
          startTime: Date.now()
        };
      } else if (!newState.levelProgress[levelId].startTime) {
        newState.levelProgress[levelId].startTime = Date.now();
      }

      return newState;
    });
  }, []);

  /**
   * Markiere Level als abgeschlossen
   */
  const completeLevel = useCallback((levelId) => {
    setState(prev => {
      const completedLevels = prev.completedLevels.includes(levelId)
        ? prev.completedLevels
        : [...prev.completedLevels, levelId];

      return {
        ...prev,
        completedLevels,
        levelProgress: {
          ...prev.levelProgress,
          [levelId]: {
            ...prev.levelProgress[levelId],
            complete: true
          }
        },
        stats: {
          ...prev.stats,
          completionRate: (completedLevels.length / Object.keys(prev.levelProgress).length) * 100
        }
      };
    });
  }, []);

  /**
   * Füge benutzten Hint hinzu
   */
  const addUsedHint = useCallback((levelId, hintId) => {
    setState(prev => {
      const levelData = prev.levelProgress[levelId] || { hintsUsed: [] };
      const hintsUsed = levelData.hintsUsed.includes(hintId)
        ? levelData.hintsUsed
        : [...levelData.hintsUsed, hintId];

      return {
        ...prev,
        levelProgress: {
          ...prev.levelProgress,
          [levelId]: {
            ...levelData,
            hintsUsed
          }
        },
        stats: {
          ...prev.stats,
          totalHintsUsed: prev.stats.totalHintsUsed + (levelData.hintsUsed.includes(hintId) ? 0 : 1)
        }
      };
    });
  }, []);

  /**
   * Speichere Code für Level
   */
  const saveCode = useCallback((levelId, code) => {
    setState(prev => ({
      ...prev,
      levelProgress: {
        ...prev.levelProgress,
        [levelId]: {
          ...prev.levelProgress[levelId],
          code
        }
      }
    }));
  }, []);

  /**
   * Speichere Reflexionsantwort
   */
  const saveReflectionAnswer = useCallback((levelId, questionId, answer) => {
    setState(prev => ({
      ...prev,
      levelProgress: {
        ...prev.levelProgress,
        [levelId]: {
          ...prev.levelProgress[levelId],
          reflectionAnswers: {
            ...prev.levelProgress[levelId]?.reflectionAnswers,
            [questionId]: answer
          }
        }
      }
    }));
  }, []);

  /**
   * Berechne verbrachte Zeit für Level
   */
  const getTimeSpent = useCallback((levelId) => {
    const levelData = state.levelProgress[levelId];
    if (!levelData || !levelData.startTime) return 0;

    const endTime = levelData.complete ? levelData.endTime || Date.now() : Date.now();
    return Math.floor((endTime - levelData.startTime) / 1000); // Sekunden
  }, [state]);

  /**
   * Setze Fortschritt zurück
   */
  const resetProgress = useCallback(() => {
    if (window.confirm('Möchtest du wirklich deinen gesamten Fortschritt zurücksetzen?')) {
      setState(initialState);
      localStorage.removeItem(STORAGE_KEY);
      return true;
    }
    return false;
  }, []);

  /**
   * Setze Level-Fortschritt zurück
   */
  const resetLevel = useCallback((levelId) => {
    setState(prev => ({
      ...prev,
      completedLevels: prev.completedLevels.filter(id => id !== levelId),
      levelProgress: {
        ...prev.levelProgress,
        [levelId]: {
          complete: false,
          hintsUsed: [],
          reflectionAnswers: {},
          code: '',
          startTime: Date.now()
        }
      }
    }));
  }, []);

  const value = {
    // State
    state,
    currentLevel: state.currentLevel,
    completedLevels: state.completedLevels,
    levelProgress: state.levelProgress,
    stats: state.stats,

    // Actions
    setCurrentLevel,
    completeLevel,
    addUsedHint,
    saveCode,
    saveReflectionAnswer,
    getTimeSpent,
    resetProgress,
    resetLevel
  };

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  );
};

/**
 * Hook: Zugriff auf gesamten Progress Context
 */
export const useProgress = () => {
  const context = useContext(ProgressContext);
  if (context === undefined) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
};

/**
 * Hook: Hints Management
 */
export const useHints = (levelId) => {
  const { levelProgress, addUsedHint } = useProgress();
  const levelData = levelProgress[levelId] || { hintsUsed: [] };

  return {
    usedHints: levelData.hintsUsed,
    addHint: (hintId) => addUsedHint(levelId, hintId),
    hasUsedHint: (hintId) => levelData.hintsUsed.includes(hintId)
  };
};

/**
 * Hook: Reflection Management
 */
export const useReflection = (levelId) => {
  const { levelProgress, saveReflectionAnswer } = useProgress();
  const levelData = levelProgress[levelId] || { reflectionAnswers: {} };

  return {
    answers: levelData.reflectionAnswers,
    saveAnswer: (questionId, answer) => saveReflectionAnswer(levelId, questionId, answer),
    getAnswer: (questionId) => levelData.reflectionAnswers[questionId] || ''
  };
};

export default ProgressContext;
