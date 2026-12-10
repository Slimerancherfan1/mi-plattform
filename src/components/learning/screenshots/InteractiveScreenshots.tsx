import { useAppStore } from '../../../store/useAppStore';
import type { ScreenshotType } from '../../../types/curriculum';

export function WindowsExplorerScreenshot() {
  const activePin = useAppStore((s) => s.ui.winActivePin);
  const setWinActivePin = useAppStore((s) => s.setWinActivePin);

  const pins: Record<number, string> = {
    1: '① «+ Neu» → «Ordner»: Hier klickst du drauf, um sofort einen neuen gelben Ordner zu erstellen!',
    2: '② Adressleiste: Hier siehst du immer genau, wo du gerade bist (z. B. Dieser PC > Dokumente > MI_5Klasse).',
    3: '③ Linke Spalte: Klicke hier auf «Downloads» für heruntergeladene Bilder oder auf «Dokumente» für deine Word-Texte.',
    4: '④ Ordner-Inhalt: Hier liegen deine 3 Unterordner. Mit einem Doppelklick öffnest du einen Ordner!'
  };

  return (
    <div className="rounded-2xl overflow-hidden border border-slate-300 shadow-md bg-[#f3f3f3] text-slate-900 select-none">
      {/* Windows 11 Titelleiste */}
      <div className="bg-[#e8edf5] px-3 py-2 flex items-center justify-between border-b border-slate-300">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
          <span className="px-2.5 py-1 rounded-t-lg bg-white border border-b-0 border-slate-300 flex items-center gap-1.5">
            📁 MI_5Klasse
          </span>
          <span className="text-slate-400">+</span>
        </div>
        <div className="flex items-center gap-3 text-xs text-slate-500 font-bold">
          <span>—</span>
          <span>▢</span>
          <span>✕</span>
        </div>
      </div>

      {/* Windows 11 Werkzeugleiste */}
      <div className="bg-[#f9fafb] px-3 py-2 flex flex-wrap items-center gap-3 border-b border-slate-200 text-xs">
        <button
          type="button"
          onClick={() => setWinActivePin(1)}
          className="relative inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-slate-300 hover:bg-indigo-50 font-semibold cursor-pointer"
        >
          <span className="text-indigo-600 font-black">⊕</span> Neu ▾
          <span className="hotspot-pin -top-2 -right-2 absolute w-5 h-5 rounded-full bg-rose-600 text-white text-[10px] font-black flex items-center justify-center">
            1
          </span>
        </button>
        <span className="text-slate-400">✂️</span>
        <span className="text-slate-400">📋</span>
        <span className="text-slate-400">✏️ Umbenennen</span>
        <span className="text-slate-400">🗑️</span>
      </div>

      {/* Adressleiste */}
      <div className="bg-white px-3 py-1.5 flex items-center gap-2 border-b border-slate-200 text-xs">
        <span className="text-slate-400">← → ↑</span>
        <button
          type="button"
          onClick={() => setWinActivePin(2)}
          className="relative flex-1 text-left px-2.5 py-1 rounded-md bg-slate-50 border border-slate-200 text-slate-700 font-medium hover:border-indigo-400 cursor-pointer"
        >
          💻 Dieser PC &nbsp;›&nbsp; 📄 Dokumente &nbsp;›&nbsp; 📁 <strong>MI_5Klasse</strong>
          <span className="hotspot-pin -top-2 right-2 absolute w-5 h-5 rounded-full bg-rose-600 text-white text-[10px] font-black flex items-center justify-center">
            2
          </span>
        </button>
      </div>

      {/* Inhalt: Linke Spalte + Rechte Ordner */}
      <div className="grid grid-cols-12 bg-white min-h-[165px]">
        <div className="col-span-5 sm:col-span-4 border-r border-slate-200 p-2.5 space-y-1 text-xs relative">
          <button
            type="button"
            onClick={() => setWinActivePin(3)}
            className="hotspot-pin top-2 right-2 absolute w-5 h-5 rounded-full bg-rose-600 text-white text-[10px] font-black flex items-center justify-center cursor-pointer"
          >
            3
          </button>
          <div className="px-2 py-1 rounded hover:bg-slate-100 text-slate-600">🖥️ Desktop</div>
          <div className="px-2 py-1 rounded bg-sky-50 border border-sky-200 font-bold text-sky-900">
            ⬇️ Downloads
          </div>
          <div className="px-2 py-1 rounded bg-indigo-50 border border-indigo-200 font-bold text-indigo-900">
            📄 Dokumente
          </div>
          <div className="px-2 py-1 rounded hover:bg-slate-100 text-slate-600">🖼️ Bilder</div>
          <div className="px-2 py-1 rounded hover:bg-slate-100 text-slate-600">🗑️ Papierkorb</div>
        </div>
        <div className="col-span-7 sm:col-span-8 p-3 relative">
          <button
            type="button"
            onClick={() => setWinActivePin(4)}
            className="hotspot-pin top-2 right-2 absolute w-5 h-5 rounded-full bg-rose-600 text-white text-[10px] font-black flex items-center justify-center cursor-pointer"
          >
            4
          </button>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
            <div className="p-2.5 rounded-xl bg-amber-50/70 border border-amber-200 text-center">
              <div className="text-2xl">📁</div>
              <div className="text-[11px] font-bold text-slate-800 truncate mt-1">
                01_Bilder_und_Fotos
              </div>
            </div>
            <div className="p-2.5 rounded-xl bg-amber-50/70 border border-amber-200 text-center">
              <div className="text-2xl">📁</div>
              <div className="text-[11px] font-bold text-slate-800 truncate mt-1">
                02_Texte_und_Steckbriefe
              </div>
            </div>
            <div className="p-2.5 rounded-xl bg-amber-50/70 border border-amber-200 text-center">
              <div className="text-2xl">📁</div>
              <div className="text-[11px] font-bold text-slate-800 truncate mt-1">
                03_Lernfilm_und_Projekte
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Erklär-Balken für den angeklickten Pin */}
      <div className="bg-slate-900 text-white px-4 py-2.5 text-xs flex items-center justify-between gap-2">
        <span>{pins[activePin] || pins[1]}</span>
        <span className="text-[10px] text-slate-400 shrink-0">Klicke auf ① ② ③ ④!</span>
      </div>
    </div>
  );
}

