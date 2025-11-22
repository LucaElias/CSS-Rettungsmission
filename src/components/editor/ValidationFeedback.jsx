import React, { useState, useEffect } from 'react';
import { Check, AlertTriangle, X, ChevronRight } from 'lucide-react';

/**
 * ValidationFeedback Component
 * Shows validation status with animated feedback banner
 * Supports success (green), warning (yellow), error (red) states
 */
const ValidationFeedback = ({ 
  status = 'idle', // 'idle' | 'success' | 'warning' | 'error'
  message = '',
  details = [],
  onContinue = null,
  showContinue = false
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  /**
   * Trigger animation when status changes
   */
  useEffect(() => {
    if (status !== 'idle') {
      setIsAnimating(true);
      setIsVisible(true);
      
      // Remove animation class after animation completes
      const timer = setTimeout(() => {
        setIsAnimating(false);
      }, 500);
      
      return () => clearTimeout(timer);
    } else {
      setIsVisible(false);
    }
  }, [status, message]);

  /**
   * Don't render if idle
   */
  if (!isVisible) {
    return null;
  }

  /**
   * Get status configuration
   */
  const getStatusConfig = () => {
    switch (status) {
      case 'success':
        return {
          icon: Check,
          bgColor: '#4caf50',
          textColor: '#fff',
          borderColor: '#45a049',
          iconBg: '#45a049'
        };
      case 'warning':
        return {
          icon: AlertTriangle,
          bgColor: '#ff9800',
          textColor: '#fff',
          borderColor: '#f57c00',
          iconBg: '#f57c00'
        };
      case 'error':
        return {
          icon: X,
          bgColor: '#f44336',
          textColor: '#fff',
          borderColor: '#d32f2f',
          iconBg: '#d32f2f'
        };
      default:
        return {
          icon: AlertTriangle,
          bgColor: '#757575',
          textColor: '#fff',
          borderColor: '#616161',
          iconBg: '#616161'
        };
    }
  };

  const config = getStatusConfig();
  const Icon = config.icon;

  return (
    <div
      style={{
        ...styles.container,
        backgroundColor: config.bgColor,
        borderColor: config.borderColor,
        animation: isAnimating ? 'slideIn 0.5s ease-out' : 'none'
      }}
    >
      <div style={styles.content}>
        <div
          style={{
            ...styles.iconContainer,
            backgroundColor: config.iconBg
          }}
        >
          <Icon size={24} color={config.textColor} />
        </div>

        <div style={styles.textContainer}>
          <div
            style={{
              ...styles.message,
              color: config.textColor
            }}
          >
            {message}
          </div>

          {details.length > 0 && (
            <div style={styles.details}>
              {details.map((detail, index) => (
                <div
                  key={index}
                  style={{
                    ...styles.detailItem,
                    color: config.textColor
                  }}
                >
                  • {detail}
                </div>
              ))}
            </div>
          )}
        </div>

        {showContinue && onContinue && status === 'success' && (
          <button
            onClick={onContinue}
            style={styles.continueButton}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#fff';
              e.target.style.transform = 'scale(1.05)';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.9)';
              e.target.style.transform = 'scale(1)';
            }}
          >
            <span>Weiter</span>
            <ChevronRight size={18} />
          </button>
        )}
      </div>
    </div>
  );
};

/**
 * Inline styles
 */
const styles = {
  container: {
    width: '100%',
    padding: '16px',
    borderRadius: '8px',
    border: '2px solid',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    marginBottom: '16px'
  },
  content: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px'
  },
  iconContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '48px',
    height: '48px',
    borderRadius: '50%',
    flexShrink: 0
  },
  textContainer: {
    flex: 1
  },
  message: {
    fontSize: '16px',
    fontWeight: 'bold',
    marginBottom: '4px'
  },
  details: {
    marginTop: '8px',
    fontSize: '14px',
    opacity: 0.9
  },
  detailItem: {
    marginBottom: '4px',
    paddingLeft: '8px'
  },
  continueButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '12px 24px',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    color: '#4caf50',
    border: 'none',
    borderRadius: '6px',
    fontSize: '14px',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.2)',
    outline: 'none'
  }
};

/**
 * Add CSS animations
 */
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement('style');
  styleSheet.textContent = `
    @keyframes slideIn {
      from {
        opacity: 0;
        transform: translateY(-20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `;
  if (!document.head.querySelector('[data-feedback-styles]')) {
    styleSheet.setAttribute('data-feedback-styles', 'true');
    document.head.appendChild(styleSheet);
  }
}

export default ValidationFeedback;
