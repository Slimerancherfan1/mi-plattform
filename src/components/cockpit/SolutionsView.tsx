import { MODULE_EXAMS, MODULE_STAR_CHALLENGES } from '../../data/exams';
import { LP_SOLUTIONS } from '../../data/solutions';
import { useAppStore } from '../../store/useAppStore';

export function SolutionsView() {
  const getModules = useAppStore((s) => s.getModules);
  const customModules = useAppStore((s) => s.customModules);
  const modules = customModules || getModules();

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4 shadow-xs">
        <div>
          <h2 className="text-lg font-black text-slate-900">
            🔑 Aktuelle LP-Musterlösungen &amp; Erwartungshorizont
          </h2>
          <p className="text-xs text-slate-500">
            Alle Lösungen, Bewertungskriterien (16 P. Lernfilm / LZK 2 Praxis) und Prüfpunkte für
            alle 7 Module auf einen Blick.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {LP_SOLUTIONS.map((sec) => (
            <div key={sec.mod} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <h3 className="text-sm font-extrabold text-indigo-900">{sec.mod}</h3>
              <ul className="text-xs text-slate-700 space-y-1.5 list-disc pl-4">
                {sec.items.map((it, idx) => (
                  <li key={idx}>{it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Lösungen der 3-Sterne-Arena (Basis, Profi, Meister) */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4 shadow-xs">
        <div>
          <h3 className="text-base font-black text-slate-900">
            🏆 Musterlösungen der 3-Sterne-Arena (⭐ Basis · ⭐⭐ Profi · ⭐⭐⭐ Meister)
          </h3>
          <p className="text-xs text-slate-500">
            Schnellübersicht für die Korrektur oder Besprechung im Klassenplenum.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {modules.map((m) => {
            const qs = MODULE_EXAMS[m.id] || [];
            const sc = MODULE_STAR_CHALLENGES[m.id];
            return (
              <div
                key={m.id}
                className="p-4 rounded-2xl bg-indigo-50/40 border border-indigo-200 space-y-2 text-xs"
              >
                <div className="font-black text-indigo-950">
                  M{m.number}: {m.title}
                </div>
                <div className="space-y-1 text-slate-700">
                  {qs.map((q, idx) => (
                    <div key={idx}>
                      <strong>⭐ B{idx + 1}:</strong> {q.opts[q.ans]}
                    </div>
                  ))}
                </div>
                {sc && (
                  <div className="pt-2 border-t border-indigo-200 space-y-1">
                    <div className="text-amber-900">
                      <strong>⭐⭐ P1:</strong> {sc.profi.q1.opts[sc.profi.q1.ans]}
                    </div>
                    <div className="text-amber-900">
                      <strong>⭐⭐ P2:</strong> {sc.profi.q2.opts[sc.profi.q2.ans]}
                    </div>
                    <div className="text-violet-900">
                      <strong>⭐⭐⭐ Meister:</strong> {sc.meister.solutionText}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
