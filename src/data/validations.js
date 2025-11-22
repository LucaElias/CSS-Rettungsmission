/**
 * Validierungs-Funktionen für alle Levels
 * Prüft ob CSS-Code die Level-Anforderungen erfüllt
 */

/**
 * Level 1 Validierung: Der unsichtbare Text
 *
 * Prüft:
 * 1. Text ist sichtbar (nicht weiß auf weiß)
 * 2. Kontrast ist ausreichend (WCAG 4.5:1 für normalen Text)
 * 3. Sowohl h1 als auch p sind lesbar
 *
 * @param {string} cssCode - Der CSS-Code vom Nutzer
 * @returns {Object} - {success: boolean, perfectScore: boolean, feedback: string, details: Object}
 */
export function validateLevel1(cssCode) {
  const results = {
    success: false,
    perfectScore: false,
    feedback: '',
    details: {
      h1Visible: false,
      pVisible: false,
      goodContrast: false,
      issues: []
    }
  };

  // Erstelle einen virtuellen DOM-Test
  const styleElement = document.createElement('style');
  styleElement.textContent = cssCode;
  document.head.appendChild(styleElement);

  // Erstelle Test-Elemente
  const testContainer = document.createElement('div');
  testContainer.innerHTML = `
    <div class="welcome-section">
      <h1>Willkommen zur CSS-Lerneinheit!</h1>
      <p>Wenn du diesen Text lesen kannst, hast du das Problem erfolgreich gelöst!</p>
    </div>
  `;
  testContainer.style.position = 'absolute';
  testContainer.style.left = '-9999px';
  document.body.appendChild(testContainer);

  const h1 = testContainer.querySelector('h1');
  const p = testContainer.querySelector('p');

  // Hole berechnete Styles
  const h1Styles = window.getComputedStyle(h1);
  const pStyles = window.getComputedStyle(p);

  // Extrahiere Farben
  const h1Color = h1Styles.color;
  const h1BgColor = h1Styles.backgroundColor;
  const pColor = pStyles.color;
  const pBgColor = pStyles.backgroundColor;

  // Prüfe ob h1 sichtbar ist (Farbe != Hintergrund)
  results.details.h1Visible = h1Color !== h1BgColor && !isSameColor(h1Color, h1BgColor);

  // Prüfe ob p sichtbar ist
  results.details.pVisible = pColor !== pBgColor && !isSameColor(pColor, pBgColor);

  // Prüfe Kontrast
  const h1Contrast = calculateContrastRatio(h1Color, h1BgColor);
  const pContrast = calculateContrastRatio(pColor, pBgColor);

  results.details.goodContrast = h1Contrast >= 4.5 && pContrast >= 4.5;
  results.details.h1Contrast = h1Contrast.toFixed(2);
  results.details.pContrast = pContrast.toFixed(2);

  // Cleanup
  document.body.removeChild(testContainer);
  document.head.removeChild(styleElement);

  // Bewertung
  if (results.details.h1Visible && results.details.pVisible) {
    results.success = true;

    if (results.details.goodContrast) {
      results.perfectScore = true;
      results.feedback = '🎉 Perfekt! Der Text ist sichtbar und hat einen ausgezeichneten Kontrast (WCAG AA konform)!';
    } else {
      results.feedback = '✅ Gut! Der Text ist sichtbar, aber der Kontrast könnte besser sein. Empfohlen sind mindestens 4.5:1 für bessere Lesbarkeit.';
      results.details.issues.push('Kontrast könnte verbessert werden');
    }
  } else {
    results.success = false;
    if (!results.details.h1Visible) {
      results.details.issues.push('Die Überschrift (h1) ist noch nicht sichtbar');
    }
    if (!results.details.pVisible) {
      results.details.issues.push('Der Paragraph (p) ist noch nicht sichtbar');
    }
    results.feedback = '❌ Der Text ist noch nicht vollständig sichtbar. Prüfe die color und background-color Eigenschaften!';
  }

  return results;
}

/**
 * Prüft ob zwei RGB(A)-Farben gleich sind
 */
function isSameColor(color1, color2) {
  const rgb1 = parseRGB(color1);
  const rgb2 = parseRGB(color2);

  return rgb1.r === rgb2.r && rgb1.g === rgb2.g && rgb1.b === rgb2.b;
}

/**
 * Parst RGB/RGBA String zu Objekt
 */
function parseRGB(colorString) {
  const match = colorString.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  if (match) {
    return {
      r: parseInt(match[1]),
      g: parseInt(match[2]),
      b: parseInt(match[3])
    };
  }
  return { r: 0, g: 0, b: 0 };
}

/**
 * Berechnet Kontrast-Ratio nach WCAG Standards
 * @returns {number} - Kontrast-Ratio (z.B. 4.5, 7.2, etc.)
 */
function calculateContrastRatio(color1, color2) {
  const lum1 = getRelativeLuminance(parseRGB(color1));
  const lum2 = getRelativeLuminance(parseRGB(color2));

  const lighter = Math.max(lum1, lum2);
  const darker = Math.min(lum1, lum2);

  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Berechnet relative Luminanz nach WCAG
 */
function getRelativeLuminance(rgb) {
  const rsRGB = rgb.r / 255;
  const gsRGB = rgb.g / 255;
  const bsRGB = rgb.b / 255;

  const r = rsRGB <= 0.03928 ? rsRGB / 12.92 : Math.pow((rsRGB + 0.055) / 1.055, 2.4);
  const g = gsRGB <= 0.03928 ? gsRGB / 12.92 : Math.pow((gsRGB + 0.055) / 1.055, 2.4);
  const b = bsRGB <= 0.03928 ? bsRGB / 12.92 : Math.pow((bsRGB + 0.055) / 1.055, 2.4);

  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
