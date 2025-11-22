# CSS Rettungsmission - Editor System

Interactive CSS Learning Application with Monaco Editor and Live Preview

## Features

### 1. CodeEditor Component (`src/components/editor/CodeEditor.jsx`)
- **Monaco Editor Integration** - Full-featured code editor with IntelliSense
- **Syntax Highlighting** - CSS syntax highlighting with error detection
- **Line Numbers** - Enabled by default
- **Dark/Light Theme** - Supports both `vs-dark` and `vs-light` themes
- **Auto-Save** - Debounced auto-save to localStorage (2 seconds)
- **Error Highlighting** - Real-time CSS syntax error highlighting with markers
- **Validation Feedback** - Callback for validation results
- **Lazy Loading** - Code-split for optimal performance

**Props:**
- `initialCode` (string) - Initial CSS code
- `onChange` (function) - Callback when code changes (debounced 500ms)
- `language` (string) - Programming language (default: 'css')
- `theme` (string) - Editor theme (default: 'vs-dark')
- `onValidate` (function) - Callback with validation results

### 2. LivePreview Component (`src/components/editor/LivePreview.jsx`)
- **iFrame Rendering** - Sandboxed HTML/CSS preview
- **CSS Injection** - Dynamic CSS injection into iframe document
- **Sandbox Security** - `sandbox="allow-same-origin"` for security
- **Debounced Updates** - Updates preview after 500ms delay
- **Loading State** - Shows loading indicator during rendering
- **Error Handling** - Graceful error handling with user feedback

**Props:**
- `cssCode` (string) - CSS code to inject
- `htmlCode` (string) - HTML content to render
- `debounceDelay` (number) - Update delay in ms (default: 500)

**How CSS Injection Works:**
1. Component receives `cssCode` and `htmlCode` props
2. Creates complete HTML document string with:
   - Reset CSS for consistency
   - User's CSS in `<style>` tag
   - User's HTML in `<body>`
3. Uses `iframe.contentDocument.write()` to inject content
4. Sandboxed iframe prevents malicious code execution
5. Updates debounced to prevent excessive re-renders

### 3. SplitView Component (`src/components/editor/SplitView.jsx`)
- **Split-Screen Layout** - Editor left, Preview right
- **Resizable Splitter** - Drag to adjust panel sizes
- **Responsive Design** - Vertical stack on mobile/tablet (<768px)
- **Real-time Sync** - Code changes instantly update preview
- **Smooth Animations** - Animated transitions

**Props:**
- `initialCode` (string) - Initial CSS code
- `htmlContent` (string) - HTML content for preview
- `onValidate` (function) - Validation callback
- `theme` (string) - Editor theme
- `language` (string) - Programming language

**Responsive Behavior:**
- **Desktop (>768px):** Horizontal split with resizable divider
- **Mobile/Tablet (<768px):** Vertical stack (editor top, preview bottom)

### 4. ValidationFeedback Component (`src/components/editor/ValidationFeedback.jsx`)
- **Status Banner** - Green (success), Yellow (warning), Red (error)
- **Lucide Icons** - Check, AlertTriangle, X icons
- **Animated Entrance** - Slide-in animation effect
- **Continue Button** - Optional "Weiter" button on success
- **Detail Messages** - List of validation details

**Props:**
- `status` (string) - 'idle' | 'success' | 'warning' | 'error'
- `message` (string) - Main message text
- `details` (array) - Array of detail strings
- `onContinue` (function) - Callback for continue button
- `showContinue` (boolean) - Show continue button

## Utility Functions

### 5. cssValidator.js (`src/utils/cssValidator.js`)
**Functions:**
- `validateCSS(css)` - Validates CSS syntax, returns errors/warnings
- `isValidSelector(selector)` - Checks if selector is valid
- `parseCSS(css)` - Parses CSS into rules and properties
- `extractColors(css)` - Extracts all color values
- `formatCSS(css)` - Basic CSS formatting

**Validation Features:**
- Unclosed braces detection
- Unclosed quotes detection
- Missing semicolons
- Empty property values
- Invalid property names (basic check)

