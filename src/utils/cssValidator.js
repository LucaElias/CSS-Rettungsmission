/**
 * CSS Validator Utility
 * Provides basic CSS syntax validation and error detection
 */

/**
 * Validate CSS syntax
 * @param {string} css - CSS code to validate
 * @returns {object} Validation result
 */
export const validateCSS = (css) => {
  const errors = [];
  const warnings = [];
  
  if (!css || css.trim() === '') {
    return {
      isValid: true,
      errors: [],
      warnings: [],
      message: 'No CSS code to validate'
    };
  }
  
  // Check for unclosed braces
  const openBraces = (css.match(/\{/g) || []).length;
  const closeBraces = (css.match(/\}/g) || []).length;
  
  if (openBraces !== closeBraces) {
    errors.push({
      line: null,
      message: `Unmatched braces: ${openBraces} opening, ${closeBraces} closing`,
      severity: 'error'
    });
  }
  
  // Check for unclosed strings
  const lines = css.split('\n');
  lines.forEach((line, index) => {
    // Skip comments
    if (line.trim().startsWith('/*') || line.trim().startsWith('//')) {
      return;
    }
    
    // Check for unclosed quotes
    const singleQuotes = (line.match(/'/g) || []).length;
    const doubleQuotes = (line.match(/"/g) || []).length;
    
    if (singleQuotes % 2 !== 0) {
      errors.push({
        line: index + 1,
        message: 'Unclosed single quote',
        severity: 'error'
      });
    }
    
    if (doubleQuotes % 2 !== 0) {
      errors.push({
        line: index + 1,
        message: 'Unclosed double quote',
        severity: 'error'
      });
    }
  });
  
  // Check for common CSS mistakes
  const commonMistakes = [
    {
      pattern: /;\s*}/g,
      message: 'Unnecessary semicolon before closing brace',
      severity: 'warning'
    },
    {
      pattern: /:\s*;/g,
      message: 'Empty property value',
      severity: 'error'
    },
    {
      pattern: /[a-zA-Z-]+\s*:\s*[^;}\n]*[^;}\s]\s*\n/g,
      message: 'Missing semicolon',
      severity: 'warning'
    }
  ];
  
  commonMistakes.forEach(({ pattern, message, severity }) => {
    const matches = css.match(pattern);
    if (matches) {
      const target = severity === 'error' ? errors : warnings;
      target.push({
        line: null,
        message: `${message} (${matches.length} occurrence${matches.length > 1 ? 's' : ''})`,
        severity
      });
    }
  });
  
  // Check for invalid property names (basic check)
  const propertyPattern = /([a-zA-Z-]+)\s*:/g;
  let match;
  const knownProperties = [
    'color', 'background', 'background-color', 'font-size', 'font-family', 'font-weight',
    'margin', 'padding', 'border', 'width', 'height', 'display', 'position', 'top', 'left',
    'right', 'bottom', 'text-align', 'text-decoration', 'line-height', 'letter-spacing',
    'opacity', 'z-index', 'overflow', 'float', 'clear', 'flex', 'grid', 'align-items',
    'justify-content', 'flex-direction', 'gap', 'transform', 'transition', 'animation',
    'box-shadow', 'border-radius', 'cursor', 'pointer-events', 'user-select'
  ];
  
  while ((match = propertyPattern.exec(css)) !== null) {
    const property = match[1].toLowerCase();
    // Skip vendor prefixes and custom properties
    if (property.startsWith('-') || property.startsWith('--')) {
      continue;
    }
    
    // Basic validation - only warn if it looks suspicious
    if (property.length < 2 || /[^a-z-]/.test(property)) {
      warnings.push({
        line: null,
        message: `Potentially invalid property: "${property}"`,
        severity: 'warning'
      });
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors,
    warnings,
    message: errors.length === 0 
      ? (warnings.length > 0 ? 'Valid with warnings' : 'Valid CSS')
      : `${errors.length} error${errors.length > 1 ? 's' : ''} found`
  };
};

/**
 * Check if selector is valid (basic check)
 * @param {string} selector - CSS selector
 * @returns {boolean} Is valid
 */
export const isValidSelector = (selector) => {
  if (!selector || selector.trim() === '') return false;
  
  // Very basic selector validation
  const invalidChars = /[<>]/;
  return !invalidChars.test(selector);
};

/**
 * Parse CSS and extract rules
 * @param {string} css - CSS code
 * @returns {Array} Array of rules
 */
export const parseCSS = (css) => {
  const rules = [];
  
  if (!css) return rules;
  
  // Remove comments
  const cleanCSS = css.replace(/\/\*[\s\S]*?\*\//g, '');
  
  // Match rules (selector { properties })
  const rulePattern = /([^{]+)\{([^}]+)\}/g;
  let match;
  
  while ((match = rulePattern.exec(cleanCSS)) !== null) {
    const selector = match[1].trim();
    const declaration = match[2].trim();
    
    // Parse properties
    const properties = {};
    const propPattern = /([^:]+):([^;]+)/g;
    let propMatch;
    
    while ((propMatch = propPattern.exec(declaration)) !== null) {
      const property = propMatch[1].trim();
      const value = propMatch[2].trim();
      properties[property] = value;
    }
    
    rules.push({
      selector,
      properties
    });
  }
  
  return rules;
};

/**
 * Extract color values from CSS
 * @param {string} css - CSS code
 * @returns {Array} Array of color values
 */
export const extractColors = (css) => {
  const colors = new Set();
  
  // Hex colors
  const hexPattern = /#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})\b/g;
  const hexMatches = css.match(hexPattern) || [];
  hexMatches.forEach(color => colors.add(color.toLowerCase()));
  
  // RGB/RGBA colors
  const rgbPattern = /rgba?\([^)]+\)/g;
  const rgbMatches = css.match(rgbPattern) || [];
  rgbMatches.forEach(color => colors.add(color.toLowerCase()));
  
  // HSL/HSLA colors
  const hslPattern = /hsla?\([^)]+\)/g;
  const hslMatches = css.match(hslPattern) || [];
  hslMatches.forEach(color => colors.add(color.toLowerCase()));
  
  // Named colors (common ones)
  const namedColors = [
    'red', 'blue', 'green', 'yellow', 'black', 'white', 'gray', 'grey',
    'orange', 'purple', 'pink', 'brown', 'cyan', 'magenta'
  ];
  
  const lowerCSS = css.toLowerCase();
  namedColors.forEach(color => {
    if (new RegExp(`\\b${color}\\b`).test(lowerCSS)) {
      colors.add(color);
    }
  });
  
  return Array.from(colors);
};

/**
 * Format CSS (basic formatting)
 * @param {string} css - CSS code
 * @returns {string} Formatted CSS
 */
export const formatCSS = (css) => {
  if (!css) return '';
  
  let formatted = css
    // Add newline after opening brace
    .replace(/\{/g, ' {\n  ')
    // Add newline after semicolon
    .replace(/;/g, ';\n  ')
    // Add newline before closing brace
    .replace(/\}/g, '\n}\n')
    // Remove extra whitespace
    .replace(/\n\s*\n/g, '\n\n')
    // Trim lines
    .split('\n')
    .map(line => line.trim())
    .join('\n');
  
  return formatted;
};

export default {
  validateCSS,
  isValidSelector,
  parseCSS,
  extractColors,
  formatCSS
};
