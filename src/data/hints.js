/**
 * Hints-Daten für alle Levels
 * Jedes Level hat progressive Hints, die nacheinander freigeschaltet werden
 */

export const hints = {
  1: {
    levelId: 1,
    title: "Level 1: Unsichtbarer Text",
    hints: [
      {
        id: 1,
        text: "Schau dir color und background-color an",
        unlocked: true
      },
      {
        id: 2,
        text: "Beide Properties haben den gleichen Wert. Das ist das Problem!",
        unlocked: false
      },
      {
        id: 3,
        text: "Ändere entweder color zu 'black' oder background-color zu 'lightgray'",
        unlocked: false
      }
    ]
  },
  2: {
    levelId: 2,
    title: "Level 2: Verschobenes Layout",
    hints: [
      {
        id: 1,
        text: "Das Problem liegt beim margin-Property",
        unlocked: true
      },
      {
        id: 2,
        text: "Negative margin-Werte verschieben Elemente",
        unlocked: false
      },
      {
        id: 3,
        text: "Ändere margin-left: -50px auf margin-left: 0 oder einen positiven Wert",
        unlocked: false
      }
    ]
  },
  3: {
    levelId: 3,
    title: "Level 3: Kaputte Navigation",
    hints: [
      {
        id: 1,
        text: "Schau dir die display-Property der Navigation an",
        unlocked: true
      },
      {
        id: 2,
        text: "display: none macht Elemente komplett unsichtbar",
        unlocked: false
      },
      {
        id: 3,
        text: "Ändere display: none zu display: flex oder display: block",
        unlocked: false
      }
    ]
  }
};

/**
 * Hilfsfunktion: Hole Hints für ein bestimmtes Level
 */
export const getHintsForLevel = (levelId) => {
  return hints[levelId] || { levelId, title: `Level ${levelId}`, hints: [] };
};

/**
 * Hilfsfunktion: Zähle verfügbare (ungelockte) Hints
 */
export const getAvailableHintsCount = (levelId, unlockedHintIds = []) => {
  const levelHints = hints[levelId];
  if (!levelHints) return 0;

  return levelHints.hints.filter((hint, index) => {
    return index === 0 || unlockedHintIds.includes(hint.id);
  }).length;
};

/**
 * Hilfsfunktion: Hole nächsten Hint
 */
export const getNextHint = (levelId, currentHintId) => {
  const levelHints = hints[levelId];
  if (!levelHints) return null;

  const currentIndex = levelHints.hints.findIndex(h => h.id === currentHintId);
  if (currentIndex === -1 || currentIndex === levelHints.hints.length - 1) {
    return null;
  }

  return levelHints.hints[currentIndex + 1];
};
