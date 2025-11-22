# Deployment-Anleitung: So geht die App live! 🚀

Eine Schritt-für-Schritt-Anleitung, um die CSS Rettungsmission auf GitHub Pages zu deployen.

## Voraussetzungen ✅

- GitHub Account vorhanden
- Git installiert auf deinem Computer
- Node.js >= 18 installiert
- Repository auf GitHub erstellt

## Schritt-für-Schritt-Anleitung

### 1. Repository-Name anpassen

**Wichtig!** Passe in `/home/user/CSS-Rettungsmission/vite.config.js` den Repository-Namen an:

```javascript
// vite.config.js - Zeile 9-11
base: process.env.NODE_ENV === 'production'
  ? '/CSS-Rettungsmission/'  // ← HIER deinen Repository-Namen eintragen!
  : '/',
```

**Beispiel**: Wenn dein Repository `meine-css-app` heißt:
```javascript
base: process.env.NODE_ENV === 'production'
  ? '/meine-css-app/'
  : '/',
```

### 2. Alle Placeholder-URLs ersetzen

Ersetze `DEIN-USERNAME` in folgenden Dateien:

**README.md:**
- Live-Demo Link (Zeile ~24)
- Repository URL (Zeile ~300+)
- Issue Links (Zeile ~380+)

**public/index.html:**
- Open Graph URLs (Zeile ~17-19)
- Twitter Card URLs (Zeile ~23-25)
- Canonical URL (Zeile ~42)

**Schnell-Befehl (Linux/Mac):**
```bash
# Ersetze DEIN-USERNAME mit deinem GitHub Username
sed -i 's/DEIN-USERNAME/IhrGitHubUsername/g' README.md
sed -i 's/DEIN-USERNAME/IhrGitHubUsername/g' public/index.html
sed -i 's/DEIN-USERNAME/IhrGitHubUsername/g' QUICKSTART.md
```

**Windows PowerShell:**
```powershell
(Get-Content README.md) -replace 'DEIN-USERNAME', 'IhrGitHubUsername' | Set-Content README.md
(Get-Content public/index.html) -replace 'DEIN-USERNAME', 'IhrGitHubUsername' | Set-Content public/index.html
```

### 3. Lokalen Build testen

```bash
# Dependencies installieren
npm install

# Production Build erstellen
npm run build

# Build-Preview testen
npm run preview
```

Öffne `http://localhost:4173` und teste die App.

**Checklist:**
- [ ] App lädt ohne Fehler
- [ ] Alle Bilder/Icons werden angezeigt
- [ ] Navigation funktioniert
- [ ] Keine Console Errors

### 4. GitHub Pages aktivieren

1. Gehe zu deinem Repository auf GitHub
2. Klicke auf **Settings** (⚙️ oben rechts)
3. Scrolle in der linken Sidebar zu **Pages**
4. Unter **Build and deployment**:
   - **Source**: Wähle `GitHub Actions`
   - Klicke **Save**

### 5. Änderungen committen und pushen

```bash
# Alle Änderungen stagen
git add .

# Commit erstellen
git commit -m "chore: configure GitHub Pages deployment"

# Auf main Branch pushen
git push origin main
```

### 6. Deployment überwachen

1. Gehe zu deinem Repository auf GitHub
2. Klicke auf **Actions** Tab (oben)
3. Du siehst einen Workflow "Deploy to GitHub Pages"
4. Klicke drauf, um den Fortschritt zu sehen

**Status-Indikatoren:**
- 🟡 Gelb = Läuft gerade
- ✅ Grün = Erfolgreich!
- ❌ Rot = Fehler (siehe Logs)

**Dauer:** Ca. 2-3 Minuten

### 7. Live-App aufrufen

Nach erfolgreichem Deployment ist deine App erreichbar unter:

```
https://DEIN-USERNAME.github.io/CSS-Rettungsmission/
```

**Beispiel:**
- Username: `max-mustermann`
- Repository: `css-rettungsmission`
- URL: `https://max-mustermann.github.io/css-rettungsmission/`

### 8. Testen & Verifizieren

**Checklist:**
- [ ] URL ist erreichbar
- [ ] App lädt korrekt
- [ ] Alle Features funktionieren
- [ ] Keine 404-Fehler (DevTools → Network Tab)
- [ ] Responsive auf Mobile
- [ ] Lighthouse Score > 80 (DevTools → Lighthouse)

## Troubleshooting 🔧

### Problem: 404 - Seite nicht gefunden

**Lösung:**
1. Prüfe `vite.config.js` - ist der `base` Pfad korrekt?
2. Warte 5 Minuten - Deployment kann verzögert sein
3. Prüfe GitHub Actions - ist der Workflow erfolgreich?

### Problem: Assets laden nicht (weiße Seite)

**Lösung:**
```javascript
// vite.config.js - Zeile 9-11 prüfen
base: '/RICHTIGER-REPOSITORY-NAME/'  // Muss mit GitHub Repo übereinstimmen!
```

**Hard Refresh im Browser:**
- Windows/Linux: `Strg + Shift + R`
- Mac: `Cmd + Shift + R`

### Problem: Workflow schlägt fehl

**Lösung:**
1. GitHub Actions → Klicke auf fehlgeschlagenen Workflow
2. Expandiere fehlgeschlagenen Step
3. Lies Fehlermeldung
4. Häufige Fehler:
   - Linting-Fehler → `npm run lint` lokal ausführen
   - Build-Fehler → `npm run build` lokal testen
   - Dependency-Fehler → `package.json` prüfen

## Automatische Updates

Nach dem ersten Deployment wird bei jedem Push auf `main` automatisch deployed:

```bash
# Änderungen machen
git add .
git commit -m "feat: neue Mission hinzufügen"
git push origin main

# → Automatisches Deployment startet!
# → Nach 2-3 Minuten live
```

## Next Steps nach Deployment

- [ ] URL mit Team/Lehrkräften teilen
- [ ] Social Media Posts vorbereiten
- [ ] Feedback sammeln
- [ ] Screenshots für README erstellen
- [ ] Google Analytics einrichten (optional)
- [ ] Custom Domain einrichten (optional)

## Custom Domain (Optional)

Falls du eine eigene Domain hast (z.B. `css-rettung.de`):

1. GitHub Settings → Pages → Custom domain
2. Gib Domain ein: `css-rettung.de`
3. Bei deinem Domain-Provider:
   - CNAME Record: `www` → `DEIN-USERNAME.github.io`
   - A Records für Apex Domain:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`

Details: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site

## Support & Hilfe

Bei Problemen:

1. **Deployment.md lesen**: `/home/user/CSS-Rettungsmission/DEPLOYMENT.md`
2. **Issue erstellen**: GitHub Issues
3. **Community fragen**: GitHub Discussions

## Erfolg! 🎉

Wenn alles geklappt hat, ist deine CSS Rettungsmission jetzt live und für die ganze Welt zugänglich!

**Teile den Link:**
- Mit Lehrkräften
- In Schul-Netzwerken
- Auf Social Media
- In Developer-Communities

**Viel Erfolg mit deiner Live-App! 🚀**
