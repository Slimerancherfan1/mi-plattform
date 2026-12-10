import { playGameSfx } from '../../../services/sfx';
import { useAppStore } from '../../../store/useAppStore';
import type { WidgetProps } from './CustomTaskWidget';
import { FileUploadBox } from './FileUploadBox';

export function ScratchStep1Widget({ student, stage }: WidgetProps) {
  const updateStageData = useAppStore((s) => s.updateStageData);
  const stData = student.progress.stages?.[stage.id]?.data || {};
  const extOk = stData.ext === '.sb3';

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-bold mb-1">
            1. Name deiner gewählten Spielfigur:
          </label>
          <input
            type="text"
            value={String(stData.fig || '')}
            onChange={(e) => updateStageData(student.id, stage.id, { fig: e.target.value })}
            placeholder="z. B. Weltraum-Katze, Pinguin..."
            className="w-full px-3 py-2 text-sm rounded-xl border outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">2. Dein gewähltes Bühnenbild:</label>
          <input
            type="text"
            value={String(stData.bg || '')}
            onChange={(e) => updateStageData(student.id, stage.id, { bg: e.target.value })}
            placeholder="z. B. Stars, Underwater, Forest..."
            className="w-full px-3 py-2 text-sm rounded-xl border outline-none"
          />
        </div>
      </div>

      <div className="p-4 rounded-xl bg-slate-50 border space-y-2">
        <div className="text-xs font-bold">
          3. Speicher-Check: Welche Dateiendung hat dein gespeichertes Scratch-Projekt?
        </div>
        <div className="flex flex-wrap gap-2">
          {['.docx', '.sb3', '.mp4'].map((ext) => (
            <button
              key={ext}
              type="button"
              onClick={() => {
                playGameSfx('click');
                updateStageData(student.id, stage.id, { ext });
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                stData.ext === ext
                  ? ext === '.sb3'
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-rose-600 text-white border-rose-600'
                  : 'bg-white border-slate-300'
              }`}
            >
              {ext} {stData.ext === ext ? (ext === '.sb3' ? '✅ Richtig!' : '❌ Nein') : ''}
            </button>
          ))}
        </div>
        {extOk && (
          <div className="text-xs font-bold text-emerald-700">
            ✅ Genau! Scratch-3-Dateien heissen immer .sb3!
          </div>
        )}
      </div>
    </div>
  );
}

export function ScratchStep2Widget({ student, stage }: WidgetProps) {
  const updateStageData = useAppStore((s) => s.updateStageData);
  const addToast = useAppStore((s) => s.addToast);
  const stData = student.progress.stages?.[stage.id]?.data || {};

  const cx = Number(stData.cx ?? 0);
  const cy = Number(stData.cy ?? 0);
  const tx = Number(stData.tx ?? 20);
  const ty = Number(stData.ty ?? 10);
  const hits = Number(stData.hits ?? 0);

  const moveXY = (axis: 'x' | 'y', delta: number) => {
    const nx = axis === 'x' ? Math.max(-40, Math.min(40, cx + delta)) : cx;
    const ny = axis === 'y' ? Math.max(-30, Math.min(30, cy + delta)) : cy;
    const patch: Record<string, unknown> = { cx: nx, cy: ny };
    if (nx === tx && ny === ty) {
      const nextHits = hits + 1;
      const spots = [
        [-30, 20],
        [30, -20],
        [-20, -20],
        [20, 20]
      ];
      const pick = spots[nextHits % spots.length];
      patch.hits = nextHits;
      patch.tx = pick[0];
      patch.ty = pick[1];
      playGameSfx('coin');
      addToast('⭐ Stern getroffen! Koordinaten verstanden!', 'success');
    } else {
      playGameSfx('click');
    }
    updateStageData(student.id, stage.id, patch);
  };

  return (
    <div className="space-y-4">
      <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-200 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs font-extrabold text-indigo-900">
            🎯 Interaktiver x/y-Koordinaten-Simulator (Steuere 🐱 zum Stern ⭐!)
          </div>
          <span
            className={`px-2.5 py-0.5 rounded-full text-xs font-extrabold ${
              hits >= 2 ? 'bg-emerald-100 text-emerald-800' : 'bg-white text-indigo-700 border'
            }`}
          >
            Treffer: {hits} / 2 {hits >= 2 ? '✅' : ''}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
          <div className="relative h-44 rounded-xl bg-white border-2 border-indigo-200 overflow-hidden">
            <div className="absolute inset-x-0 top-1/2 h-px bg-indigo-200" />
            <div className="absolute inset-y-0 left-1/2 w-px bg-indigo-200" />
            <span className="absolute top-1 left-1/2 -translate-x-1/2 text-[10px] font-bold text-slate-400">
              y = +30
            </span>
            <span className="absolute bottom-1 left-1/2 -translate-x-1/2 text-[10px] font-bold text-slate-400">
              y = -30
            </span>
            <span className="absolute right-1.5 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-400">
              x = +40
            </span>
            <span className="absolute left-1.5 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-400">
              x = -40
            </span>
            <div
              style={{ left: `${50 + tx}%`, top: `${50 - ty * 1.2}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 text-2xl"
            >
              ⭐
            </div>
            <div
              style={{ left: `${50 + cx}%`, top: `${50 - cy * 1.2}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 text-2xl transition-all duration-200"
            >
              🐱
            </div>
            <div className="absolute bottom-1.5 left-2 px-2 py-0.5 rounded bg-slate-900/80 text-white text-[10px] font-mono">
              🐱 x:{cx} y:{cy}
            </div>
          </div>

          <div className="space-y-2">
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => moveXY('x', -10)}
                className="px-3 py-2 rounded-xl bg-[#4C97FF] text-white text-xs font-bold cursor-pointer"
              >
                ⬅️ ändere x um -10
              </button>
              <button
                type="button"
                onClick={() => moveXY('x', 10)}
                className="px-3 py-2 rounded-xl bg-[#4C97FF] text-white text-xs font-bold cursor-pointer"
              >
                ➡️ ändere x um +10
              </button>
              <button
                type="button"
                onClick={() => moveXY('y', 10)}
                className="px-3 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold cursor-pointer"
              >
                ⬆️ ändere y um +10
              </button>
              <button
                type="button"
                onClick={() => moveXY('y', -10)}
                className="px-3 py-2 rounded-xl bg-amber-500 text-white text-xs font-bold cursor-pointer"
              >
                ⬇️ ändere y um -10
              </button>
            </div>
            <div className="text-[11px] text-slate-600">
              Ziel-Stern liegt bei <strong>x = {tx}, y = {ty}</strong>.
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-slate-900 text-white space-y-2">
        <div className="text-xs font-extrabold text-amber-300">
          🧱 Bauplan Schritt 2 (Zum Warmwerden in Scratch nachbauen!):
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1">
            <div>
              <span className="sb-block sb-hat sb-event">
                Wenn Taste <span className="sb-pill">Pfeil nach rechts</span> gedrückt
              </span>
            </div>
            <div>
              <span className="sb-block sb-motion">
                ändere x um <span className="sb-pill">10</span>
              </span>
            </div>
          </div>
          <div className="space-y-1">
            <div>
              <span className="sb-block sb-hat sb-event">
                Wenn Taste <span className="sb-pill">Pfeil nach links</span> gedrückt
              </span>
            </div>
            <div>
              <span className="sb-block sb-motion">
                ändere x um <span className="sb-pill">-10</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ScratchStep3Widget({ student, stage }: WidgetProps) {
  const updateStageData = useAppStore((s) => s.updateStageData);
  const stData = student.progress.stages?.[stage.id]?.data || {};

  return (
    <div className="space-y-4">
      <div className="p-4 rounded-xl bg-slate-900 text-white space-y-1.5">
        <div className="text-xs font-extrabold text-amber-300 mb-2">
          🧱 Bauplan Schritt 3: Flüssige 4-Tasten-Steuerung (Code für deine Hauptfigur!)
        </div>
        <div>
          <span className="sb-block sb-hat sb-event">Wenn ⚑ angeklickt wird</span>
        </div>
        <div>
          <span className="sb-block sb-motion">
            gehe zu x: <span className="sb-pill">0</span> y: <span className="sb-pill">0</span>
          </span>
        </div>
        <div>
          <span className="sb-block sb-control">wiederhole fortlaufend</span>
        </div>
        <div className="pl-5 border-l-4 border-amber-400 space-y-1.5 py-1">
          <div>
            <span className="sb-block sb-control">
              falls <span className="sb-hex">Taste Pfeil nach rechts gedrückt?</span> dann
            </span>{' '}
            <span className="sb-block sb-motion">
              ändere x um <span className="sb-pill">10</span>
            </span>
          </div>
          <div>
            <span className="sb-block sb-control">
              falls <span className="sb-hex">Taste Pfeil nach links gedrückt?</span> dann
            </span>{' '}
            <span className="sb-block sb-motion">
              ändere x um <span className="sb-pill">-10</span>
            </span>
          </div>
          <div>
            <span className="sb-block sb-control">
              falls <span className="sb-hex">Taste Pfeil nach oben gedrückt?</span> dann
            </span>{' '}
            <span className="sb-block sb-motion">
              ändere y um <span className="sb-pill">10</span>
            </span>
          </div>
          <div>
            <span className="sb-block sb-control">
              falls <span className="sb-hex">Taste Pfeil nach unten gedrückt?</span> dann
            </span>{' '}
            <span className="sb-block sb-motion">
              ändere y um <span className="sb-pill">-10</span>
            </span>
          </div>
          <div>
            <span className="sb-block sb-motion">pralle vom Rand ab</span>
          </div>
        </div>
      </div>

      <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950 space-y-1">
        <div className="font-extrabold">🐞 Schnell-Hilfe bei Problemen:</div>
        <div>• Figur bewegt sich nicht? → Grüne Flagge ⚑ anklicken!</div>
        <div>
          • Figur fliegt in die falsche Richtung? → Minuszeichen bei <code>-10</code> prüfen!
        </div>
      </div>

      <label className="flex items-center gap-2 text-xs sm:text-sm cursor-pointer">
        <input
          type="checkbox"
          checked={Boolean(stData.tested)}
          onChange={(e) => updateStageData(student.id, stage.id, { tested: e.target.checked })}
          className="w-4 h-4 rounded text-indigo-600"
        />
        <span>Meine Figur gleitet flüssig in alle 4 Richtungen und bleibt im Bildschirm!</span>
      </label>
    </div>
  );
}

export function ScratchStep4Widget({ student, stage }: WidgetProps) {
  const updateStageData = useAppStore((s) => s.updateStageData);
  const stData = student.progress.stages?.[stage.id]?.data || {};

  return (
    <div className="space-y-4">
      <div className="p-4 rounded-xl bg-slate-900 text-white space-y-1.5">
        <div className="text-xs font-extrabold text-amber-300 mb-2">
          ⭐ Bauplan Schritt 4: Code für die 2. Figur (Stern / Apfel – NICHT die Hauptfigur!)
        </div>
        <div>
          <span className="sb-block sb-hat sb-event">Wenn ⚑ angeklickt wird</span>
        </div>
        <div>
          <span className="sb-block sb-control">wiederhole fortlaufend</span>
        </div>
        <div className="pl-5 border-l-4 border-amber-400 space-y-1.5 py-1">
          <div>
            <span className="sb-block sb-control">
              falls <span className="sb-hex">wird [Deine Spielfigur] berührt?</span> dann
            </span>
          </div>
          <div className="pl-5 space-y-1.5">
            <div>
              <span className="sb-block sb-motion">
                gehe zu <span className="sb-pill">Zufallsposition</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      <label className="flex items-center gap-2 text-xs sm:text-sm cursor-pointer">
        <input
          type="checkbox"
          checked={Boolean(stData.tested)}
          onChange={(e) => updateStageData(student.id, stage.id, { tested: e.target.checked })}
          className="w-4 h-4 rounded text-indigo-600"
        />
        <span>Meine 2. Figur springt bei jeder Berührung sofort an eine neue Zufallsposition!</span>
      </label>
    </div>
  );
}

export function ScratchStep5Widget({ student, stage }: WidgetProps) {
  const updateStageData = useAppStore((s) => s.updateStageData);
  const stData = student.progress.stages?.[stage.id]?.data || {};

  return (
    <div className="space-y-4">
      <div className="p-4 rounded-xl bg-slate-900 text-white space-y-1.5">
        <div className="text-xs font-extrabold text-amber-300 mb-2">
          🔢 Bauplan Schritt 5: Punkte-Variable &amp; Sound (Ergänzung bei deiner 2. Figur!)
        </div>
        <div>
          <span className="sb-block sb-hat sb-event">Wenn ⚑ angeklickt wird</span>
        </div>
        <div>
          <span className="sb-block sb-var">
            setze Punkte auf <span className="sb-pill">0</span>
          </span>{' '}
          <span className="text-[11px] text-emerald-300 font-bold">← VOR der Schleife!</span>
        </div>
        <div>
          <span className="sb-block sb-control">wiederhole fortlaufend</span>
        </div>
        <div className="pl-5 border-l-4 border-amber-400 space-y-1.5 py-1">
          <div>
            <span className="sb-block sb-control">
              falls <span className="sb-hex">wird [Deine Spielfigur] berührt?</span> dann
            </span>
          </div>
          <div className="pl-5 space-y-1.5">
            <div>
              <span className="sb-block sb-var">
                ändere Punkte um <span className="sb-pill">1</span>
              </span>
            </div>
            <div>
              <span className="sb-block sb-looks">
                spiele Klang <span className="sb-pill">Pop</span>
              </span>
            </div>
            <div>
              <span className="sb-block sb-motion">
                gehe zu <span className="sb-pill">Zufallsposition</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      <label className="flex items-center gap-2 text-xs sm:text-sm cursor-pointer">
        <input
          type="checkbox"
          checked={Boolean(stData.tested)}
          onChange={(e) => updateStageData(student.id, stage.id, { tested: e.target.checked })}
          className="w-4 h-4 rounded text-indigo-600"
        />
        <span>
          Mein Punktezähler startet bei 0, zählt bei jedem Stern +1 und spielt einen Klang ab!
        </span>
      </label>
    </div>
  );
}

export function MinigameStudioWidget({ student, stage }: WidgetProps) {
  const updateStageData = useAppStore((s) => s.updateStageData);
  const stData = student.progress.stages?.[stage.id]?.data || {};
  const bp = (stData.blueprint as string) || 'game';

  return (
    <div className="space-y-4">
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-extrabold">Wähle deinen farbigen Scratch-Bauplan:</span>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => updateStageData(student.id, stage.id, { blueprint: 'game' })}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                bp === 'game' ? 'bg-indigo-600 text-white' : 'bg-slate-100'
              }`}
            >
              🎮 Bauplan A: Fangspiel
            </button>
            <button
              type="button"
              onClick={() => updateStageData(student.id, stage.id, { blueprint: 'joke' })}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                bp === 'joke' ? 'bg-indigo-600 text-white' : 'bg-slate-100'
              }`}
            >
              😄 Bauplan B: Witz
            </button>
          </div>
        </div>

        {bp === 'game' ? (
          <div className="space-y-1.5 p-4 rounded-xl bg-slate-900 text-white">
            <div className="text-[11px] font-bold text-amber-300 mb-2">
              🎮 Bauplan A: Fangspiel mit Pfeiltasten (1:1 in Scratch nachbauen!)
            </div>
            <div>
              <span className="sb-block sb-hat sb-event">Wenn ⚑ angeklickt wird</span>
            </div>
            <div>
              <span className="sb-block sb-control">wiederhole fortlaufend</span>
            </div>
            <div className="pl-5 border-l-4 border-amber-400 space-y-1.5 py-1">
              <div>
                <span className="sb-block sb-control">
                  falls <span className="sb-hex">Taste Pfeil nach rechts gedrückt?</span> dann
                </span>
              </div>
              <div className="pl-5">
                <span className="sb-block sb-motion">
                  ändere x um <span className="sb-pill">10</span>
                </span>
              </div>
              <div>
                <span className="sb-block sb-control">
                  falls <span className="sb-hex">Taste Pfeil nach links gedrückt?</span> dann
                </span>
              </div>
              <div className="pl-5">
                <span className="sb-block sb-motion">
                  ändere x um <span className="sb-pill">-10</span>
                </span>
              </div>
              <div>
                <span className="sb-block sb-control">
                  falls <span className="sb-hex">wird Stern berührt?</span> dann
                </span>
              </div>
              <div className="pl-5 flex flex-wrap gap-1.5">
                <span className="sb-block sb-looks">
                  sage <span className="sb-pill">Juhu! +1</span> für{' '}
                  <span className="sb-pill">1</span> Sek.
                </span>
                <span className="sb-block sb-var">
                  ändere Punkte um <span className="sb-pill">1</span>
                </span>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-1.5 p-4 rounded-xl bg-slate-900 text-white">
            <div className="text-[11px] font-bold text-amber-300 mb-2">
              😄 Bauplan B: Animierter Witz (1:1 in Scratch nachbauen!)
            </div>
            <div>
              <span className="sb-block sb-hat sb-event">Wenn ⚑ angeklickt wird</span>
            </div>
            <div>
              <span className="sb-block sb-looks">
                sage <span className="sb-pill">Hoi! Kennst du einen Informatik-Witz?</span> für{' '}
                <span className="sb-pill">3</span> Sek.
              </span>
            </div>
            <div>
              <span className="sb-block sb-control">
                warte <span className="sb-pill">1</span> Sekunden
              </span>
            </div>
            <div>
              <span className="sb-block sb-looks">
                sage <span className="sb-pill">Warum war der Computer müde?</span> für{' '}
                <span className="sb-pill">3</span> Sek.
              </span>
            </div>
            <div>
              <span className="sb-block sb-control">
                wiederhole <span className="sb-pill">4</span> mal
              </span>
            </div>
            <div className="pl-5 border-l-4 border-amber-400 space-y-1.5 py-1">
              <div>
                <span className="sb-block sb-motion">
                  drehe dich um <span className="sb-pill">15</span> Grad
                </span>
              </div>
              <div>
                <span className="sb-block sb-looks">nächstes Kostüm</span>
              </div>
            </div>
            <div>
              <span className="sb-block sb-looks">
                sage <span className="sb-pill">Weil er zu viele Fenster offen hatte! 😂</span> für{' '}
                <span className="sb-pill">4</span> Sek.
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input
          type="text"
          value={String(stData.mgTitle || '')}
          onChange={(e) => updateStageData(student.id, stage.id, { mgTitle: e.target.value })}
          placeholder="Name meines Spiels..."
          className="px-3 py-2 text-sm rounded-xl border outline-none"
        />
        <select
          value={String(stData.mgType || 'Fangspiel / Labyrinth')}
          onChange={(e) => updateStageData(student.id, stage.id, { mgType: e.target.value })}
          className="px-3 py-2 text-sm rounded-xl border bg-white"
        >
          <option value="Fangspiel / Labyrinth">Option A: Fangspiel</option>
          <option value="Animierter Witz / Dialog">Option B: Animierter Witz</option>
        </select>
      </div>

      <textarea
        rows={2}
        value={String(stData.mgPlan || '')}
        onChange={(e) => updateStageData(student.id, stage.id, { mgPlan: e.target.value })}
        placeholder="Figur, Ziel & welche Schleife/Bedingung nutzt du?"
        className="w-full px-3 py-2 text-sm rounded-xl border outline-none"
      />

      <FileUploadBox
        student={student}
        stageId={stage.id}
        title="🎮 Scratch-Datei (.sb3 aus «Downloads») oder Screenshot hochladen"
        emptyHint="Datei auswählen"
        buttonLabel="Hochladen"
        accept=".sb3,image/*,.pdf"
        prefix="minigame"
        fileNameKey="gameFileName"
        previewKey="gamePreview"
        cloudUrlKey="gameCloudUrl"
        toastLabel="Mini-Game"
      />
    </div>
  );
}