export function WordRibbonScreenshot() {
  return (
    <div className="rounded-2xl overflow-hidden border border-slate-300 shadow-sm bg-white text-xs select-none">
      <div className="bg-[#2b579a] text-white px-3 py-1.5 flex items-center justify-between font-semibold">
        <div className="flex items-center gap-3">
          <span className="px-2 py-0.5 rounded bg-white/20">💾 Speichern (Ctrl+S)</span>
          <span>↩️ Rückgängig (Ctrl+Z)</span>
        </div>
        <span className="text-[11px] opacity-90">2026-12_Vorname_Test.docx – Word</span>
      </div>
      <div className="bg-slate-100 px-3 py-1.5 flex flex-wrap items-center gap-4 border-b border-slate-200 text-slate-700 font-semibold">
        <span>Datei</span>
        <span className="text-[#2b579a] border-b-2 border-[#2b579a] pb-0.5">Start</span>
        <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-300">
          Einfügen → Bilder → Dieses Gerät
        </span>
        <span>Layout</span>
      </div>
      <div className="p-3.5 bg-slate-50 flex flex-wrap items-center gap-3">
        <div className="px-3 py-1.5 rounded-lg bg-white border border-slate-200">
          <strong>F</strong> (Fett) · <em>K</em> · <u>U</u>
        </div>
        <div className="px-3 py-1.5 rounded-lg bg-white border border-slate-200">
          Schrift: Calibri · Grösse: 12
        </div>
        <div className="px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-300 text-emerald-900 font-bold">
          🖼️ Bild-Layout: «Quadrat» wählen!
        </div>
      </div>
    </div>
  );
}

