# Help & Progress System - Dokumentation

Vollständiges Scaffolding und Tracking System für CSS-Rettungsmission.

## 📁 Projektstruktur

```
src/
├── components/
│   ├── help/
│   │   ├── HintButton.jsx         # Sticky Button rechts unten
│   │   ├── HintModal.jsx          # Modal mit progressiven Hints
│   │   ├── SyntaxCheatsheet.jsx   # Collapsible CSS-Syntax-Hilfe
│   │   └── index.js               # Export
│   └── reflection/
│       ├── ReflectionPrompts.jsx  # 4 Reflexionsfragen mit Auto-Save
│       ├── ProgressTracker.jsx    # Fortschrittsanzeige
│       └── index.js               # Export
├── context/
│   ├── ProgressContext.jsx        # Globaler State Management
│   └── index.js                   # Export
└── data/
    ├── hints.js                   # Hints-Daten für alle Levels
    └── index.js                   # Export
```

## 🚀 Quick Start

### 1. App mit ProgressProvider wrappen

```jsx
import React from 'react';
import { ProgressProvider } from './context';
import App from './App';

function Root() {
  return (
    <ProgressProvider>
      <App />
    </ProgressProvider>
  );
}

export default Root;
```

### 2. Help-Komponenten verwenden

```jsx
import React, { useState } from 'react';
import { HintButton, HintModal, SyntaxCheatsheet } from './components/help';

function LevelView({ levelId }) {
  const [showHints, setShowHints] = useState(false);

  return (
    <div>
      {/* CSS Editor hier */}

      {/* Syntax-Hilfe */}
      <SyntaxCheatsheet />

      {/* Hint System */}
      <HintButton
        levelId={levelId}
        onClick={() => setShowHints(true)}
      />

      <HintModal
        levelId={levelId}
        isOpen={showHints}
        onClose={() => setShowHints(false)}
      />
    </div>
  );
}
```

### 3. Progress & Reflection verwenden

```jsx
import React from 'react';
import { ProgressTracker } from './components/reflection';
import { ReflectionPrompts } from './components/reflection';
import { useProgress } from './context';

function LevelComplete({ levelId, onNext }) {
  const { completeLevel } = useProgress();

  return (
    <div>
      <ProgressTracker currentLevelId={levelId} />

      <ReflectionPrompts
        levelId={levelId}
        onComplete={onNext}
        onSkip={onNext}
      />
    </div>
  );
}
```

## 📊 Context API

### useProgress Hook

Zugriff auf gesamten Progress State:

```jsx
import { useProgress } from './context';

function MyComponent() {
  const {
    // State
    currentLevel,           // Aktuelles Level (1-3)
    completedLevels,        // Array: [1, 2]
    levelProgress,          // Objekt mit Level-Daten
    stats,                  // Gesamtstatistiken

    // Actions
    setCurrentLevel,        // (levelId) => void
    completeLevel,          // (levelId) => void
    addUsedHint,           // (levelId, hintId) => void
    saveCode,              // (levelId, code) => void
    saveReflectionAnswer,  // (levelId, questionId, answer) => void
    getTimeSpent,          // (levelId) => seconds
    resetProgress,         // () => void
    resetLevel             // (levelId) => void
  } = useProgress();

  return <div>...</div>;
}
```

### useHints Hook

Hints Management für ein Level:

```jsx
import { useHints } from './context';

function HintComponent({ levelId }) {
  const {
    usedHints,        // Array: [1, 2]
    addHint,          // (hintId) => void
    hasUsedHint       // (hintId) => boolean
  } = useHints(levelId);

  return <div>...</div>;
}
```

### useReflection Hook

Reflexionsantworten für ein Level:

```jsx
import { useReflection } from './context';

function ReflectionComponent({ levelId }) {
  const {
    answers,      // Objekt: { q1: "...", q2: "..." }
    saveAnswer,   // (questionId, answer) => void
    getAnswer     // (questionId) => string
  } = useReflection(levelId);

  return <div>...</div>;
}
```

## 💾 LocalStorage Schema

```javascript
{
  // Aktuelles Level
  currentLevel: 1,

  // Abgeschlossene Levels
  completedLevels: [1],

  // Level-spezifische Daten
  levelProgress: {
    1: {
      complete: true,
      hintsUsed: [1, 2],
      reflectionAnswers: {
        q1: "color ändert die Textfarbe...",
        q2: "Weiße Schrift auf gelbem Hintergrund...",
        q3: "Ich habe erst die Properties verglichen...",
        q4: "Ich würde dunkelbraun auf beige empfehlen..."
      },
      code: "h1 { color: black; background-color: white; }",
      startTime: 1700000000000,
      endTime: 1700000300000
    },
    2: { /* ... */ },
    3: { /* ... */ }
  },

  // Gesamtstatistiken
  stats: {
    totalHintsUsed: 2,
    totalTimeSpent: 300,
    completionRate: 33.33
  }
}
```

