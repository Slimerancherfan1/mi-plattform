import { useAppStore } from '../../store/useAppStore';

export function ToastContainer() {
  const toasts = useAppStore((s) => s.toasts);
  const removeToast = useAppStore((s) => s.removeToast);

  if (toasts.length === 0) return null;

  const toneClass: Record<string, string> = {
    success: 'bg-emerald-600 text-white border-emerald-400',
    error: 'bg-rose-600 text-white border-rose-400',
    warning: 'bg-amber-500 text-slate-950 border-amber-300',
    info: 'bg-slate-900 text-white border-slate-700'
  };

  return (
    <div className="fixed top-20 right-4 z-[90] flex flex-col gap-2 max-w-sm pointer-events-none">
      {toasts.map((t) => (
        <button
          key={t.id}
          type="button"
          onClick={() => removeToast(t.id)}
          className={`pointer-events-auto text-left px-4 py-2.5 rounded-xl border shadow-xl text-xs font-bold pop-in cursor-pointer ${
            toneClass[t.type] || toneClass.info
          }`}
        >
          {t.message}
        </button>
      ))}
    </div>
  );
}
