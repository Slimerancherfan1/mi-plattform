import { useAppStore } from '../../../store/useAppStore';
import type { WidgetProps } from './CustomTaskWidget';
import { FileUploadBox } from './FileUploadBox';

export function MediaDiaryWidget({ student, stage }: WidgetProps) {
  const updateStageData = useAppStore((s) => s.updateStageData);
  const stData = student.progress.stages?.[stage.id]?.data || {};

  const sleep = Number(stData.sleep ?? 10);
  const school = Number(stData.school ?? 6);
  const move = Number(stData.move ?? 6);
  const screen = Number(stData.screen ?? 2);
  const sum = sleep + school + move + screen;
  const safeSum = sum || 1;

  // Live SVG Kreisdiagramm (Umfang r=25 -> 157.08)
  const C = 157.08;
  const sLen = (sleep / safeSum) * C;
  const schLen = (school / safeSum) * C;
  const mLen = (move / safeSum) * C;
  const scrLen = (screen / safeSum) * C;

  return (
    <div className="space-y-4">
      <div className="p-4 rounded-xl bg-slate-50 border space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-xs font-bold">1. Mein 24-Stunden-Tag:</span>
          <span
            className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full ${
              sum === 24 ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
            }`}
          >
            Total: {sum} / 24 Std.
          </span>
        </div>

        <div className="w-full h-5 rounded-full overflow-hidden flex bg-slate-200">
          <div style={{ width: `${(sleep / safeSum) * 100}%` }} className="bg-indigo-500" />
          <div style={{ width: `${(school / safeSum) * 100}%` }} className="bg-sky-500" />
          <div style={{ width: `${(move / safeSum) * 100}%` }} className="bg-emerald-500" />
          <div style={{ width: `${(screen / safeSum) * 100}%` }} className="bg-amber-500" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
          <div className="sm:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <label className="block">
              <span className="font-semibold text-indigo-700">🌙 Schlaf: {sleep} Std.</span>
              <input
                type="range"
                min={0}
                max={14}
                value={sleep}
                onChange={(e) =>
                  updateStageData(student.id, stage.id, { sleep: Number(e.target.value) })
                }
                className="w-full accent-indigo-600"
              />
            </label>
            <label className="block">
              <span className="font-semibold text-sky-700">🏫 Schule: {school} Std.</span>
              <input
                type="range"
                min={0}
                max={10}
                value={school}
                onChange={(e) =>
                  updateStageData(student.id, stage.id, { school: Number(e.target.value) })
                }
                className="w-full accent-sky-600"
              />
            </label>
            <label className="block">
              <span className="font-semibold text-emerald-700">⚽ Bewegung: {move} Std.</span>
              <input
                type="range"
                min={0}
                max={12}
                value={move}
                onChange={(e) =>
                  updateStageData(student.id, stage.id, { move: Number(e.target.value) })
                }
                className="w-full accent-emerald-600"
              />
            </label>
            <label className="block">
              <span className="font-semibold text-amber-700">📱 Bildschirm: {screen} Std.</span>
              <input
                type="range"
                min={0}
                max={10}
                value={screen}
                onChange={(e) =>
                  updateStageData(student.id, stage.id, { screen: Number(e.target.value) })
                }
                className="w-full accent-amber-500"
              />
            </label>
          </div>

          <div className="sm:col-span-4 flex flex-col items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-24 h-24">
              <circle
                r="25"
                cx="50"
                cy="50"
                fill="transparent"
                stroke="#6366f1"
                strokeWidth="50"
                strokeDasharray={`${sLen} ${C}`}
                transform="rotate(-90 50 50)"
              />
              <circle
                r="25"
                cx="50"
                cy="50"
                fill="transparent"
                stroke="#0ea5e9"
                strokeWidth="50"
                strokeDasharray={`${schLen} ${C}`}
                strokeDashoffset={-sLen}
                transform="rotate(-90 50 50)"
              />
              <circle
                r="25"
                cx="50"
                cy="50"
                fill="transparent"
                stroke="#10b981"
                strokeWidth="50"
                strokeDasharray={`${mLen} ${C}`}
                strokeDashoffset={-(sLen + schLen)}
                transform="rotate(-90 50 50)"
              />
              <circle
                r="25"
                cx="50"
                cy="50"
                fill="transparent"
                stroke="#f59e0b"
                strokeWidth="50"
                strokeDasharray={`${scrLen} ${C}`}
                strokeDashoffset={-(sLen + schLen + mLen)}
                transform="rotate(-90 50 50)"
              />
            </svg>
            <div className="text-[10px] text-slate-500 mt-1">Live-Kreisdiagramm</div>
          </div>
        </div>
      </div>

      <FileUploadBox
        student={student}
        stageId={stage.id}
        title="📗 Deine Excel-Tabelle mit Kreisdiagramm hochladen (.xlsx)"
        emptyHint="Datei «Medienkonsum_Vorname.xlsx» aus «MI_5Klasse» auswählen."
        buttonLabel="Excel-Datei abgeben"
        accept=".xlsx,.xls,.pdf,image/*"
        prefix="excel_medien"
        fileNameKey="excelFileName"
        cloudUrlKey="excelCloudUrl"
        borderColorClass="border-[#217346]"
        titleColorClass="text-[#217346]"
        buttonColorClass="bg-[#217346] hover:bg-emerald-800"
        toastLabel="Excel-Datei"
      />

      <div>
        <label className="block text-xs font-bold mb-1.5">
          2. Meine 3 persönlichen Medienregeln (kommen auch ins Word-Jahresprodukt):
        </label>
        <textarea
          rows={3}
          value={String(stData.rules || '')}
          onChange={(e) => updateStageData(student.id, stage.id, { rules: e.target.value })}
          className="w-full px-3 py-2 text-sm rounded-xl border outline-none"
        />
      </div>
    </div>
  );
}

export function YearProductWidget({ student, stage }: WidgetProps) {
  const updateStageData = useAppStore((s) => s.updateStageData);
  const stData = student.progress.stages?.[stage.id]?.data || {};

  const checks = [
    { k: 'b1', l: 'Baustein 1: Word-Steckbrief mit CC-Bild & Quelle' },
    { k: 'b2', l: 'Baustein 2: Eigenes Foto mit Beschreibung' },
    { k: 'b3', l: 'Baustein 3: 3 persönliche Medienregeln' },
    { k: 'b4', l: 'Als «Jahresprodukt_Vorname_FINAL.docx» gespeichert' },
    { k: 'b5', l: 'Ordner «5_Klasse_Archiv» erstellt & Papierkorb geleert' }
  ];

  return (
    <div className="space-y-4">
      <div className="p-4 rounded-xl bg-slate-50 border space-y-2">
        {checks.map((c) => (
          <label key={c.k} className="flex items-start gap-2.5 text-xs sm:text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={Boolean(stData[c.k])}
              onChange={(e) => updateStageData(student.id, stage.id, { [c.k]: e.target.checked })}
              className="w-4 h-4 mt-0.5 rounded text-indigo-600"
            />
            <span>{c.l}</span>
          </label>
        ))}
      </div>

      <FileUploadBox
        student={student}
        stageId={stage.id}
        title="📄 Jahresprodukt hochladen (.docx / .pdf)"
        emptyHint="Datei auswählen"
        buttonLabel="Hochladen"
        accept=".docx,.doc,.pdf,image/*"
        prefix="jahresprodukt"
        fileNameKey="productFileName"
        fileSizeKey="productFileSize"
        cloudUrlKey="productCloudUrl"
        toastLabel="Jahresprodukt"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input
          type="number"
          min={0}
          max={150}
          value={String(stData.wpm || '')}
          onChange={(e) => updateStageData(student.id, stage.id, { wpm: e.target.value })}
          placeholder="TypingClub WPM (z. B. 24)"
          className="px-3 py-2 text-sm rounded-xl border outline-none"
        />
        <input
          type="number"
          min={0}
          max={100}
          value={String(stData.acc || '')}
          onChange={(e) => updateStageData(student.id, stage.id, { acc: e.target.value })}
          placeholder="Genauigkeit % (z. B. 95)"
          className="px-3 py-2 text-sm rounded-xl border outline-none"
        />
      </div>
    </div>
  );
}
