# 🚀 Quick Start - Level 1

## Start der App

```bash
# Dependencies installieren (falls noch nicht geschehen)
npm install

# Development Server starten
npm run dev
```

Die App öffnet sich auf **http://localhost:5173**

---

## Was du sehen wirst

### 1. **Intro-Screen** (LessonIntro)
- Lernziele sind anfangs transparent mit Shimmer-Effekt
- Klicke "Lernziele anzeigen" für Animation
- Lies die Haus-Analogie (HTML vs CSS)
- Klicke "Weiter zur Theorie"

### 2. **Theorie-Screen** (TheorySection)
- Hover über den Code für Highlighting
- Hover über die nummerierten Boxen für Erklärungen
- Klicke "CSS Syntax-Checkliste" für Details
- Sieh dir die Live-Beispiele an
- Klicke "Weiter zur Praxis"

### 3. **Editor-Screen** (Level1 - EditorView)
- **Links:** CSS-Code zum Bearbeiten
- **Rechts:** Live-Vorschau

**Das Problem:** Text ist weiß auf weißem Hintergrund = unsichtbar!

**Deine Aufgabe:** Ändere die Farben, damit der Text sichtbar wird.

**Beispiel-Lösung:**
```css
.welcome-section h1 {
  color: black;  /* War: white */
  background-color: white;
  font-size: 48px;
  margin-bottom: 20px;
}

.welcome-section p {
  color: black;  /* War: white */
  background-color: white;
  font-size: 20px;
}
```

**Features:**
- Klicke "Code prüfen" um zu validieren
- Klicke "Hint anfordern" wenn du Hilfe brauchst (4 Hints verfügbar)
- Klicke "Zurücksetzen" um von vorne zu beginnen

### 4. **Complete-Screen** (LevelComplete)
- Konfetti-Animation!
- Deine Statistiken (Zeit, Hints, Versuche)
- Performance-Badge (Perfekt/Sehr gut/Geschafft)
- Reflexionsfragen (optional)
- Beispiel-Lösungen ansehen
- "Zum nächsten Level" (Level 2 noch nicht implementiert)

---

## Testen der Validierung

### Test 1: Noch defekt (sollte FEHLER zeigen)
```css
color: white;
background-color: white;
```
❌ Erwartet: "Text ist noch nicht vollständig sichtbar"

### Test 2: Sichtbar aber schlechter Kontrast
```css
color: #ddd;
background-color: white;
```
⚠️ Erwartet: "Gut! Text ist sichtbar, aber Kontrast könnte besser sein"

### Test 3: Perfekt!
```css
color: black;
background-color: white;
```
✅ Erwartet: "Perfekt! WCAG AA konform!"

---

## File Structure

```
src/
├── components/
│   ├── lesson/
│   │   ├── LessonIntro.jsx       ← Intro mit Lernzielen
│   │   ├── LessonIntro.css
│   │   ├── TheorySection.jsx     ← Theorie mit CSS-Anatomie
│   │   └── TheorySection.css
│   └── level/
│       ├── Level1.jsx            ← Haupt-Container
│       ├── Level1.css
│       ├── LevelComplete.jsx     ← Erfolgs-Screen
│       └── LevelComplete.css
├── data/
│   ├── levels.js                 ← Level-Daten
│   └── validations.js            ← Validierungs-Logik
└── App.jsx                       ← Main App (aktualisiert)
```

---

## Nächste Schritte

1. ✅ Level 1 durchspielen und testen
2. ⏭️ Level 2, 3, 4... nach demselben Muster erstellen
3. 🎨 Design anpassen (Farben, Fonts, etc.)
4. 🚀 Deployment vorbereiten

---

## Hilfe & Dokumentation

- **LEVEL1_DOCUMENTATION.md** - Vollständige Dokumentation
- **VALIDATION_LOGIC.md** - Wie die Validierung funktioniert
- **Inline-Kommentare** - In jeder JSX-Datei

---

## Bekannte Limitationen

1. **Level 2+ nicht implementiert** - Nur Level 1 ist fertig
2. **Keine persistente Speicherung** - Progress geht bei Reload verloren
3. **Kein User-Management** - Keine Accounts
4. **Desktop-optimiert** - Mobile funktioniert, aber nicht perfekt

---

## Viel Spaß! 🎉

Wenn du Fragen hast, schau in die Dokumentations-Dateien!