export function PixabayScreenshot() {
  return (
    <div className="rounded-2xl overflow-hidden border border-slate-300 shadow-sm bg-white text-xs select-none">
      <div className="bg-slate-100 px-3 py-1.5 border-b border-slate-200 flex items-center gap-2 text-slate-600">
        <span>🔒</span>
        <span className="bg-white px-2.5 py-0.5 rounded-full border text-[11px] flex-1">
          pixabay.com/de/images/search/rotfuchs/
        </span>
      </div>
      <div className="p-3.5 space-y-3">
        <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-between gap-2">
          <span className="font-bold text-rose-800">
            🚫 Obere Reihe: «Gesponserte Bilder / iStock»
          </span>
          <span className="text-[11px] text-rose-700 font-semibold">
            Überspringen! (Kostet Geld)
          </span>
        </div>
        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="font-bold text-emerald-900">
              ✅ Weiter unten: Kostenlose Pixabay-Fotos
            </div>
            <div className="text-[11px] text-emerald-800 mt-0.5">
              Oben links steht der Name (z. B. <em>Hans</em>) → abschreiben für Bildquelle!
            </div>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-bold text-center shrink-0">
            ⬇️ Download → 1280×853 (Gratis!)
          </div>
        </div>
      </div>
    </div>
  );
}

