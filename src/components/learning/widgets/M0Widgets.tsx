import { playGameSfx } from '../../../services/sfx';
import { useAppStore } from '../../../store/useAppStore';
import type { WidgetProps } from './CustomTaskWidget';
import { FileUploadBox } from './FileUploadBox';

export function WinExplorerWidget({ student, stage }: WidgetProps) {
  const updateStageData = useAppStore((s) => s.updateStageData);
  const stData = student.progress.stages?.[stage.id]?.data || {};
  const files: Record<string, string> = stData.files || {};

  const items = [
    { id: 'f1', name: 'fuchs_pixabay.jpg (gerade von Pixabay heruntergeladen)', ideal: 'downloads' },
    { id: 'f2', name: '2026-12_Lukas_Steckbrief.docx (dein fertiger Word-Text)', ideal: 'dokumente' },
    { id: 'f3', name: 'Froschperspektive_Schulhaus.jpg (dein eigenes Foto)', ideal: 'bilder' },
    { id: 'f4', name: 'test_falsch_alt.txt (brauchst du nicht mehr)', ideal: 'papierkorb' }
  ];

  const options = [
    { v: 'downloads', l: '⬇️ Downloads' },
    { v: 'dokumente', l: '📁 Dokumente' },
    { v: 'bilder', l: '🖼️ Bilder' },
    { v: 'papierkorb', l: '🗑️ Papierkorb' }
  ];

  return (
    <div className="space-y-3">
      {items.map((it) => {
        const cur = files[it.id] || '';
        const ok = cur === it.ideal;
        return (
          <div
            key={it.id}
            className="p-3 rounded-xl bg-slate-50 border flex flex-col sm:flex-row sm:items-center justify-between gap-2"
          >
            <span className="text-xs sm:text-sm font-medium">📄 {it.name}</span>
            <div className="flex flex-wrap items-center gap-1.5 shrink-0">
              {options.map((o) => (
                <button
                  key={o.v}
                  type="button"
                  onClick={() => {
                    playGameSfx('click');
                    updateStageData(student.id, stage.id, {
                      files: { ...files, [it.id]: o.v }
                    });
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold border cursor-pointer transition ${
                    cur === o.v
                      ? ok
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-rose-600 text-white border-rose-600'
                      : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  {o.l}
                </button>
              ))}
              {cur && <span className="text-xs ml-1">{ok ? '✅' : '❌'}</span>}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function WinShortcutsWidget({ student, stage }: WidgetProps) {
  const updateStageData = useAppStore((s) => s.updateStageData);
  const stData = student.progress.stages?.[stage.id]?.data || {};

  const shortcuts = [
    {
      k: 'sc_save',
      q: 'Dokument sofort speichern?',
      correct: 'ctrl_s',
      opts: [
        { v: 'ctrl_s', l: 'Ctrl + S' },
        { v: 'ctrl_x', l: 'Ctrl + X' }
      ]
    },
    {
      k: 'sc_undo',
      q: 'Text versehentlich gelöscht!',
      correct: 'ctrl_z',
      opts: [
        { v: 'ctrl_z', l: 'Ctrl + Z' },
        { v: 'ctrl_p', l: 'Ctrl + P' }
      ]
    },
    {
      k: 'sc_copy',
      q: 'Markierten Text kopieren?',
      correct: 'ctrl_c',
      opts: [
        { v: 'ctrl_c', l: 'Ctrl + C' },
        { v: 'ctrl_v', l: 'Ctrl + V' }
      ]
    }
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {shortcuts.map((item) => (
          <div key={item.k} className="p-3.5 rounded-xl bg-slate-50 border space-y-2">
            <div className="text-xs font-bold">{item.q}</div>
            <div className="flex gap-2">
              {item.opts.map((o) => {
                const sel = stData[item.k] === o.v;
                const right = o.v === item.correct;
                return (
                  <button
                    key={o.v}
                    type="button"
                    onClick={() => {
                      playGameSfx('click');
                      updateStageData(student.id, stage.id, { [item.k]: o.v });
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer transition ${
                      sel
                        ? right
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : 'bg-rose-600 text-white border-rose-600'
                        : 'bg-white border-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    {o.l} {sel ? (right ? '✅' : '❌') : ''}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 rounded-xl bg-slate-50 border space-y-2">
        <div className="text-xs font-bold">Welcher Dateiname ist am saubersten?</div>
        <div className="flex flex-wrap gap-2">
          {[
            { v: 'a', label: 'Unbenannt (3)!!.docx', ok: false },
            { v: 'b', label: '2026-12_Lukas_Fuchs.docx', ok: true },
            { v: 'c', label: 'asdfghjkl.docx', ok: false }
          ].map((opt) => {
            const sel = stData.goodName === opt.v;
            return (
              <button
                key={opt.v}
                type="button"
                onClick={() => {
                  playGameSfx('click');
                  updateStageData(student.id, stage.id, { goodName: opt.v });
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono border cursor-pointer transition ${
                  sel
                    ? opt.ok
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-rose-600 text-white border-rose-600'
                    : 'bg-white border-slate-300 hover:bg-slate-100'
                }`}
              >
                {opt.label} {sel ? (opt.ok ? '✅' : '❌') : ''}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function WinProductWidget({ student, stage }: WidgetProps) {
  return (
    <FileUploadBox
      student={student}
      stageId={stage.id}
      title="📸 Beweis-Screenshot deiner Ordnerstruktur hochladen (Win + Shift + S)"
      emptyHint="Wähle dein Screenshot-Bild aus."
      buttonLabel="Screenshot hochladen"
      accept="image/*"
      prefix="windows_ordner"
      fileNameKey="winFileName"
      previewKey="winPreview"
      cloudUrlKey="winCloudUrl"
      toastLabel="Ordner-Screenshot"
    />
  );
}
