import { playGameSfx } from '../../../services/sfx';
import { useAppStore } from '../../../store/useAppStore';
import type { WidgetProps } from './CustomTaskWidget';
import { FileUploadBox } from './FileUploadBox';

export function PerspectivesWidget({ student, stage }: WidgetProps) {
  const updateStageData = useAppStore((s) => s.updateStageData);
  const stData = student.progress.stages?.[stage.id]?.data || {};

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="p-4 rounded-xl bg-slate-50 border">
          <div className="flex items-center gap-3 mb-2">
            <svg viewBox="0 0 64 48" className="w-16 h-12 rounded-lg bg-sky-100 border shrink-0">
              <circle cx="14" cy="10" r="5" fill="#0284c7" />
              <path d="M19 14 L44 34" stroke="#0284c7" strokeWidth="2" strokeDasharray="3 2" />
              <rect x="44" y="32" width="10" height="10" rx="2" fill="#475569" />
            </svg>
            <div>
              <div className="text-sm font-bold">🦅 Vogelperspektive</div>
              <div className="text-[11px] text-slate-500">Von oben herab</div>
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => {
                playGameSfx('click');
                updateStageData(student.id, stage.id, { q_vogel: 'kleiner' });
              }}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                stData.q_vogel === 'kleiner'
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-white border-slate-300'
              }`}
            >
              Kleiner {stData.q_vogel === 'kleiner' ? '✅' : ''}
            </button>
            <button
              type="button"
              onClick={() => {
                playGameSfx('click');
                updateStageData(student.id, stage.id, { q_vogel: 'groesser' });
              }}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                stData.q_vogel === 'groesser'
                  ? 'bg-rose-600 text-white border-rose-600'
                  : 'bg-white border-slate-300'
              }`}
            >
              Riesig {stData.q_vogel === 'groesser' ? '❌' : ''}
            </button>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-50 border">
          <div className="flex items-center gap-3 mb-2">
            <svg viewBox="0 0 64 48" className="w-16 h-12 rounded-lg bg-emerald-100 border shrink-0">
              <circle cx="14" cy="38" r="5" fill="#059669" />
              <path d="M19 34 L42 14" stroke="#059669" strokeWidth="2" strokeDasharray="3 2" />
              <rect x="42" y="10" width="14" height="32" rx="2" fill="#334155" />
            </svg>
            <div>
              <div className="text-sm font-bold">🐸 Froschperspektive</div>
              <div className="text-[11px] text-slate-500">Von unten hinauf</div>
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => {
                playGameSfx('click');
                updateStageData(student.id, stage.id, { q_frosch: 'kleiner' });
              }}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                stData.q_frosch === 'kleiner'
                  ? 'bg-rose-600 text-white border-rose-600'
                  : 'bg-white border-slate-300'
              }`}
            >
              Kleiner {stData.q_frosch === 'kleiner' ? '❌' : ''}
            </button>
            <button
              type="button"
              onClick={() => {
                playGameSfx('click');
                updateStageData(student.id, stage.id, { q_frosch: 'groesser' });
              }}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                stData.q_frosch === 'groesser'
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-white border-slate-300'
              }`}
            >
              Grösser &amp; mutiger {stData.q_frosch === 'groesser' ? '✅' : ''}
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <FileUploadBox
          student={student}
          stageId={stage.id}
          title="1. Vogelperspektive hochladen"
          emptyHint="Noch kein Foto gewählt"
          buttonLabel={stData.vogelFileName ? 'Vogel-Foto ersetzen' : 'Vogel-Foto wählen'}
          accept="image/*"
          prefix="vogel"
          fileNameKey="vogelFileName"
          previewKey="vogelPreview"
          cloudUrlKey="vogelCloudUrl"
          toastLabel="Vogelperspektive"
        />
        <FileUploadBox
          student={student}
          stageId={stage.id}
          title="2. Froschperspektive hochladen"
          emptyHint="Noch kein Foto gewählt"
          buttonLabel={stData.froschFileName ? 'Frosch-Foto ersetzen' : 'Frosch-Foto wählen'}
          accept="image/*"
          prefix="frosch"
          fileNameKey="froschFileName"
          previewKey="froschPreview"
          cloudUrlKey="froschCloudUrl"
          toastLabel="Froschperspektive"
        />
      </div>

      <FileUploadBox
        student={student}
        stageId={stage.id}
        title="📙 Fertige PowerPoint-Präsentation hochladen (.pptx oder .pdf)"
        emptyHint="Datei «Perspektiven_Vorname.pptx» aus «MI_5Klasse» auswählen."
        buttonLabel="PowerPoint abgeben"
        accept=".pptx,.ppt,.pdf"
        prefix="perspektiven"
        fileNameKey="pptFileName"
        cloudUrlKey="pptCloudUrl"
        borderColorClass="border-[#b7472a]"
        titleColorClass="text-[#b7472a]"
        buttonColorClass="bg-[#b7472a] hover:bg-orange-700"
        toastLabel="PowerPoint"
      />

      <div>
        <label className="block text-xs font-bold mb-1">
          Kurz-Notiz: Wie verändert sich die Wirkung?
        </label>
        <textarea
          rows={2}
          value={String(stData.reflection || '')}
          onChange={(e) => updateStageData(student.id, stage.id, { reflection: e.target.value })}
          className="w-full px-3 py-2 text-sm rounded-xl border outline-none"
        />
      </div>
    </div>
  );
}

