import { Loader2, Upload } from 'lucide-react';
import { useState } from 'react';
import { getSyncAdapter } from '../../../services/sync';
import { useAppStore } from '../../../store/useAppStore';
import type { Student } from '../../../types/state';
import {
  compressImageToDataUrl,
  formatBytes,
  readFileAsDataUrl
} from '../../../utils/progress';

export interface FileUploadBoxProps {
  student: Student;
  stageId: string;
  title: string;
  emptyHint: string;
  buttonLabel: string;
  accept?: string;
  prefix: string;
  fileNameKey: string;
  fileSizeKey?: string;
  previewKey?: string;
  cloudUrlKey?: string;
  borderColorClass?: string;
  titleColorClass?: string;
  buttonColorClass?: string;
  toastLabel: string;
}

export function FileUploadBox({
  student,
  stageId,
  title,
  emptyHint,
  buttonLabel,
  accept,
  prefix,
  fileNameKey,
  fileSizeKey,
  previewKey,
  cloudUrlKey,
  borderColorClass = 'border-indigo-300',
  titleColorClass = 'text-slate-800',
  buttonColorClass = 'bg-indigo-600 hover:bg-indigo-700',
  toastLabel
}: FileUploadBoxProps) {
  const cloudEndpoint = useAppStore((s) => s.cloudEndpoint);
  const updateStageData = useAppStore((s) => s.updateStageData);
  const addToast = useAppStore((s) => s.addToast);
  const [uploading, setUploading] = useState(false);

  const stData = student.progress.stages?.[stageId]?.data || {};
  const savedName = stData[fileNameKey] as string | undefined;
  const savedSize = fileSizeKey ? (stData[fileSizeKey] as string | undefined) : undefined;
  const savedPreview = previewKey ? (stData[previewKey] as string | undefined) : undefined;
  const savedCloudUrl = cloudUrlKey ? (stData[cloudUrlKey] as string | undefined) : undefined;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const patch: Record<string, unknown> = {
      [fileNameKey]: file.name
    };
    if (fileSizeKey) patch[fileSizeKey] = formatBytes(file.size);
    updateStageData(student.id, stageId, patch);

    try {
      setUploading(true);
      if (file.type.startsWith('image/')) {
        const dataUrl = await compressImageToDataUrl(file, 560);
        const imgPatch: Record<string, unknown> = {};
        if (previewKey) imgPatch[previewKey] = dataUrl;
        if (cloudEndpoint && cloudEndpoint.startsWith('https://')) {
          const up = await getSyncAdapter().uploadFile(
            cloudEndpoint,
            student.login,
            `${prefix}_${file.name}`,
            'image/jpeg',
            dataUrl
          );
          if (up?.ok && up.fileUrl) {
            if (cloudUrlKey) imgPatch[cloudUrlKey] = up.fileUrl;
            if (previewKey && up.thumbUrl) imgPatch[previewKey] = up.thumbUrl;
          }
        }
        if (Object.keys(imgPatch).length > 0) {
          updateStageData(student.id, stageId, imgPatch);
        }
      } else if (cloudEndpoint && cloudEndpoint.startsWith('https://')) {
        if (file.size <= 20 * 1024 * 1024) {
          const dataUrl = await readFileAsDataUrl(file);
          const up = await getSyncAdapter().uploadFile(
            cloudEndpoint,
            student.login,
            `${prefix}_${file.name}`,
            file.type || 'application/octet-stream',
            dataUrl
          );
          if (up?.ok && up.fileUrl && cloudUrlKey) {
            updateStageData(student.id, stageId, { [cloudUrlKey]: up.fileUrl });
          } else if (up && !up.ok && up.error) {
            addToast(up.error, 'warning');
          }
        } else {
          addToast(
            'Datei über 20 MB lokal vermerkt (für Cloud-Upload bitte Video kürzer exportieren).',
            'warning'
          );
        }
      }
      addToast(`${toastLabel} «${file.name}» abgegeben!`, 'success');
    } catch {
      addToast(`Datei «${file.name}» lokal gespeichert.`, 'info');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className={`p-4 rounded-xl bg-white border-2 border-dashed ${borderColorClass} space-y-3`}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className={`text-xs font-bold ${titleColorClass}`}>{title}</div>
          <div className="text-[11px] text-slate-500 mt-0.5">
            {savedName ? (
              <span className="text-emerald-700 font-semibold">
                ✅ Abgegeben: <strong>{savedName}</strong>
                {savedSize ? ` (${savedSize})` : ''}
                {savedCloudUrl && (
                  <>
                    {' · '}
                    <a
                      href={savedCloudUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="underline text-indigo-600"
                    >
                      In Google Drive öffnen
                    </a>
                  </>
                )}
              </span>
            ) : (
              emptyHint
            )}
          </div>
        </div>
        <label
          className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl ${buttonColorClass} text-white text-xs font-bold cursor-pointer shrink-0 transition`}
        >
          {uploading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
          <span>{uploading ? 'Lädt hoch...' : buttonLabel}</span>
          <input type="file" accept={accept} onChange={handleFileChange} className="hidden" />
        </label>
      </div>
      {savedPreview && (
        <img
          src={savedPreview}
          alt={savedName || 'Abgabe-Vorschau'}
          className="max-h-48 rounded-xl border border-slate-200"
        />
      )}
    </div>
  );
}