export function WordSteckbriefExample() {
  return (
    <div className="rounded-2xl overflow-hidden border border-slate-300 shadow-lg bg-[#dfe3eb] text-xs select-none">
      <div className="bg-[#2b579a] text-white px-3 py-2 flex items-center justify-between font-semibold">
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded bg-white/20 font-black">W</span>
          <span>Steckbrief_Lukas_Rotfuchs.docx – Microsoft Word</span>
        </div>
        <span className="text-[11px] opacity-90">Seitenlayout · A4 Hochformat</span>
      </div>
      <div className="bg-white px-3 py-1.5 flex flex-wrap items-center gap-2.5 border-b border-slate-200 text-[11px] font-semibold text-slate-700">
        <span className="text-[#2b579a] border-b-2 border-[#2b579a]">Start</span>
        <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-300">
          Einfügen → Formen (Titel-Balken)
        </span>
        <span className="px-2 py-0.5 rounded bg-sky-100 text-sky-900 border border-sky-300">
          Einfügen → Tabelle (2×4 Fakten)
        </span>
        <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-900 border border-emerald-300">
          Bild → Layout «Quadrat»
        </span>
      </div>
      <div className="p-4 sm:p-5 flex justify-center">
        <div className="bg-white w-full max-w-xl rounded-md border border-slate-300 shadow-md overflow-hidden">
          <div className="bg-gradient-to-r from-emerald-800 to-teal-700 text-white px-5 py-4 flex items-center justify-between">
            <div>
              <div className="text-[10px] uppercase tracking-widest text-emerald-200 font-bold">
                Tier-Steckbrief · 5. Klasse Plänke
              </div>
              <div className="text-xl font-black tracking-tight mt-0.5">
                Der Rotfuchs (Vulpes vulpes)
              </div>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center text-3xl">
              🦊
            </div>
          </div>
          <div className="p-5 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
              <div className="sm:col-span-7">
                <div className="text-[10px] font-bold text-indigo-600 mb-1">
                  ↓ Einfügen → Tabelle (2 Spalten, 4 Zeilen)
                </div>
                <table className="w-full text-xs border-collapse border border-slate-200">
                  <tbody>
                    <tr className="bg-emerald-50/70">
                      <td className="border border-slate-200 px-2.5 py-1.5 font-bold text-emerald-900">
                        🌲 Lebensraum
                      </td>
                      <td className="border border-slate-200 px-2.5 py-1.5">
                        Wälder, Wiesen &amp; Stadtrand Biel
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-slate-200 px-2.5 py-1.5 font-bold text-emerald-900">
                        🍖 Nahrung
                      </td>
                      <td className="border border-slate-200 px-2.5 py-1.5">
                        Mäuse, Beeren, Regenwürmer
                      </td>
                    </tr>
                    <tr className="bg-emerald-50/70">
                      <td className="border border-slate-200 px-2.5 py-1.5 font-bold text-emerald-900">
                        📏 Grösse
                      </td>
                      <td className="border border-slate-200 px-2.5 py-1.5">
                        ca. 60–75 cm (+ 40 cm Schwanz)
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-slate-200 px-2.5 py-1.5 font-bold text-emerald-900">
                        ⚡ Tempo
                      </td>
                      <td className="border border-slate-200 px-2.5 py-1.5">Bis zu 50 km/h schnell</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="sm:col-span-5">
                <div className="relative rounded-xl bg-gradient-to-br from-amber-100 via-orange-100 to-emerald-100 border-2 border-indigo-400 p-4 text-center shadow-xs">
                  <span className="absolute -top-2.5 right-2 px-2 py-0.5 rounded bg-indigo-600 text-white text-[9px] font-bold">
                    📐 Layout: Quadrat
                  </span>
                  <div className="text-5xl my-2">🦊</div>
                  <div className="text-[10px] font-bold text-amber-950">
                    Freies Foto von Pixabay
                  </div>
                </div>
                <div className="text-[10px] text-slate-500 italic mt-1">
                  Bild: Hans / Pixabay, CC0 (9 pt Kursiv)
                </div>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-amber-50 border-l-4 border-amber-500 text-xs text-amber-950">
              <strong>💡 Wusstest du schon?</strong> Der Rotfuchs hat ein so feines Gehör, dass er
              eine Maus sogar unter einer 30 cm dicken Schneedecke rascheln hört – und dann im hohen
              «Mäusesprung» genau dort landet!
            </div>
            <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-[10px] text-slate-400">
              <span>Textquellen: klexikon.zum.de &amp; helles-koepfchen.de</span>
              <span>Erstellt von Lukas · 5. Kl.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ScratchEditorScreenshot() {
  return (
    <div className="rounded-2xl overflow-hidden border-2 border-[#4d97ff] bg-white shadow-md text-xs select-none">
      <div className="bg-[#4d97ff] text-white px-3.5 py-2 flex items-center justify-between gap-2">
        <div className="flex items-center gap-3 font-extrabold">
          <span className="text-sm">🐱 SCRATCH</span>
          <span className="px-2 py-0.5 rounded bg-amber-400 text-slate-900 font-black">
            ① 🌐 Deutsch
          </span>
          <span className="px-2 py-0.5 rounded bg-emerald-400 text-slate-900 font-black">
            ⑥ Datei ▾
          </span>
          <span className="hidden sm:inline opacity-85 font-semibold">Bearbeiten</span>
        </div>
        <span className="text-[11px] bg-white/20 px-2 py-0.5 rounded-full font-bold">
          KEIN Login nötig!
        </span>
      </div>
      <div className="grid grid-cols-12 min-h-[210px]">
        <div className="col-span-3 bg-slate-50 border-r border-slate-200 p-2 space-y-1.5">
          <div className="text-[10px] font-black text-indigo-700 mb-1">② Block-Farben</div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#4C97FF]" />
            <span>Bewegung</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#9966FF]" />
            <span>Aussehen</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#CF63CF]" />
            <span>Klang</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#FFBF00]" />
            <span>Ereignisse</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#FFAB19]" />
            <span>Steuerung</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#5CB1D6]" />
            <span>Fühlen</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#FF8C1A]" />
            <span>Variablen</span>
          </div>
        </div>
        <div className="col-span-5 bg-white border-r border-slate-200 p-3 flex flex-col justify-between">
          <div className="text-[10px] font-black text-indigo-700">
            ③ Skript-Fläche (Hier Blöcke zusammenstecken!)
          </div>
          <div className="my-auto py-3 space-y-1">
            <div>
              <span className="sb-block sb-hat sb-event">Wenn ⚑ angeklickt wird</span>
            </div>
            <div>
              <span className="sb-block sb-motion">
                gehe zu x: <span className="sb-pill">0</span> y: <span className="sb-pill">0</span>
              </span>
            </div>
            <div>
              <span className="sb-block sb-looks">
                sage <span className="sb-pill">Los geht&apos;s!</span> für{' '}
                <span className="sb-pill">2</span> Sek.
              </span>
            </div>
          </div>
          <div className="text-[10px] text-slate-400">
            Blöcke links greifen &amp; hier einrasten lassen
          </div>
        </div>
        <div className="col-span-4 bg-slate-50 p-2.5 flex flex-col justify-between gap-2">
          <div className="bg-white border-2 border-slate-200 rounded-xl p-2 text-center space-y-1.5">
            <div className="flex items-center justify-between text-[10px] font-bold">
              <span className="text-emerald-600">④ ⚑ Start · 🛑 Stopp</span>
              <span className="text-slate-400">x:0 y:0</span>
            </div>
            <div className="h-16 rounded-lg bg-gradient-to-b from-sky-100 to-emerald-100 flex items-center justify-center text-3xl">
              🐱
            </div>
          </div>
          <div className="grid grid-cols-2 gap-1.5 text-[10px] font-bold">
            <div className="p-1.5 rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-900 text-center">
              ⑤ Figur wählen 🐱+
            </div>
            <div className="p-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 text-center">
              ⑤ Bühnenbild 🖼️+
            </div>
          </div>
        </div>
      </div>
      <div className="bg-slate-100 px-3.5 py-2 border-t text-[11px] text-slate-700 flex flex-wrap gap-x-4 gap-y-1">
        <span>
          <strong>①</strong> Sprache auf Deutsch stellen
        </span>
        <span>
          <strong>②</strong> Farbige Blöcke auswählen
        </span>
        <span>
          <strong>⑤</strong> Unten rechts Figur &amp; Hintergrund
        </span>
        <span>
          <strong>⑥</strong> Datei → Auf deinem Computer speichern (.sb3)
        </span>
      </div>
    </div>
  );
}

export function ClipchampScreenshot() {
  return (
    <div className="rounded-2xl overflow-hidden border border-slate-700 shadow-lg bg-[#16161e] text-white text-xs select-none">
      <div className="bg-[#1e1e2b] px-3 py-2 flex items-center justify-between border-b border-slate-700">
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded bg-violet-600 font-black">▶</span>
          <span className="font-bold">Microsoft Clipchamp – Lernfilm_Name1_Name2</span>
        </div>
        <span className="px-3 py-1 rounded-lg bg-violet-600 font-bold text-[11px]">
          ⑦ Exportieren → 720p
        </span>
      </div>
      <div className="grid grid-cols-12 min-h-[150px] border-b border-slate-700">
        <div className="col-span-4 sm:col-span-3 bg-[#1a1a25] p-2.5 border-r border-slate-700 space-y-2">
          <div className="p-2 rounded-lg bg-violet-600 text-center font-bold text-[11px]">
            ① Medien importieren
          </div>
          <div className="p-1.5 rounded bg-slate-800 text-[10px] text-slate-300">
            🎬 Szene1_Titel.mp4
          </div>
          <div className="p-1.5 rounded bg-slate-800 text-[10px] text-slate-300">
            🎬 Szene2_Erklaerung.mp4
          </div>
          <div className="p-1.5 rounded bg-slate-800 text-[10px] text-slate-300">
            🎬 Szene3_Merksatz.mp4
          </div>
          <div className="p-1.5 rounded bg-amber-500/20 border border-amber-400/50 text-amber-300 text-[10px] font-bold">
            ⑤ Text → Titel einfügen
          </div>
        </div>
        <div className="col-span-8 sm:col-span-9 p-4 flex flex-col items-center justify-center bg-[#0f0f15]">
          <div className="w-full max-w-xs aspect-video rounded-lg bg-slate-800 border border-slate-600 flex flex-col items-center justify-center p-3 text-center">
            <span className="text-2xl mb-1">🎥</span>
            <span className="text-xs font-bold text-white">Vorschau-Fenster (Querformat 16:9)</span>
            <span className="text-[10px] text-slate-400 mt-1">
              ⑥ Leertaste drücken = Abspielen &amp; Ton prüfen!
            </span>
          </div>
        </div>
      </div>
      <div className="p-3 bg-[#1a1a25] space-y-2">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-bold text-slate-300">
            ② Zeitachse (Clips per Drag &amp; Drop hierher ziehen):
          </span>
          <span className="px-2 py-0.5 rounded bg-rose-500/20 border border-rose-400 text-rose-300 font-bold">
            ④ ✂️ Teilen (Wackler wegschneiden)
          </span>
        </div>
        <div className="grid grid-cols-3 gap-1.5 pt-1">
          <div className="p-2 rounded-lg bg-sky-600/80 border-x-4 border-emerald-400 text-[10px] font-bold text-center">
            Szene 1 (0:00–0:10)
            <br />
            <span className="font-normal opacity-80">③ Grünen Rand ziehen</span>
          </div>
          <div className="p-2 rounded-lg bg-indigo-600/80 border-x-4 border-emerald-400 text-[10px] font-bold text-center">
            Szene 2 (0:10–0:30)
            <br />
            <span className="font-normal opacity-80">Erklärung &amp; Beispiel</span>
          </div>
          <div className="p-2 rounded-lg bg-emerald-600/80 border-x-4 border-emerald-400 text-[10px] font-bold text-center">
            Szene 3 (0:30–0:40)
            <br />
            <span className="font-normal opacity-80">Merksatz &amp; Schluss</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PowerPointPerspektivenExample() {
  return (
    <div className="rounded-2xl overflow-hidden border border-slate-300 shadow-md bg-[#f3f2f1] text-xs select-none">
      <div className="bg-[#b7472a] text-white px-3 py-2 flex items-center justify-between font-semibold">
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded bg-white/20 font-bold">P</span>
          <span>Perspektiven_Vorname.pptx – PowerPoint</span>
        </div>
        <span className="text-[11px] opacity-85">2 Folien · Querformat</span>
      </div>
      <div className="bg-white px-3 py-1.5 flex flex-wrap items-center gap-3 border-b text-[11px] font-semibold text-slate-700">
        <span className="text-[#b7472a] border-b-2 border-[#b7472a]">Start → Neue Folie</span>
        <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-300">
          Einfügen → Bilder → Dieses Gerät
        </span>
        <span>Einfügen → Textfeld</span>
      </div>
      <div className="p-4 grid grid-cols-12 gap-3 items-start">
        <div className="col-span-3 space-y-2 hidden sm:block">
          <div className="p-2 rounded bg-white border-2 border-[#b7472a] text-[10px] font-bold text-center">
            Folie 1
            <br />
            <span className="font-normal text-slate-500">Fotovergleich</span>
          </div>
          <div className="p-2 rounded bg-white border text-[10px] text-slate-500 text-center">
            Folie 2
            <br />
            Erklärung
          </div>
        </div>
        <div className="col-span-12 sm:col-span-9 bg-white rounded-xl border border-slate-300 p-4 shadow-sm space-y-3">
          <div className="text-sm font-black text-slate-900 text-center">
            Vogel- vs. Froschperspektive (Motiv: Rucksack)
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-lg bg-sky-50 border border-sky-200 text-center">
              <div className="text-xs font-bold text-sky-900 mb-1">🦅 Vogelperspektive</div>
              <div className="h-16 rounded bg-white border flex items-center justify-center text-xs text-slate-500">
                [Dein Foto von oben]
              </div>
              <div className="text-[10px] text-slate-600 mt-1">Wirkt kleiner &amp; überschaubar</div>
            </div>
            <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-center">
              <div className="text-xs font-bold text-emerald-900 mb-1">🐸 Froschperspektive</div>
              <div className="h-16 rounded bg-white border flex items-center justify-center text-xs text-slate-500">
                [Dein Foto von unten]
              </div>
              <div className="text-[10px] text-slate-600 mt-1">Wirkt riesig &amp; mutig</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PowerPointNetiquetteExample() {
  return (
    <div className="rounded-2xl overflow-hidden border border-slate-300 shadow-md bg-[#f3f2f1] text-xs select-none">
      <div className="bg-[#b7472a] text-white px-3 py-2 flex items-center justify-between font-semibold">
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded bg-white/20 font-bold">P</span>
          <span>Netiquette_Plakat_Vorname.pptx – PowerPoint</span>
        </div>
        <span className="text-[11px] opacity-85">1 Plakat-Folie</span>
      </div>
      <div className="bg-white px-3 py-1.5 flex flex-wrap items-center gap-3 border-b text-[11px] font-semibold text-slate-700">
        <span>Entwurf → Hintergrund formatieren</span>
        <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-300">
          Einfügen → Formen (Rechteck)
        </span>
        <span>Datei → Speichern unter</span>
      </div>
      <div className="p-4 flex justify-center">
        <div className="w-full max-w-md rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white p-4 shadow-sm space-y-2">
          <div className="text-center font-black text-sm">📱 Unsere 5 Klassenchat-Regeln</div>
          <div className="grid grid-cols-1 gap-1.5 text-[11px]">
            <div className="bg-white/15 px-3 py-1.5 rounded-lg">
              1. Wir fragen immer zuerst, bevor wir Fotos von anderen schicken.
            </div>
            <div className="bg-white/15 px-3 py-1.5 rounded-lg">
              2. Wir schreiben nicht in GROSSBUCHSTABEN (= Schreien).
            </div>
            <div className="bg-white/15 px-3 py-1.5 rounded-lg">
              3. Nach 20:00 Uhr schreiben wir keine Nachrichten mehr.
            </div>
            <div className="bg-white/15 px-3 py-1.5 rounded-lg">
              4. Wir bleiben freundlich und schliessen niemanden aus.
            </div>
            <div className="bg-white/15 px-3 py-1.5 rounded-lg">
              5. Bei Streit reden wir persönlich auf dem Pausenplatz.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ExcelMediaExample() {
  return (
    <div className="rounded-2xl overflow-hidden border border-slate-300 shadow-md bg-[#f3f2f1] text-xs select-none">
      <div className="bg-[#217346] text-white px-3 py-2 flex items-center justify-between font-semibold">
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded bg-white/20 font-bold">X</span>
          <span>Medienkonsum_Vorname.xlsx – Excel</span>
        </div>
        <span className="text-[11px] opacity-85">Tabelle + Kreisdiagramm</span>
      </div>
      <div className="bg-white px-3 py-1.5 flex flex-wrap items-center gap-3 border-b text-[11px] font-semibold text-slate-700">
        <span className="font-mono bg-slate-100 px-2 py-0.5 rounded border">fx =SUMME(B2:B5)</span>
        <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-900 border border-emerald-300">
          Einfügen → Kreisdiagramm
        </span>
      </div>
      <div className="p-4 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center bg-white">
        <div className="sm:col-span-7 overflow-x-auto">
          <table className="w-full border-collapse text-xs font-mono">
            <thead>
              <tr className="bg-slate-100 text-slate-500">
                <th className="border px-2 py-1 w-8" />
                <th className="border px-2 py-1">A</th>
                <th className="border px-2 py-1">B</th>
              </tr>
            </thead>
            <tbody>
              <tr className="bg-emerald-50 font-bold">
                <td className="border px-2 py-1 text-slate-400">1</td>
                <td className="border px-2 py-1">Bereich</td>
                <td className="border px-2 py-1">Stunden</td>
              </tr>
              <tr>
                <td className="border px-2 py-1 text-slate-400">2</td>
                <td className="border px-2 py-1">Schlaf</td>
                <td className="border px-2 py-1 text-right">10</td>
              </tr>
              <tr>
                <td className="border px-2 py-1 text-slate-400">3</td>
                <td className="border px-2 py-1">Schule &amp; HA</td>
                <td className="border px-2 py-1 text-right">6</td>
              </tr>
              <tr>
                <td className="border px-2 py-1 text-slate-400">4</td>
                <td className="border px-2 py-1">Bewegung &amp; Freunde</td>
                <td className="border px-2 py-1 text-right">6</td>
              </tr>
              <tr>
                <td className="border px-2 py-1 text-slate-400">5</td>
                <td className="border px-2 py-1">Bildschirmzeit</td>
                <td className="border px-2 py-1 text-right">2</td>
              </tr>
              <tr className="bg-amber-50 font-bold">
                <td className="border px-2 py-1 text-slate-400">6</td>
                <td className="border px-2 py-1">Total</td>
                <td className="border px-2 py-1 text-right text-emerald-700">
                  =SUMME(B2:B5) → 24
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="sm:col-span-5 flex flex-col items-center justify-center">
          <svg viewBox="0 0 100 100" className="w-28 h-28">
            <circle
              r="25"
              cx="50"
              cy="50"
              fill="transparent"
              stroke="#6366f1"
              strokeWidth="50"
              strokeDasharray="65.4 157.1"
              transform="rotate(-90 50 50)"
            />
            <circle
              r="25"
              cx="50"
              cy="50"
              fill="transparent"
              stroke="#0ea5e9"
              strokeWidth="50"
              strokeDasharray="39.3 157.1"
              strokeDashoffset="-65.4"
              transform="rotate(-90 50 50)"
            />
            <circle
              r="25"
              cx="50"
              cy="50"
              fill="transparent"
              stroke="#10b981"
              strokeWidth="50"
              strokeDasharray="39.3 157.1"
              strokeDashoffset="-104.7"
              transform="rotate(-90 50 50)"
            />
            <circle
              r="25"
              cx="50"
              cy="50"
              fill="transparent"
              stroke="#f59e0b"
              strokeWidth="50"
              strokeDasharray="13.1 157.1"
              strokeDashoffset="-144"
              transform="rotate(-90 50 50)"
            />
          </svg>
          <div className="text-[10px] text-slate-500 mt-1 text-center">
            So sieht dein Excel-Kreisdiagramm aus!
          </div>
        </div>
      </div>
    </div>
  );
}

const SCREENSHOT_TITLES: Record<ScreenshotType, string> = {
  windows: '📸 So sieht der Windows-Explorer auf deinem PC aus (klicke auf ① ② ③ ④):',
  word: '📸 So sieht die Menüleiste in Microsoft Word aus:',
  pixabay: '📸 So findest du auf Pixabay kostenlose Bilder ohne Login:',
  word_steckbrief:
    '📸 Word-Musterbeispiel: So sieht dein fertiger Tier-Steckbrief in Microsoft Word aus:',
  ppt_persp: '📸 PowerPoint-Muster: So gestaltest du deine Perspektiven-Folie:',
  ppt_netiquette: '📸 PowerPoint-Muster: So sieht dein 1-Folien-Netiquette-Plakat aus:',
  excel_media:
    '📸 Excel-Muster: So baust du deine 24-Stunden-Tabelle mit =SUMME und Kreisdiagramm:',
  clipchamp: '📸 Clipchamp-Schnitt-Anleitung (Windows): Alle 7 Klicks im Überblick:',
  scratch_ui: '📸 Scratch-Oberfläche im Überblick (alle 6 wichtigen Stellen):'
};

export function ScreenshotShowcase({ type }: { type?: ScreenshotType }) {
  if (!type) return null;
  const title = SCREENSHOT_TITLES[type];

  return (
    <div className="space-y-1.5">
      <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500">{title}</div>
      {type === 'windows' && <WindowsExplorerScreenshot />}
      {type === 'word' && <WordRibbonScreenshot />}
      {type === 'pixabay' && <PixabayScreenshot />}
      {type === 'word_steckbrief' && <WordSteckbriefExample />}
      {type === 'ppt_persp' && <PowerPointPerspektivenExample />}
      {type === 'ppt_netiquette' && <PowerPointNetiquetteExample />}
      {type === 'excel_media' && <ExcelMediaExample />}
      {type === 'clipchamp' && <ClipchampScreenshot />}
      {type === 'scratch_ui' && <ScratchEditorScreenshot />}
    </div>
  );
}
