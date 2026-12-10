import { useAppStore } from '../../../store/useAppStore';
import type { StageDef } from '../../../types/curriculum';
import type { Student } from '../../../types/state';
import { FileUploadBox } from './FileUploadBox';

export interface WidgetProps {
  student: Student;
  stage: StageDef;
}

export function CustomTaskWidget({ student, stage }: WidgetProps) {
  const updateStageData = useAppStore((s) => s.updateStageData);
  const stData = student.progress.stages?.[stage.id]?.data || {};

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-xs font-bold text-slate-700 mb-1">
          Deine Antwort / Notizen zu dieser Aufgabe:
        </label>
        <textarea
          rows={4}
          value={String(stData.notes || '')}
          onChange={(e) => updateStageData(student.id, stage.id, { notes: e.target.value })}
          placeholder="Schreibe hier deine Ergebnisse auf..."
          className="w-full px-3 py-2 text-sm rounded-xl border bg-white outline-none focus:ring-2 focus:ring-indigo-200"
        />
      </div>
      <FileUploadBox
        student={student}
        stageId={stage.id}
        title="📎 Datei / Produkt hochladen (Word, PowerPoint, Excel, Bild, PDF)"
        emptyHint="Optional: Datei vom PC auswählen."
        buttonLabel="Datei wählen"
        prefix={`custom_${stage.id}`}
        fileNameKey="customFileName"
        cloudUrlKey="customCloudUrl"
        toastLabel="Datei"
      />
    </div>
  );
}
