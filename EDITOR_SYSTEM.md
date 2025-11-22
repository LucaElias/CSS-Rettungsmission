# Editor System - Technische Dokumentation

## Übersicht

Das Editor System ist das Herzstück der CSS Rettungsmission App. Es ermöglicht interaktives Lernen durch Live-Code-Editing mit sofortigem visuellen Feedback.

## Komponenten-Architektur

### 1. CodeEditor.jsx - Monaco Editor Integration

**Speicherort:** `/home/user/CSS-Rettungsmission/src/components/editor/CodeEditor.jsx`

**Hauptfunktionen:**
- Monaco Editor (VS Code Editor Engine) Integration
- Lazy Loading über `@monaco-editor/react`
- Syntax Highlighting für CSS
- Echtzeit-Fehlermarkierung mit Monaco Markers API
- Auto-Save mit 2 Sekunden Debouncing
- onChange Callback mit 500ms Debouncing

**Technische Details:**
```javascript
// Debouncing-Strategie:
// - onChange: 500ms (für Live-Preview Updates)
// - Auto-Save: 2000ms (für LocalStorage Persistierung)

// Monaco Marker Severity Levels:
// - Error: Monaco.MarkerSeverity.Error (rot)
// - Warning: Monaco.MarkerSeverity.Warning (gelb)
```

**Props API:**
```typescript
interface CodeEditorProps {
  initialCode?: string;        // Initial CSS code
  onChange?: (code: string) => void;  // Debounced callback
  language?: string;            // Default: 'css'
  theme?: 'vs-dark' | 'vs-light';  // Default: 'vs-dark'
  onValidate?: (validation: ValidationResult) => void;
}
```

### 2. LivePreview.jsx - iFrame Sandbox Preview

**Speicherort:** `/home/user/CSS-Rettungsmission/src/components/editor/LivePreview.jsx`

**CSS Injection Mechanismus:**

1. **HTML Document Erstellung:**
   ```javascript
   const fullHTML = `
     <!DOCTYPE html>
     <html>
       <head>
         <style>
           /* Reset CSS */
           * { margin: 0; padding: 0; box-sizing: border-box; }
           
           /* User CSS */
           ${cssCode}
         </style>
       </head>
       <body>${htmlCode}</body>
     </html>
   `;
   ```

2. **iFrame Injection:**
   ```javascript
   const iframeDoc = iframe.contentDocument;
   iframeDoc.open();
   iframeDoc.write(fullHTML);
   iframeDoc.close();
   ```

3. **Sicherheit:**
   - `sandbox="allow-same-origin"` Attribut
   - Isoliertes Document Context
   - Kein Zugriff auf Parent Window

**Debouncing:**
- Update Delay: 500ms (konfigurierbar)
- Verhindert excessive Re-Renders während Typing

**Props API:**
```typescript
interface LivePreviewProps {
  cssCode: string;           // CSS to inject
  htmlCode: string;          // HTML content
  debounceDelay?: number;    // Default: 500ms
}
```

### 3. SplitView.jsx - Responsive Layout Manager

**Speicherort:** `/home/user/CSS-Rettungsmission/src/components/editor/SplitView.jsx`

**Layout-Strategie:**

**Desktop (>768px):**
```
┌────────────────┬───┬────────────────┐
│                │   │                │
│  CodeEditor    │ │ │  LivePreview   │
│                │ │ │                │
│  (Monaco)      │ │ │  (iFrame)      │
│                │   │                │
└────────────────┴───┴────────────────┘
     50%         8px      50%
```

**Mobile (<768px):**
```
┌──────────────────────┐
│   CodeEditor         │
│   (Monaco)           │
│                      │
├──────────────────────┤
│   Preview ▼          │
├──────────────────────┤
│   LivePreview        │
│   (iFrame)           │
│                      │
└──────────────────────┘
```

**Resizable Splitter:**
- Drag-to-resize zwischen 20% - 80%
- Mouse Event Handling:
  - `onMouseDown` - Start dragging
  - `onMouseMove` - Update position
  - `onMouseUp` - Stop dragging
- Visual Feedback während Drag

**Props API:**
```typescript
interface SplitViewProps {
  initialCode?: string;
  htmlContent?: string;
  onValidate?: (validation: ValidationResult) => void;
  theme?: string;
  language?: string;
}
```

### 4. ValidationFeedback.jsx - Animated Feedback Banner

**Speicherort:** `/home/user/CSS-Rettungsmission/src/components/editor/ValidationFeedback.jsx`

**Status-System:**

