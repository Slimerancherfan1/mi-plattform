import { Lock, LockOpen, ShieldCheck } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import type { HalfClassGroup, ModuleAccessRule } from '../../types/state';

const RULE_OPTIONS: { value: ModuleAccessRule; label: string; activeCls: string }[] = [
  {
    value: 'open',
    label: '🔓 Offen',
    activeCls: 'bg-emerald-600 text-white border-emerald-600'
  },
  {
    value: 'sequential',
    label: '🧭 Nach LP-Check',
    activeCls: 'bg-indigo-600 text-white border-indigo-600'
  },
  {
    value: 'locked',
    label: '🔒 Gesperrt',
    activeCls: 'bg-rose-600 text-white border-rose-600'
  }
];

export function ModuleUnlockPanel() {
  const getModules = useAppStore((s) => s.getModules);
  const customModules = useAppStore((s) => s.customModules);
  const moduleAccess = useAppStore((s) => s.moduleAccess);
  const setModuleAccessRule = useAppStore((s) => s.setModuleAccessRule);
  const setAllModulesAccessForGroup = useAppStore((s) => s.setAllModulesAccessForGroup);

  const modules = customModules || getModules();

  const renderGroupButtons = (modId: string, idx: number, group: HalfClassGroup) => {
    const fallback: ModuleAccessRule = idx === 0 ? 'open' : 'sequential';
    const current: ModuleAccessRule = moduleAccess?.[modId]?.[group] || fallback;
    return (
      <div className="flex flex-wrap gap-1">
        {RULE_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => setModuleAccessRule(modId, group, opt.value)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
              current === opt.value
                ? opt.activeCls
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    );
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-5 shadow-xs">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-indigo-600" />
            Modul-Freischaltung &amp; 3D-Laser-Barrieren (Halbklassen A &amp; B)
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Steuere pro Modul und Halbklasse, welche Brücken und roten Laser-Barrieren in der
            3D-Welt offen sind. Änderungen synchronisieren automatisch an alle Schul-Laptops!
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setAllModulesAccessForGroup('HK A', 'open')}
            className="px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold cursor-pointer flex items-center gap-1"
          >
            <LockOpen className="w-3.5 h-3.5" /> Alle frei (HK A)
          </button>
          <button
            type="button"
            onClick={() => setAllModulesAccessForGroup('HK B', 'open')}
            className="px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold cursor-pointer flex items-center gap-1"
          >
            <LockOpen className="w-3.5 h-3.5" /> Alle frei (HK B)
          </button>
          <button
            type="button"
            onClick={() => {
              setAllModulesAccessForGroup('HK A', 'sequential');
              setAllModulesAccessForGroup('HK B', 'sequential');
            }}
            className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer flex items-center gap-1"
          >
            <Lock className="w-3.5 h-3.5" /> Standard (Nach LP-Check)
          </button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-slate-50 border-b text-[11px] font-extrabold uppercase text-slate-500">
              <th className="py-3 px-4">Modul / 3D-Insel</th>
              <th className="py-3 px-4">Halbklasse A (HK A)</th>
              <th className="py-3 px-4">Halbklasse B (HK B)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {modules.map((m, idx) => (
              <tr key={m.id} className="hover:bg-slate-50/70">
                <td className="py-3 px-4">
                  <div className="font-extrabold text-slate-900">
                    M{m.number}: {m.title}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {m.stages.length} Etappen · {m.duration}
                  </div>
                </td>
                <td className="py-3 px-4">{renderGroupButtons(m.id, idx, 'HK A')}</td>
                <td className="py-3 px-4">{renderGroupButtons(m.id, idx, 'HK B')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
