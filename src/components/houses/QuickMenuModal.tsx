import { Compass, Navigation, X } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import type { Student } from '../../types/state';
import {
  getModuleStarCount,
  getModuleStats,
  getStudentOverallPercent,
  getStudentTotalStars,
  getStudentXpAndRank,
  isModuleUnlocked
} from '../../utils/progress';
import { BASE_MOD_ISLANDS } from '../../world/worldData';

export function QuickMenuModal({ student }: { student: Student }) {
  const getModules = useAppStore((s) => s.getModules);
  const customModules = useAppStore((s) => s.customModules);
  const moduleAccess = useAppStore((s) => s.moduleAccess);
  const setHouseModal = useAppStore((s) => s.setHouseModal);
  const openModuleOverlay = useAppStore((s) => s.openModuleOverlay);
  const teleportInWorld = useAppStore((s) => s.teleportInWorld);

  const modules = customModules || getModules();
  const pct = getStudentOverallPercent(student, modules);
  const stars = getStudentTotalStars(student, modules);
  const xpInfo = getStudentXpAndRank(student, modules);

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full p-6 space-y-5 pop-in max-h-[88vh] overflow-y-auto">
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-wider text-indigo-600">
              🗺️ Haus «Schnell-Menü»
            </div>
            <h3 className="text-xl font-black text-slate-900">
              Alle {modules.length} Inseln &amp; Missionen im Überblick
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setHouseModal(null)}
            className="text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl bg-slate-900 text-white text-xs">
          <div className="flex flex-wrap gap-3 font-bold">
            <span>
              ⚡ {xpInfo.xp} XP ({xpInfo.rank})
            </span>
            <span className="text-amber-300">
              ★ {stars.earned} / {stars.max} Sterne
            </span>
            <span className="text-emerald-300">🪙 {xpInfo.coins} Münzen</span>
            <span>📈 {pct} % erledigt</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                teleportInWorld(0, 5.2);
                setHouseModal(null);
              }}
              className="px-3 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold cursor-pointer flex items-center gap-1"
            >
              <Navigation className="w-3.5 h-3.5" /> Zur Start-Insel
            </button>
            <button
              type="button"
              onClick={() => setHouseModal('kompass')}
              className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold cursor-pointer flex items-center gap-1"
            >
              <Compass className="w-3.5 h-3.5" /> Alltags-Kompass
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {modules.map((m, idx) => {
            const unlocked = isModuleUnlocked(student, idx, modules, moduleAccess);
            const stats = getModuleStats(student, m);
            const modStars = getModuleStarCount(student, m);
            const mpct = stats.total ? Math.round((stats.done / stats.total) * 100) : 0;
            const isl = BASE_MOD_ISLANDS[idx];

            return (
              <div
                key={m.id}
                className={`rounded-2xl border-2 p-3.5 flex flex-col justify-between gap-2.5 ${
                  !unlocked
                    ? 'border-slate-200 bg-slate-50 opacity-75'
                    : stats.check.status === 'approved'
                      ? 'border-emerald-300 bg-emerald-50/30'
                      : 'border-indigo-200 bg-white'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-[11px] font-bold text-slate-500">
                      Insel {m.number} · {m.duration}
                    </div>
                    <div className="text-sm font-black text-slate-900">{m.title}</div>
                  </div>
                  <span className="px-2 py-0.5 rounded-lg bg-amber-50 border border-amber-200 text-sm shrink-0">
                    <span className={modStars.star1 ? 'text-amber-400' : 'text-slate-300'}>★</span>
                    <span className={modStars.star2 ? 'text-amber-400' : 'text-slate-300'}>★</span>
                    <span className={modStars.star3 ? 'text-amber-400' : 'text-slate-300'}>★</span>
                  </span>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] font-bold text-slate-600 mb-1">
                    <span>
                      {stats.done} von {stats.total} Etappen
                    </span>
                    <span>{mpct} %</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${
                        stats.check.status === 'approved' ? 'bg-emerald-500' : 'bg-indigo-600'
                      }`}
                      style={{ width: `${mpct}%` }}
                    />
                  </div>
                </div>

                <div className="flex gap-1.5">
                  <button
                    type="button"
                    disabled={!unlocked}
                    onClick={() => openModuleOverlay(m.id)}
                    className={`flex-1 py-2 rounded-xl text-xs font-extrabold transition ${
                      !unlocked
                        ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                        : 'bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer'
                    }`}
                  >
                    {!unlocked ? '🔒 Gesperrt (LP-Check)' : '🚀 Modul direkt starten →'}
                  </button>
                  {unlocked && isl && (
                    <button
                      type="button"
                      title="In der 3D-Welt zu dieser Insel springen"
                      onClick={() => {
                        teleportInWorld(isl.x, isl.z + 5.2);
                        setHouseModal(null);
                      }}
                      className="px-3 py-2 rounded-xl bg-sky-100 hover:bg-sky-200 text-sky-800 text-xs font-bold cursor-pointer"
                    >
                      🧭 Hin
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
