/**
 * WCAG Contrast Checker Utility
 * Calculates color contrast ratios according to WCAG 2.1 guidelines
 */

/**
 * Convert hex color to RGB
 * @param {string} hex - Hex color code
 * @returns {object} RGB values
 */
const hexToRgb = (hex) => {
  // Remove # if present
  hex = hex.replace('#', '');
  
  // Handle shorthand hex (e.g., #fff)
  if (hex.length === 3) {
    hex = hex.split('').map(char => char + char).join('');
  }
  
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  
  return { r, g, b };
};

/**
 * Parse RGB/RGBA string to RGB object
 * @param {string} rgb - RGB/RGBA string
 * @returns {object} RGB values
 */
const parseRgb = (rgb) => {
  const match = rgb.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  if (!match) return null;
  
  return {
    r: parseInt(match[1], 10),
    g: parseInt(match[2], 10),
    b: parseInt(match[3], 10)
  };
};

/**
 * Parse HSL/HSLA string to RGB object
 * @param {string} hsl - HSL/HSLA string
 * @returns {object} RGB values
 */
const parseHsl = (hsl) => {
  const match = hsl.match(/hsla?\((\d+),\s*(\d+)%,\s*(\d+)%/);
  if (!match) return null;
  
  const h = parseInt(match[1], 10) / 360;
  const s = parseInt(match[2], 10) / 100;
  const l = parseInt(match[3], 10) / 100;
  
  let r, g, b;
  
  if (s === 0) {
    r = g = b = l; // Achromatic
  } else {
    const hue2rgb = (p, q, t) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1/6) return p + (q - p) * 6 * t;
      if (t < 1/2) return q;
      if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
      return p;
    };
    
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    
    r = hue2rgb(p, q, h + 1/3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1/3);
  }
  
  return {
    r: Math.round(r * 255),
    g: Math.round(g * 255),
    b: Math.round(b * 255)
  };
};

/**
 * Parse any color format to RGB
 * @param {string} color - Color in any format
 * @returns {object|null} RGB values or null
 */
export const parseColor = (color) => {
  if (!color) return null;
  
  color = color.trim().toLowerCase();
  
  // Hex color
  if (color.startsWith('#')) {
    return hexToRgb(color);
  }
  
  // RGB/RGBA
  if (color.startsWith('rgb')) {
    return parseRgb(color);
  }
  
  // HSL/HSLA
  if (color.startsWith('hsl')) {
    return parseHsl(color);
  }
  
  // Named colors (common ones)
  const namedColors = {
    'white': { r: 255, g: 255, b: 255 },
    'black': { r: 0, g: 0, b: 0 },
    'red': { r: 255, g: 0, b: 0 },
    'green': { r: 0, g: 128, b: 0 },
    'blue': { r: 0, g: 0, b: 255 },
    'yellow': { r: 255, g: 255, b: 0 },
    'cyan': { r: 0, g: 255, b: 255 },
    'magenta': { r: 255, g: 0, b: 255 },
    'gray': { r: 128, g: 128, b: 128 },
    'grey': { r: 128, g: 128, b: 128 },
    'orange': { r: 255, g: 165, b: 0 },
    'purple': { r: 128, g: 0, b: 128 },
    'pink': { r: 255, g: 192, b: 203 },
    'brown': { r: 165, g: 42, b: 42 }
  };
  
  return namedColors[color] || null;
};

/**
 * Calculate relative luminance according to WCAG
 * @param {object} rgb - RGB color object
 * @returns {number} Relative luminance
 */
export const getLuminance = (rgb) => {
  if (!rgb) return 0;
  
  const { r, g, b } = rgb;
  
  // Convert to sRGB
  const rsRGB = r / 255;
  const gsRGB = g / 255;
  const bsRGB = b / 255;
  
  // Apply gamma correction
  const rLinear = rsRGB <= 0.03928 ? rsRGB / 12.92 : Math.pow((rsRGB + 0.055) / 1.055, 2.4);
  const gLinear = gsRGB <= 0.03928 ? gsRGB / 12.92 : Math.pow((gsRGB + 0.055) / 1.055, 2.4);
  const bLinear = bsRGB <= 0.03928 ? bsRGB / 12.92 : Math.pow((bsRGB + 0.055) / 1.055, 2.4);
  
  // Calculate luminance
  return 0.2126 * rLinear + 0.7152 * gLinear + 0.0722 * bLinear;
};

