import type { ModuleDef } from '../types/curriculum';

export const DEFAULT_MODULES: ModuleDef[] = [
  {
    "id": "m0",
    "number": 0,
    "title": "Windows-Führerschein",
    "duration": "ca. 2–3 Lektionen",
    "lp21": "Anwendungskompetenzen (Geräte & Daten)",
    "icon": "monitor",
    "banner": "./assets/images/windows.jpg",
    "nathinIntro": "Hoi! Ich bin Nathin. Zuerst machen wir zusammen den Windows-Führerschein – damit du jede Datei, jeden Ordner und Word sofort im Griff hast!",
    "checkpointTitle": "LP-Check 0: Windows-Führerschein bestanden",
    "checkpointHint": "Zeige Herrn Elsässer deine Ordnerstruktur auf dem Windows-PC (oder deinen hochgeladenen Screenshot) und deine Word-Testdatei.",
    "stages": [
      {
        "id": "s0_1",
        "code": "0.1",
        "title": "Wo finde ich was im Windows-Explorer?",
        "isProduct": false,
        "nathinTip": "Schau dir unten zuerst den echten Windows-Explorer-Screenshot an und klicke auf die roten Zahlen 1 bis 4! Danach öffnest du ihn gleich selbst auf deinem PC.",
        "goal": "Ich erkenne alle wichtigen Bereiche im Windows-Explorer (Downloads, Dokumente, Bilder, Papierkorb) und finde meine Dateien alleine.",
        "learnHtml": "<div class=\"grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-slate-700\"><div class=\"p-2.5 rounded-xl bg-white border border-indigo-100\"><strong>🗂️ Ordner = Mäppchen:</strong> Genau wie deine Schul-Mäppchen im Pult helfen Ordner am PC, damit nichts verloren geht.</div><div class=\"p-2.5 rounded-xl bg-white border border-indigo-100\"><strong>📥 Downloads = Briefkasten:</strong> Alles aus dem Internet landet zuerst hier – danach verschiebst du es in deinen Ordner!</div><div class=\"p-2.5 rounded-xl bg-white border border-indigo-100\"><strong>🗑️ Papierkorb = Rettung:</strong> Aus Versehen gelöscht? Im Papierkorb kannst du Dateien wieder zurückholen.</div></div>",
        "screenshotType": "windows",
        "tryOuts": [
          "Drücke jetzt auf deiner Tastatur gleichzeitig Win + E (oder klicke unten auf das gelbe Ordner-Symbol).",
          "Klicke links im Explorer auf «Downloads» und schau kurz, welche Dateien dort liegen.",
          "Klicke links auf «Dokumente» – hier erstellst du in Etappe 0.3 deinen eigenen M&I-Ordner!"
        ],
        "basisTip": "Die Windows-Taste findest du ganz links unten auf der Tastatur (das kleine Fenster-Symbol mit 4 Quadraten).",
        "eaTask": "Klicke im Windows-Explorer links auf «Dieser PC» und schau nach, wie viel freier Speicherplatz (GB) auf Laufwerk C: noch frei ist. Notiere den Wert.",
        "type": "win_explorer"
      },
      {
        "id": "s0_2",
        "code": "0.2",
        "title": "Word öffnen, Tastatur-Tricks & richtig speichern",
        "isProduct": false,
        "nathinTip": "Jetzt probierst du Microsoft Word gleich selbst aus! Öffne Word, tippe einen kurzen Satz und teste Ctrl+C, Ctrl+V, Ctrl+Z und Ctrl+S live am PC.",
        "goal": "Ich kann Microsoft Word öffnen, die 4 wichtigsten Tastaturkürzel live anwenden und ein Dokument mit sauberem Dateinamen speichern.",
        "learnHtml": "<div class=\"grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-slate-700\"><div class=\"p-2.5 rounded-xl bg-white border border-indigo-100\"><strong>💾 Ctrl + S = Speichern:</strong> Drücke diese Tasten alle 5 Minuten – so geht dein Text nie verloren!</div><div class=\"p-2.5 rounded-xl bg-white border border-indigo-100\"><strong>↩️ Ctrl + Z = Zeitmaschine:</strong> Etwas aus Versehen gelöscht? Ein Klick auf Ctrl + Z holt es sofort zurück!</div><div class=\"p-2.5 rounded-xl bg-white border border-indigo-100\"><strong>🏷️ Schlauer Dateiname:</strong> Immer <code>Thema_Vorname</code> (ohne Sonderzeichen wie <code>? / *</code>).</div></div>",
        "screenshotType": "word",
        "tryOuts": [
          "Drücke die Windows-Taste, tippe «Word» ein, drücke Enter und klicke auf «Leeres Dokument».",
          "Tippe diesen Satz in Word ein: «Ich bin bereit für M&I in der 5. Klasse!»",
          "Markiere den Satz mit der Maus, drücke Ctrl + C (Kopieren), klicke dahinter und drücke 2× Ctrl + V (Einfügen).",
          "Drücke 1× Ctrl + Z (Rückgängig) – super, der letzte Satz verschwindet wieder!",
          "Drücke Ctrl + S (Speichern) und speichere dein Dokument unter «Dokumente» mit dem Namen «2026-12_Vorname_Test»."
        ],
        "basisTip": "Halte beim Tastaturkürzel immer zuerst Ctrl (links unten) gedrückt und tippe erst dann kurz auf S, C, V oder Z.",
        "eaTask": "Mache in deinem Word-Dokument die Überschrift fett (Ctrl + B) und grösser (Schriftgrösse 18) und speichere nochmals mit Ctrl + S.",
        "type": "win_shortcuts"
      },
      {
        "id": "s0_3",
        "code": "0.3",
        "title": "🏆 Modul-Produkt: Meine M&I-Ordnerstruktur",
        "isProduct": true,
        "nathinTip": "Jetzt legst du deinen echten M&I-Ordner auf dem Windows-PC an! Schau dir oben im Explorer-Screenshot nochmals Punkt ① an, mach danach einen Screenshot und lade ihn hoch.",
        "goal": "Ich richte auf dem Windows-PC meinen M&I-Ordner mit 3 Unterordnern ein, mache einen Screenshot (Win + Shift + S) und lade ihn hier ab.",
        "learnHtml": "<p class=\"text-xs text-slate-700\"><strong>🏗️ Dein digitales Pult für das ganze Jahr:</strong> Wenn du heute deine 3 Unterordner sauber anlegst, findest du in Modul 1 (Steckbrief), Modul 2 (Lernfilm) und Modul 4 (Scratch-Spiel) jede Datei in 3 Sekunden wieder!</p>",
        "screenshotType": "windows",
        "tryOuts": [
          "Öffne den Windows-Explorer (Win + E) und klicke links auf «Dokumente».",
          "Klicke oben auf «⊕ Neu» → «Ordner», tippe «MI_5Klasse» ein und drücke Enter.",
          "Mache einen Doppelklick auf «MI_5Klasse» und erstelle darin die 3 Unterordner: 01_Bilder_und_Fotos, 02_Texte_und_Steckbriefe, 03_Lernfilm_und_Projekte.",
          "Drücke Win + Shift + S, ziehe ein Rechteck über deine 3 Ordner, speichere das Bild und lade es unten hoch!"
        ],
        "basisTip": "Wenn du dich beim Ordnernamen vertippst: Rechtsklick auf den Ordner → «Umbenennen» (oder Taste F2 drücken).",
        "eaTask": "Verschiebe deine Word-Datei aus Etappe 0.2 per Drag-and-Drop in den neuen Unterordner «02_Texte_und_Steckbriefe».",
        "type": "win_product"
      }
    ]
  },
  {
    "id": "m1",
    "number": 1,
    "title": "Sich zu helfen wissen",
    "duration": "ca. 4 Lektionen",
    "lp21": "MI.1.2 / MI.1.3",
    "icon": "search",
    "banner": "./assets/images/windows.jpg",
    "nathinIntro": "Willkommen im Recherche-Labor! Hier wirst du zum Fakten-Detektiv, lernst die Google-Bilder-Falle kennen und gestaltest deinen eigenen Tier-Steckbrief.",
    "checkpointTitle": "LP-Check 1: Recherche, Bildrechte & fertiger Steckbrief",
    "checkpointHint": "Zeige Herrn Elsässer dein Such-Wissen, deinen Quellenangaben-Baukasten und deinen fertigen Tier-Steckbrief.",
    "stages": [
      {
        "id": "s1_1",
        "code": "1.1",
        "title": "So suchen Suchmaschinen & Werbung entlarven",
        "isProduct": false,
        "nathinTip": "Probiere es gleich live aus: Öffne Helles Köpfchen in einem neuen Tab und vergleiche die Treffer mit Google!",
        "goal": "Ich verstehe, wie Suchmaschinen Treffer sortieren, erkenne Werbung («Gesponsert») und nutze gezielte Stichwörter.",
        "learnHtml": "<div class=\"grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-slate-700\"><div class=\"p-2.5 rounded-xl bg-white border border-indigo-100\"><strong>🤖 Wie sucht Google?</strong> Eine Suchmaschine liest blitzschnell Milliarden Seiten nach deinen <strong>Stichwörtern</strong> (keine ganzen Sätze nötig!).</div><div class=\"p-2.5 rounded-xl bg-white border border-indigo-100\"><strong>💰 Achtung «Gesponsert»:</strong> Die obersten Treffer sind oft bezahlte Werbung – nicht die besten Infos!</div><div class=\"p-2.5 rounded-xl bg-white border border-indigo-100\"><strong>🦉 Kinder-Suchmaschinen:</strong> Auf <strong>Klexikon</strong>, <strong>fragFINN</strong> und <strong>Blinde Kuh</strong> sind Texte verständlich und geprüft.</div></div>",
        "tryOuts": [
          "Öffne <a href=\"https://www.helles-koepfchen.de/\" target=\"_blank\" rel=\"noopener\" class=\"underline font-bold text-indigo-700\">Helles Köpfchen ↗</a> in einem neuen Tab und suche nach deinem Lieblingstier (nur 2 Stichwörter!).",
          "Suche genau dieselben 2 Stichwörter bei Google und schau, ob ganz oben «Gesponsert» steht."
        ],
        "basisTip": "Lies bei jedem Treffer zuerst den Titel und die 2 grauen Zeilen darunter, bevor du klickst.",
        "eaTask": "Notiere 2 Unterschiede zwischen den Suchergebnissen bei Helles Köpfchen und Google.",
        "type": "search_quiz"
      },
      {
        "id": "s1_2",
        "code": "1.2",
        "title": "Fake oder Fakt? Die 5-Punkte-Quellenprüfung",
        "isProduct": false,
        "nathinTip": "Mit den 5 Prüffragen (Wer? Wie? Warum? Werbung? Eindruck?) entlarvst du Fake-Seiten sofort. Teste dein Detektiv-Auge unten!",
        "goal": "Ich kann Webseiten mit den 5 Prüffragen beurteilen und Clickbait oder erfundene Meldungen erkennen.",
        "learnHtml": "\n              <div class=\"grid grid-cols-1 sm:grid-cols-5 gap-2 text-xs\">\n                <div class=\"p-2.5 rounded-xl bg-white border border-indigo-100\"><strong>1. Wer?</strong><br/>Wer hat es geschrieben?</div>\n                <div class=\"p-2.5 rounded-xl bg-white border border-indigo-100\"><strong>2. Wie?</strong><br/>Sachlich oder «!!!»?</div>\n                <div class=\"p-2.5 rounded-xl bg-white border border-indigo-100\"><strong>3. Warum?</strong><br/>Informieren oder verkaufen?</div>\n                <div class=\"p-2.5 rounded-xl bg-white border border-indigo-100\"><strong>4. Werbung?</strong><br/>Überall Anzeigen?</div>\n                <div class=\"p-2.5 rounded-xl bg-white border border-indigo-100\"><strong>5. Eindruck?</strong><br/>Stimmt es auf 2. Seite?</div>\n              </div>\n            ",
        "basisTip": "Übertriebene Titel wie «UNGLAUBLICH!!» sind fast immer Clickbait oder Werbung.",
        "eaTask": "Schreibe 2 eigene Tipps auf, wie man Fake News in der 5. Klasse schnell erkennt.",
        "type": "fake_check"
      },
      {
        "id": "s1_3",
        "code": "1.3",
        "title": "Bildrechte, Pixabay & Quellen richtig angeben",
        "isProduct": false,
        "nathinTip": "Bei Google Bilder darf man NICHT einfach Fotos kopieren! Schau dir unten den Pixabay-Screenshot an und lade dein erstes legales Tierfoto gleich selbst herunter.",
        "goal": "Ich weiss, welche Bilder ich verwenden darf, lade ein freies Bild auf Pixabay ohne Login herunter und schreibe die Bildquelle korrekt auf.",
        "learnHtml": "<div class=\"grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-slate-700\"><div class=\"p-2.5 rounded-xl bg-white border border-indigo-100\"><strong>🚲 Urheberrecht = Eigentum:</strong> Ein fremdes Foto im Internet gehört dem Fotografen – genau wie ein fremdes Velo auf dem Pausenplatz!</div><div class=\"p-2.5 rounded-xl bg-white border border-indigo-100\"><strong>✅ Freie Lizenzen (CC / Pixabay):</strong> Hier erlauben Fotografen ausdrücklich, dass du das Bild gratis nutzen darfst.</div><div class=\"p-2.5 rounded-xl bg-white border border-indigo-100\"><strong>📝 Faire Bildquelle:</strong> Schreibe immer 3 Dinge dazu: <strong>Wer? / Woher? / Welche Lizenz?</strong></div></div>",
        "screenshotType": "pixabay",
        "tryOuts": [
          "Öffne <a href=\"https://pixabay.com/de/\" target=\"_blank\" rel=\"noopener\" class=\"underline font-bold text-indigo-700\">pixabay.com ↗</a> in einem neuen Tab und suche nach deinem Lieblingstier.",
          "Überspringe die oberste Reihe («Gesponserte Bilder») und klicke weiter unten auf ein kostenloses Foto.",
          "Schreibe dir oben links den Namen des Fotografen auf, klicke auf «Download» → wähle die mittlere Grösse (1280×...) → «Download» (kein Login nötig!).",
          "Prüfe im Windows-Explorer (Win + E) unter «Downloads», ob dein Tierfoto dort angekommen ist!"
        ],
        "basisTip": "Wenn Pixabay nach einem Login fragt, hast du die grösste Datei gewählt. Nimm einfach 1280×..., dann klappt es sofort ohne Login!",
        "eaTask": "Erkläre in 2 Sätzen, warum es unfair wäre, wenn jemand deine eigene Zeichnung ohne Erlaubnis im Internet benutzt.",
        "type": "copyright_lab"
      },
      {
        "id": "s1_4",
        "code": "1.4",
        "title": "🏆 Modul-Produkt: Tier-Steckbrief in Microsoft Word",
        "isProduct": true,
        "nathinTip": "Diesen Steckbrief gestaltest du richtig echt in Microsoft Word! Schau dir unten mein fertiges Word-Muster («Der Rotfuchs») genau an, baue es Schritt für Schritt nach und lade deine Word-Datei hier hoch!",
        "goal": "Ich gestalte in Microsoft Word einen übersichtlichen Tier-Steckbrief mit Titel, Aufzählung, Pixabay-Bild (Layout «Quadrat») und korrekter Bildquelle und lade die .docx-Datei hoch.",
        "learnHtml": "<p class=\"text-xs text-slate-700\"><strong>📰 Dein echtes Word-Produkt:</strong> Ein guter Steckbrief ist kein langer Aufsatz, sondern übersichtlich wie ein Tier-Lexikon: grosser Titel, klares CC-Foto mit Quelle, kurze Stichpunkte in einer Tabelle und 2–3 spannende Fakten in deinen eigenen Worten!</p>",
        "screenshotType": "word_steckbrief",
        "tryOuts": [
          "Öffne Microsoft Word (Windows-Taste → «Word» → Leeres Dokument) und speichere sofort mit Ctrl + S im Ordner «Dokumente → MI_5Klasse → 02_Texte_und_Steckbriefe» als «Steckbrief_Vorname_Tier».",
          "Tippe deinen Titel ein (z. B. «Steckbrief: Die Schneeeule»), markiere ihn und stelle oben bei «Start» Schriftgrösse 20–22 und Fett (F) ein.",
          "Schreibe mit der Aufzählung (•) mindestens 3 Punkte auf: Lebensraum, Nahrung und 1 spannenden Fakt (geprüft auf Helles Köpfchen oder Klexikon!).",
          "Klicke oben auf «Einfügen» → «Bilder» → «Dieses Gerät» → «Downloads» und füge dein Pixabay-Foto ein.",
          "Klicke auf das kleine Layout-Symbol rechts neben dem Bild → wähle «Quadrat» und ziehe das Bild an einer Ecke passend klein.",
          "Schreibe direkt unter das Bild deine Bildquelle in Grösse 9 Kursiv (z. B. «Bild: Hans / Pixabay, CC0»), drücke Ctrl + S und lade deine fertige Word-Datei unten hoch!"
        ],
        "basisTip": "Wenn das Bild beim Verschieben deinen Text durcheinanderbringt: Klicke das Bild an → kleines Bogen-Symbol rechts oben → «Quadrat» wählen!",
        "eaTask": "Füge in Word unten noch eine zweite Text-Quelle ein (z. B. «Infos: klexikon.zum.de») und rahme dein Bild unter «Bildformat» schlicht ein.",
        "type": "cc_profile"
      }
    ]
  },
  {
    "id": "m2",
    "number": 2,
    "title": "Bilder & Lernfilm",
    "duration": "ca. 4 Lektionen",
    "lp21": "MI.1.2 / MI.1.3 / MI.2.1",
    "icon": "image",
    "banner": "./assets/images/film.jpg",
    "nathinIntro": "Kamera ab! Hier probierst du Perspektiven live im Schulzimmer aus, knackst den 0/1-Pixelcode und drehst deinen eigenen 30-Sekunden-Lernfilm!",
    "checkpointTitle": "LP-Check 2: Fotopaar, Pixel-Code & Lernfilm-Abgabe",
    "checkpointHint": "Herr Elsässer prüft dein Perspektiven-Fotopaar, dein 8×8-Pixelbild und deinen fertigen Lernfilm (16 Punkte).",
    "stages": [
      {
        "id": "s2_1",
        "code": "2.1",
        "title": "Perspektiven-Vergleich in Microsoft PowerPoint",
        "isProduct": false,
        "nathinTip": "Fotografiere einen Gegenstand in Vogel- und Froschperspektive und baue damit deine erste 2-Folien-Präsentation in Microsoft PowerPoint! Schau dir unten das PowerPoint-Beispiel an.",
        "goal": "Ich fotografiere Vogel- und Froschperspektive, stelle beide Fotos nebeneinander auf einer PowerPoint-Folie dar, erkläre die Wirkung und lade meine .pptx-Datei hoch.",
        "learnHtml": "<div class=\"grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-slate-700\"><div class=\"p-2.5 rounded-xl bg-white border border-indigo-100\"><strong>🦅 Vogelperspektive (von oben):</strong> Das Objekt wirkt <strong>kleiner, schwächer oder übersichtlich</strong> – wie ein Spielzeug.</div><div class=\"p-2.5 rounded-xl bg-white border border-indigo-100\"><strong>🐸 Froschperspektive (von unten):</strong> Das Objekt wirkt <strong>riesig, mächtig und beeindruckend</strong>!</div><div class=\"p-2.5 rounded-xl bg-white border border-indigo-100\"><strong>👀 Normalperspektive:</strong> Auf Augenhöhe – neutral und realistisch für Erklärungen.</div></div>",
        "screenshotType": "ppt_persp",
        "tryOuts": [
          "Fotografiere 1 Gegenstand im Schulzimmer 1× von oben (Vogel) und 1× ganz tief vom Boden nach oben (Frosch).",
          "Öffne Microsoft PowerPoint (Windows-Taste → «PowerPoint» → Leere Präsentation) und speichere sofort als «Perspektiven_Vorname» in «MI_5Klasse».",
          "Füge auf Folie 1 über «Einfügen → Bilder → Dieses Gerät» beide Fotos nebeneinander ein und beschrifte sie mit Textfeldern (Vogel / Frosch).",
          "Klicke auf «Start → Neue Folie» und erkläre auf Folie 2 in 2 Sätzen, wie sich die Wirkung verändert. Speichere mit Ctrl + S und lade deine .pptx-Datei unten hoch!"
        ],
        "basisTip": "Vogel = oben (klein & überschaubar). Frosch = tief in der Hocke von unten (gross & mächtig).",
        "eaTask": "Ergänze in PowerPoint eine 3. Folie als Makro-Bilderrätsel (1 extrem nahes Foto + Lösungsfoto auf Folie 4).",
        "type": "perspectives"
      },
      {
        "id": "s2_2",
        "code": "2.2",
        "title": "Vom Pixel zum Bild (Binärcode 0/1)",
        "isProduct": false,
        "nathinTip": "Klicke im 8×8-Raster dein eigenes Symbol zusammen und schau rechts live zu, wie der Computer es in 0 und 1 übersetzt!",
        "goal": "Ich verstehe, wie Computer Bilder als 0/1-Binärcode speichern, erstelle ein eigenes 8×8-Pixelbild und entschlüssle einen Code.",
        "learnHtml": "<p class=\"text-xs text-slate-700\">Ein Computer kennt nur <strong>0</strong> (weiss / Strom aus) und <strong>1</strong> (schwarz / Strom an). Viele winzige Quadrate (<strong>Pixel</strong>) nebeneinander ergeben zusammen ein ganzes Bild!</p>",
        "basisTip": "0 = weiss, 1 = schwarz. Tausche deinen 0/1-Code mit deiner Pultnachbarin oder deinem Pultnachbarn zum Nachzeichnen!",
        "eaTask": "4-Bilder-Collage (Mille feuilles 5.2): Beschrifte 4 Fotos mit französischen Imperativ-Verben (Prends…, Pose…, Coupe…, Regarde…).",
        "type": "pixel_editor"
      },
      {
        "id": "s2_3",
        "code": "2.3",
        "title": "🏆 Modul-Produkt: Mein eigener Lernfilm (Clipchamp 1:1)",
        "isProduct": true,
        "nathinTip": "Ich zeige dir unten im echten Clipchamp-Bild jeden einzelnen Klick zum Schneiden – so schaffst du deinen eigenen Erklärfilm ganz ohne Hilfe!",
        "goal": "Ich plane ein 3-Szenen-Storyboard, filme ruhig im Querformat, schneide alle 3 Clips in Microsoft Clipchamp selbstständig zusammen und lade mein fertiges Video hoch.",
        "learnHtml": "<p class=\"text-xs text-slate-700\"><strong>🎬 Geheimnis guter Lernfilme:</strong> Ein 60-Sekunden-Film, den alle sofort verstehen, ist 10× besser als ein 5-Minuten-Wackelvideo! Darum planen Profis zuerst kurz das <strong>Storyboard</strong> (Anfang – Erklärung – Merksatz) und schneiden erst danach in Clipchamp.</p>",
        "screenshotType": "clipchamp",
        "tryOuts": [
          "Schritt 1 (Planen & Filmen): Fülle unten dein 3-Szenen-Storyboard aus und filme alle 3 Szenen im Querformat (Gerät an Buch abstützen, max. 2 Versuche pro Szene). Speichere die Clips in «MI_5Klasse → 03_Lernfilm_und_Projekte».",
          "Schritt 2 (Clipchamp öffnen): Drücke die Windows-Taste, tippe «Clipchamp» ein, drücke Enter und klicke auf «Neues Video erstellen».",
          "Schritt 3 (Importieren ①): Klicke links oben auf den lila Button «Medien importieren» und wähle deine 3 Filmclips aus «03_Lernfilm_und_Projekte» aus.",
          "Schritt 4 (Zeitachse ②): Ziehe Szene 1, Szene 2 und Szene 3 der Reihe nach mit der Maus nach unten in die Zeitachse.",
          "Schritt 5 (Wackler schneiden ③ & ④): Packe den grünen Rand am Anfang/Ende eines Clips und ziehe ihn nach innen, um Wackler wegzukürzen (oder setze den weissen Strich auf eine Stelle → klicke ✂️ Teilen → ungewollten Teil anklicken → Delete).",
          "Schritt 6 (Titel ⑤ & Kontrolle ⑥): Klicke links auf «Text» → ziehe einen schlichten Titel über Szene 1 → tippe dein Thema ein → drücke die Leertaste zum Anschauen & Ton prüfen.",
          "Schritt 7 (Exportieren ⑦): Klicke rechts oben auf «Exportieren» → wähle «720p» (kleine Datei, schnell fertig!). Dein fertiger Film landet im Ordner «Downloads» – benenne ihn «Lernfilm_Vorname1_Vorname2.mp4» und lade ihn unten hoch!"
        ],
        "basisTip": "Plan B falls Clipchamp nicht startet: Filme deinen 30-Sekunden-Lernfilm einfach als ruhigen One-Take (in einem Stück) direkt mit der normalen Kamera-App!",
        "eaTask": "Ergänze zwischen Szene 1 und 2 unter «Übergänge» eine schlichte Überblendung und füge am Schluss eine kurze Abspann-Textkarte (nur Vornamen!) hinzu.",
        "type": "storyboard"
      }
    ]
  },
  {
    "id": "m3",
    "number": 3,
    "title": "Ich im Netz",
    "duration": "ca. 3–4 Lektionen",
    "lp21": "MI.1.4 / MI.2.1",
    "icon": "shield-check",
    "banner": "./assets/images/privacy.jpg",
    "nathinIntro": "Wie schützt du dich im Internet vor Datendieben, Hackern und Chat-Streit? Nach diesem Modul bist du ein echter Sicherheits-Profi!",
    "checkpointTitle": "LP-Check 3: Bereit für M&I Kurz-LZK 1 (24 P.)",
    "checkpointHint": "Herr Elsässer prüft deine Daten-Ampel, deinen Cäsar-Code, deinen Passwort-Tresor und dein fertiges Netiquette-Plakat.",
    "stages": [
      {
        "id": "s3_1",
        "code": "3.1",
        "title": "Persönliche Daten & Bahnhof-Plakatwand-Probe",
        "isProduct": false,
        "nathinTip": "Frage dich bei jeder Datenkarte: Würde ich das für alle Fremden an den Bahnhof Biel hängen? Wenn nein → Rot!",
        "goal": "Ich kann persönliche Daten sicher in Grün, Gelb und Rot einteilen und begründen, warum private Daten geschützt werden müssen.",
        "learnHtml": "<p class=\"text-xs text-slate-700\">Auch ein Foto im Vereins-Trikot oder vor dem Schulhaus Plänke verrät Fremden deinen Namen und Wohnort. <strong>Rot (strikt privat):</strong> Wohnadresse, Handynummer, Passwörter, Schule/Stundenplan, Fotos anderer Kinder ohne Erlaubnis.</p>",
        "basisTip": "Grün = darf jeder wissen (Lieblingsfarbe, Fantasie-Spitzname). Rot = bleibt streng privat!",
        "eaTask": "Ergänze deine eigene Daten-Ampel mit 3 weiteren Beispielen aus deinem Alltag und einem Merkspruch.",
        "type": "data_traffic"
      },
      {
        "id": "s3_2",
        "code": "3.2",
        "title": "Codiert – gehackt (Cäsar-Scheibe & Passwort-Tresor)",
        "isProduct": false,
        "nathinTip": "Drehe am Schieberegler der Cäsar-Scheibe, knacke «ELHO» und teste danach ein super starkes Übungs-Passwort im Tresor!",
        "goal": "Ich kann Wörter mit der Cäsar-Scheibe ver- und entschlüsseln und mit dem Merksatz-Trick ein sicheres Übungs-Passwort bauen.",
        "learnHtml": "<p class=\"text-xs text-slate-700\"><strong>Merksatz-Trick:</strong> Nimm die Anfangsbuchstaben eines Satzes: <em>«Ich esse gerne 4 Äpfel im Jahr!»</em> → <code>Ieg4ÄiJ!</code> (alle 5 Regeln erfüllt und leicht merkbar!).</p>",
        "basisTip": "Tippe im Passwort-Tresor immer nur ein Übungs-Passwort ein – niemals dein echtes privates Passwort!",
        "eaTask": "Codiere eine kurze Geheimbotschaft mit einem eigenen Schlüssel und lass deine Partnerin oder deinen Partner sie knacken.",
        "type": "caesar_pw"
      },
      {
        "id": "s3_3",
        "code": "3.3",
        "title": "🏆 Modul-Produkt: Netiquette-Plakat in PowerPoint",
        "isProduct": true,
        "nathinTip": "Viele Kinder haben in der 5. Klasse noch kein eigenes Handy – aber vielleicht nutzt du schon Gaming-Chats oder ihr habt später einmal einen Klassenchat! Gestalte dein PowerPoint-Plakat für faire Chats jetzt schon als Profi!",
        "goal": "Ich weiss, wie man in zukünftigen Klassen- oder Gaming-Chats fair bleibt, gestalte ein 1-Folien-Plakat in PowerPoint und bestehe danach die Modul-Prüfung (Daten, Passwort, Cäsar & Netiquette).",
        "learnHtml": "<div class=\"grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700\"><div class=\"p-2.5 rounded-xl bg-white border border-indigo-100\"><strong>💬 Netiquette = Netz + Etikette:</strong> Höfliche Regeln für Chats und Games – denn am anderen Bildschirm sitzt immer ein echter Mensch mit Gefühlen!</div><div class=\"p-2.5 rounded-xl bg-white border border-indigo-100\"><strong>🛑 Die 3-Sekunden-Regel:</strong> Bevor du etwas schickst, frag dich: «Würde ich das der Person auch genau so ins Gesicht sagen?»</div></div>",
        "screenshotType": "ppt_netiquette",
        "tryOuts": [
          "Öffne Microsoft PowerPoint (Leere Präsentation) und lösche die leeren Textfelder (anklicken → Delete-Taste).",
          "Klicke oben auf «Entwurf» → «Hintergrund formatieren» und wähle eine ruhige Hintergrundfarbe.",
          "Klicke auf «Einfügen» → «Formen» → «Rechteck mit abgerundeten Ecken», ziehe 5 Kästchen auf und schreibe deine 5 Klassenchat-Regeln hinein.",
          "Speichere mit Ctrl + S als «Netiquette_Vorname.pptx» in «MI_5Klasse» und lade dein PowerPoint-Plakat unten hoch!"
        ],
        "basisTip": "Tipp: Erstelle erst 1 schönes Rechteck, kopiere es mit Ctrl + C und füge es 4× mit Ctrl + V ein – dann sind alle 5 Boxen exakt gleich gross!",
        "eaTask": "Exportiere dein Plakat in PowerPoint zusätzlich als PDF (Datei → Speichern unter → Dateityp: PDF), damit es sich sauber ausdrucken lässt.",
        "type": "netiquette"
      }
    ]
  },
  {
    "id": "m4",
    "number": 4,
    "title": "Programmieren & Scratch",
    "duration": "ca. 6–8 Lektionen",
    "lp21": "MI.2.2",
    "icon": "cpu",
    "banner": "./assets/images/scratch.jpg",
    "nathinIntro": "Jetzt wirst du Spiele-Erfinder/in! Zuerst steuern wir unseren Roboter animiert durchs Labyrinth – und danach baust du live in Scratch dein eigenes Spiel!",
    "checkpointTitle": "LP-Check 4: Programmier-Check & Mini-Game-Bewertung",
    "checkpointHint": "Zeige Herrn Elsässer dein gelöstes Roboter-Programm, deine Debugging-Antworten und dein fertiges Scratch-Mini-Game.",
    "stages": [
      {
        "id": "s4_1",
        "code": "4.1",
        "title": "Programmierte Umwelt (Animierter Roboter-Parcours)",
        "isProduct": false,
        "nathinTip": "Baue deine Befehlsliste zusammen und klicke auf den grünen ▶ Start-Button – dann fährt der Roboter deinen Weg live ab!",
        "goal": "Ich weiss, was ein Algorithmus ist, und programmiere eine eindeutige Schritt-für-Schritt-Anleitung für den Roboter.",
        "learnHtml": "<p class=\"text-xs text-slate-700\"><strong>Algorithmus:</strong> Eine ganz eindeutige Schritt-für-Schritt-Anleitung (wie beim Billettautomat am Bahnhof Biel). Computer können nicht raten!</p>",
        "basisTip": "Schau immer genau auf den Pfeil neben dem Roboter 🤖, in welche Richtung er gerade schaut!",
        "eaTask": "Welche 3 Geräte auf deinem Heimweg in Biel folgen einem festen Programm? Notiere sie und erkläre kurz, was sie tun.",
        "type": "robot_grid"
      },
      {
        "id": "s4_2",
        "code": "4.2",
        "title": "Schleifen, Bedingungen & Bug-Jäger (Debugging)",
        "isProduct": false,
        "nathinTip": "Programmierer sind schlau-faul: Statt 10× denselben Block zu setzen, nutzen sie eine Schleife! Und Fehler heissen «Bugs».",
        "goal": "Ich kann Schleifen und «Wenn…, dann…»-Bedingungen anwenden und Fehler (Bugs) mit der 3-Schritte-Regel finden.",
        "learnHtml": "\n              <div class=\"grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs\">\n                <div class=\"p-2.5 rounded-xl bg-white border border-indigo-100\"><strong>🔁 Schleife:</strong> Wiederholt gleiche Befehle (z. B. 4× vorwärts + 90° drehen).</div>\n                <div class=\"p-2.5 rounded-xl bg-white border border-indigo-100\"><strong>🔀 Bedingung:</strong> «Wenn Wand berührt, dann drehe um.»</div>\n                <div class=\"p-2.5 rounded-xl bg-white border border-indigo-100\"><strong>🐞 Debugging:</strong> 1. Testen, 2. Mit Finger mitfahren, 3. Nur 1 Block ändern.</div>\n              </div>\n            ",
        "basisTip": "Ändere beim Fehlersuchen immer nur 1 Block auf einmal und teste sofort neu!",
        "eaTask": "Erfinde eine eigene «Wenn…, dann…»-Regel für ein Videospiel.",
        "type": "coding_logic"
      },
      {
        "id": "s4_3",
        "code": "4.3",
        "title": "Scratch Schritt 1: Starten, Sprache & Bühne einrichten",
        "isProduct": false,
        "screenshotType": "scratch_ui",
        "nathinTip": "Kein Stress vor Scratch! Wir bauen dein eigenes Spiel in 6 super-klaren Mini-Schritten auf. Heute richten wir zuerst nur deinen Arbeitsplatz, deine Figur und das Bühnenbild ein!",
        "goal": "Ich öffne Scratch ohne Konto, stelle die Sprache auf Deutsch, wähle Figur und Bühnenbild und speichere meine erste .sb3-Datei sauber ab.",
        "learnHtml": "\n              <div class=\"space-y-2 text-xs text-slate-700 leading-relaxed\">\n                <p><strong>🧩 Warum haben Scratch-Blöcke verschiedene Farben &amp; Formen?</strong> In Scratch erkennt man schon an der Form, was ein Block tut:</p>\n                <div class=\"grid grid-cols-1 sm:grid-cols-3 gap-2\">\n                  <div class=\"p-2.5 rounded-xl bg-white border border-amber-200\"><strong class=\"text-amber-700\">🎩 Hut-Blöcke (Gelb):</strong> Oben rund! Sie starten ein Programm (z. B. <code>Wenn ⚑ angeklickt</code>). Darunter kannst du stapeln, darüber nichts!</div>\n                  <div class=\"p-2.5 rounded-xl bg-white border border-sky-200\"><strong class=\"text-sky-700\">🧱 Stapel-Blöcke (Blau/Violett):</strong> Haben oben eine Kerbe und unten einen Noppen – wie Lego! Der Computer liest sie streng von oben nach unten.</div>\n                  <div class=\"p-2.5 rounded-xl bg-white border border-indigo-200\"><strong class=\"text-indigo-700\">📄 Was ist ein Skript?</strong> Mehrere zusammengesteckte Blöcke nennt man ein <em>Skript</em> (= ein kleines Programm).</div>\n                </div>\n              </div>\n",
        "tryOuts": [
          "Klicke auf <a href=\"https://scratch.mit.edu/projects/editor/?tutorial=getStarted\" target=\"_blank\" rel=\"noopener\" class=\"underline font-bold text-amber-700\">🐱 Scratch Editor öffnen ↗</a> (du brauchst KEIN Konto!). Schliesse das grüne Lernfenster in der Mitte mit dem X.",
          "Schaue im Screenshot oben auf ①: Klicke ganz oben links auf die Weltkugel 🌐 und wähle «Deutsch».",
          "Schaue auf ⑤ unten rechts: Klicke beim blauen Bild-Symbol 🖼️+ auf «Bühnenbild wählen» und suche dir eine coole Welt aus (z. B. Weltraum, Wald oder Unterwasser).",
          "Klicke beim blauen Katzen-Symbol 🐱+ auf «Figur wählen» für deine Hauptfigur. Die Standard-Katze kannst du beim kleinen Mülleimer löschen. Stelle die «Grösse» deiner Figur auf 70 (damit sie genug Platz hat!).",
          "Wichtiger Speicher-Test (⑥ oben links): Klicke «Datei» → «Auf deinem Computer speichern». Die Datei landet im Ordner «Downloads» – verschiebe sie in deinen Ordner «MI_5Klasse / 03_Lernfilm_und_Projekte»!"
        ],
        "basisTip": "Wenn du deine Datei später weiterbearbeiten willst, klickst du in Scratch einfach oben links auf «Datei» → «Von deinem Computer hochladen»!",
        "eaTask": "Klicke oben links auf den Reiter «Kostüme» und gib deiner Spielfigur eine eigene Farbe oder einen coolen Hut mit dem Pinsel!",
        "type": "scratch_step1"
      },
      {
        "id": "s4_4",
        "code": "4.4",
        "title": "Scratch Schritt 2: Das x/y-Koordinaten-Geheimnis & Links/Rechts",
        "isProduct": false,
        "nathinTip": "Bevor wir alle 4 Pfeiltasten programmieren, knacken wir das Koordinaten-Geheimnis! Teste es zuerst hier im Simulator und bau dann Links & Rechts in Scratch nach.",
        "goal": "Ich verstehe, wie x (links/rechts) und y (hoch/runter) in Scratch funktionieren, und programmiere die erste Bewegung meiner Figur.",
        "learnHtml": "\n              <div class=\"space-y-2.5 text-xs text-slate-700 leading-relaxed\">\n                <p><strong>🗺️ Das Koordinatensystem der Scratch-Bühne:</strong> Jede Stelle auf dem Bildschirm hat eine genaue Adresse aus zwei Zahlen: <strong>x</strong> (links/rechts von -240 bis +240) und <strong>y</strong> (runter/hoch von -180 bis +180). Die genaue Mitte ist <code>x = 0, y = 0</code>.</p>\n                <div class=\"grid grid-cols-1 sm:grid-cols-2 gap-2\">\n                  <div class=\"p-2.5 rounded-xl bg-white border border-indigo-100\"><strong>↔️ x-Achse (links &amp; rechts):</strong><br><code class=\"font-bold text-indigo-700\">ändere x um 10</code> = 10 Schritte nach rechts ➡️<br><code class=\"font-bold text-rose-700\">ändere x um -10</code> = 10 Schritte nach links ⬅️</div>\n                  <div class=\"p-2.5 rounded-xl bg-white border border-indigo-100\"><strong>↕️ y-Achse (hoch &amp; runter):</strong><br><code class=\"font-bold text-emerald-700\">ändere y um 10</code> = 10 Schritte nach oben ⬆️<br><code class=\"font-bold text-amber-700\">ändere y um -10</code> = 10 Schritte nach unten ⬇️</div>\n                </div>\n                <div class=\"p-2.5 rounded-xl bg-amber-50 border border-amber-200\"><strong>💡 Profi-Wissen:</strong> Warum nutzen wir <code>ändere x um 10</code> statt <code>gehe 10er Schritt</code>? Weil <code>gehe 10er Schritt</code> immer in Blickrichtung läuft – wenn sich deine Figur dreht, läuft sie plötzlich schief! <code>ändere x / y</code> geht dagegen IMMER exakt geradeaus.</div>\n              </div>\n",
        "tryOuts": [
          "Probiere zuerst den interaktiven x/y-Koordinaten-Simulator unten aus, bis du den goldenen Stern 2× getroffen hast!",
          "Öffne danach dein Scratch-Projekt aus 4.3 («Datei» → «Von deinem Computer hochladen»).",
          "Ziehe aus den gelben «Ereignisse»-Blöcken den Block «Wenn Taste Pfeil nach rechts gedrückt wird» in die Mitte.",
          "Hänge den blauen «Bewegung»-Block «ändere x um 10» genau darunter. Drücke die rechte Pfeiltaste – bewegt sich deine Figur?",
          "Mache dasselbe für «Pfeil nach links» mit «ändere x um -10» (Minuszeichen nicht vergessen!). Speichern nicht vergessen!"
        ],
        "basisTip": "Die Mitte der Scratch-Bühne ist immer x = 0, y = 0. Wenn deine Figur verschwindet, tippe unten rechts bei x und y einfach wieder 0 ein!",
        "eaTask": "Was passiert, wenn du statt 10 die Zahl 25 eingibst – oder die Zahl 3? Teste es und notiere den Unterschied!",
        "type": "scratch_step2"
      },
      {
        "id": "s4_5",
        "code": "4.5",
        "title": "Scratch Schritt 3: Flüssige 4-Tasten-Steuerung & Rand-Schutz",
        "isProduct": false,
        "nathinTip": "Merkst du, dass die Figur bei Schritt 2 noch etwas ruckelt? Profis bauen deshalb eine «wiederhole fortlaufend»-Schleife! Damit gleitet deine Figur butterweich in alle 4 Richtungen.",
        "goal": "Ich programmiere eine flüssige 4-Tasten-Steuerung mit «wiederhole fortlaufend», Startposition (x:0, y:0) und Rand-Schutz.",
        "learnHtml": "\n              <div class=\"space-y-2 text-xs text-slate-700 leading-relaxed\">\n                <p><strong>⚙️ Die 3 wichtigsten Steuerungs-Blöcke verstehen:</strong></p>\n                <div class=\"grid grid-cols-1 sm:grid-cols-3 gap-2\">\n                  <div class=\"p-2.5 rounded-xl bg-white border border-amber-200\"><strong class=\"text-amber-700\">🔁 wiederhole fortlaufend:</strong> Eine <em>Endlos-Schleife</em>! Alles darin prüft der Computer blitzschnell etwa <strong>30 Mal pro Sekunde</strong>, solange das Spiel läuft.</div>\n                  <div class=\"p-2.5 rounded-xl bg-white border border-orange-200\"><strong class=\"text-orange-700\">🔀 falls &lt;...&gt; dann:</strong> Eine <em>Bedingung</em> (Weiche). Nur wenn die Frage im Sechseck mit <strong>JA (wahr)</strong> beantwortet wird, führt Scratch die Blöcke innen aus!</div>\n                  <div class=\"p-2.5 rounded-xl bg-white border border-sky-200\"><strong class=\"text-sky-700\">💎 Spitzes Sechseck (Fühlen):</strong> Blöcke mit spitzen Ecken (z. B. <code>Taste gedrückt?</code>) liefern immer nur JA oder NEIN – wie ein Lichtschalter!</div>\n                </div>\n              </div>\n",
        "tryOuts": [
          "Ziehe die alten Einzel-Blöcke aus 4.4 nach links in den Mülleimer (oder baue daneben sauber neu).",
          "Baue den farbigen Bauplan unten exakt Block für Block nach: Gelb («Wenn ⚑ angeklickt») → Blau («gehe zu x:0 y:0») → Orange («wiederhole fortlaufend»).",
          "Setze in die orange Schleife 4× einen «falls ... dann»-Block (Orange). Ziehe in jedes Sechseck den hellblauen «Fühlen»-Block «Taste ... gedrückt?».",
          "Stecke in jedes «falls» den passenden blauen «ändere x / y»-Block und ganz unten «pralle vom Rand ab».",
          "Klicke auf die grüne Flagge ⚑ und steuere deine Figur einmal ganz um die Bühne! Speichere dein Projekt als .sb3."
        ],
        "basisTip": "Wenn deine Figur sich nicht bewegt: Hast du oben rechts auf die grüne Flagge ⚑ geklickt? Der Block leuchtet gelb, solange das Programm läuft!",
        "eaTask": "Baue bei Pfeil links/rechts zusätzlich «setze Richtung auf -90» / «90» und «setze Drehtyp auf links-rechts» ein, damit deine Figur beim Umdrehen in die richtige Richtung schaut!",
        "type": "scratch_step3"
      },
      {
        "id": "s4_6",
        "code": "4.6",
        "title": "Scratch Schritt 4: Sammel-Objekt (2. Figur) & Zufalls-Sprung",
        "isProduct": false,
        "nathinTip": "Achtung, der häufigste Scratch-Fehler überhaupt: Jede Figur hat ihre eigene Skript-Fläche! Klicke unten rechts zuerst auf deine NEUE 2. Figur, bevor du ihren Code baust.",
        "goal": "Ich füge eine zweite Figur als Sammel-Objekt hinzu und programmiere eine «falls wird berührt»-Kollision mit Zufallsposition.",
        "learnHtml": "\n              <div class=\"space-y-2 text-xs text-slate-700 leading-relaxed\">\n                <div class=\"grid grid-cols-1 sm:grid-cols-2 gap-2.5\">\n                  <div class=\"p-2.5 rounded-xl bg-white border border-indigo-200\"><strong class=\"text-indigo-700\">🧠 Jede Figur hat ein eigenes Gehirn!</strong> In Scratch programmierst du nicht «das ganze Spiel auf einmal», sondern jede Figur (Spielfigur, Stern, Gegner) hat ihre eigene Skript-Fläche. Klickst du unten rechts auf den Stern, siehst du nur den Code des Sterns!</div>\n                  <div class=\"p-2.5 rounded-xl bg-white border border-emerald-200\"><strong class=\"text-emerald-700\">🎲 Was macht «gehe zu Zufallsposition»?</strong> Der Computer würfelt in einer Millisekunde eine zufällige x-Zahl (zwischen -240 und 240) und eine zufällige y-Zahl (zwischen -180 und 180) und teleportiert den Stern dorthin!</div>\n                </div>\n              </div>\n",
        "tryOuts": [
          "Klicke unten rechts auf das blaue Katzen-Symbol 🐱+ und füge eine 2. Figur hinzu (z. B. «Star», «Apple» oder «Crystal»). Stelle ihre Grösse auf 60.",
          "WICHTIG: Klicke unten rechts einmal auf diese neue 2. Figur, sodass sie blau umrahmt ist. Die Skript-Fläche in der Mitte ist jetzt leer – das ist genau richtig!",
          "Baue Bauplan 4 unten 1:1 für deinen Stern nach: «Wenn ⚑ angeklickt» → «wiederhole fortlaufend» → «falls <wird [Name deiner Spielfigur] berührt?> dann» → «gehe zu Zufallsposition».",
          "Klicke auf das kleine Dreieck beim hellblauen Block «wird Mauszeiger berührt?» und wähle dort den Namen deiner Spielfigur aus!",
          "Teste mit ⚑: Springt der Stern sofort an einen neuen Ort, sobald du ihn berührst? Speichere dein Projekt!"
        ],
        "basisTip": "Steht beim hellblauen Block noch «Mauszeiger»? Dann reagiert der Stern auf deine Maus statt auf deine Spielfigur – klicke auf den kleinen Pfeil und wähle deine Spielfigur!",
        "eaTask": "Lass den Stern beim Start auch noch langsam schweben oder sich drehen («drehe dich um 5 Grad» in der Schleife)!",
        "type": "scratch_step4"
      },
      {
        "id": "s4_7",
        "code": "4.7",
        "title": "Scratch Schritt 5: Punkte-Variable, Klang & Effekte",
        "isProduct": false,
        "nathinTip": "Jetzt wird es ein richtiges Spiel! Mit einer orangen Variable merkt sich der Computer deine Punkte – und mit einem Sound-Effekt macht jeder Treffer doppelt Spass.",
        "goal": "Ich erstelle eine eigene Variable «Punkte», setze sie beim Spielstart auf 0 und zähle bei jeder Berührung +1 mit Klang-Effekt.",
        "learnHtml": "\n              <div class=\"space-y-2.5 text-xs text-slate-700 leading-relaxed\">\n                <div class=\"p-3 rounded-xl bg-orange-50 border-2 border-orange-200\">\n                  <div class=\"font-extrabold text-orange-900 text-sm mb-1\">📦 Was ist eigentlich eine VARIABLE?</div>\n                  <p>Stell dir eine <strong>beschriftete Schuhschachtel</strong> im Gedächtnis des Computers vor! Aussen steht der Name drauf – zum Beispiel <strong>«Punkte»</strong> (oder «Leben» oder «Zeit»). Innen liegt immer genau <strong>ein Wert</strong> (z. B. die Zahl <code>0</code> oder <code>7</code>). Wie auf der Anzeigetafel beim Fussball ändert sich die Zahl während des Spiels ständig!</p>\n                </div>\n                <div class=\"grid grid-cols-1 sm:grid-cols-2 gap-2\">\n                  <div class=\"p-2.5 rounded-xl bg-white border border-orange-200\"><strong class=\"text-orange-700\">🔄 setze Punkte auf 0:</strong> Leert die Schachtel komplett und legt die Zahl <strong>0</strong> hinein. Gehört IMMER ganz an den Anfang (vor die Schleife!), damit ein neues Spiel wieder bei 0 startet!</div>\n                  <div class=\"p-2.5 rounded-xl bg-white border border-emerald-200\"><strong class=\"text-emerald-700\">➕ ändere Punkte um 1:</strong> Nimmt die aktuelle Zahl aus der Schachtel und rechnet <strong>+1</strong> dazu (aus 4 wird 5). Mit <code>-1</code> kannst du sogar Punkte oder Leben abziehen!</div>\n                </div>\n              </div>\n",
        "tryOuts": [
          "Klicke links auf die dunkelorange Kategorie «Variablen» → klicke auf den grauen Knopf «Neue Variable».",
          "Tippe genau «Punkte» ein, lasse «Für alle Figuren» ausgewählt und klicke OK. Oben links auf der Bühne erscheint jetzt der Punktezähler!",
          "Klicke unten rechts wieder auf deine Sammel-Figur (Stern).",
          "Setze DIREKT unter «Wenn ⚑ angeklickt» (noch VOR der Schleife!) den Block «setze Punkte auf 0».",
          "Setze IN das «falls wird berührt» die beiden neuen Blöcke «ändere Punkte um 1» (Orange) und «spiele Klang Pop» (Violett). Teste mit ⚑ und speichere!"
        ],
        "basisTip": "Zählt der Punktezähler sofort auf 50 hoch? Dann fehlt «gehe zu Zufallsposition» direkt unter «ändere Punkte um 1», oder ein kurzes «warte 0.1 Sek.»!",
        "eaTask": "Baue zusätzlich «ändere Effekt Farbe um 25» (Aussehen) ein, damit der Stern bei jedem Einsammeln die Farbe wechselt!",
        "type": "scratch_step5"
      },
      {
        "id": "s4_8",
        "code": "4.8",
        "title": "🏆 Scratch Schritt 6 (Finale): Gegner, Timer, Test & Abgabe",
        "isProduct": true,
        "nathinTip": "Geschafft – du bist beim grossen Finale! Baue jetzt noch einen beweglichen Gegner ODER einen 30-Sekunden-Timer ein, lass dein Spiel von deinem Banknachbarn testen und lade die .sb3-Datei hoch!",
        "goal": "Ich erweitere mein Spiel um ein Spielziel (Gegner oder Countdown-Timer), teste es mit einer Partnerin / einem Partner auf Bugs und gebe die fertige .sb3-Datei ab.",
        "learnHtml": "\n              <div class=\"space-y-2 text-xs text-slate-700 leading-relaxed\">\n                <div class=\"grid grid-cols-1 sm:grid-cols-3 gap-2\">\n                  <div class=\"p-2.5 rounded-xl bg-white border border-rose-200\"><strong class=\"text-rose-700\">🛑 stoppe alles:</strong> Beendet sofort alle laufenden Schleifen aller Figuren – perfekt für ein echtes «Game Over!» oder wenn die Zeit abgelaufen ist.</div>\n                  <div class=\"p-2.5 rounded-xl bg-white border border-amber-200\"><strong class=\"text-amber-700\">⏱️ Countdown-Trick:</strong> Neue Variable <code>Zeit</code> am Start auf <code>30</code> setzen → <code>wiederhole 30 mal</code> → <code>warte 1 Sek.</code> + <code>ändere Zeit um -1</code> → am Schluss <code>stoppe alles</code>!</div>\n                  <div class=\"p-2.5 rounded-xl bg-white border border-indigo-200\"><strong class=\"text-indigo-700\">🧪 Playtesting (Spieletest):</strong> Echte Spiele-Entwickler lassen immer andere Menschen testen, weil man eigene Bugs oft übersieht!</div>\n                </div>\n              </div>\n",
        "tryOuts": [
          "Wähle unten deinen Final-Bauplan: Entweder Bauplan A (3. Figur als Gegner mit «Game Over!»), Bauplan B (30-Sekunden-Countdown mit Variable «Zeit») oder Bauplan C (Animierter Witz).",
          "Spiele dein fertiges Spiel 3× komplett durch und prüfe: Starten die Punkte bei ⚑ wirklich wieder bei 0? Funktioniert das Spielende?",
          "Tausche den Platz mit einer Partnerin oder einem Partner für den Game-Test: Gebt euch gegenseitig «2 Sterne (was cool ist) & 1 Wunsch (Verbesserungsidee)».",
          "Speichere dein fertiges Spiel oben links als «MiniGame_Vorname_FINAL.sb3» in deinem Ordner und lade es unten hoch!"
        ],
        "basisTip": "Wenn der Gegner zu schnell ist, ändere «gehe 6er Schritt» einfach auf «gehe 3er Schritt» – so findest du die perfekte Schwierigkeit!",
        "eaTask": "Baue ein 2. Level ein: «falls <(Punkte) = 10> dann wechsle zu Bühnenbild 2» und erhöhe das Tempo des Gegners!",
        "type": "minigame_studio"
      }
    ]
  },
  {
    "id": "m5",
    "number": 5,
    "title": "Big Data & Jahresprodukt",
    "duration": "ca. 3–4 Lektionen",
    "lp21": "MI.1.1 / MI.1.3 / MI.1.4",
    "icon": "bar-chart-3",
    "banner": "./assets/images/aidata.jpg",
    "nathinIntro": "Das grosse Finale der 5. Klasse! Schau hinter die Tricks von YouTube & Co. und stelle dein digitales Jahres-Lernprodukt in Microsoft Word fertig.",
    "checkpointTitle": "LP-Check 5: Abschluss-Stempel 5. Klasse",
    "checkpointHint": "Herr Elsässer prüft dein Medien-Tagebuch, dein hochgeladenes Word-Jahresprodukt und deinen Abschluss-Stand.",
    "stages": [
      {
        "id": "s5_1",
        "code": "5.1",
        "title": "Big Data & 24h-Kreisdiagramm in Microsoft Excel",
        "isProduct": false,
        "nathinTip": "Jetzt lernst du Microsoft Excel kennen! Trage deine 4 Tages-Stunden in eine echte Excel-Tabelle ein, lass Excel mit =SUMME(B2:B5) rechnen und erzeuge mit 2 Klicks dein eigenes Kreisdiagramm!",
        "goal": "Ich trage meinen 24-Stunden-Tag in Microsoft Excel ein, nutze die Formel =SUMME(B2:B5), erstelle ein Kreisdiagramm und lade meine .xlsx-Datei hoch.",
        "learnHtml": "<div class=\"grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-slate-700\"><div class=\"p-2.5 rounded-xl bg-white border border-indigo-100\"><strong>👣 Digitale Spuren (Big Data):</strong> Jede Suche, jeder Klick und jede Gratis-App sammelt Daten über deine Interessen.</div><div class=\"p-2.5 rounded-xl bg-white border border-indigo-100\"><strong>📗 Was kann Excel?</strong> Excel ist eine schlaue Rechen-Tabelle: Mit <code>=SUMME(B2:B5)</code> rechnet der Computer automatisch für dich!</div><div class=\"p-2.5 rounded-xl bg-white border border-indigo-100\"><strong>🥧 Kreisdiagramm:</strong> Zeigt auf einen Blick, wie gross dein Bildschirm-Anteil im Vergleich zu Schlaf und Bewegung ist.</div></div>",
        "screenshotType": "excel_media",
        "tryOuts": [
          "Öffne Microsoft Excel (Windows-Taste → «Excel» → Leere Arbeitsmappe) und speichere sofort als «Medienkonsum_Vorname.xlsx» in «MI_5Klasse».",
          "Tippe genau wie im Excel-Beispiel oben in Spalte A die Begriffe (Schlaf, Schule & HA, Bewegung & Freunde, Bildschirmzeit) und in Spalte B deine Stundenzahlen ein.",
          "Klicke in Zelle B6, tippe =SUMME(B2:B5) ein und drücke Enter – kontrolliere, ob genau 24 herauskommt!",
          "Markiere die Zellen A1 bis B5 mit der Maus → klicke oben auf «Einfügen» → «Kreisdiagramm» (2D-Kreis) → speichere mit Ctrl + S und lade deine Excel-Datei unten hoch!"
        ],
        "basisTip": "Wichtig bei Formeln in Excel: Jede Formel startet immer mit dem Gleichheitszeichen = (also =SUMME(B2:B5)).",
        "eaTask": "Gib deinem Excel-Kreisdiagramm den Titel «Mein 24-Stunden-Tag» und mach davon einen Screenshot (Win + Shift + S) für dein Word-Jahresprodukt in Etappe 5.2!",
        "type": "media_diary"
      },
      {
        "id": "s5_2",
        "code": "5.2",
        "title": "🏆 Modul-Produkt: Digitales Jahres-Lernprodukt (Word)",
        "isProduct": true,
        "nathinTip": "Dein grosses Abschlussprodukt! Öffne Microsoft Word, füge deine 3 Bausteine sauber zusammen und lade deine fertige Datei unten hoch.",
        "goal": "Ich erstelle in Microsoft Word mein sauber formatiertes Jahres-Lernprodukt aus allen 3 Bausteinen, lade es hoch und archiviere meinen Ordner.",
        "learnHtml": "<p class=\"text-xs text-slate-700\"><strong>🏆 Dein grosses Finale der 5. Klasse:</strong> Heute fügst du deine besten Arbeiten aus dem ganzen Schuljahr in einem einzigen, sauberen Word-Dokument zusammen – ein echtes digitales Portfolio, auf das du stolz sein kannst!</p>",
        "screenshotType": "word",
        "tryOuts": [
          "Öffne Microsoft Word (Windows-Taste → «Word» → Leeres Dokument) und speichere sofort mit Ctrl + S als «Jahresprodukt_Vorname_FINAL» in «MI_5Klasse».",
          "Füge alle 3 Bausteine ein: 1. Tier-Steckbrief + CC-Bild/Quelle, 2. Eigenes Foto + Beschreibung, 3. Deine 3 Medienregeln.",
          "Klicke rechts neben jedem Bild auf das kleine Layout-Symbol → «Quadrat» und ziehe Bilder nur an den Eckpunkten kleiner.",
          "Speichere mit Ctrl + S und lade deine fertige Word-Datei unten hoch!"
        ],
        "basisTip": "Wenn ein Bild deinen Text verschiebt: Bild anklicken → kleines Symbol oben rechts am Bild → «Quadrat» wählen!",
        "eaTask": "Schreibe eine 3-Punkte-Jahresreflexion: Was war dein M&I-Highlight in der 5. Klasse und was möchtest du in der 6. Klasse lernen?",
        "type": "year_product"
      }
    ]
  },
  {
    "id": "m6",
    "number": 6,
    "title": "KI verstehen & prüfen",
    "duration": "ca. 2–3 Lektionen (Bonus)",
    "lp21": "MI.1.2 / MI.2.1 (Kanton BE 2025/26)",
    "icon": "sparkles",
    "banner": "./assets/images/aidata.jpg",
    "nathinIntro": "Zukunfts-Mission! Künstliche Intelligenz (KI) kann Texte schreiben und Bilder malen – aber sie erfindet manchmal auch Quatsch (Halluzinationen). Hier lernst du, wie du KI schlau durchschaust!",
    "checkpointTitle": "LP-Check 6: KI-Führerschein bestanden",
    "checkpointHint": "Zeige Herrn Elsässer deinen Echt-oder-KI-Check, deinen verbesserten Prompt und deine 3 KI-Regeln.",
    "stages": [
      {
        "id": "s6_1",
        "code": "6.1",
        "title": "Wie funktioniert KI? (Halluzinationen & Fake-Bilder)",
        "isProduct": false,
        "nathinTip": "Achtung: Eine KI «weiss» nichts wie ein Mensch – sie rät das wahrscheinlichste nächste Wort! Deshalb erfindet sie manchmal selbstbewusst falsche Fakten.",
        "goal": "Ich verstehe, warum KI-Programme Fehler erfinden können (Halluzinationen), und kenne 3 Merkmale, um KI-Bilder kritisch zu prüfen.",
        "learnHtml": "\n              <div class=\"grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs\">\n                <div class=\"p-3 rounded-xl bg-white border border-indigo-100\"><strong>🤖 Text-KI (z. B. Chatbots):</strong> Berechnet Wort für Wort, was gut klingt. Wenn sie etwas nicht weiss, <em>erfindet</em> sie manchmal eine Antwort (Halluzination) – immer gegenprüfen!</div>\n                <div class=\"p-3 rounded-xl bg-white border border-indigo-100\"><strong>🎨 Bild-KI-Spuren:</strong> Achte auf komische Finger/Hände, unsinnige Schrift auf Schildern, zu glatte Haut oder unlogische Schatten!</div>\n              </div>\n            ",
        "basisTip": "Merksatz: Eine KI ist wie ein superschneller Assistent, der aber manchmal flunkert – DU bleibst immer der Chef und prüfst die Fakten!",
        "eaTask": "Nenne 2 Dinge, bei denen eine KI in der Schule sinnvoll helfen darf, und 2 Dinge, die du unbedingt selber können musst.",
        "type": "ai_detective"
      },
      {
        "id": "s6_2",
        "code": "6.2",
        "title": "🏆 Modul-Produkt: Prompt-Werkstatt & KI-Regel-Karte",
        "isProduct": true,
        "nathinTip": "Ein guter Befehl an eine KI heisst «Prompt». Je genauer du fragst (Rolle + Thema + für 5. Klasse), desto besser hilft sie dir – ohne dass du abschreibst!",
        "goal": "Ich kann einen ungenauen Prompt in einen klaren Lern-Prompt verbessern und gestalte meine 3 KI-Goldregeln als Word-/PowerPoint-Karte.",
        "learnHtml": "<div class=\"grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-slate-700\"><div class=\"p-2.5 rounded-xl bg-white border border-indigo-100\"><strong>🎯 Was ist ein Prompt?</strong> Dein Auftrag an die KI! Je genauer du schreibst (<strong>Rolle + Thema + 5. Klasse</strong>), desto besser hilft sie dir.</div><div class=\"p-2.5 rounded-xl bg-white border border-indigo-100\"><strong>🧠 Lern-Helfer statt Abschreib-Maschine:</strong> Lass dir Dinge erklären oder Quizfragen stellen – statt fertige Texte zu kopieren!</div><div class=\"p-2.5 rounded-xl bg-white border border-indigo-100\"><strong>🛡️ 3 KI-Goldregeln:</strong> 1. Fakten prüfen · 2. Keine privaten Daten · 3. Ehrlich angeben, wenn KI geholfen hat.</div></div>",
        "tryOuts": [
          "Löse unten zuerst den Prompt-Vergleich (welcher Prompt hilft dir beim Lernen wirklich weiter?).",
          "Öffne Word oder PowerPoint und gestalte eine kleine «KI-Regel-Karte» mit deinen 3 wichtigsten Regeln (1. Fakten prüfen, 2. Keine privaten Daten eintippen, 3. Selbst denken statt blind abschreiben) und lade sie hoch!"
        ],
        "basisTip": "Tippe niemals deinen vollen Namen, deine Adresse oder Fotos von Kindern in eine KI ein – genau wie bei der Daten-Ampel in Modul 3!",
        "eaTask": "Schreibe einen eigenen perfekten Lern-Prompt, mit dem dir eine KI schwierige Französisch-Wörter spielerisch abfragen kann.",
        "type": "ai_prompt_studio"
      }
    ]
  }
];