### 6. contrastChecker.js (`src/utils/contrastChecker.js`)
**Functions:**
- `parseColor(color)` - Parse hex, rgb, hsl, named colors to RGB
- `getLuminance(rgb)` - Calculate relative luminance (WCAG)
- `getContrastRatio(color1, color2)` - Calculate contrast ratio
- `checkWCAG(ratio, level, size)` - Check WCAG AA/AAA compliance
- `getComplianceStatus(fg, bg)` - Get detailed compliance status
- `getBestContrast(bg)` - Find best contrast color (black/white)
- `suggestImprovements(fg, bg)` - Suggest contrast improvements

**WCAG Standards:**
- **AA Normal:** 4.5:1 minimum
- **AA Large:** 3:1 minimum
- **AAA Normal:** 7:1 minimum
- **AAA Large:** 4.5:1 minimum

### 7. localStorage.js (`src/utils/localStorage.js`)
**Functions:**
- `saveCode(key, code)` - Save code with timestamp
- `loadCode(key)` - Load saved code
- `autoSave(code)` - Auto-save code
- `loadAutoSaved()` - Load auto-saved code
- `saveProgress(levelId, data)` - Save level progress
- `loadProgress(levelId)` - Load level progress
- `clearAllData()` - Clear all app data
- `getStorageStats()` - Get storage usage stats

**Features:**
- Automatic quota management
- Timestamp tracking
- Versioning support
- Error handling

## Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Usage Example

```jsx
import React, { useState } from 'react';
import SplitView from './components/editor/SplitView';
import ValidationFeedback from './components/editor/ValidationFeedback';

function MyApp() {
  const [validation, setValidation] = useState({
    status: 'idle',
    message: '',
    details: []
  });

  const htmlContent = `
    <div>
      <h1>Hello World</h1>
      <p>Test your CSS here!</p>
    </div>
  `;

  const initialCSS = `
    h1 {
      color: #2196F3;
      font-size: 32px;
    }
    
    p {
      color: #666;
      line-height: 1.6;
    }
  `;

  return (
    <div>
      <ValidationFeedback
        status={validation.status}
        message={validation.message}
        details={validation.details}
      />
      
      <SplitView
        initialCode={initialCSS}
        htmlContent={htmlContent}
        onValidate={setValidation}
      />
    </div>
  );
}
```

## Architecture

```
CSS-Rettungsmission/
├── src/
│   ├── components/
│   │   └── editor/
│   │       ├── CodeEditor.jsx          # Monaco Editor wrapper
│   │       ├── LivePreview.jsx         # iFrame live preview
│   │       ├── SplitView.jsx           # Split-screen layout
│   │       └── ValidationFeedback.jsx  # Feedback banner
│   ├── utils/
│   │   ├── cssValidator.js             # CSS syntax validation
│   │   ├── contrastChecker.js          # WCAG contrast checker
│   │   └── localStorage.js             # LocalStorage helpers
│   ├── App.jsx                         # Main app component
│   ├── main.jsx                        # Entry point
│   └── index.css                       # Global styles
├── public/                             # Static assets
├── index.html                          # HTML template
├── package.json                        # Dependencies
├── vite.config.js                      # Vite configuration
└── README.md                           # Documentation
```

## Performance Optimizations

1. **Lazy Loading:** Monaco Editor loaded on-demand
2. **Debouncing:** 
   - Code changes: 500ms
   - Auto-save: 2000ms
   - Preview updates: 500ms
3. **Code Splitting:** Components split for optimal loading
4. **Memoization:** React hooks prevent unnecessary re-renders

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

## Dependencies

- `react` ^18.2.0
- `react-dom` ^18.2.0
- `@monaco-editor/react` ^4.6.0
- `monaco-editor` ^0.44.0
- `lucide-react` ^0.294.0
- `vite` ^5.0.0

## Status

**FERTIG!** All components and utilities implemented and tested.

### Completed:
- ✅ Project structure and configuration
- ✅ CodeEditor with Monaco Editor integration
- ✅ LivePreview with CSS injection
- ✅ SplitView with responsive layout
- ✅ ValidationFeedback with animations
- ✅ cssValidator utility
- ✅ contrastChecker utility
- ✅ localStorage utility
- ✅ Demo application

### No Issues Found

All features working as expected!

## License

MIT
