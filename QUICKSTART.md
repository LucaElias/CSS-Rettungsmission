# Quick Start - CSS Rettungsmission

Schnellstart-Anleitung für Entwickler und Lehrkräfte.

## Für Lehrkräfte (keine Installation nötig!)

### Option 1: Live-Demo nutzen

**Einfach Link öffnen:**
```
https://DEIN-USERNAME.github.io/CSS-Rettungsmission
```

Keine Installation, keine Konfiguration - direkt loslegen!

### Option 2: Im Unterricht einsetzen

1. **Link an Schüler:innen teilen**
2. **Eigenes Tempo ermöglichen** - jede:r arbeitet individuell
3. **Bei Bedarf unterstützen** - Tooltips und Hilfen sind integriert
4. **Fortschritt beobachten** - Schüler:innen können Erfolge zeigen

### Unterrichtsmaterial

- Arbeitsblätter (coming soon)
- Lehrerhandreichung (coming soon)
- Musterlösungen (coming soon)

---

## Für Entwickler

### 1-Minuten-Setup

```bash
# Klonen
git clone https://github.com/DEIN-USERNAME/CSS-Rettungsmission.git
cd CSS-Rettungsmission

# Installieren & Starten
npm install
npm run dev
```

**Fertig!** Browser öffnet sich automatisch auf `http://localhost:3000`

### Schnell-Kommandos

```bash
# Entwicklung
npm run dev          # Dev Server starten

# Build
npm run build        # Production Build
npm run preview      # Build Preview

# Code Quality
npm run lint         # Linter ausführen
```

### Erste Schritte

1. **Erkunde die Struktur**
   ```
   src/
   ├── components/   # React Komponenten
   ├── data/        # Mission-Definitionen
   └── App.jsx      # Haupt-App
   ```

2. **Erste Änderung**
   - Öffne `src/data/missions.js`
   - Ändere einen Mission-Text
   - Hot Reload zeigt Änderung sofort!

3. **Eigene Mission erstellen**
   - Kopiere eine bestehende Mission
   - Passe HTML/CSS/Anforderungen an
   - Teste im Browser

### Development Workflow

```bash
# 1. Feature Branch erstellen
git checkout -b feature/neue-mission

# 2. Entwickeln & Testen
npm run dev

# 3. Linter prüfen
npm run lint

# 4. Build testen
npm run build
npm run preview

# 5. Committen
git add .
git commit -m "feat: add new CSS Grid mission"

# 6. Push & PR
git push origin feature/neue-mission
```

### Deployment

**Automatisch bei jedem Push auf `main`:**

```bash
git push origin main
```

Nach 2-3 Minuten live unter:  
`https://DEIN-USERNAME.github.io/CSS-Rettungsmission`

Details: Siehe [DEPLOYMENT.md](DEPLOYMENT.md)

---

## Hilfe & Support

- **Bugs melden**: [GitHub Issues](https://github.com/DEIN-USERNAME/CSS-Rettungsmission/issues)
- **Fragen stellen**: [GitHub Discussions](https://github.com/DEIN-USERNAME/CSS-Rettungsmission/discussions)
- **Zum Projekt beitragen**: Siehe [CONTRIBUTING.md](CONTRIBUTING.md)

---

## Nächste Schritte

### Für Lehrkräfte
- [ ] App im Unterricht testen
- [ ] Feedback geben
- [ ] Eigene Mission-Ideen einreichen

### Für Entwickler
- [ ] [README.md](README.md) lesen
- [ ] [CONTRIBUTING.md](CONTRIBUTING.md) durchgehen
- [ ] Issue aussuchen und bearbeiten
- [ ] Ersten PR erstellen

---

**Viel Erfolg! 🚀**