export function PixelEditorWidget({ student, stage }: WidgetProps) {
  const updateStageData = useAppStore((s) => s.updateStageData);
  const stData = student.progress.stages?.[stage.id]?.data || {};

  const grid: number[] =
    Array.isArray(stData.grid) && stData.grid.length === 64 ? stData.grid : Array(64).fill(0);
  const dec5: number[] =
    Array.isArray(stData.dec5) && stData.dec5.length === 25 ? stData.dec5 : Array(25).fill(0);

  const secret5 = [
    0, 0, 1, 0, 0,
    0, 1, 1, 1, 0,
    1, 0, 1, 0, 1,
    0, 0, 1, 0, 0,
    0, 0, 1, 0, 0
  ];
  const secretRows = [
    '0 0 1 0 0',
    '0 1 1 1 0',
    '1 0 1 0 1',
    '0 0 1 0 0',
    '0 0 1 0 0'
  ];
  const dec5Solved = secret5.every((v, i) => dec5[i] === v);
  const rleAns = String(stData.rleAns || '');
  const rleOk = rleAns.trim().toLowerCase().replace(/\s+/g, '') === '4w,2s,2w';

  const rows: string[] = [];
  for (let r = 0; r < 8; r++) {
    rows.push(grid.slice(r * 8, r * 8 + 8).join(' '));
  }

  const rleCompress = (arr: number[]) => {
    const out: string[] = [];
    let i = 0;
    while (i < arr.length) {
      const v = arr[i];
      let c = 1;
      while (i + c < arr.length && arr[i + c] === v) c++;
      out.push(`${c}${v ? 's' : 'w'}`);
      i += c;
    }
    return out.join(' ');
  };

  return (
    <div className="space-y-5">
      {/* 1. 5x5 Binär-Decoder */}
      <div className="p-4 rounded-2xl bg-indigo-50/50 border border-indigo-200 space-y-3">
        <div className="text-xs font-extrabold text-indigo-950">
          1. Geheim-Botschaft entschlüsseln: Klicke im 5×5-Raster genau die «1»-Felder schwarz, um
          das versteckte Symbol zu entdecken!
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
          <pre className="p-3 rounded-xl bg-slate-900 text-amber-300 font-mono text-xs leading-7">
            {secretRows.map((r, i) => `Zeile ${i + 1}:  ${r}`).join('\n')}
          </pre>
          <div>
            <div className="grid grid-cols-5 gap-1 p-2 bg-slate-200 rounded-xl max-w-[185px]">
              {dec5.map((v, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Decoder ${i + 1}`}
                  onClick={() => {
                    playGameSfx('click');
                    const next = [...dec5];
                    next[i] = next[i] ? 0 : 1;
                    updateStageData(student.id, stage.id, { dec5: next });
                  }}
                  className={`pixel-cell aspect-square rounded-sm border cursor-pointer ${
                    v ? 'bg-indigo-700 border-indigo-800' : 'bg-white border-slate-300'
                  }`}
                />
              ))}
            </div>
            <div
              className={`text-xs font-bold mt-2 ${
                dec5Solved ? 'text-emerald-700' : 'text-slate-500'
              }`}
            >
              {dec5Solved
                ? '🎉 Perfekt entschlüsselt: Ein Pfeil nach oben (⬆️)!'
                : 'Klicke Zeile für Zeile jede 1 schwarz an!'}
            </div>
          </div>
        </div>
      </div>

      {/* 2. Datenkomprimierung */}
      <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
        <div className="text-xs font-extrabold text-slate-900">
          2. Speicher-Trick der Computer (Komprimierung):
        </div>
        <p className="text-xs text-slate-600">
          Statt <code>0 0 0 0 1 1 0 0</code> einzeln zu speichern, zählt der Computer einfach:{' '}
          <strong>4w, 2s, 2w</strong> (4× weiss, 2× schwarz, 2× weiss). Schreibe genau diesen
          Kurzcode unten hinein:
        </p>
        <div className="flex items-center gap-2 flex-wrap">
          <input
            type="text"
            value={rleAns}
            onChange={(e) => updateStageData(student.id, stage.id, { rleAns: e.target.value })}
            placeholder="z. B. 4w, 2s, 2w"
            className="w-40 px-3 py-1.5 text-xs font-mono rounded-lg border bg-white outline-none"
          />
          {rleAns && (
            <span className={`text-xs font-bold ${rleOk ? 'text-emerald-700' : 'text-rose-600'}`}>
              {rleOk
                ? '✅ Richtig komprimiert – du hast Speicherplatz gespart!'
                : '❌ Tipp: 4w, 2s, 2w'}
            </span>
          )}
        </div>
      </div>

      {/* 3. 8x8 Pixel-Editor */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold">3. Gestalte dein eigenes 8×8-Pixelbild:</span>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() =>
                  updateStageData(student.id, stage.id, {
                    grid: [
                      0, 1, 1, 0, 0, 1, 1, 0,
                      1, 1, 1, 1, 1, 1, 1, 1,
                      1, 1, 1, 1, 1, 1, 1, 1,
                      1, 1, 1, 1, 1, 1, 1, 1,
                      0, 1, 1, 1, 1, 1, 1, 0,
                      0, 0, 1, 1, 1, 1, 0, 0,
                      0, 0, 0, 1, 1, 0, 0, 0,
                      0, 0, 0, 0, 0, 0, 0, 0
                    ]
                  })
                }
                className="text-[11px] px-2 py-1 rounded bg-slate-100 hover:bg-slate-200 font-semibold cursor-pointer"
              >
                Herz
              </button>
              <button
                type="button"
                onClick={() =>
                  updateStageData(student.id, stage.id, { grid: Array(64).fill(0) })
                }
                className="text-[11px] px-2 py-1 rounded bg-slate-100 hover:bg-slate-200 font-semibold cursor-pointer"
              >
                Leeren
              </button>
            </div>
          </div>
          <div className="grid grid-cols-8 gap-1 p-2.5 bg-slate-200 rounded-xl max-w-[280px]">
            {grid.map((v, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Pixel ${i + 1}`}
                onClick={() => {
                  playGameSfx('click');
                  const next = [...grid];
                  next[i] = next[i] ? 0 : 1;
                  updateStageData(student.id, stage.id, { grid: next });
                }}
                className={`pixel-cell aspect-square rounded-sm border cursor-pointer ${
                  v ? 'bg-slate-900 border-slate-900' : 'bg-white border-slate-300'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <span className="block text-xs font-bold">Dein Live-Binärcode (64 Bits):</span>
          <pre className="p-3 rounded-xl bg-slate-900 text-emerald-400 font-mono text-xs leading-5 overflow-x-auto">
            {rows.join('\n')}
          </pre>
          <div className="p-2.5 rounded-xl bg-slate-100 border text-[11px] font-mono text-slate-700 break-all">
            <strong>Komprimiert:</strong> {rleCompress(grid)}
          </div>
        </div>
      </div>

      <label className="flex items-center gap-2.5 text-xs sm:text-sm cursor-pointer">
        <input
          type="checkbox"
          checked={Boolean(stData.editDone)}
          onChange={(e) => updateStageData(student.id, stage.id, { editDone: e.target.checked })}
          className="w-4 h-4 rounded text-indigo-600"
        />
        <span>Eigenes Foto zugeschnitten &amp; Vorher-Nachher gespeichert.</span>
      </label>
    </div>
  );
}

export function StoryboardWidget({ student, stage }: WidgetProps) {
  const updateStageData = useAppStore((s) => s.updateStageData);
  const stData = student.progress.stages?.[stage.id]?.data || {};
  const curStep = Number(stData.step || 1);

  const steps = ['Storyboard', 'Film-Regeln', 'Schnitt-Check', 'Film abgeben'];
  const camOpts = [
    'Normal (Augenhöhe)',
    'Vogelperspektive',
    'Froschperspektive',
    'Nahaufnahme'
  ];

  const fQs = [
    {
      k: 'fq1',
      q: 'Fehler 1: Ein Team filmt mit dem Tablet im Hochformat – auf dem Beamer sind links und rechts riesige schwarze Balken.',
      opts: ['Querformat filmen!', 'Lauter sprechen'],
      ans: 0
    },
    {
      k: 'fq2',
      q: 'Fehler 2: In Clipchamp übertönt die coole Musik-Spur die ganze Erklärung.',
      opts: ['Musik löschen', 'Musik-Spur auf 15 % leiser drehen'],
      ans: 1
    },
    {
      k: 'fq3',
      q: 'Fehler 3: Am Schluss fehlt die Quellenangabe für ein Pixabay-Foto im Abspann.',
      opts: ['Egal bei Filmen', 'Text-Abspann mit Autor / Plattform / Lizenz einfügen'],
      ans: 1
    }
  ];
  const fSolved = fQs.filter((f) => stData[f.k] === f.ans).length;

  return (
    <div className="space-y-4">
      {/* Stepper Header */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {steps.map((label, idx) => {
          const num = idx + 1;
          const active = num === curStep;
          const done = num < curStep;
          return (
            <button
              key={num}
              type="button"
              onClick={() => updateStageData(student.id, stage.id, { step: num })}
              className={`p-2.5 rounded-xl border text-left transition cursor-pointer ${
                active
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                  : done
                    ? 'bg-emerald-50 text-emerald-900 border-emerald-200'
                    : 'bg-slate-50 text-slate-600 border-slate-200'
              }`}
            >
              <div className="text-[10px] font-extrabold uppercase opacity-80">Schritt {num}</div>
              <div className="text-xs font-bold truncate">
                {done ? '✅ ' : ''}
                {label}
              </div>
            </button>
          );
        })}
      </div>

      {curStep === 1 && (
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold mb-1">Thema unseres Lernfilms:</label>
            <input
              type="text"
              value={String(stData.topic || '')}
              onChange={(e) => updateStageData(student.id, stage.id, { topic: e.target.value })}
              className="w-full px-3 py-2 text-sm rounded-xl border outline-none"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { k: 'scene1', ck: 'cam1', t: 'Szene 1: Titel & Frage' },
              { k: 'scene2', ck: 'cam2', t: 'Szene 2: Erklärung' },
              { k: 'scene3', ck: 'cam3', t: 'Szene 3: Merksatz' }
            ].map((sc) => (
              <div key={sc.k} className="p-3 rounded-xl bg-slate-50 border space-y-2">
                <div className="text-xs font-bold text-indigo-800">{sc.t}</div>
                <select
                  value={String(stData[sc.ck] || camOpts[0])}
                  onChange={(e) => updateStageData(student.id, stage.id, { [sc.ck]: e.target.value })}
                  className="w-full text-[11px] px-2 py-1 rounded-lg border bg-white"
                >
                  {camOpts.map((co) => (
                    <option key={co} value={co}>
                      📷 {co}
                    </option>
                  ))}
                </select>
                <textarea
                  rows={3}
                  value={String(stData[sc.k] || '')}
                  onChange={(e) =>
                    updateStageData(student.id, stage.id, { [sc.k]: e.target.value })
                  }
                  className="w-full px-2.5 py-1.5 text-xs rounded-lg border bg-white outline-none"
                />
              </div>
            ))}
          </div>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => updateStageData(student.id, stage.id, { step: 2 })}
              className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold cursor-pointer"
            >
              Weiter zu Film-Regeln →
            </button>
          </div>
        </div>
      )}

      {curStep === 2 && (
        <div className="p-4 rounded-xl bg-slate-50 border space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-white border">
              <strong>📱 1. Querformat!</strong>
              <br />
              Immer quer halten.
            </div>
            <div className="p-3 rounded-xl bg-white border">
              <strong>📚 2. Ruhige Kamera</strong>
              <br />
              Am Buch abstützen.
            </div>
            <div className="p-3 rounded-xl bg-white border">
              <strong>🎬 3. Max. 2 Takes</strong>
              <br />
              Nicht ewig neu filmen!
            </div>
            <div className="p-3 rounded-xl bg-white border">
              <strong>🔊 4. Deutlich sprechen</strong>
              <br />
              Ruhige Ecke suchen.
            </div>
          </div>
          <div className="flex justify-between">
            <button
              type="button"
              onClick={() => updateStageData(student.id, stage.id, { step: 1 })}
              className="px-3.5 py-2 rounded-xl bg-slate-200 text-xs font-bold cursor-pointer"
            >
              ← Storyboard
            </button>
            <button
              type="button"
              onClick={() => updateStageData(student.id, stage.id, { step: 3 })}
              className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold cursor-pointer"
            >
              Weiter zum Schnitt →
            </button>
          </div>
        </div>
      )}

      {curStep === 3 && (
        <div className="p-4 rounded-xl bg-indigo-50/50 border border-indigo-200 space-y-4">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-indigo-900">
                🎬 Regie-Fehlersuche: Löse zuerst alle 3 Film-Pannen!
              </span>
              <span
                className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                  fSolved === 3
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-amber-100 text-amber-800'
                }`}
              >
                {fSolved}/3 gelöst
              </span>
            </div>
            {fQs.map((f) => (
              <div
                key={f.k}
                className="p-2.5 rounded-xl bg-white border border-indigo-100 space-y-1.5"
              >
                <div className="text-xs font-semibold text-slate-800">{f.q}</div>
                <div className="flex flex-wrap gap-1.5">
                  {f.opts.map((o, oi) => (
                    <button
                      key={oi}
                      type="button"
                      onClick={() => {
                        playGameSfx('click');
                        updateStageData(student.id, stage.id, { [f.k]: oi });
                      }}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer ${
                        stData[f.k] === oi
                          ? oi === f.ans
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : 'bg-rose-600 text-white border-rose-600'
                          : 'bg-slate-50 border-slate-300'
                      }`}
                    >
                      {o} {stData[f.k] === oi ? (oi === f.ans ? '✅' : '❌') : ''}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-1.5 pt-2 border-t border-indigo-200">
            {[
              { k: 'c1', l: 'Alle 3 Szenen klar erkennbar (4 P.)' },
              { k: 'c2', l: 'Ruhige Kamera im Querformat (4 P.)' },
              { k: 'c3', l: 'Verständlicher Ton & Musik max. 15 % (4 P.)' },
              { k: 'c4', l: 'Sauber als .mp4 exportiert & benannt (4 P.)' }
            ].map((c) => (
              <label key={c.k} className="flex items-center gap-2 text-xs cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(stData[c.k])}
                  onChange={(e) =>
                    updateStageData(student.id, stage.id, { [c.k]: e.target.checked })
                  }
                  className="w-4 h-4 rounded text-indigo-600"
                />
                <span>{c.l}</span>
              </label>
            ))}
          </div>

          <div className="flex justify-between">
            <button
              type="button"
              onClick={() => updateStageData(student.id, stage.id, { step: 2 })}
              className="px-3.5 py-2 rounded-xl bg-slate-200 text-xs font-bold cursor-pointer"
            >
              ← Film-Regeln
            </button>
            <button
              type="button"
              onClick={() => updateStageData(student.id, stage.id, { step: 4 })}
              className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold cursor-pointer"
            >
              Weiter zur Film-Abgabe →
            </button>
          </div>
        </div>
      )}

      {curStep >= 4 && (
        <FileUploadBox
          student={student}
          stageId={stage.id}
          title="🎬 Lernfilm (.mp4 / .mov) hochladen"
          emptyHint="Wähle deinen fertigen Clipchamp-Lernfilm aus «MI_5Klasse → 03_Lernfilm_und_Projekte»."
          buttonLabel="Lernfilm hochladen"
          accept="video/*,image/*"
          prefix="lernfilm"
          fileNameKey="filmFileName"
          fileSizeKey="filmFileSize"
          cloudUrlKey="filmCloudUrl"
          toastLabel="Lernfilm"
        />
      )}
    </div>
  );
}
