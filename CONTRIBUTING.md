# Contributing to CSS Rettungsmission

Vielen Dank für dein Interesse, zur CSS Rettungsmission beizutragen! 🎉

Dieses Dokument enthält Richtlinien und Best Practices für Contributors.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Wie kann ich beitragen?](#wie-kann-ich-beitragen)
- [Development Setup](#development-setup)
- [Code Style Guidelines](#code-style-guidelines)
- [Commit-Konventionen](#commit-konventionen)
- [Pull Request Prozess](#pull-request-prozess)
- [Testing Guidelines](#testing-guidelines)
- [Dokumentation](#dokumentation)

## 🤝 Code of Conduct

### Unsere Verpflichtung

Wir verpflichten uns, eine freundliche, sichere und einladende Umgebung für alle zu schaffen, unabhängig von:
- Erfahrungslevel
- Geschlechtsidentität und -ausdruck
- Sexueller Orientierung
- Behinderung
- Persönlichem Aussehen
- Körpergröße
- Ethnischer Zugehörigkeit
- Alter
- Religion

### Erwartetes Verhalten

- Respektvolle und inklusive Sprache
- Akzeptanz unterschiedlicher Perspektiven
- Konstruktives Feedback geben und annehmen
- Fokus auf das Beste für die Community
- Empathie gegenüber anderen Community-Mitgliedern

### Unerwünschtes Verhalten

- Beleidigungen, diskriminierende Kommentare
- Trolling, persönliche oder politische Angriffe
- Öffentliches oder privates Harassment
- Veröffentlichung privater Informationen ohne Erlaubnis
- Unprofessionelles Verhalten

## 🚀 Wie kann ich beitragen?

### Bug Reports

Bugs werden als GitHub Issues getrackt. Bevor du einen Bug meldest:

1. **Prüfe**, ob der Bug bereits gemeldet wurde
2. **Erstelle ein Issue** mit folgenden Informationen:
   - Klarer, beschreibender Titel
   - Schritte zur Reproduktion
   - Erwartetes vs. tatsächliches Verhalten
   - Screenshots (falls hilfreich)
   - Browser & Version
   - Betriebssystem

**Bug Report Template:**
```markdown
**Beschreibung:**
[Kurze Beschreibung des Problems]

**Schritte zur Reproduktion:**
1. Gehe zu '...'
2. Klicke auf '...'
3. Scrolle nach '...'
4. Sieh den Fehler

**Erwartetes Verhalten:**
[Was sollte passieren]

**Tatsächliches Verhalten:**
[Was tatsächlich passiert]

**Screenshots:**
[Falls zutreffend]

**Umgebung:**
- Browser: [z.B. Chrome 120]
- OS: [z.B. Windows 11]
- Version: [z.B. 1.0.0]
```

### Feature Requests

Feature-Vorschläge sind willkommen! Bitte:

1. **Prüfe** bestehende Issues/Discussions
2. **Erstelle ein Issue** mit:
   - Klare Beschreibung des Features
   - Use Case / Problem das gelöst wird
   - Mögliche Implementierungsideen
   - Mockups/Skizzen (optional)

### Code Contributions

1. **Fork** das Repository
2. **Clone** deinen Fork lokal
3. **Erstelle** einen Feature Branch
4. **Implementiere** deine Änderungen
5. **Teste** deine Änderungen gründlich
6. **Committe** mit aussagekräftigen Messages
7. **Push** zu deinem Fork
8. **Öffne** einen Pull Request

## 🛠️ Development Setup

### Prerequisites

- Node.js >= 18.x
- npm >= 9.x
- Git
- Code Editor (empfohlen: VS Code)

### Setup Steps

```bash
# Repository forken und klonen
git clone https://github.com/DEIN-USERNAME/CSS-Rettungsmission.git
cd CSS-Rettungsmission

# Dependencies installieren
npm install

# Development Server starten
npm run dev
```

Der Dev-Server läuft unter `http://localhost:3000`

### Nützliche VS Code Extensions

- ESLint
- Prettier
- ES7+ React Snippets
- Auto Rename Tag
- GitLens

## 📝 Code Style Guidelines

### JavaScript/React

#### Naming Conventions

```javascript
// Komponenten: PascalCase
const MissionCard = () => { ... }

// Funktionen/Variablen: camelCase
const handleClick = () => { ... }
const userName = "Max"

// Konstanten: UPPER_SNAKE_CASE
const API_ENDPOINT = "https://api.example.com"
const MAX_RETRIES = 3

// Private Funktionen: führendes _
const _validateInput = () => { ... }
```

#### Component Structure

```javascript
// 1. Imports
import React, { useState, useEffect } from 'react'
import { SomeIcon } from 'lucide-react'
import './Component.css'

// 2. Component Definition
const MyComponent = ({ prop1, prop2 }) => {
  // 3. Hooks
  const [state, setState] = useState(null)
  
  useEffect(() => {
    // ...
  }, [])
  
  // 4. Event Handlers
  const handleClick = () => {
    // ...
  }
  
  // 5. Helper Functions
  const formatData = (data) => {
    // ...
  }
  
  // 6. Early Returns
  if (!state) return <div>Loading...</div>
  
  // 7. Render
  return (
    <div className="my-component">
      {/* JSX */}
    </div>
  )
}

// 8. PropTypes/TypeScript (optional)
// 9. Export
export default MyComponent
```

#### Best Practices

**DO:**
- Verwende funktionale Komponenten mit Hooks
- Halte Komponenten klein und fokussiert (Single Responsibility)
- Verwende aussagekräftige Namen
- Kommentiere komplexe Logik
- Extrahiere wiederverwendbare Logik in Custom Hooks
- Verwende Destructuring für Props

**DON'T:**
- Keine direkten DOM-Manipulationen
- Keine unnötigen Nested Components
- Keine Magic Numbers (verwende Konstanten)
- Keine doppelten Code-Abschnitte

### CSS

```css
/* BEM-ähnliche Naming Convention */
.mission-card { }
.mission-card__title { }
.mission-card__content { }
.mission-card--completed { }

/* Verwende CSS Custom Properties */
:root {
  --color-primary: #3b82f6;
  --spacing-md: 1rem;
}

/* Mobile First */
.component {
  /* Mobile Styles */
}

@media (min-width: 768px) {
  .component {
    /* Tablet/Desktop Styles */
  }
}
```

### ESLint Rules

Das Projekt verwendet ESLint. Stelle sicher, dass dein Code keine Linting-Fehler hat:

```bash
npm run lint
```

Wichtigste Rules:
- `no-unused-vars`: Keine ungenutzten Variablen
- `react/prop-types`: PropTypes definieren (oder TypeScript verwenden)
- `react-hooks/rules-of-hooks`: Hook-Regeln befolgen
- `no-console`: Keine console.logs im Production-Code

## 📦 Commit-Konventionen

Wir verwenden [Conventional Commits](https://www.conventionalcommits.org/).

### Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- `feat`: Neues Feature
- `fix`: Bug Fix
- `docs`: Dokumentation
- `style`: Code-Formatierung (kein funktionaler Code)
- `refactor`: Code-Refactoring
- `test`: Tests hinzufügen/ändern
- `chore`: Build-Prozess, Dependencies, etc.
- `perf`: Performance-Verbesserung

### Examples

```bash
# Feature
git commit -m "feat(missions): add level 3 CSS Grid mission"

# Bug Fix
git commit -m "fix(editor): resolve syntax highlighting issue with media queries"

# Documentation
git commit -m "docs(readme): update installation instructions"

# Refactoring
git commit -m "refactor(components): extract common button logic to hook"

# Breaking Change
git commit -m "feat(api): change mission data structure

BREAKING CHANGE: Mission objects now require 'difficulty' property"
```

### Rules

- **Subject**:
  - Imperativ ("add" nicht "added" oder "adds")
  - Kleinbuchstaben
  - Kein Punkt am Ende
  - Max. 72 Zeichen

- **Body** (optional):
  - Detaillierte Beschreibung
  - Erkläre "warum" nicht "was"

- **Footer** (optional):
  - Breaking Changes
  - Issue References: `Fixes #123`, `Closes #456`

## 🔄 Pull Request Prozess

### Bevor du einen PR öffnest

- [ ] Code folgt den Style Guidelines
- [ ] Alle Tests bestehen (`npm run test`)
- [ ] ESLint zeigt keine Fehler (`npm run lint`)
- [ ] Dokumentation ist aktualisiert
- [ ] Commits folgen der Konvention
- [ ] Branch ist up-to-date mit `main`

### PR Template

```markdown
## Beschreibung
[Kurze Beschreibung der Änderungen]

## Art der Änderung
- [ ] Bug Fix
- [ ] Neues Feature
- [ ] Breaking Change
- [ ] Dokumentation

## Wie wurde getestet?
[Beschreibe deine Tests]

## Checklist
- [ ] Code folgt Style Guidelines
- [ ] Self-Review durchgeführt
- [ ] Code kommentiert (komplexe Bereiche)
- [ ] Dokumentation aktualisiert
- [ ] Keine neuen Warnings
- [ ] Tests hinzugefügt/aktualisiert
- [ ] Alle Tests bestehen

## Screenshots (falls UI-Änderung)
[Screenshots einfügen]

## Zusätzliche Notizen
[Weitere Informationen]
```

### Review Process

1. Mindestens 1 Approval benötigt
2. Alle CI-Checks müssen grün sein
3. Keine Merge-Konflikte
4. Reviewer-Kommentare addressiert

### Merge Strategy

- **Squash and Merge** für Feature-Branches
- Aussagekräftige Merge-Commit-Message

## 🧪 Testing Guidelines

### Test-Struktur

```javascript
// ComponentName.test.jsx
import { render, screen, fireEvent } from '@testing-library/react'
import MyComponent from './MyComponent'

describe('MyComponent', () => {
  it('should render correctly', () => {
    render(<MyComponent />)
    expect(screen.getByText('Expected Text')).toBeInTheDocument()
  })
  
  it('should handle click events', () => {
    const handleClick = jest.fn()
    render(<MyComponent onClick={handleClick} />)
    
    fireEvent.click(screen.getByRole('button'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })
})
```

### Testing Best Practices

- **Teste Verhalten, nicht Implementierung**
- **Ein Test = Eine Funktionalität**
- **Aussagekräftige Beschreibungen**
- **Arrange-Act-Assert Pattern**
- **Keine Abhängigkeiten zwischen Tests**

### Test Coverage

Strebe mindestens 80% Coverage an:
- Kritische Funktionen: 100%
- UI Components: 80%+
- Utility Functions: 90%+

## 📚 Dokumentation

### Code-Kommentare

```javascript
/**
 * Validates CSS code for common errors
 * 
 * @param {string} cssCode - The CSS code to validate
 * @returns {Object} Validation result with errors array
 * 
 * @example
 * validateCSS('body { color: blue; }')
 * // => { valid: true, errors: [] }
 */
const validateCSS = (cssCode) => {
  // Implementation
}
```

### README Updates

Bei neuen Features:
- Features-Liste aktualisieren
- Screenshots hinzufügen
- Beispiele ergänzen

### JSDoc für komplexe Funktionen

Verwende JSDoc für:
- Public APIs
- Komplexe Algorithmen
- Utility Functions
- Hooks mit komplexer Logik

## ❓ Fragen?

- **Issues**: Für Bugs und Features
- **Discussions**: Für Fragen und Ideen
- **Email**: kontakt@css-rettungsmission.de

## 🙏 Danke!

Jeder Beitrag, egal wie klein, hilft das Projekt zu verbessern.  
Vielen Dank, dass du Teil der CSS Rettungsmission bist! 🚀
