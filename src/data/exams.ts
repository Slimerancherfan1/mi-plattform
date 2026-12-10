import type { ExamQuestion, StarChallenge } from '../types/curriculum';

export const MODULE_EXAMS: Record<string, ExamQuestion[]> = {
  "m0": [
    {
      "q": "Wo landet ein Bild, das du gerade von Pixabay heruntergeladen hast?",
      "opts": [
        "Im Papierkorb",
        "Im Ordner Downloads",
        "Direkt in Word"
      ],
      "ans": 1
    },
    {
      "q": "Welches Tastaturkürzel macht einen Fehler sofort rückgängig?",
      "opts": [
        "Ctrl + Z",
        "Ctrl + P",
        "Ctrl + V"
      ],
      "ans": 0
    },
    {
      "q": "Welcher Dateiname ist am saubersten?",
      "opts": [
        "neu(2)!!.docx",
        "2026-12_Mia_Fuchs.docx",
        "asdf.docx"
      ],
      "ans": 1
    }
  ],
  "m1": [
    {
      "q": "Warum steht der oberste Treffer bei Google oft ganz oben?",
      "opts": [
        "Weil er immer der beste ist",
        "Weil es oft bezahlte Werbung («Gesponsert») ist",
        "Weil Google ihn zufällig wählt"
      ],
      "ans": 1
    },
    {
      "q": "Darfst du ein Foto aus Google Bilder einfach für deinen Steckbrief kopieren?",
      "opts": [
        "Ja, alles im Netz ist gratis",
        "Nein, wegen des Urheberrechts – ich nutze Pixabay + Quelle",
        "Nur wenn es klein ist"
      ],
      "ans": 1
    },
    {
      "q": "Was bedeutet das Creative-Commons-Symbol BY (Person)?",
      "opts": [
        "Nicht verändern",
        "Urheber/in muss genannt werden",
        "Kostet Geld"
      ],
      "ans": 1
    }
  ],
  "m2": [
    {
      "q": "Wie wirkt ein Gegenstand aus der Froschperspektive (von unten)?",
      "opts": [
        "Kleiner und schwach",
        "Grösser, mutiger und mächtiger",
        "Genau gleich"
      ],
      "ans": 1
    },
    {
      "q": "Wofür stehen 0 und 1 beim Schwarz-Weiss-Pixelbild?",
      "opts": [
        "0 = weiss, 1 = schwarz",
        "0 = rot, 1 = blau",
        "0 = gross, 1 = klein"
      ],
      "ans": 0
    },
    {
      "q": "Wie hältst du das Gerät beim Filmen deines Lernfilms?",
      "opts": [
        "Hochkant und schnell bewegen",
        "Ruhig im Querformat abgestützt",
        "Egal"
      ],
      "ans": 1
    }
  ],
  "m3": [
    {
      "q": "Welche Daten gehören bei der Daten-Ampel strikt auf ROT?",
      "opts": [
        "Lieblingsfarbe & Spitzname",
        "Wohnadresse, Handynummer & Foto vor der Schule",
        "Lieblingstier"
      ],
      "ans": 1
    },
    {
      "q": "Welches Wort ergibt der Geheimcode «ELHO» bei Cäsar-Schlüssel +3?",
      "opts": [
        "BERN",
        "BIEL",
        "BASEL"
      ],
      "ans": 1
    },
    {
      "q": "Welches Übungs-Passwort ist am sichersten?",
      "opts": [
        "Lukas2015",
        "12345678",
        "Ie4ÄiJ!26 (Merksatz mit Gross/Klein/Zahl/Sonderz.)"
      ],
      "ans": 2
    },
    {
      "q": "Warum sollte man in einem Chat NICHT in GROSSBUCHSTABEN schreiben?",
      "opts": [
        "Es braucht zu viel Akku",
        "Es wirkt wie Anschreien und führt zu Missverständnissen",
        "Es geht technisch nicht"
      ],
      "ans": 1
    }
  ],
  "m4": [
    {
      "q": "Was ist ein Algorithmus?",
      "opts": [
        "Eine eindeutige Schritt-für-Schritt-Anleitung",
        "Ein Computervirus",
        "Ein Bildschirm"
      ],
      "ans": 0
    },
    {
      "q": "Was bedeutet «Debugging»?",
      "opts": [
        "Das Spiel löschen",
        "Fehler im Code Schritt für Schritt suchen und beheben",
        "Schneller tippen"
      ],
      "ans": 1
    },
    {
      "q": "Warum nutzen wir in Scratch eine Schleife («wiederhole 4 mal»)?",
      "opts": [
        "Damit der Code kürzer und übersichtlicher wird",
        "Weil es Pflicht ist",
        "Damit die Figur verschwindet"
      ],
      "ans": 0
    }
  ],
  "m5": [
    {
      "q": "Mit welcher Formel rechnet Excel die Zellen B2 bis B5 zusammen?",
      "opts": [
        "PLUS(B2:B5)",
        "=SUMME(B2:B5)",
        "B2+B5"
      ],
      "ans": 1
    },
    {
      "q": "Warum spielt YouTube oft automatisch das nächste Video ab (Autoplay)?",
      "opts": [
        "Um Strom zu sparen",
        "Damit wir möglichst lange am Bildschirm bleiben",
        "Weil der Computer kaputt ist"
      ],
      "ans": 1
    },
    {
      "q": "Wie verhindert man in Word, dass ein eingefügtes Bild den ganzen Text verschiebt?",
      "opts": [
        "Textumbruch «Quadrat» wählen",
        "Bild löschen",
        "Schriftgrösse 50 wählen"
      ],
      "ans": 0
    }
  ],
  "m6": [
    {
      "q": "Was ist eine «KI-Halluzination»?",
      "opts": [
        "Wenn der Bildschirm flackert",
        "Wenn eine KI selbstbewusst falsche Fakten erfindet",
        "Ein besonders tolles Bild"
      ],
      "ans": 1
    },
    {
      "q": "Darfst du deinen vollen Namen und deine Adresse in einen KI-Chat tippen?",
      "opts": [
        "Ja, immer",
        "Nein, niemals private Daten eingeben!",
        "Nur am Wochenende"
      ],
      "ans": 1
    },
    {
      "q": "Woran erkennt man oft ein KI-generiertes Bild?",
      "opts": [
        "Komische Finger, wirre Schrift auf Schildern oder unlogische Schatten",
        "Es ist immer schwarz-weiss",
        "Es hat keine Pixel"
      ],
      "ans": 0
    }
  ]
};

