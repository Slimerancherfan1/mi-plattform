import { playGameSfx } from '../../../services/sfx';
import { useAppStore } from '../../../store/useAppStore';
import type { WidgetProps } from './CustomTaskWidget';
import { FileUploadBox } from './FileUploadBox';

export function DataTrafficWidget({ student, stage }: WidgetProps) {
  const updateStageData = useAppStore((s) => s.updateStageData);
  const stData = student.progress.stages?.[stage.id]?.data || {};
  const items: Record<string, string> = stData.items || {};

  const cards = [
    { id: 'spitzn', label: 'Fantasie-Spitzname (Fuchs99)', ideal: 'green' },
    { id: 'adr', label: 'Wohnadresse & Hausnummer', ideal: 'red' },
    { id: 'farbe', label: 'Lieblingsfarbe', ideal: 'green' },
    { id: 'tel', label: 'Eigene Handynummer', ideal: 'red' },
    { id: 'foto', label: 'Foto vor Schulhaus Plänke', ideal: 'red' },
    { id: 'hobby', label: 'Hobby (ohne Ort)', ideal: 'yellow' }
  ];

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        {cards.map((c) => {
          const cur = items[c.id] || '';
          const ok = cur === c.ideal;
          return (
            <div
              key={c.id}
              className="p-3 rounded-xl border bg-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
            >
              <span className="text-xs sm:text-sm font-medium">{c.label}</span>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    playGameSfx('click');
                    updateStageData(student.id, stage.id, {
                      items: { ...items, [c.id]: 'green' }
                    });
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
                    cur === 'green'
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-white text-emerald-700 border-emerald-300'
                  }`}
                >
                  🟢 Grün
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playGameSfx('click');
                    updateStageData(student.id, stage.id, {
                      items: { ...items, [c.id]: 'yellow' }
                    });
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
                    cur === 'yellow'
                      ? 'bg-amber-500 text-white border-amber-500'
                      : 'bg-white text-amber-700 border-amber-300'
                  }`}
                >
                  🟡 Gelb
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playGameSfx('click');
                    updateStageData(student.id, stage.id, {
                      items: { ...items, [c.id]: 'red' }
                    });
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
                    cur === 'red'
                      ? 'bg-rose-600 text-white border-rose-600'
                      : 'bg-white text-rose-700 border-rose-300'
                  }`}
                >
                  🔴 Rot
                </button>
                {cur && <span className="text-xs ml-1">{ok ? '✅' : '🤔'}</span>}
              </div>
            </div>
          );
        })}
      </div>

      <div>
        <label className="block text-xs font-bold mb-1">
          Warum gehören rote Daten nicht ins Internet?
        </label>
        <textarea
          rows={2}
          value={String(stData.reason || '')}
          onChange={(e) => updateStageData(student.id, stage.id, { reason: e.target.value })}
          className="w-full px-3 py-2 text-sm rounded-xl border outline-none"
        />
      </div>
    </div>
  );
}

export function CaesarPwWidget({ student, stage }: WidgetProps) {
  const updateStageData = useAppStore((s) => s.updateStageData);
  const stData = student.progress.stages?.[stage.id]?.data || {};

  const shift = Number(stData.shift || 3);
  const rawWord = String(stData.inputWord ?? 'BIEL').toUpperCase();
  const caesarShift = (txt: string, s: number) =>
    txt.replace(/[A-Z]/g, (ch) =>
      String.fromCharCode(((ch.charCodeAt(0) - 65 + s) % 26) + 65)
    );
  const encoded = caesarShift(rawWord, shift);
  const decodedPuzzle = String(stData.decodedPuzzle || '');
  const puzzleOk = decodedPuzzle.trim().toUpperCase() === 'BIEL';

  const pw = String(stData.pwSample || '');
  const rLen = pw.length >= 8;
  const rUp = /[A-ZÄÖÜ]/.test(pw);
  const rLow = /[a-zäöü]/.test(pw);
  const rNum = /[0-9]/.test(pw);
  const rSym = /[^A-Za-z0-9ÄÖÜäöü]/.test(pw);
  const score = [rLen, rUp, rLow, rNum, rSym].filter(Boolean).length;

  return (
    <div className="space-y-4">
      {/* 1. Cäsar-Scheibe */}
      <div className="p-4 rounded-xl bg-slate-50 border space-y-3">
        <div className="flex justify-between">
          <span className="text-xs font-bold">1. Cäsar-Scheibe (+{shift})</span>
          <span className="text-xs font-mono bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded">
            A → {caesarShift('A', shift)}
          </span>
        </div>
        <input
          type="range"
          min={1}
          max={25}
          value={shift}
          onChange={(e) => updateStageData(student.id, stage.id, { shift: Number(e.target.value) })}
          className="w-full accent-indigo-600"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="text"
            value={rawWord}
            onChange={(e) => updateStageData(student.id, stage.id, { inputWord: e.target.value })}
            className="px-3 py-2 text-sm font-mono uppercase rounded-lg border bg-white outline-none"
          />
          <div className="px-3 py-2 text-sm font-mono font-bold tracking-widest rounded-lg bg-slate-900 text-emerald-400">
            {encoded}
          </div>
        </div>
        <div className="pt-2 border-t flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold">
            Rätsel: <code className="bg-white px-1.5 py-0.5 rounded border">ELHO</code> bei +3?
          </span>
          <input
            type="text"
            value={decodedPuzzle}
            onChange={(e) =>
              updateStageData(student.id, stage.id, { decodedPuzzle: e.target.value })
            }
            className="w-28 px-2.5 py-1 text-xs font-bold uppercase rounded-lg border bg-white"
          />
          {decodedPuzzle && (
            <span className={`text-xs font-bold ${puzzleOk ? 'text-emerald-700' : 'text-rose-600'}`}>
              {puzzleOk ? '✅ BIEL!' : '❌'}
            </span>
          )}
        </div>
      </div>

      {/* 2. Passwort-Tresor */}
      <div className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-200 space-y-3">
        <div className="text-xs font-bold text-emerald-950">
          2. Passwort-Tresor (Übungs-Passwort!):
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="text"
            value={String(stData.pwSentence || '')}
            onChange={(e) => updateStageData(student.id, stage.id, { pwSentence: e.target.value })}
            placeholder="Merksatz..."
            className="px-3 py-2 text-xs rounded-lg border bg-white outline-none"
          />
          <input
            type="text"
            value={pw}
            onChange={(e) => updateStageData(student.id, stage.id, { pwSample: e.target.value })}
            placeholder="Übungs-Passwort..."
            className="px-3 py-2 text-sm font-mono rounded-lg border bg-white outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-2 text-[11px] font-semibold">
          {[
            { ok: rLen, label: '8+' },
            { ok: rUp, label: 'Gross' },
            { ok: rLow, label: 'Klein' },
            { ok: rNum, label: 'Zahl' },
            { ok: rSym, label: 'Sonderz.' }
          ].map((rule) => (
            <span
              key={rule.label}
              className={`px-2 py-1 rounded ${
                rule.ok ? 'bg-emerald-600 text-white' : 'bg-white border'
              }`}
            >
              {rule.ok ? '✅' : '⭕'} {rule.label}
            </span>
          ))}
        </div>
        <div className={`text-xs font-bold ${score === 5 ? 'text-emerald-700' : 'text-amber-700'}`}>
          Stärke: {score}/5 {score === 5 ? '🔒' : ''}
        </div>
      </div>
    </div>
  );
}

export function NetiquetteWidget({ student, stage }: WidgetProps) {
  const updateStageData = useAppStore((s) => s.updateStageData);
  const stData = student.progress.stages?.[stage.id]?.data || {};

  return (
    <div className="space-y-4">
      <div className="p-4 rounded-xl bg-slate-50 border space-y-2">
        <div className="text-xs font-bold">
          1. Fallanalyse: «WARUM ANTWORTET NIEMAND???» (22:15 Uhr)
        </div>
        <textarea
          rows={2}
          value={String(stData.case1 || '')}
          onChange={(e) => updateStageData(student.id, stage.id, { case1: e.target.value })}
          className="w-full px-3 py-2 text-sm rounded-xl border bg-white outline-none"
        />
      </div>

      <div className="p-4 rounded-xl bg-slate-50 border space-y-2">
        <div className="text-xs font-bold">2. Deine 5 Klassenchat-Regeln:</div>
        {[1, 2, 3, 4, 5].map((n) => (
          <input
            key={n}
            type="text"
            value={String(stData[`r${n}`] || '')}
            onChange={(e) => updateStageData(student.id, stage.id, { [`r${n}`]: e.target.value })}
            placeholder={`Regel ${n}: Wir...`}
            className="w-full px-3 py-2 text-xs sm:text-sm rounded-lg border bg-white outline-none"
          />
        ))}
      </div>

      <FileUploadBox
        student={student}
        stageId={stage.id}
        title="📙 Dein PowerPoint-Netiquette-Plakat hochladen (.pptx oder .pdf)"
        emptyHint="Datei «Netiquette_Vorname.pptx» auswählen."
        buttonLabel="Plakat abgeben"
        accept=".pptx,.ppt,.pdf,image/*"
        prefix="netiquette"
        fileNameKey="nqFileName"
        cloudUrlKey="nqCloudUrl"
        borderColorClass="border-[#b7472a]"
        titleColorClass="text-[#b7472a]"
        buttonColorClass="bg-[#b7472a] hover:bg-orange-700"
        toastLabel="PowerPoint-Plakat"
      />
    </div>
  );
}
