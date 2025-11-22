import { validateLevel1 } from './validations.js';

/**
 * Level 1: Der unsichtbare Text
 *
 * Das erste Level führt die Grundlagen von CSS ein:
 * - CSS Syntax (Selektor, Eigenschaft, Wert)
 * - color und background-color
 * - Problemlösung: Text ist weiß auf weißem Hintergrund
 */
export const level1Data = {
  id: 1,
  title: 'Der unsichtbare Text',
  difficulty: 'Einfach',
  estimatedTime: '10-15 Minuten',

  // HTML (nicht editierbar)
  html: `<div class="welcome-section">
  <h1>Willkommen zur CSS-Lerneinheit!</h1>
  <p>Wenn du diesen Text lesen kannst, hast du das Problem erfolgreich gelöst!</p>
</div>`,

  // Der defekte CSS-Code mit dem der Nutzer startet
  defectiveCSS: `body {
  margin: 0;
  padding: 40px;
  font-family: Arial, sans-serif;
}

.welcome-section {
  padding: 60px 40px;
  text-align: center;
}

/* HIER IST DAS PROBLEM */
.welcome-section h1 {
  color: white;
  background-color: white;
  font-size: 48px;
  margin-bottom: 20px;
}

.welcome-section p {
  color: white;
  background-color: white;
  font-size: 20px;
}`,

  // Lernziele für die Intro
  learningGoals: [
    'Was ist CSS und wie unterscheidet es sich von HTML?',
    'Die Anatomie einer CSS-Regel: Selektor, Eigenschaft, Wert',
    'Wie man Textfarbe mit "color" ändert',
    'Wie man Hintergrundfarbe mit "background-color" ändert'
  ],

  // Hook-Text für die Intro
  hook: {
    title: 'HTML vs CSS - Der Unterschied',
    content: `Stell dir vor, du baust ein Haus:

• **HTML** ist das Gerüst - es definiert die Struktur: Wände, Türen, Fenster
• **CSS** ist die Inneneinrichtung - es macht das Haus schön: Farben, Möbel, Dekoration

Ohne HTML gibt es nichts zu stylen.
Ohne CSS sieht alles langweilig und gleich aus.

In diesem Level lernst du, wie CSS funktioniert - und warum gerade alles unsichtbar ist! 👀`
  },

  // Theorie-Inhalte
  theory: {
    title: 'Wie CSS funktioniert',
    sections: [
      {
        subtitle: 'Die Anatomie einer CSS-Regel',
        content: 'Eine CSS-Regel besteht aus drei Teilen:',
        diagram: {
          code: `.welcome-section h1 {
  color: blue;
  background-color: yellow;
}`,
          annotations: [
            { number: 1, label: 'Selektor', description: 'Welches Element wird gestylt?', target: '.welcome-section h1' },
            { number: 2, label: 'Eigenschaft', description: 'Was wird verändert?', target: 'color' },
            { number: 3, label: 'Wert', description: 'Wie soll es aussehen?', target: 'blue' }
          ]
        }
      },
      {
        subtitle: 'Die wichtigsten Eigenschaften für dieses Level',
        content: `**color** - Bestimmt die Textfarbe
• Beispiel: \`color: black;\` macht den Text schwarz
• Beispiel: \`color: #333333;\` macht den Text dunkelgrau

**background-color** - Bestimmt die Hintergrundfarbe
• Beispiel: \`background-color: white;\` macht den Hintergrund weiß
• Beispiel: \`background-color: #f0f0f0;\` macht den Hintergrund hellgrau`
      }
    ],
    syntaxChecklist: [
      'Selektor schreiben (z.B. ".welcome-section h1")',
      'Geschweifte Klammern öffnen und schließen { }',
      'Eigenschaft schreiben (z.B. "color")',
      'Doppelpunkt nach der Eigenschaft setzen :',
      'Wert schreiben (z.B. "black")',
      'Semikolon am Ende setzen ;'
    ]
  },

  // Hints die dem Nutzer nacheinander angeboten werden
  hints: [
    {
      level: 1,
      text: '💡 Tipp 1: Schau dir die Zeilen mit "color" und "background-color" genau an. Was passiert, wenn beides "white" ist?'
    },
    {
      level: 2,
      text: '💡 Tipp 2: Versuche für ".welcome-section h1" die color auf "black" zu ändern. Was passiert?'
    },
    {
      level: 3,
      text: '💡 Tipp 3: Du musst sowohl bei h1 als auch bei p die Farben ändern. Probiere verschiedene Farben aus: black, blue, red, green...'
    },
    {
      level: 4,
      text: '🎯 Lösung: Ändere "color: white;" zu einer dunklen Farbe (z.B. "black" oder "#333333") für besseren Kontrast!'
    }
  ],

  // Beispiellösungen (mehrere Möglichkeiten)
  solutionExamples: [
    {
      title: 'Lösung 1: Klassisch Schwarz auf Weiß',
      css: `body {
  margin: 0;
  padding: 40px;
  font-family: Arial, sans-serif;
}

.welcome-section {
  padding: 60px 40px;
  text-align: center;
}

.welcome-section h1 {
  color: black;
  background-color: white;
  font-size: 48px;
  margin-bottom: 20px;
}

.welcome-section p {
  color: black;
  background-color: white;
  font-size: 20px;
}`,
      explanation: 'Der Klassiker! Schwarzer Text auf weißem Hintergrund ist am einfachsten zu lesen.'
    },
    {
      title: 'Lösung 2: Modern mit Grautönen',
      css: `body {
  margin: 0;
  padding: 40px;
  font-family: Arial, sans-serif;
}

.welcome-section {
  padding: 60px 40px;
  text-align: center;
  background-color: #f5f5f5;
}

.welcome-section h1 {
  color: #222222;
  background-color: transparent;
  font-size: 48px;
  margin-bottom: 20px;
}

.welcome-section p {
  color: #444444;
  background-color: transparent;
  font-size: 20px;
}`,
      explanation: 'Dunkelgraue Schrift auf hellgrauem Hintergrund - modern und angenehm für die Augen.'
    }
  ],

  // Reflexionsfragen nach Abschluss
  reflectionQuestions: [
    'Was ist der Unterschied zwischen "color" und "background-color"?',
    'Warum ist guter Kontrast wichtig?',
    'Was passiert, wenn man "transparent" als Wert verwendet?'
  ],

  // Validierungs-Funktion
  validate: validateLevel1,

  // Erfolgs-Metriken
  successMetrics: {
    perfectTime: 5, // Minuten für "Blitzschnell!"
    goodTime: 10,   // Minuten für "Gut gemacht!"
    maxHintsForPerfect: 1 // Max. Hints für perfekten Score
  }
};

// Export aller Levels als Array (später kommen mehr hinzu)
export const allLevels = [
  level1Data
];

// Helper: Finde Level by ID
export function getLevelById(id) {
  return allLevels.find(level => level.id === id);
}