/**
 * Calculate contrast ratio between two colors
 * @param {string} color1 - First color
 * @param {string} color2 - Second color
 * @returns {number} Contrast ratio
 */
export const getContrastRatio = (color1, color2) => {
  const rgb1 = parseColor(color1);
  const rgb2 = parseColor(color2);
  
  if (!rgb1 || !rgb2) return 0;
  
  const lum1 = getLuminance(rgb1);
  const lum2 = getLuminance(rgb2);
  
  const lighter = Math.max(lum1, lum2);
  const darker = Math.min(lum1, lum2);
  
  return (lighter + 0.05) / (darker + 0.05);
};

/**
 * Check WCAG compliance level
 * @param {number} ratio - Contrast ratio
 * @param {string} level - 'AA' or 'AAA'
 * @param {string} size - 'normal' or 'large'
 * @returns {boolean} Passes compliance
 */
export const checkWCAG = (ratio, level = 'AA', size = 'normal') => {
  if (level === 'AAA') {
    return size === 'large' ? ratio >= 4.5 : ratio >= 7;
  }
  // AA level
  return size === 'large' ? ratio >= 3 : ratio >= 4.5;
};

/**
 * Get compliance status with detailed info
 * @param {string} foreground - Foreground color
 * @param {string} background - Background color
 * @returns {object} Compliance status
 */
export const getComplianceStatus = (foreground, background) => {
  const ratio = getContrastRatio(foreground, background);
  
  return {
    ratio: ratio.toFixed(2),
    ratioRaw: ratio,
    AA: {
      normal: checkWCAG(ratio, 'AA', 'normal'),
      large: checkWCAG(ratio, 'AA', 'large')
    },
    AAA: {
      normal: checkWCAG(ratio, 'AAA', 'normal'),
      large: checkWCAG(ratio, 'AAA', 'large')
    },
    passes: checkWCAG(ratio, 'AA', 'normal'),
    rating: getRating(ratio)
  };
};

/**
 * Get user-friendly rating
 * @param {number} ratio - Contrast ratio
 * @returns {string} Rating
 */
const getRating = (ratio) => {
  if (ratio >= 7) return 'Excellent';
  if (ratio >= 4.5) return 'Good';
  if (ratio >= 3) return 'Fair';
  return 'Poor';
};

/**
 * Find best contrast color (black or white)
 * @param {string} backgroundColor - Background color
 * @returns {string} Best foreground color
 */
export const getBestContrast = (backgroundColor) => {
  const whiteRatio = getContrastRatio(backgroundColor, '#ffffff');
  const blackRatio = getContrastRatio(backgroundColor, '#000000');
  
  return whiteRatio > blackRatio ? '#ffffff' : '#000000';
};

/**
 * Suggest improvements for low contrast
 * @param {string} foreground - Foreground color
 * @param {string} background - Background color
 * @returns {object} Suggestions
 */
export const suggestImprovements = (foreground, background) => {
  const ratio = getContrastRatio(foreground, background);
  
  if (ratio >= 4.5) {
    return {
      needsImprovement: false,
      message: 'Contrast is sufficient'
    };
  }
  
  const suggestions = [];
  
  if (ratio < 3) {
    suggestions.push('Contrast is very low - consider using completely different colors');
  } else {
    suggestions.push('Slightly adjust the brightness of the foreground or background');
  }
  
  const bestFg = getBestContrast(background);
  suggestions.push(`For best contrast with this background, use ${bestFg === '#ffffff' ? 'white' : 'black'} text`);
  
  return {
    needsImprovement: true,
    message: `Current ratio: ${ratio.toFixed(2)}:1 (needs 4.5:1)`,
    suggestions
  };
};

export default {
  parseColor,
  getLuminance,
  getContrastRatio,
  checkWCAG,
  getComplianceStatus,
  getBestContrast,
  suggestImprovements
};
