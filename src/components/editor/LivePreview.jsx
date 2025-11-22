import React, { useEffect, useRef, useState } from 'react';

/**
 * LivePreview Component
 * Renders HTML with CSS in a sandboxed iframe for live preview
 */
const LivePreview = ({ 
  cssCode = '', 
  htmlCode = '<div>Hello World</div>',
  debounceDelay = 500 
}) => {
  const iframeRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const debounceTimerRef = useRef(null);

  /**
   * Update iframe content with CSS injection
   */
  const updateIframe = () => {
    try {
      if (!iframeRef.current) return;

      const iframe = iframeRef.current;
      const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;

      // Create complete HTML document with CSS
      const fullHTML = `
        <!DOCTYPE html>
        <html lang="de">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <style>
            /* Reset styles for consistency */
            * {
              margin: 0;
              padding: 0;
              box-sizing: border-box;
            }
            
            body {
              font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
              padding: 20px;
              background: #fff;
              color: #333;
              line-height: 1.6;
            }
            
            /* User CSS */
            ${cssCode}
          </style>
        </head>
        <body>
          ${htmlCode}
        </body>
        </html>
      `;

      // Write to iframe document
      iframeDoc.open();
      iframeDoc.write(fullHTML);
      iframeDoc.close();

      setIsLoading(false);
      setError(null);
    } catch (err) {
      console.error('Error updating iframe:', err);
      setError(err.message);
      setIsLoading(false);
    }
  };

  /**
   * Debounced update when CSS or HTML changes
   */
  useEffect(() => {
    // Clear existing timer
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    // Set loading state
    setIsLoading(true);

    // Debounce the update
    debounceTimerRef.current = setTimeout(() => {
      updateIframe();
    }, debounceDelay);

    // Cleanup
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, [cssCode, htmlCode, debounceDelay]);

  /**
   * Initial load
   */
  useEffect(() => {
    updateIframe();
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <span style={styles.title}>Live Preview</span>
        {isLoading && (
          <span style={styles.loadingBadge}>Updating...</span>
        )}
        {error && (
          <span style={styles.errorBadge}>Error: {error}</span>
        )}
      </div>
      
      <div style={styles.iframeContainer}>
        <iframe
          ref={iframeRef}
          style={styles.iframe}
          sandbox="allow-same-origin"
          title="Live Preview"
        />
      </div>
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
    backgroundColor: '#f5f5f5',
    borderRadius: '8px',
    overflow: 'hidden',
    border: '1px solid #ddd'
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '8px 16px',
    backgroundColor: '#fff',
    borderBottom: '1px solid #ddd',
    fontSize: '12px'
  },
  title: {
    fontWeight: 'bold',
    color: '#333',
    fontSize: '14px'
  },
  loadingBadge: {
    backgroundColor: '#ff9800',
    color: '#fff',
    padding: '4px 8px',
    borderRadius: '4px',
    fontSize: '11px',
    animation: 'pulse 1.5s ease-in-out infinite'
  },
  errorBadge: {
    backgroundColor: '#f44336',
    color: '#fff',
    padding: '4px 8px',
    borderRadius: '4px',
    fontSize: '11px'
  },
  iframeContainer: {
    flex: 1,
    position: 'relative',
    backgroundColor: '#fff',
    overflow: 'auto'
  },
  iframe: {
    width: '100%',
    height: '100%',
    border: 'none',
    backgroundColor: '#fff'
  }
};

/**
 * Add CSS animation for loading badge
 */
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement('style');
  styleSheet.textContent = `
    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.6; }
    }
  `;
  if (!document.head.querySelector('[data-preview-styles]')) {
    styleSheet.setAttribute('data-preview-styles', 'true');
    document.head.appendChild(styleSheet);
  }
}

export default LivePreview;
