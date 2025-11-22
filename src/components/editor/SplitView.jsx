import React, { useState, useRef, useEffect } from 'react';
import CodeEditor from './CodeEditor.jsx';
import LivePreview from './LivePreview.jsx';

/**
 * SplitView Component
 * Split-screen layout with resizable splitter
 * Code editor on left, live preview on right
 * Responsive: stacks vertically on tablet/mobile
 */
const SplitView = ({ 
  initialCode = '', 
  htmlContent = '<div>Hello World</div>',
  onValidate = () => {},
  theme = 'vs-dark',
  language = 'css'
}) => {
  const [code, setCode] = useState(initialCode);
  const [splitPosition, setSplitPosition] = useState(50); // Percentage
  const [isDragging, setIsDragging] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef(null);

  /**
   * Handle code changes from editor
   */
  const handleCodeChange = (newCode) => {
    setCode(newCode);
  };

  /**
   * Handle mouse down on splitter
   */
  const handleMouseDown = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  /**
   * Handle mouse move for resizing
   */
  const handleMouseMove = (e) => {
    if (!isDragging || !containerRef.current) return;

    const container = containerRef.current;
    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = (x / rect.width) * 100;

    // Limit between 20% and 80%
    const clampedPercentage = Math.min(Math.max(percentage, 20), 80);
    setSplitPosition(clampedPercentage);
  };

  /**
   * Handle mouse up
   */
  const handleMouseUp = () => {
    setIsDragging(false);
  };

  /**
   * Check if mobile/tablet
   */
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => {
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  /**
   * Add/remove event listeners for dragging
   */
  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = 'col-resize';
      document.body.style.userSelect = 'none';
    } else {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    };
  }, [isDragging]);

  /**
   * Mobile/Tablet: Vertical stack
   */
  if (isMobile) {
    return (
      <div style={styles.mobileContainer}>
        <div style={styles.mobileEditor}>
          <CodeEditor
            initialCode={initialCode}
            onChange={handleCodeChange}
            language={language}
            theme={theme}
            onValidate={onValidate}
          />
        </div>
        
        <div style={styles.mobileDivider}>
          <span style={styles.dividerText}>Preview</span>
        </div>
        
        <div style={styles.mobilePreview}>
          <LivePreview
            cssCode={code}
            htmlCode={htmlContent}
          />
        </div>
      </div>
    );
  }

  const rightPanelWidth = 100 - splitPosition;

  /**
   * Desktop: Horizontal split with resizable splitter
   */
  return (
    <div 
      ref={containerRef}
      style={styles.container}
    >
      <div 
        style={{
          ...styles.leftPanel,
          width: splitPosition + '%'
        }}
      >
        <CodeEditor
          initialCode={initialCode}
          onChange={handleCodeChange}
          language={language}
          theme={theme}
          onValidate={onValidate}
        />
      </div>

      <div
        style={{
          ...styles.splitter,
          ...(isDragging ? styles.splitterActive : {})
        }}
        onMouseDown={handleMouseDown}
      >
        <div style={styles.splitterHandle}>
          <div style={styles.splitterLine}></div>
          <div style={styles.splitterLine}></div>
          <div style={styles.splitterLine}></div>
        </div>
      </div>

      <div 
        style={{
          ...styles.rightPanel,
          width: rightPanelWidth + '%'
        }}
      >
        <LivePreview
          cssCode={code}
          htmlCode={htmlContent}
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
    width: '100%',
    height: '100%',
    backgroundColor: '#1e1e1e',
    overflow: 'hidden'
  },
  leftPanel: {
    height: '100%',
    overflow: 'hidden'
  },
  rightPanel: {
    height: '100%',
    overflow: 'hidden'
  },
  splitter: {
    width: '8px',
    height: '100%',
    backgroundColor: '#2d2d2d',
    cursor: 'col-resize',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    transition: 'background-color 0.2s'
  },
  splitterActive: {
    backgroundColor: '#007acc'
  },
  splitterHandle: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
    padding: '4px'
  },
  splitterLine: {
    width: '2px',
    height: '20px',
    backgroundColor: '#888',
    borderRadius: '1px'
  },
  
  // Mobile styles
  mobileContainer: {
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
    height: '100%',
    backgroundColor: '#1e1e1e'
  },
  mobileEditor: {
    flex: '0 0 50%',
    height: '50%',
    overflow: 'hidden'
  },
  mobileDivider: {
    height: '32px',
    backgroundColor: '#2d2d2d',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderTop: '1px solid #444',
    borderBottom: '1px solid #444'
  },
  dividerText: {
    color: '#888',
    fontSize: '12px',
    fontWeight: 'bold',
    textTransform: 'uppercase'
  },
  mobilePreview: {
    flex: '1',
    overflow: 'auto'
  }
};

export default SplitView;
