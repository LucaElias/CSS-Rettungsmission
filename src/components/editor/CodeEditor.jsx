import React, { useState, useEffect, useRef, useCallback } from 'react';
import Editor from '@monaco-editor/react';
import { validateCSS } from '../../utils/cssValidator.js';
import { autoSave } from '../../utils/localStorage.js';

/**
 * CodeEditor Component
 * Monaco Editor wrapper with CSS syntax highlighting, validation, and auto-save
 */
const CodeEditor = ({ 
  initialCode = '', 
  onChange = () => {}, 
  language = 'css',
  theme = 'vs-dark',
  onValidate = () => {}
}) => {
  const [code, setCode] = useState(initialCode);
  const [errors, setErrors] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const editorRef = useRef(null);
  const monacoRef = useRef(null);
  const debounceTimerRef = useRef(null);
  const autoSaveTimerRef = useRef(null);

  /**
   * Handle editor mount
   */
  const handleEditorDidMount = (editor, monaco) => {
    editorRef.current = editor;
    monacoRef.current = monaco;
    setIsLoading(false);

    // Configure editor options
    editor.updateOptions({
      minimap: { enabled: false },
      fontSize: 14,
      lineNumbers: 'on',
      roundedSelection: true,
      scrollBeyondLastLine: false,
      readOnly: false,
      automaticLayout: true,
      tabSize: 2,
      wordWrap: 'on',
      formatOnPaste: true,
      formatOnType: true
    });

    // Set up validation
    setupValidation(monaco);
  };

  /**
   * Set up CSS validation markers
   */
  const setupValidation = useCallback((monaco) => {
    if (!monaco) return;

    // Custom CSS validation
    const model = editorRef.current?.getModel();
    if (!model) return;

    const validateAndSetMarkers = () => {
      const currentCode = editorRef.current.getValue();
      const validation = validateCSS(currentCode);

      const markers = validation.errors.map(error => ({
        severity: monaco.MarkerSeverity.Error,
        startLineNumber: error.line || 1,
        startColumn: 1,
        endLineNumber: error.line || 1,
        endColumn: 100,
        message: error.message
      }));

      // Add warnings
      validation.warnings.forEach(warning => {
        markers.push({
          severity: monaco.MarkerSeverity.Warning,
          startLineNumber: warning.line || 1,
          startColumn: 1,
          endLineNumber: warning.line || 1,
          endColumn: 100,
          message: warning.message
        });
      });

      monaco.editor.setModelMarkers(model, 'css', markers);
      setErrors(validation.errors);
      
      // Call validation callback
      onValidate(validation);
    };

    validateAndSetMarkers();
  }, [onValidate]);

  /**
   * Handle code change with debouncing
   */
  const handleChange = useCallback((value) => {
    if (value === undefined) return;
    
    setCode(value);

    // Debounce onChange callback (500ms)
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    debounceTimerRef.current = setTimeout(() => {
      onChange(value);
      
      // Re-validate
      if (monacoRef.current) {
        setupValidation(monacoRef.current);
      }
    }, 500);

    // Debounce auto-save (2 seconds)
    if (autoSaveTimerRef.current) {
      clearTimeout(autoSaveTimerRef.current);
    }

    autoSaveTimerRef.current = setTimeout(() => {
      autoSave(value);
      console.log('Auto-saved code to localStorage');
    }, 2000);
  }, [onChange, setupValidation]);

  /**
   * Update code when initialCode prop changes
   */
  useEffect(() => {
    if (initialCode !== code && editorRef.current) {
      setCode(initialCode);
      editorRef.current.setValue(initialCode);
    }
  }, [initialCode]);

  /**
   * Cleanup on unmount
   */
  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
      if (autoSaveTimerRef.current) {
        clearTimeout(autoSaveTimerRef.current);
      }
    };
  }, []);

  /**
   * Editor loading state
   */
  if (isLoading) {
    return (
      <div style={styles.loadingContainer}>
        <div style={styles.loader}></div>
        <p style={styles.loadingText}>Loading Monaco Editor...</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.editorHeader}>
        <span style={styles.languageBadge}>{language.toUpperCase()}</span>
        {errors.length > 0 && (
          <span style={styles.errorBadge}>
            {errors.length} error{errors.length > 1 ? 's' : ''}
          </span>
        )}
        <span style={styles.autoSaveIndicator}>
          Auto-save: ON
        </span>
      </div>
      
      <Editor
        height="100%"
        language={language}
        value={code}
        theme={theme}
        onChange={handleChange}
        onMount={handleEditorDidMount}
        options={{
          selectOnLineNumbers: true,
          glyphMargin: true,
          folding: true,
          lineDecorationsWidth: 10,
          lineNumbersMinChars: 3
        }}
        loading={
          <div style={styles.loadingContainer}>
            <div style={styles.loader}></div>
          </div>
        }
      />
    </div>
  );
};

/**
 * Inline styles
 */
const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    width: '100%',
    backgroundColor: '#1e1e1e',
    borderRadius: '8px',
    overflow: 'hidden',
    border: '1px solid #333'
  },
  editorHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '8px 16px',
    backgroundColor: '#252526',
    borderBottom: '1px solid #333',
    fontSize: '12px'
  },
  languageBadge: {
    backgroundColor: '#007acc',
    color: '#fff',
    padding: '4px 8px',
    borderRadius: '4px',
    fontWeight: 'bold',
    fontSize: '11px'
  },
  errorBadge: {
    backgroundColor: '#f44336',
    color: '#fff',
    padding: '4px 8px',
    borderRadius: '4px',
    fontSize: '11px'
  },
  autoSaveIndicator: {
    marginLeft: 'auto',
    color: '#4caf50',
    fontSize: '11px'
  },
  loadingContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    backgroundColor: '#1e1e1e',
    color: '#fff'
  },
  loader: {
    border: '4px solid #333',
    borderTop: '4px solid #007acc',
    borderRadius: '50%',
    width: '40px',
    height: '40px',
    animation: 'spin 1s linear infinite'
  },
  loadingText: {
    marginTop: '16px',
    color: '#888',
    fontSize: '14px'
  }
};

/**
 * Add CSS animation for loader
 */
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement('style');
  styleSheet.textContent = `
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
  `;
  document.head.appendChild(styleSheet);
}

export default CodeEditor;
