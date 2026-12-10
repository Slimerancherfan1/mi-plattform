import { X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import type { Student } from '../../types/state';

export function SyncCodeModal({ student }: { student: Student }) {
  const setHouseModal = useAppStore((s) => s.setHouseModal);
  const importStudentProgressCode = useAppStore((s) => s.importStudentProgressCode);
  const addToast = useAppStore((s) => s.addToast);
  const [importCode, setImportCode] = useState('');

  const exportCode = useMemo(() => {
    try {
      return btoa(unescape(encodeURIComponent(JSON.stringify(student.progress))));
    } catch {
      return '';
    }
  }, [student.progress]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(exportCode);
    } catch {
      // fallback
    }
    addToast('Code kopiert!', 'success');
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full p-6 space-y-4 pop-in">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900">Spielstand sichern / übertragen</h3>
          <button
            type="button"
            onClick={() => setHouseModal(null)}
            className="text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <textarea
          readOnly
          rows={3}
          value={exportCode}
          className="w-full p-2.5 text-[11px] font-mono bg-slate-100 rounded-xl border"
        />
        <button
          type="button"
          onClick={handleCopy}
          className="px-3.5 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-bold cursor-pointer"
        >
          Code kopieren
        </button>

        <div className="pt-3 border-t space-y-2">
          <textarea
            rows={2}
            value={importCode}
            onChange={(e) => setImportCode(e.target.value)}
            placeholder="Code einfügen..."
            className="w-full p-2.5 text-[11px] font-mono bg-white rounded-xl border"
          />
          <button
            type="button"
            onClick={() => {
              if (importStudentProgressCode(student.id, importCode)) {
                setHouseModal(null);
              }
            }}
            className="px-3.5 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-bold cursor-pointer"
          >
            Spielstand laden
          </button>
        </div>
      </div>
    </div>
  );
}
