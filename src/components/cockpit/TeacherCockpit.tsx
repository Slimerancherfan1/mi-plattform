import { Cloud, Download, LogOut, RefreshCw, Users } from 'lucide-react';
import { useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import type { TeacherTab } from '../../types/state';
import {
  getModulePendingUpdates,
  getModuleStats,
  getStatusLabel,
  getStudentOverallPercent,
  getStudentTotalStars,
  getStudentUploadCount,
  getStudentWaitingCount,
  getStudentXpAndRank
} from '../../utils/progress';
import { CloudSetupModal } from './CloudSetupModal';
import { ModuleBuilder } from './ModuleBuilder';
import { ModuleUnlockPanel } from './ModuleUnlockPanel';
import { RosterManagerModal } from './RosterManagerModal';
import { SolutionsView } from './SolutionsView';
import { StudentInspectModal } from './StudentInspectModal';

export function TeacherCockpit() {
  const students = useAppStore((s) => s.students);
  const getModules = useAppStore((s) => s.getModules);
  const customModules = useAppStore((s) => s.customModules);
  const cloudEndpoint = useAppStore((s) => s.cloudEndpoint);
  const syncStatus = useAppStore((s) => s.syncStatus);
  const loadFromCloud = useAppStore((s) => s.loadFromCloud);
  const addToast = useAppStore((s) => s.addToast);
  const logout = useAppStore((s) => s.logout);

  const tab = useAppStore((s) => s.ui.teacherTab);
  const filterGroup = useAppStore((s) => s.ui.teacherFilterGroup);
  const onlyWaiting = useAppStore((s) => s.ui.teacherOnlyWaiting);
  const search = useAppStore((s) => s.ui.teacherSearch);

  const setTeacherTab = useAppStore((s) => s.setTeacherTab);
  const setTeacherFilterGroup = useAppStore((s) => s.setTeacherFilterGroup);
  const setTeacherOnlyWaiting = useAppStore((s) => s.setTeacherOnlyWaiting);
  const setTeacherSearch = useAppStore((s) => s.setTeacherSearch);

  const [inspectTarget, setInspectTarget] = useState<{
    studentId: string;
    moduleId: string;
  } | null>(null);
  const [cloudModalOpen, setCloudModalOpen] = useState(false);
  const [rosterModalOpen, setRosterModalOpen] = useState(false);

  const modules = customModules || getModules();
  const totalWaiting = students.reduce(
    (acc, s) => acc + getStudentWaitingCount(s, modules),
    0
  );
  const avgPct = students.length
    ? Math.round(
        students.reduce((acc, s) => acc + getStudentOverallPercent(s, modules), 0) /
          students.length
      )
    : 0;
  const totalUploads = students.reduce((acc, s) => acc + getStudentUploadCount(s), 0);

  const filtered = students.filter(
    (s) =>
      (filterGroup === 'ALL' || s.group === filterGroup) &&
      (!onlyWaiting || getStudentWaitingCount(s, modules) > 0) &&
      (!search || s.name.toLowerCase().includes(search.toLowerCase()))
  );

  const exportCsv = () => {
    const headers = [
      'Name',
      'Halbklasse',
      'Login',
      'Fortschritt_%',
      'Sterne',
      'XP',
      'Abgaben',
      ...modules.map((m) => `M${m.number}_${m.title}`)
    ];
    const rows = students.map((st) => [
      st.name,
      st.group,
      st.login,
      getStudentOverallPercent(st, modules),
      getStudentTotalStars(st, modules).earned,
      getStudentXpAndRank(st, modules).xp,
      getStudentUploadCount(st),
      ...modules.map((m) => {
        const s = st.progress.moduleChecks?.[m.id]?.status || 'open';
        return s === 'approved'
          ? 'Freigegeben'
          : s === 'waiting'
            ? 'Wartet_LP'
            : s === 'revision'
              ? 'Nachbessern'
              : 'Offen';
      })
    ]);
    const csv = [headers, ...rows]
      .map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(';'))
      .join('\n');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'MI_Inform21_Lernstand_5Kl.csv';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    addToast('CSV-Export gestartet.', 'success');
  };

  const tabItems: { id: TeacherTab; label: string }[] = [
    { id: 'overview', label: '📊 Klassenübersicht & Korrektur' },
    { id: 'unlocks', label: '🔓 Modul-Freischaltung (HK A/B)' },
    { id: 'builder', label: '🛠️ LP-Baukasten (Inhalte anpassen)' },
    { id: 'solutions', label: '🔑 Musterlösungen' }
  ];

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      {/* LP Header */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200 px-4 sm:px-6 py-3">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-slate-900 text-white flex items-center justify-center font-black text-sm">
              LP
            </span>
            <div>
              <h1 className="text-sm sm:text-base font-black text-slate-900">
                Lehrpersonen-Cockpit · Schulhaus Plänke Biel
              </h1>
              <p className="text-[11px] text-slate-500">
                5. Klasse · Inform@21 &amp; LP21 · PIN 5526
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {cloudEndpoint && (
              <button
                type="button"
                onClick={() => void loadFromCloud(cloudEndpoint, false)}
                className="px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${syncStatus === 'syncing' ? 'animate-spin' : ''}`}
                />
                Live aktualisieren
              </button>
            )}
            <button
              type="button"
              onClick={logout}
              className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-rose-600 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer transition"
            >
              <LogOut className="w-3.5 h-3.5" /> Abmelden
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-6 fade-in">
        {/* Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3">
          {tabItems.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTeacherTab(t.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition cursor-pointer ${
                tab === t.id
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'unlocks' && <ModuleUnlockPanel />}
        {tab === 'builder' && <ModuleBuilder />}
        {tab === 'solutions' && <SolutionsView />}

        {tab === 'overview' && (
          <>
            {/* KPI-Karten */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white rounded-2xl border p-4 shadow-xs">
                <div className="text-xs font-semibold text-slate-500">
                  Schülerinnen &amp; Schüler
                </div>
                <div className="text-2xl font-extrabold mt-1">{students.length}</div>
              </div>
              <div
                className={`bg-white rounded-2xl border p-4 shadow-xs ${
                  totalWaiting > 0 ? 'border-amber-300 bg-amber-50/40' : ''
                }`}
              >
                <div className="text-xs font-semibold text-amber-800">Offene LP-Checks</div>
                <div className="text-2xl font-extrabold text-amber-600 mt-1">{totalWaiting}</div>
              </div>
              <div className="bg-white rounded-2xl border p-4 shadow-xs">
                <div className="text-xs font-semibold text-slate-500">Ø Fortschritt</div>
                <div className="text-2xl font-extrabold text-indigo-600 mt-1">{avgPct} %</div>
              </div>
              <div className="bg-white rounded-2xl border p-4 shadow-xs">
                <div className="text-xs font-semibold text-slate-500">Abgegebene Produkte</div>
                <div className="text-2xl font-extrabold text-emerald-600 mt-1">{totalUploads}</div>
              </div>
            </div>

            {/* Filter & Aktionen */}
            <div className="bg-white rounded-2xl border p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {(['ALL', 'HK A', 'HK B'] as const).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setTeacherFilterGroup(g)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                      filterGroup === g
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {g === 'ALL' ? 'Alle SuS' : g}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setTeacherOnlyWaiting(!onlyWaiting)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                    onlyWaiting
                      ? 'bg-amber-500 text-white border-amber-500'
                      : 'bg-white text-amber-800 border-amber-300'
                  }`}
                >
                  ⏳ Wartende Checks ({totalWaiting})
                </button>
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setTeacherSearch(e.target.value)}
                  placeholder="Name suchen..."
                  className="px-3 py-1.5 text-xs rounded-lg border outline-none w-36 sm:w-44"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCloudModalOpen(true)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                    cloudEndpoint
                      ? 'bg-indigo-100 text-indigo-800 border border-indigo-300'
                      : 'bg-slate-900 text-white'
                  }`}
                >
                  <Cloud className="w-3.5 h-3.5" />
                  {cloudEndpoint ? 'Google Cloud aktiv' : 'Cloud-Speicher (Gratis)'}
                </button>
                <button
                  type="button"
                  onClick={() => setRosterModalOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-bold cursor-pointer"
                >
                  <Users className="w-3.5 h-3.5" /> Klasse (21 SuS)
                </button>
                <button
                  type="button"
                  onClick={exportCsv}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" /> CSV Export
                </button>
              </div>
            </div>

            {/* Klassen-Tabelle */}
            <div className="bg-white rounded-2xl border shadow-xs overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b text-[11px] font-bold uppercase text-slate-500">
                      <th className="py-3 px-4">Kind &amp; HK</th>
                      <th className="py-3 px-2">Stand / Sterne</th>
                      {modules.map((m) => (
                        <th key={m.id} className="py-3 px-2 text-center">
                          M{m.number}
                        </th>
                      ))}
                      <th className="py-3 px-4 text-right">Aktion</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {filtered.length === 0 ? (
                      <tr>
                        <td
                          colSpan={modules.length + 3}
                          className="py-8 text-center text-slate-500"
                        >
                          Keine Treffer.
                        </td>
                      </tr>
                    ) : (
                      filtered.map((st) => {
                        const pct = getStudentOverallPercent(st, modules);
                        const ups = getStudentUploadCount(st);
                        const stars = getStudentTotalStars(st, modules);
                        const { xp, coins } = getStudentXpAndRank(st, modules);
                        return (
                          <tr key={st.id} className="hover:bg-slate-50">
                            <td className="py-3 px-4">
                              <div className="font-bold flex items-center gap-1.5">
                                <span>{st.name}</span>
                                {ups > 0 && (
                                  <span className="text-[10px] font-bold bg-indigo-50 text-indigo-700 px-1.5 py-0.5 rounded-full">
                                    📎 {ups}
                                  </span>
                                )}
                              </div>
                              <div className="text-[11px] text-slate-500">
                                {st.group} · <code>{st.login}</code> / <code>{st.pass}</code>
                              </div>
                            </td>
                            <td className="py-3 px-2">
                              <div className="text-xs font-bold">
                                {pct}% · ★ {stars.earned}/{stars.max}
                              </div>
                              <div className="text-[10px] font-semibold text-amber-600">
                                ⚡ {xp} XP · 🪙 {coins}
                              </div>
                            </td>
                            {modules.map((m) => {
                              const ms = getModuleStats(st, m);
                              const stBadge = getStatusLabel(ms.check.status);
                              const pendingCount = getModulePendingUpdates(st, m, modules).length;
                              return (
                                <td key={m.id} className="py-3 px-1.5 text-center">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setInspectTarget({ studentId: st.id, moduleId: m.id })
                                    }
                                    className="inline-flex flex-col items-center gap-0.5 px-1.5 py-1 rounded-lg hover:bg-indigo-50 cursor-pointer"
                                  >
                                    <span
                                      className={`inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-bold border ${stBadge.badgeClass}`}
                                    >
                                      {ms.check.status === 'approved'
                                        ? '✅'
                                        : ms.check.status === 'waiting'
                                          ? '⏳'
                                          : ms.check.status === 'revision'
                                            ? '🔄'
                                            : '📝'}
                                    </span>
                                    <span className="text-[10px] text-slate-400">
                                      {ms.done}/{ms.total}
                                    </span>
                                    {pendingCount > 0 && (
                                      <span className="text-[9px] font-black text-orange-700 bg-orange-100 border border-orange-300 px-1.5 rounded-full">
                                        ✨+{pendingCount}
                                      </span>
                                    )}
                                  </button>
                                </td>
                              );
                            })}
                            <td className="py-3 px-4 text-right">
                              <button
                                type="button"
                                onClick={() =>
                                  setInspectTarget({ studentId: st.id, moduleId: 'm0' })
                                }
                                className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-indigo-600 hover:text-white text-xs font-bold cursor-pointer"
                              >
                                Prüfen
                              </button>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </main>

      {inspectTarget && (
        <StudentInspectModal
          studentId={inspectTarget.studentId}
          initialModuleId={inspectTarget.moduleId}
          onClose={() => setInspectTarget(null)}
        />
      )}
      {cloudModalOpen && <CloudSetupModal onClose={() => setCloudModalOpen(false)} />}
      {rosterModalOpen && <RosterManagerModal onClose={() => setRosterModalOpen(false)} />}
    </div>
  );
}