| Status    | Icon           | Farbe   | Anwendung                          |
|-----------|----------------|---------|-------------------------------------|
| success   | ✓ Check        | Grün    | Code valide, WCAG konform          |
| warning   | ⚠ AlertTriangle| Gelb    | Valide aber Warnungen              |
| error     | ✗ X            | Rot     | Syntax-Fehler                      |
| idle      | -              | -       | Kein Status (nicht sichtbar)       |

**Animation:**
- Slide-in von oben (translateY)
- Dauer: 500ms
- Easing: ease-out

**Props API:**
```typescript
interface ValidationFeedbackProps {
  status: 'idle' | 'success' | 'warning' | 'error';
  message: string;
  details?: string[];
  showContinue?: boolean;
  onContinue?: () => void;
}
```

## Utility Funktionen

### cssValidator.js - CSS Syntax Validation

**Speicherort:** `/home/user/CSS-Rettungsmission/src/utils/cssValidator.js`

**Validierungen:**

1. **Strukturelle Validierung:**
   - Unclosed Braces: `{` vs `}` Zählung
   - Unclosed Quotes: `"` und `'` Pairing
   - Missing Semicolons

2. **Property Validierung:**
   - Invalid Property Names
   - Empty Property Values (`:;`)
   - Vendor Prefix Support (`-webkit-`, `-moz-`, etc.)

3. **Color Extraction:**
   - Hex: `#RGB`, `#RRGGBB`
   - RGB/RGBA: `rgb(r,g,b)`, `rgba(r,g,b,a)`
   - HSL/HSLA: `hsl(h,s,l)`, `hsla(h,s,l,a)`
   - Named Colors: `red`, `blue`, etc.

**API:**
```javascript
// Validate CSS
const result = validateCSS(cssCode);
// Returns: { isValid, errors[], warnings[], message }

// Parse CSS to rules
const rules = parseCSS(cssCode);
// Returns: [{ selector, properties }]

// Extract colors
const colors = extractColors(cssCode);
// Returns: ['#ff0000', 'rgb(0,255,0)', ...]
```

### contrastChecker.js - WCAG Contrast Calculation

**Speicherort:** `/home/user/CSS-Rettungsmission/src/utils/contrastChecker.js`

**WCAG 2.1 Berechnung:**

1. **Relative Luminanz:**
   ```javascript
   L = 0.2126 * R + 0.7152 * G + 0.0722 * B
   // mit Gamma-Korrektur für sRGB
   ```

2. **Kontrast-Verhältnis:**
   ```javascript
   ratio = (lighter + 0.05) / (darker + 0.05)
   // Range: 1:1 bis 21:1
   ```

3. **WCAG Standards:**
   - **AA Normal Text:** 4.5:1
   - **AA Large Text:** 3:1
   - **AAA Normal Text:** 7:1
   - **AAA Large Text:** 4.5:1

**Unterstützte Farbformate:**
- Hex: `#RGB`, `#RRGGBB`
- RGB/RGBA: `rgb(...)`, `rgba(...)`
- HSL/HSLA: `hsl(...)`, `hsla(...)`
- Named: `white`, `black`, `red`, etc.

**API:**
```javascript
// Get contrast ratio
const ratio = getContrastRatio('#000', '#fff');
// Returns: 21

// Get compliance status
const status = getComplianceStatus(fg, bg);
// Returns: { ratio, AA: {normal, large}, AAA: {normal, large}, rating }

// Get best contrast color
const bestColor = getBestContrast(bgColor);
// Returns: '#ffffff' or '#000000'
```

### localStorage.js - Persistence Layer

**Speicherort:** `/home/user/CSS-Rettungsmission/src/utils/localStorage.js`

**Storage-Struktur:**
```javascript
// Auto-save
'css-mission-autosave': {
  code: string,
  timestamp: number,
  version: '1.0'
}

// Progress
'css-mission-progress': {
  [levelId]: {
    completed: boolean,
    score: number,
    timestamp: number
  }
}
```

**Features:**
- Automatische Quota-Verwaltung
- Keep last 5 saves policy
- Versionierung für Migration
- Error Handling für QuotaExceededError

**API:**
```javascript
// Auto-save (called by CodeEditor)
autoSave(code);

// Load auto-saved
const code = loadAutoSaved();

// Save progress
saveProgress('level-1', { completed: true, score: 100 });

// Load progress
const progress = loadProgress('level-1');

// Storage stats
const stats = getStorageStats();
// Returns: { itemCount, totalSize, totalSizeKB }
```

## Performance-Optimierungen

### 1. Code Splitting
```javascript
// Monaco Editor wird lazy geladen
import Editor from '@monaco-editor/react';
// → Nur geladen wenn CodeEditor gemounted wird
```

