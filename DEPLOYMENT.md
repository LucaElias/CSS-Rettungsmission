# Deployment Anleitung - CSS Rettungsmission

Dieses Dokument beschreibt den Deployment-Prozess für die CSS Rettungsmission auf GitHub Pages.

## Inhaltsverzeichnis

- [Voraussetzungen](#voraussetzungen)
- [Erstes Deployment](#erstes-deployment)
- [Automatisches Deployment](#automatisches-deployment)
- [Pre-Deployment Checklist](#pre-deployment-checklist)
- [Post-Deployment Checklist](#post-deployment-checklist)
- [Troubleshooting](#troubleshooting)
- [Rollback-Strategie](#rollback-strategie)

---

## Voraussetzungen

Bevor du deployen kannst, stelle sicher, dass:

- [ ] GitHub Repository ist erstellt
- [ ] Du hast Push-Rechte für das Repository
- [ ] Node.js >= 18.x ist installiert
- [ ] npm >= 9.x ist installiert
- [ ] Alle Dependencies sind installiert (`npm install`)

## Erstes Deployment

### Schritt 1: Repository-Name konfigurieren

**Wichtig**: Passe die `base`-URL in `vite.config.js` an:

```javascript
// vite.config.js
base: process.env.NODE_ENV === 'production'
  ? '/DEIN-REPOSITORY-NAME/'  // ← Hier anpassen!
  : '/',
```

**Beispiel**: Wenn dein Repository `css-learning` heißt:
```javascript
base: process.env.NODE_ENV === 'production'
  ? '/css-learning/'
  : '/',
```

### Schritt 2: GitHub Pages aktivieren

1. Gehe zu deinem Repository auf GitHub
2. Klicke auf **Settings** (Einstellungen)
3. Scrolle zu **Pages** (in der linken Seitenleiste)
4. Unter **Source** wähle:
   - Source: `GitHub Actions`
5. Speichern

### Schritt 3: Ersten Build pushen

```bash
# Stelle sicher, dass alle Änderungen committed sind
git add .
git commit -m "chore: setup deployment configuration"

# Push auf main Branch
git push origin main
```

### Schritt 4: Workflow überwachen

1. Gehe zu **Actions** Tab in deinem GitHub Repository
2. Du solltest den Workflow "Deploy to GitHub Pages" laufen sehen
3. Warte, bis der Workflow erfolgreich abgeschlossen ist (grüner Haken ✓)

### Schritt 5: Live-URL aufrufen

Nach erfolgreichem Deployment ist die App verfügbar unter:

```
https://DEIN-USERNAME.github.io/DEIN-REPOSITORY-NAME/
```

---

## Automatisches Deployment

Nach dem ersten Setup wird automatisch deployed bei jedem Push auf `main`:

```bash
git add .
git commit -m "feat: add new mission"
git push origin main
```

Der GitHub Actions Workflow wird automatisch:
1. Dependencies installieren
2. Linter ausführen
3. Build erstellen
4. Auf GitHub Pages deployen

**Deployment-Dauer**: Ca. 2-3 Minuten

---

## Pre-Deployment Checklist

Bevor du auf `main` pushst, überprüfe:

### 🔧 Technische Checks

- [ ] **Lokaler Build funktioniert**
  ```bash
  npm run build
  npm run preview
  ```

- [ ] **Keine Linting-Fehler**
  ```bash
  npm run lint
  ```

- [ ] **Vite Base-Config korrekt**
  - `vite.config.js` hat den richtigen Repository-Namen
  - Test: `process.env.NODE_ENV=production npm run build`

- [ ] **Dependencies aktuell**
  ```bash
  npm outdated
  # Bei Bedarf: npm update
  ```

### 🎨 Content & UI Checks

- [ ] **Keine Console Errors**
  - Öffne Browser DevTools
  - Prüfe Console auf Fehler/Warnings
  - Teste alle Hauptfunktionen

- [ ] **Mobile Responsive**
  - Teste auf verschiedenen Bildschirmgrößen
  - Nutze DevTools Responsive Design Mode
  - Mindestens: Desktop, Tablet, Mobile

- [ ] **Accessibility (a11y)**
  - Lighthouse Audit durchführen (Score > 90)
  - Keyboard-Navigation funktioniert
  - Screen Reader freundlich
  - Farbkontraste WCAG 2.1 konform

- [ ] **Performance**
  - Lighthouse Performance Score > 80
  - Bilder optimiert
  - Code splitting implementiert
  - Bundle-Size akzeptabel

### 📝 Dokumentation

- [ ] **README.md aktuell**
  - Features-Liste vollständig
  - Screenshots vorhanden
  - Alle Links funktionieren

- [ ] **CHANGELOG aktualisiert** (falls vorhanden)

- [ ] **Meta-Tags korrekt**
  - Title, Description passend
  - Open Graph Tags gesetzt
  - URLs in index.html aktualisiert

### 🔐 Security & Best Practices

- [ ] **Keine Secrets im Code**
  - Keine API-Keys
  - Keine Passwörter
  - `.env` nicht committed

- [ ] **Dependencies sicher**
  ```bash
  npm audit
  # Bei Warnings: npm audit fix
  ```

---

## Post-Deployment Checklist

Nach erfolgreichem Deployment:

### ✅ Verification

- [ ] **GitHub Pages URL erreichbar**
  ```
  https://DEIN-USERNAME.github.io/DEIN-REPOSITORY-NAME/
  ```

- [ ] **Actions Workflow erfolgreich**
  - Grüner Haken bei letztem Workflow
  - Keine Fehler in Logs

- [ ] **App funktioniert live**
  - Startseite lädt korrekt
  - Alle Missionen funktionieren
  - Code-Editor funktioniert
  - Keine Console-Errors

- [ ] **Assets laden korrekt**
  - Bilder werden angezeigt
  - CSS wird geladen
  - JavaScript-Bundles laden
  - Keine 404-Errors in DevTools Network Tab

- [ ] **Responsive auf echten Geräten**
  - Test auf echtem Smartphone
  - Test auf echtem Tablet
  - Test auf Desktop

### 🧪 Testing

- [ ] **Smoke Tests**
  - Kann Mission starten
  - Kann Code editieren
  - Preview funktioniert
  - Kann Mission abschließen

- [ ] **Cross-Browser Tests**
  - Chrome/Edge (Chromium)
  - Firefox
  - Safari (falls verfügbar)

### 📊 Monitoring

- [ ] **Analytics Setup** (optional)
  - Google Analytics konfiguriert
  - Events tracken

- [ ] **Error Tracking** (optional)
  - Sentry oder ähnliches eingerichtet
  - Test-Error gesendet

### 📢 Communication

- [ ] **Team informiert**
  - Neues Feature-Release kommuniziert
  - Changelog geteilt

- [ ] **Dokumentation aktualisiert**
  - Wiki-Einträge angepasst
  - User-Guides aktualisiert

---

## Troubleshooting

### Problem: Workflow schlägt fehl

**Symptome**: Roter X bei GitHub Actions

**Lösungen**:
1. Prüfe Workflow-Logs in GitHub Actions
2. Häufige Fehler:
   - Linting-Fehler → `npm run lint` lokal fixen
   - Build-Fehler → `npm run build` lokal testen
   - Dependencies fehlen → `npm ci` im Workflow

### Problem: 404 Fehler auf GitHub Pages

**Symptome**: Seite nicht gefunden oder Assets laden nicht

**Lösungen**:
1. **Base-URL prüfen**:
   ```javascript
   // vite.config.js - muss mit Repository-Namen übereinstimmen
   base: '/CSS-Rettungsmission/'  // ← Korrekt?
   ```

2. **GitHub Pages Source prüfen**:
   - Settings → Pages → Source = "GitHub Actions"

3. **Warte 5 Minuten**:
   - GitHub Pages Deployment kann verzögert sein

### Problem: Assets laden nicht (CSS/JS 404)

**Symptome**: Weiße Seite, CSS fehlt, JS-Fehler

**Lösungen**:
1. **Base-Path in vite.config.js**:
   ```javascript
   base: '/RICHTIGER-REPO-NAME/'  // Mit Slashes!
   ```

2. **Hard Refresh**:
   - Strg + Shift + R (Windows/Linux)
   - Cmd + Shift + R (Mac)

3. **Build-Output prüfen**:
   ```bash
   npm run build
   ls -la dist/  # Assets vorhanden?
   ```

### Problem: Monaco Editor lädt nicht

**Symptome**: Code-Editor zeigt nicht an

**Lösungen**:
1. **Monaco Worker Files**:
   - Prüfe ob `dist/assets/` Worker-Files enthält
   - ggf. Vite-Config für Monaco anpassen

2. **CORS-Probleme**:
   - GitHub Pages sollte keine CORS-Probleme haben
   - Prüfe Browser Console

### Problem: Änderungen nicht sichtbar

**Symptome**: Alte Version wird angezeigt

**Lösungen**:
1. **Browser Cache leeren**:
   - Strg + F5 (Hard Reload)
   - DevTools → Disable Cache

2. **Workflow-Status prüfen**:
   - GitHub Actions → Letzter Run erfolgreich?

3. **Deployment-URL prüfen**:
   - Actions → Deploy to GitHub Pages → Step "Deploy" → URL

---

## Rollback-Strategie

### Schneller Rollback

Wenn das neue Deployment fehlerhaft ist:

**Option 1: Re-run vorheriger Workflow**
```bash
# Finde letzten funktionierenden Commit
git log --oneline

# Erstelle Branch von diesem Commit
git checkout -b hotfix/rollback abc1234

# Push als main (Vorsicht!)
git push origin hotfix/rollback:main --force
```

**Option 2: Revert Commit**
```bash
# Revert letzten Commit
git revert HEAD

# Push
git push origin main
```

### Kontrollierter Rollback

```bash
# 1. Identifiziere funktionierenden Commit
git log --oneline

# 2. Erstelle neuen Branch
git checkout -b hotfix/rollback-to-v1.0

# 3. Reset zu altem Commit
git reset --hard abc1234

# 4. Force Push zu neuem Branch
git push origin hotfix/rollback-to-v1.0 --force

# 5. PR erstellen oder Branch als main setzen
```

---

## Deployment-Metriken

Nach jedem Deployment tracke:

| Metrik | Zielwert | Aktuell |
|--------|----------|---------|
| Build-Zeit | < 2 min | ___ min |
| Deployment-Zeit | < 5 min | ___ min |
| Lighthouse Performance | > 80 | ___ |
| Lighthouse Accessibility | > 90 | ___ |
| Bundle Size | < 500 KB | ___ KB |
| Time to Interactive | < 3s | ___ s |

---

## Nützliche Links

- **GitHub Pages Docs**: https://docs.github.com/en/pages
- **Vite Deployment Docs**: https://vitejs.dev/guide/static-deploy.html
- **GitHub Actions Docs**: https://docs.github.com/en/actions

---

## Support

Bei Deployment-Problemen:

1. Prüfe [Troubleshooting](#troubleshooting) Section
2. Erstelle Issue auf GitHub
3. Kontaktiere das Team

---

**Letzte Aktualisierung**: 2024-11-22  
**Version**: 1.0.0