Gespeichert unter Key: `'css-rettungsmission-progress'`

## 🎨 Komponenten-Details

### HintButton

**Props:**
- `levelId` (number): Aktuelles Level
- `onClick` (function): Callback beim Click

**Features:**
- Sticky Position (rechts unten)
- Badge mit Anzahl verfügbarer Hints
- Pulse-Animation
- Responsive Design

### HintModal

**Props:**
- `levelId` (number): Aktuelles Level
- `isOpen` (boolean): Modal-Sichtbarkeit
- `onClose` (function): Schließen-Callback

**Features:**
- Progressive Hint-Freischaltung
- ESC-Taste zum Schließen
- Fortschrittsanzeige (Hinweis X von Y)
- Gesperrte Hints (Lock-Icon)
- Auto-Save in LocalStorage

### SyntaxCheatsheet

**Props:** Keine

**Features:**
- Collapsible Panel
- 4 Syntax-Kategorien
- Visuelle Beispiele
- Code-Highlighting
- Correct/Incorrect Markierungen

### ReflectionPrompts

**Props:**
- `levelId` (number): Aktuelles Level
- `onComplete` (function): Callback bei Abschluss
- `onSkip` (function): Callback bei Überspringen

**Features:**
- 4 Reflexionsfragen
- Auto-Save (1s Debounce)
- Speicher-Indikator
- Überspringen-Option
- Fortschrittsanzeige

**Fragen (Level 1):**
1. Erkläre color vs background-color
2. Alltagsbeispiel für schlechten Kontrast
3. Verwendete Strategie
4. Transfer: Restaurant-Webseite

### ProgressTracker

**Props:**
- `currentLevelId` (number): Aktuelles Level (optional)

**Features:**
- Progress Bar mit Animation
- Level-Indikatoren (3 Kreise)
- Stats: Hints genutzt, Zeit verbracht
- Fortschritt zurücksetzen
- Live-Timer (1s Updates)

## 🔧 Daten-Management

### hints.js

Struktur für alle Level-Hints:

```javascript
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
        text: "Beide Properties haben den gleichen Wert...",
        unlocked: false
      },
      // ...
    ]
  },
  // Level 2, 3...
};
```

**Hilfsfunktionen:**
- `getHintsForLevel(levelId)`: Hole Level-Hints
- `getAvailableHintsCount(levelId, unlockedHintIds)`: Zähle verfügbare Hints
- `getNextHint(levelId, currentHintId)`: Hole nächsten Hint

## 🎯 Workflow

### 1. Level Start
```javascript
setCurrentLevel(1);
// Initialisiert startTime automatisch
```

### 2. Hints verwenden
```javascript
// User klickt "Nächster Hinweis"
addHint(1, 2); // levelId=1, hintId=2
```

### 3. Code speichern
```javascript
// Bei jedem Editor-Change
saveCode(1, "h1 { color: black; }");
```

### 4. Reflexion
```javascript
// Auto-Save bei Eingabe
saveReflectionAnswer(1, 'q1', "color ändert die Textfarbe");
```

### 5. Level abschließen
```javascript
completeLevel(1);
// Setzt complete=true, fügt zu completedLevels hinzu
```

## 🎨 Styling

Alle Komponenten verwenden:
- **Styled JSX** (inline `<style jsx>`)
- **Gradient-Themes:**
  - Purple: `#667eea → #764ba2` (Primary)
  - Green: `#48bb78 → #38a169` (Success)
  - Orange: `#f6ad55 → #ed8936` (Progress)
- **Responsive Breakpoint:** 768px
- **Animations:** fadeIn, slideUp, pulse, shine

## ✅ Status

**FERTIG** - Alle Komponenten implementiert!

### Komponenten
- ✅ HintButton.jsx
- ✅ HintModal.jsx
- ✅ SyntaxCheatsheet.jsx
- ✅ ReflectionPrompts.jsx
- ✅ ProgressTracker.jsx
- ✅ ProgressContext.jsx
- ✅ hints.js

### Features
- ✅ LocalStorage Sync
- ✅ Progressive Hints
- ✅ Auto-Save Reflexion
- ✅ Live Timer
- ✅ Progress Bar
- ✅ Responsive Design
- ✅ ESC-Taste Support
- ✅ Animations

### Exports
- ✅ index.js für alle Ordner
- ✅ Clean Import-Struktur

## 🔄 Nächste Schritte

1. Integration in Haupt-App
2. Level-spezifische Anpassungen für Level 2 & 3
3. Testing mit echten Nutzern
4. Accessibility-Verbesserungen (ARIA-Labels)
5. Optional: Analytics-Tracking

## 📝 Notizen

- Alle Komponenten sind standalone und wiederverwendbar
- LocalStorage wird automatisch synchronisiert
- Keine externen Dependencies außer React und Lucide Icons
- CSS-in-JS für einfache Wartung
- Vollständig typsicher (mit PropTypes erweiterbar)