### 2. Debouncing-Strategie
```
User Types → onChange (500ms) → LivePreview Update
          ↓
          Auto-Save (2000ms) → LocalStorage
```

### 3. React Optimization
```javascript
// useCallback für Event Handlers
const handleChange = useCallback((value) => {
  // ...
}, [dependencies]);

// useRef für Timers (verhindert Re-Renders)
const debounceTimerRef = useRef(null);
```

### 4. iFrame Update-Strategie
- Debounced Updates (500ms)
- Only on actual code changes
- Loading state während Update

## Integration in die App

### Verwendung im LevelComplete Flow:

```javascript
import { SplitView, ValidationFeedback } from './components/editor';
import { validateCSS } from './utils/cssValidator';
import { getComplianceStatus } from './utils/contrastChecker';

function MyLevel() {
  const [validation, setValidation] = useState({ status: 'idle' });
  
  const handleValidation = (cssValidation) => {
    if (!cssValidation.isValid) {
      setValidation({
        status: 'error',
        message: 'CSS Fehler gefunden',
        details: cssValidation.errors.map(e => e.message)
      });
    } else {
      // Additional WCAG check
      const contrast = getComplianceStatus(fg, bg);
      setValidation({
        status: contrast.passes ? 'success' : 'warning',
        message: contrast.passes ? 'Perfekt!' : 'Kontrast verbessern',
        details: [`Ratio: ${contrast.ratio}:1`]
      });
    }
  };
  
  return (
    <>
      <ValidationFeedback {...validation} />
      <SplitView
        initialCode={initialCSS}
        htmlContent={htmlContent}
        onValidate={handleValidation}
      />
    </>
  );
}
```

## Browser-Kompatibilität

| Browser        | Version | Monaco Editor | CSS Grid (Layout) |
|----------------|---------|---------------|-------------------|
| Chrome         | 90+     | ✅            | ✅                |
| Firefox        | 88+     | ✅            | ✅                |
| Safari         | 14+     | ✅            | ✅                |
| Edge           | 90+     | ✅            | ✅                |

## Testing

### Manual Testing Checklist:

**CodeEditor:**
- [ ] Syntax Highlighting funktioniert
- [ ] Line Numbers sichtbar
- [ ] Error Markers bei Syntax-Fehlern
- [ ] Auto-Save nach 2 Sekunden
- [ ] Theme switching (dark/light)

**LivePreview:**
- [ ] CSS Updates erscheinen im Preview
- [ ] iFrame ist sandboxed
- [ ] Loading State während Update
- [ ] Error Handling bei Invalid HTML/CSS

**SplitView:**
- [ ] Resizable Splitter funktioniert
- [ ] Responsive: Vertical Stack auf Mobile
- [ ] Min/Max Constraints (20%-80%)
- [ ] Code <-> Preview Sync

**ValidationFeedback:**
- [ ] Animation bei Status-Änderung
- [ ] Korrekte Icons für Status
- [ ] Details-Liste wird angezeigt
- [ ] Continue-Button bei Success

## Troubleshooting

### Problem: Monaco Editor lädt nicht
**Lösung:** 
- Vite dev server neu starten
- Browser Cache leeren
- Monaco CDN-Verfügbarkeit prüfen

### Problem: Auto-Save funktioniert nicht
**Lösung:**
- LocalStorage Quota prüfen (`getStorageStats()`)
- Browser LocalStorage aktiviert?
- Privacy Mode deaktivieren

### Problem: Preview Update zu langsam
**Lösung:**
- `debounceDelay` Prop anpassen
- Browser Performance prüfen
- HTML Komplexität reduzieren

### Problem: Splitter nicht verschiebbar
**Lösung:**
- Mouse Events prüfen
- CSS `user-select: none` während Drag
- Event Listener Cleanup prüfen

## Weiterführende Entwicklung

### Geplante Features:
- [ ] Undo/Redo Support
- [ ] Code Snippets Library
- [ ] Multi-File Editing
- [ ] CSS Preprocessor Support (SCSS)
- [ ] Collaborative Editing
- [ ] Export/Import Code

### Nice-to-Have:
- [ ] Keyboard Shortcuts
- [ ] Code Formatter (Prettier)
- [ ] Accessibility Check (axe-core)
- [ ] Performance Profiler
- [ ] Mobile Touch Gestures

## Lizenz & Credits

- **Monaco Editor:** MIT License (Microsoft)
- **Lucide React:** ISC License
- **Vite:** MIT License

---

**Erstellt am:** 2025-11-22  
**Version:** 1.0  
**Status:** ✅ Production Ready
