# M&I Abenteuer · Inform@21 & LP21 (5. Klasse · Schulhaus Plänke Biel)

Interaktive 3D-Lernplattform für das Fach Medien & Informatik im Kanton Bern (5. Klasse, Halbklassen HK A & HK B).

## Enthaltene Bereiche
- **Direktstart in die Vollbild-3D-Spielwelt (Roblox-Stil):**
  - 3 begehbare Hub-Häuser («Avatar anpassen», «Shop & Stats», «Menü») + 3D-Nathin-Lemur
  - 7 thematische Modul-Inseln (`M0`–`M6`) mit echten Jump-&-Run-Obbys (Trampoline, bewegliche Plattformen, Münzen, frustfreier Wasser-Respawn) und roten Laser-Barrieren bei gesperrten Modulen
  - Third-Person-Steuerung (WASD/Pfeile, Leertaste, Maus-Kamera, Touch-Joystick + Sprung-Knopf für iPads), solide Kollisionen, Mini-Map-Radar und stummschaltbare Web-Audio-Sounds
- **Alle 7 Module & 25 Etappen (1:1 aus Inform@21-Dossier):**
  - `M0` Windows-Führerschein · `M1` Sich zu helfen wissen · `M2` Bilder & Lernfilm (Clipchamp) · `M3` Ich im Netz · `M4` Programmieren (6 Roboter-Levels + 6-Schritte-Scratch-Akademie) · `M5` Big Data & Jahresprodukt · `M6` KI verstehen & prüfen
  - Alle «💡 Zuerst verstehen»-Boxen, «🧠 Merksatz zum Mitnehmen», 9 interaktive Screenshots / Office-Musterbeispiele, Warte-Aufträge und Vorlese-Funktion
- **Strikte 3-Sterne-Arena (⭐ Basis · ⭐⭐ Profi · ⭐⭐⭐ Meister):**
  - Einmal gewählte Antworten sind sofort dauerhaft gesperrt (auch nach erneutem Login) und nur durch die Lehrperson im Cockpit für eine Nachprüfung zurücksetzbar
- **Lehrpersonen-Cockpit (PIN `5526`):**
  - Live-Klassenübersicht, Modul-Freischaltung pro Halbklasse (`HK A` / `HK B`), Prüfungs-Protokoll & Nachprüfungs-Reset, CH-Notenrechner (1–6), LP-Baukasten, Musterlösungen, CSV-Export und Klassenlisten-Editor für 21 Kinder

---

## 1. Kostenlose Cloud-Speicherung einrichten (Google Sheets + Drive, 3 Minuten)

1. Erstelle in deinem Google Drive ein neues **Google Sheet** (z. B. `MI_Plattform_5Kl_Plaenke`).
2. Öffne **Erweiterungen → Apps Script**.
3. Lösche den vorhandenen Platzhalter-Code und füge den gesamten Inhalt von `google-apps-script/Code.gs` ein. Speichern (`Ctrl + S`).
4. Klicke oben rechts auf **Bereitstellen → Neue Bereitstellung**:
   - Typ: **Web-App**
   - Ausführen als: **Ich**
   - Zugriff: **Jeder**
5. Kopiere die angezeigte **Web-App-URL** (`https://script.google.com/macros/s/.../exec`).

> **Vorteil:** Alle Spielstände, gesperrten Antworten und Datei-Abgaben (`.docx`, `.pptx`, `.xlsx`, `.sb3`, `.mp4`, Bilder) bleiben kostenlos in deinem eigenen Google Drive (`MI_Abgaben_5Kl`). Durch `LockService` und atomares Einzel-Kind-Speichern überschreiben sich 21 gleichzeitige Schul-Laptops nicht gegenseitig.

---

## 2. Kostenlos online schalten (Vercel oder Netlify)

### Option A: Vercel (empfohlen)
1. Projekt auf GitHub hochladen oder direkt mit Vercel CLI deployen.
2. Bei Vercel unter **Project Settings → Environment Variables** anlegen:
   - `VITE_CLOUD_ENDPOINT` = deine Apps-Script-Web-App-URL
3. Build-Einstellungen (automatisch erkannt über `vercel.json`):
   - Build Command: `npm run build`
   - Output Directory: `dist`

### Option B: Netlify
1. Projekt mit Netlify verbinden (`netlify.toml` ist bereits konfiguriert).
2. Bei Netlify unter **Site configuration → Environment variables** `VITE_CLOUD_ENDPOINT` hinterlegen.
3. Link mit der Klasse teilen — alle Laptops & iPads sind sofort automatisch mit deiner Cloud verbunden!

---

## Lokale Entwicklung

```bash
npm install
npm run dev
```

---

## Website später erweitern &amp; Spielstände behalten

Alle Schüler-Spielstände liegen getrennt im Google Sheet `MI_Plattform_5Kl_Plaenke` und bleiben bei jedem Update zu 100 % erhalten:

- **Schnelle Anpassungen im LP-Cockpit (PIN `5526` → LP-Baukasten):** Texte, Lernziele und Nathin-Tipps ändern, eigene Etappen hinzufügen oder geänderte Etappen mit **«🔄 Als aktualisiert markieren»** (`contentVersion` erhöhen + optionaler Hinweis `updateNote`) für alle Kinder hervorheben.
- **Grössere Code-Erweiterungen mit Antigravity:** Bei neuen Modulen, Widgets oder Inhalten einfach `contentVersion` auf der jeweiligen Etappe in `src/data/modules.ts` hochzählen und optional `updateNote` setzen.
- Bestehende Antworten, hochgeladene Dateien, XP, Münzen, Sterne und freigeschaltete Inseln bleiben erhalten – Schülerinnen und Schüler, die schon weiter sind, sehen neue oder aktualisierte Etappen automatisch mit **«✨ NEU»** bzw. **«🔄 UPDATE»** im 3D-HUD, auf den Inselschildern, im Schnell-Menü und im Modul selbst.