export const MODULE_STAR_CHALLENGES: Record<string, StarChallenge> = {
  "m0": {
    "profi": {
      "title": "⭐⭐ Profi-Challenge: Windows-Pfad- & Fehler-Detektiv",
      "desc": "Beweise, dass du dich ohne Hilfe blind auf dem Schul-PC zurechtfindest! Beide Aufgaben müssen stimmen.",
      "q1": {
        "label": "1. Welcher dieser Dateinamen ist unter Windows VERBOTEN (Computer gibt Fehlermeldung)?",
        "opts": [
          "Steckbrief_Luchs_2026.docx",
          "Luchs/Foto?.docx",
          "Mein-Lernfilm_FINAL.mp4"
        ],
        "ans": 1,
        "why": "Schrägstrich (/) und Fragezeichen (?) sind unter Windows für Dateinamen verboten!"
      },
      "q2": {
        "label": "2. Du löschst aus Versehen einen ganzen Absatz in Word. Welche Tastenkombination rettet ihn in 1 Sekunde?",
        "opts": [
          "Ctrl + X",
          "Ctrl + Z",
          "Ctrl + P"
        ],
        "ans": 1,
        "why": "Ctrl + Z macht den letzten Schritt sofort rückgängig!"
      }
    },
    "meister": {
      "title": "⭐⭐⭐ Meister-Knacknuss: Speicherplatz-Rechner",
      "desc": "Keine Auswahlknöpfe – hier musst du selbst rechnen und exakt eintragen!",
      "prompt": "Auf deinen USB-Stick kopierst du <strong>12 Fotos</strong> (jedes Foto braucht <strong>4 MB</strong>) und <strong>1 Lernfilm</strong> (braucht <strong>85 MB</strong>). Wie viele MB Speicherplatz brauchst du total? (Nur die Zahl eintippen)",
      "placeholder": "z. B. 120",
      "accepted": [
        "133",
        "133 mb",
        "133mb"
      ],
      "hint": "Rechne zuerst 12 × 4 MB und zähle dann 85 MB dazu!",
      "solutionText": "12 × 4 MB = 48 MB; 48 + 85 = 133 MB."
    }
  },
  "m1": {
    "profi": {
      "title": "⭐⭐ Profi-Challenge: Suchoperator-Kombi",
      "desc": "Normales Googeln kann jeder. Zeige, dass du echte Profi-Suchoperatoren beherrschst!",
      "q1": {
        "label": "1. Du suchst Infos über das Tier «Jaguar», willst aber KEINE Auto-Websites sehen. Was tippst du ein?",
        "opts": [
          "Jaguar ohne Auto",
          "Jaguar -Auto",
          "Jaguar +Auto"
        ],
        "ans": 1,
        "why": "Das Minuszeichen direkt vor dem Wort (-Auto) schliesst alle Treffer mit «Auto» aus!"
      },
      "q2": {
        "label": "2. Du willst nur sichere Ergebnisse direkt von der Kinder-Enzyklopädie Klexikon. Was ergänzt du?",
        "opts": [
          "site:klexikon.zum.de",
          "from:klexikon",
          "www.klexikon?"
        ],
        "ans": 0,
        "why": "Mit site:klexikon.zum.de durchsucht die Suchmaschine ausschliesslich diese eine Website!"
      }
    },
    "meister": {
      "title": "⭐⭐⭐ Meister-Knacknuss: Lizenz-Gericht (CC BY-NC-ND)",
      "desc": "Ein kniffliger Urheberrechts-Fall – genau überlegen!",
      "prompt": "Ein Schüler findet ein Foto mit der Lizenz <strong>CC BY-NC-ND</strong>. Er schneidet den Hintergrund weg (= Bearbeitung) und schreibt keinen Fotografen-Namen dazu. <strong>Wie viele</strong> Lizenz-Regeln hat er verletzt? (Zahl 1, 2, 3 oder 4 eintippen)",
      "placeholder": "Zahl eintippen...",
      "accepted": [
        "2",
        "zwei"
      ],
      "hint": "Schau dir jedes Kürzel an: BY = Name nennen, NC = nicht verkaufen, ND = nicht verändern!",
      "solutionText": "Genau 2 Regeln verletzt: BY (Name fehlt) und ND (Bild wurde verändert/zugeschnitten). NC wurde nicht verletzt, da er es nicht verkauft."
    }
  },
  "m2": {
    "profi": {
      "title": "⭐⭐ Profi-Challenge: Kompression & Clipchamp-Fehler",
      "desc": "Denke wie ein Informatiker und ein Filmregisseur zugleich!",
      "q1": {
        "label": "1. Eine Pixelzeile lautet: 0000111000 (10 Zeichen). Wie lautet die schlaue Kurzschrift (Lauflängenkodierung)?",
        "opts": [
          "4W 3S 3W",
          "5W 3S 2W",
          "4S 3W 3S"
        ],
        "ans": 0,
        "why": "4× Weiss (0), dann 3× Schwarz (1), dann 3× Weiss (0) = 4W 3S 3W!"
      },
      "q2": {
        "label": "2. In Clipchamp versteht man deine Stimme kaum, weil die Hintergrundmusik zu laut ist. Wo drehst du die Musik auf 15 % herunter?",
        "opts": [
          "Im Windows-Papierkorb",
          "Rechts oben bei «Audio» auf der Musik-Spur",
          "Bei der Kamera-Perspektive"
        ],
        "ans": 1,
        "why": "Musik-Spur anklicken → rechts oben «Audio» → Lautstärke auf ca. 15 % regeln!"
      }
    },
    "meister": {
      "title": "⭐⭐⭐ Meister-Knacknuss: Bits & Einzelbilder berechnen",
      "desc": "Zwei echte Rechen-Knacknüsse aus der Computer- und Filmtechnik!",
      "prompt": "Ein Stop-Motion-Lernfilm läuft flüssig mit <strong>24 Bildern pro Sekunde</strong>. Wie viele einzelne Fotos muss dein Team für genau <strong>5 Sekunden</strong> Film fotografieren? (Nur die Zahl eintippen)",
      "placeholder": "Anzahl Fotos...",
      "accepted": [
        "120",
        "120 fotos",
        "120 bilder"
      ],
      "hint": "Rechne 24 Bilder × 5 Sekunden!",
      "solutionText": "24 × 5 = 120 Einzelbilder (und ein 8×8-Pixelbild braucht 64 Bits)."
    }
  },
  "m3": {
    "profi": {
      "title": "⭐⭐ Profi-Challenge: Cäsar-Code & Phishing-Falle",
      "desc": "Knacke die verschlüsselte Nachricht und entlarve die Falle!",
      "q1": {
        "label": "1. Geheime Cäsar-Nachricht (Verschiebung +3, also 3 Buchstaben ZURÜCK im Alphabet): Was bedeutet «ELHO»?",
        "opts": [
          "BERN",
          "BIEL",
          "BASEL"
        ],
        "ans": 1,
        "why": "E→B, L→I, H→E, O→L ergibt genau BIEL!"
      },
      "q2": {
        "label": "2. Eine Nachricht meldet: «GLÜCKWUNSCH! Klicke in 60 Sekunden auf diesen Link und gib dein Passwort ein für 5000 gratis Coins!» Was ist das typische Warnsignal?",
        "opts": [
          "Zeitdruck + Passwort-Abfrage = Phishing!",
          "Das ist ein normales Geschenk",
          "Nur der Schreibfehler"
        ],
        "ans": 0,
        "why": "Künstlicher Zeitdruck + Passwort-Frage sind die 2 sichersten Erkennungszeichen für Phishing!"
      }
    },
    "meister": {
      "title": "⭐⭐⭐ Meister-Knacknuss: Krypto-Knacker (+3)",
      "desc": "Entschlüssle dieses 8-Buchstaben-Geheimwort ohne Hilfe (Verschiebung +3 → gehe bei jedem Buchstaben 3 Schritte im Alphabet ZURÜCK):",
      "prompt": "Geheimcode: <strong class=\"font-mono text-base tracking-widest bg-slate-900 text-emerald-300 px-2.5 py-1 rounded-lg\">SDVVZRUW</strong><br>Wie lautet das echte deutsche Wort? (Gross- oder Kleinschreibung egal)",
      "placeholder": "Entschlüsseltes Wort...",
      "accepted": [
        "passwort"
      ],
      "hint": "S → 3 zurück = P, D → 3 zurück = A, V → 3 zurück = S ...",
      "solutionText": "SDVVZRUW (Verschiebung -3) = PASSWORT!"
    }
  },
  "m4": {
    "profi": {
      "title": "⭐⭐ Profi-Challenge: Scratch-Bug-Chirurgie",
      "desc": "Finde den fiesen Logik-Fehler im Code eines Mitschülers!",
      "q1": {
        "label": "1. Ein Kind setzt «setze Punkte auf 0» AUS VERSEHEN IN die «wiederhole fortlaufend»-Schleife. Was passiert beim Spielen?",
        "opts": [
          "Das Spiel stürzt ab",
          "Die Punkte springen sofort immer wieder auf 0 zurück!",
          "Die Figur läuft rückwärts"
        ],
        "ans": 1,
        "why": "Weil «wiederhole fortlaufend» 30× pro Sekunde läuft, werden die Punkte sofort wieder auf 0 zurückgesetzt!"
      },
      "q2": {
        "label": "2. Eine Schleife sagt: «wiederhole 4 mal: gehe 3er Schritt». Wie viele Schritte geht die Figur insgesamt?",
        "opts": [
          "7 Schritte",
          "12 Schritte",
          "43 Schritte"
        ],
        "ans": 1,
        "why": "4 × 3 = 12 Schritte!"
      }
    },
    "meister": {
      "title": "⭐⭐⭐ Meister-Knacknuss: Koordinaten- & Schleifen-Rechner",
      "desc": "Berechne im Kopf oder auf Papier, wo die Scratch-Figur genau landet!",
      "prompt": "Deine Figur startet bei <strong>x = -40</strong> und <strong>y = 20</strong>. Sie führt diese Schleife aus: <code>wiederhole 5 mal → ändere x um 20, ändere y um -10</code>. Auf welchem <strong>x-Wert</strong> landet sie am Schluss? (Nur die Zahl für x eintippen)",
      "placeholder": "Endwert für x...",
      "accepted": [
        "60",
        "+60",
        "x=60",
        "x = 60"
      ],
      "hint": "Rechne: Start -40 plus (5 × 20). (Und y landet bei 20 - 50 = -30!)",
      "solutionText": "x = -40 + (5 × 20) = -40 + 100 = 60 (und y = 20 + 5 × -10 = -30)."
    }
  },
  "m5": {
    "profi": {
      "title": "⭐⭐ Profi-Challenge: Excel-Formel & Daten-Spuren",
      "desc": "Zeige, dass du Excel-Formeln und Big Data richtig durchschaust!",
      "q1": {
        "label": "1. In Excel stehen deine Stunden in den Zellen B2, B3, B4 und B5. Welche Formel berechnet die Gesamtsumme automatisch?",
        "opts": [
          "SUMME(B2:B5)",
          "=SUMME(B2:B5)",
          "=TOTAL(B2+B5)"
        ],
        "ans": 1,
        "why": "Jede Excel-Formel MUSS mit dem Gleichheitszeichen (=) beginnen: =SUMME(B2:B5)!"
      },
      "q2": {
        "label": "2. Eine kostenlose Taschenlampen-App verlangt Zugriff auf deine Kontakte und deinen GPS-Standort. Warum?",
        "opts": [
          "Weil die Lampe sonst nicht leuchtet",
          "Sie will deine Daten sammeln und verkaufen!",
          "Das ist ein Gesetz"
        ],
        "ans": 1,
        "why": "Eine Taschenlampe braucht weder Kontakte noch GPS – hier bezahlst du mit deinen Daten!"
      }
    },
    "meister": {
      "title": "⭐⭐⭐ Meister-Knacknuss: Daten-Detektiv-Rechnung",
      "desc": "Rechne wie eine Daten-Analystin / ein Daten-Analyst!",
      "prompt": "Eine Smartphone-App speichert jede Minute heimlich <strong>3 GPS-Standortpunkte</strong> von dir. Wie viele Standortpunkte sammelt diese App in genau <strong>1 Stunde</strong>? (Nur die Zahl eintippen)",
      "placeholder": "Anzahl Punkte...",
      "accepted": [
        "180",
        "180 punkte"
      ],
      "hint": "1 Stunde hat 60 Minuten. Rechne 60 × 3!",
      "solutionText": "60 Minuten × 3 Punkte/Min. = 180 GPS-Standortpunkte pro Stunde!"
    }
  },
  "m6": {
    "profi": {
      "title": "⭐⭐ Profi-Challenge: KI-Fakten-Labor",
      "desc": "Lass dich von selbstbewusster KI-Sprache nicht blenden!",
      "q1": {
        "label": "1. Warum erfindet eine KI manchmal falsche Jahreszahlen oder Buchtitel (Halluzinationen)?",
        "opts": [
          "Weil sie absichtlich lügt",
          "Weil sie nur wahrscheinliche nächste Wörter berechnet statt echtes Wissen zu prüfen",
          "Weil das Internet kaputt ist"
        ],
        "ans": 1,
        "why": "Sprach-KIs sind Wort-Vorhersage-Maschinen – sie prüfen Fakten nicht automatisch!"
      },
      "q2": {
        "label": "2. Welche Angabe darfst du NIEMALS in einen KI-Chat tippen?",
        "opts": [
          "«Erkläre mir den Wasserkreislauf einfach»",
          "Deinen vollen Namen, deine Adresse oder ein Foto von deiner Klasse",
          "«Stelle mir 3 Übungsfragen zu Nomen»"
        ],
        "ans": 1,
        "why": "Persönliche Daten und Fotos gehören niemals in einen öffentlichen KI-Chat!"
      }
    },
    "meister": {
      "title": "⭐⭐⭐ Meister-Knacknuss: Zeit-Bilanz & Halluzinations-Check",
      "desc": "Überlege kritisch: Wann spart KI wirklich Zeit?",
      "prompt": "Eine KI schreibt dir eine Antwort in <strong>2 Minuten</strong> schneller als du selbst, baut aber 3 Fehler ein. Du brauchst <strong>5 Minuten</strong>, um alle Fehler im Lexikon zu korrigieren. Wie viele Minuten hast du am Ende <strong>verloren</strong>? (Nur die Zahl eintippen)",
      "placeholder": "Verlorene Minuten...",
      "accepted": [
        "3",
        "3 min",
        "3 minuten"
      ],
      "hint": "Vergleiche 5 Minuten Korrekturzeit mit 2 Minuten Zeitgewinn!",
      "solutionText": "5 Minuten Korrektur minus 2 Minuten Gewinn = 3 Minuten verloren! Deshalb lohnt sich gutes Prüfen und präzises Prompten."
    }
  }
};
