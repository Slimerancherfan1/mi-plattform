import { AlertCircle, CheckSquare, Laptop, LifeBuoy, Map, Volume2 } from 'lucide-react';
import { useRef } from 'react';
import { STAGE_TAKEAWAYS } from '../../data/takeaways';
import { speakGerman, stopSpeaking } from '../../services/speech';
import { useAppStore } from '../../store/useAppStore';
import type { Student } from '../../types/state';
import { getModuleStarCount, getModuleStats, getStageUpdateState } from '../../utils/progress';
import { StarArena } from '../arena/StarArena';
import { ScreenshotShowcase } from './screenshots/InteractiveScreenshots';
import { StageWidgetRenderer } from './widgets/StageWidgetRenderer';

export function ModuleOverlay({ student }: { student: Student }) {
  const getModules = useAppStore((s) => s.getModules);
  const customModules = useAppStore((s) => s.customModules);
  const activeModuleId = useAppStore((s) => s.ui.activeModuleId);
  const activeStageId = useAppStore((s) => s.ui.activeStageId);
  const setHouseModal = useAppStore((s) => s.setHouseModal);
  const openModuleOverlay = useAppStore((s) => s.openModuleOverlay);
  const setActiveStage = useAppStore((s) => s.setActiveStage);
  const toggleStageTryOut = useAppStore((s) => s.toggleStageTryOut);
  const setStageEaText = useAppStore((s) => s.setStageEaText);
  const setStageThumb = useAppStore((s) => s.setStageThumb);
  const toggleStageDone = useAppStore((s) => s.toggleStageDone);
  const completeStageAndNext = useAppStore((s) => s.completeStageAndNext);

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const modules = customModules || getModules();
  const activeModIdx = Math.max(
    0,
    modules.findIndex((m) => m.id === activeModuleId)
  );
  const activeMod = modules[activeModIdx];
  const modStats = getModuleStats(student, activeMod);
  const modStars = getModuleStarCount(student, activeMod);

  const isCheckpointTab = activeStageId === 'CHECKPOINT';
  const activeStageIdx = isCheckpointTab
    ? activeMod.stages.length
    : Math.max(
        0,
        activeMod.stages.findIndex((s) => s.id === activeStageId)
      );
  const activeStage = isCheckpointTab ? null : activeMod.stages[activeStageIdx];
  const activeUpdateKind = activeStage
    ? getStageUpdateState(student, activeMod, activeStage, modules)
    : 'normal';
  const stageState = activeStage
    ? student.progress.stages?.[activeStage.id] || {
        done: false,
        thumb: '',
        eaText: '',
        tryOuts: {},
        data: {}
      }
    : null;

  const scrollTop = () => {
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCloseToWorld = () => {
    stopSpeaking();
    setHouseModal(null);
  };

  const handleSelectStage = (sid: string) => {
    stopSpeaking();
    setActiveStage(sid);
    scrollTop();
  };

  return (
    <div
      ref={scrollContainerRef}
      className="fixed inset-0 z-40 bg-slate-950/65 backdrop-blur-sm overflow-y-auto"
    >
      <div className="max-w-4xl mx-auto px-3 sm:px-6 py-5 sm:py-7 space-y-5 fade-in">
        {/* Top-Navigation */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-md space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={handleCloseToWorld}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 text-xs font-bold transition cursor-pointer"
            >
              <Map className="w-3.5 h-3.5" />← Zurück in die 3D-Welt
            </button>
            <div className="text-xs font-extrabold text-slate-800">
              Modul {activeMod.number}: {activeMod.title}{' '}
              <span className="text-slate-400 font-medium">({activeMod.duration})</span>
            </div>
            <span className="text-[11px] font-semibold text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full">
              LP21: {activeMod.lp21}
            </span>
          </div>

          {/* Etappen-Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {activeMod.stages.map((st, idx) => {
              const stDone = student.progress.stages?.[st.id]?.done;
              const isSel = !isCheckpointTab && st.id === activeStage?.id;
              const updateKind = getStageUpdateState(student, activeMod, st, modules);
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => handleSelectStage(st.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition cursor-pointer ${
                    isSel
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                      : updateKind === 'updated'
                        ? 'bg-orange-50 text-orange-950 border-orange-400 hover:bg-orange-100 ring-1 ring-orange-300'
                        : updateKind === 'new'
                          ? 'bg-fuchsia-50 text-fuchsia-950 border-fuchsia-300 hover:bg-fuchsia-100 ring-1 ring-fuchsia-200'
                          : stDone
                            ? 'bg-emerald-50 text-emerald-900 border-emerald-200 hover:bg-emerald-100'
                            : st.isProduct
                              ? 'bg-amber-50 text-amber-950 border-amber-200 hover:bg-amber-100'
                              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <span>
                    {updateKind === 'updated'
                      ? '🔄'
                      : updateKind === 'new'
                        ? '✨'
                        : stDone
                          ? '✅'
                          : st.isProduct
                            ? '🏆'
                            : `${idx + 1}.`}
                  </span>
                  <span>
                    {st.code} {st.title.replace('🏆 Modul-Produkt: ', '')}
                  </span>
                  {updateKind === 'updated' && (
                    <span className="px-1.5 py-0.5 rounded bg-orange-500 text-white text-[9px] font-black">
                      UPDATE
                    </span>
                  )}
                  {updateKind === 'new' && (
                    <span className="px-1.5 py-0.5 rounded bg-fuchsia-600 text-white text-[9px] font-black">
                      NEU
                    </span>
                  )}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleSelectStage('CHECKPOINT')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition cursor-pointer ${
                isCheckpointTab
                  ? 'bg-amber-500 text-white border-amber-500 shadow-sm'
                  : modStats.check.status === 'approved'
                    ? 'bg-emerald-50 text-emerald-900 border-emerald-200'
                    : 'bg-amber-50 text-amber-950 border-amber-200 hover:bg-amber-100'
              }`}
            >
              <span>{modStats.check.status === 'approved' ? '✅' : '⭐'}</span>
              <span>Sternen-Arena &amp; LP-Check ({modStars.count}/3 ★)</span>
            </button>
          </div>
        </div>

        {/* LP-Rückmeldung */}
        {modStats.check.feedback && (
          <div
            className={`rounded-2xl p-4 border flex items-start gap-3 ${
              modStats.check.status === 'revision'
                ? 'bg-rose-50 border-rose-200 text-rose-900'
                : 'bg-emerald-50 border-emerald-200 text-emerald-900'
            }`}
          >
            {modStats.check.status === 'revision' ? (
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            ) : (
              <CheckSquare className="w-5 h-5 shrink-0 mt-0.5" />
            )}
            <div>
              <div className="text-xs font-bold uppercase tracking-wide">
                Rückmeldung von Herrn Elsässer
              </div>
              <p className="text-sm mt-0.5">{modStats.check.feedback}</p>
            </div>
          </div>
        )}

        {/* Entweder 3-Sterne-Arena oder Fokus-Etappe */}
        {isCheckpointTab ? (
          <StarArena
            student={student}
            activeMod={activeMod}
            activeModIdx={activeModIdx}
            onSelectModule={(mid) => {
              openModuleOverlay(mid);
              scrollTop();
            }}
          />
        ) : (
          activeStage &&
          stageState && (
            <div
              className={`bg-white rounded-3xl border p-5 sm:p-7 shadow-sm space-y-5 ${
                activeStage.isProduct
                  ? 'border-amber-300 ring-2 ring-amber-100'
                  : 'border-slate-200'
              }`}
            >
              {/* Modul-Illustration beim Einstieg in Etappe 1 */}
              {activeStageIdx === 0 && activeMod.banner && (
                <div className="rounded-2xl overflow-hidden border border-slate-200 relative h-32 sm:h-40">
                  <img
                    src={activeMod.banner}
                    alt={activeMod.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-slate-900/75 via-slate-900/35 to-transparent flex items-end p-4">
                    <p className="text-xs sm:text-sm font-semibold text-white max-w-xl">
                      🦝 {activeMod.nathinIntro}
                    </p>
                  </div>
                </div>
              )}

              {/* Hinweis bei neuer oder aktualisierter Etappe */}
              {activeUpdateKind === 'updated' && (
                <div className="p-4 rounded-2xl bg-orange-50 border-2 border-orange-300 text-orange-950 space-y-1">
                  <div className="text-xs sm:text-sm font-black">
                    🔄 Diese Etappe wurde aktualisiert!
                  </div>
                  {activeStage.updateNote && (
                    <div className="text-xs sm:text-sm font-bold text-orange-900">
                      {activeStage.updateNote}
                    </div>
                  )}
                  <p className="text-xs text-orange-900">
                    Dein bisheriger Spielstand und deine Eingaben bleiben gespeichert. Bearbeite
                    das Neue und klicke unten auf «✨ Update abschliessen &amp; speichern»!
                  </p>
                </div>
              )}

              {activeUpdateKind === 'new' && (
                <div className="p-4 rounded-2xl bg-fuchsia-50 border-2 border-fuchsia-300 text-fuchsia-950 space-y-1">
                  <div className="text-xs sm:text-sm font-black">
                    ✨ Neue Aufgabe hinzugekommen!
                  </div>
                  {activeStage.updateNote && (
                    <div className="text-xs sm:text-sm font-bold text-fuchsia-900">
                      {activeStage.updateNote}
                    </div>
                  )}
                  <p className="text-xs text-fuchsia-900">
                    Diese Etappe ist neu in diesem Modul – du kannst sie jetzt bearbeiten und extra
                    XP &amp; Münzen sammeln!
                  </p>
                </div>
              )}

              {/* Nathin-Tipp + Vorlesen-Button */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-amber-50/90 border border-amber-200 rounded-2xl p-3.5">
                <div className="flex items-start gap-3">
                  <span className="text-2xl float-slow shrink-0">🦝</span>
                  <p className="text-xs sm:text-sm text-amber-950 leading-relaxed">
                    <strong>Nathin:</strong> «{activeStage.nathinTip}»
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    speakGerman(
                      `${activeStage.title}. ${activeStage.nathinTip}. Dein Lernziel: ${activeStage.goal}. ${
                        activeStage.learnHtml || ''
                      }`
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-amber-100 border border-amber-300 text-amber-900 text-xs font-bold shrink-0 transition cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" /> Vorlesen
                </button>
              </div>

              <div>
                <div className="flex items-center gap-2 flex-wrap mb-1.5">
                  <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-lg">
                    Etappe {activeStage.code}
                  </span>
                  {activeStage.isProduct ? (
                    <span className="text-xs font-extrabold text-amber-900 bg-amber-100 border border-amber-300 px-2.5 py-0.5 rounded-lg">
                      🏆 Grosses Modul-Produkt (+100 XP)
                    </span>
                  ) : (
                    <span className="text-xs font-semibold text-slate-400">+50 XP</span>
                  )}
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  {activeStage.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1.5">
                  <strong>🎯 Lernziel:</strong> {activeStage.goal}
                </p>
              </div>

              {/* Interaktiver Screenshot / Office-Muster */}
              <ScreenshotShowcase type={activeStage.screenshotType} />

              {/* 💡 Zuerst verstehen */}
              {activeStage.learnHtml && (
                <div className="p-4 rounded-2xl bg-indigo-50/50 border border-indigo-200">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-indigo-900 mb-2">
                    💡 Zuerst verstehen
                  </div>
                  <div dangerouslySetInnerHTML={{ __html: activeStage.learnHtml }} />
                </div>
              )}

              {/* Aktiver Mitmach-Auftrag am PC */}
              {Array.isArray(activeStage.tryOuts) && activeStage.tryOuts.length > 0 && (
                <div className="p-4 rounded-2xl bg-emerald-50/70 border-2 border-emerald-200 space-y-2.5">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-900 flex items-center gap-1.5">
                    <Laptop className="w-4 h-4" />
                    🛠️ Jetzt gleich selbst am PC ausprobieren &amp; abhaken!
                  </div>
                  <div className="space-y-2">
                    {activeStage.tryOuts.map((stepTxt, i) => {
                      const checked = Boolean(stageState.tryOuts?.[i]);
                      return (
                        <label
                          key={i}
                          className={`flex items-start gap-2.5 p-2.5 rounded-xl bg-white border text-xs sm:text-sm text-slate-800 cursor-pointer ${
                            checked ? 'border-emerald-300 bg-emerald-50/40' : 'border-emerald-200'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={(e) =>
                              toggleStageTryOut(student.id, activeStage.id, i, e.target.checked)
                            }
                            className="w-4 h-4 mt-0.5 rounded text-emerald-600 shrink-0"
                          />
                          <span className={checked ? 'line-through text-slate-400' : ''}>
                            {stepTxt}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* ○ Basis-Starthilfe */}
              <details>
                <summary className="list-none cursor-pointer inline-flex items-center gap-2 text-xs font-semibold text-sky-700 bg-sky-50 hover:bg-sky-100 border border-sky-200 px-3.5 py-2 rounded-xl">
                  <LifeBuoy className="w-3.5 h-3.5" />○ Basis-Starthilfe (wenn du feststeckst)
                </summary>
                <div className="mt-2 p-3.5 rounded-xl bg-sky-50/70 border border-sky-200 text-xs sm:text-sm text-sky-950">
                  {activeStage.basisTip}
                </div>
              </details>

              {/* Interaktives Etappen-Widget */}
              <div className="pt-4 border-t border-slate-100">
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-2.5 h-2.5 rounded-full bg-indigo-600" />
                  <h3 className="text-sm font-extrabold uppercase tracking-wide text-slate-800">
                    ● Üben &amp; Festhalten
                  </h3>
                </div>
                <StageWidgetRenderer student={student} stage={activeStage} />
              </div>

              {/* ★ Erweiterter Anspruch */}
              <div className="pt-4 border-t border-slate-100">
                <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200">
                  <div className="text-amber-700 font-bold text-sm mb-1">
                    ★ Erweiterter Anspruch (+30 XP · Schon fertig?)
                  </div>
                  <p className="text-xs sm:text-sm text-amber-950 mb-2">{activeStage.eaTask}</p>
                  <textarea
                    rows={2}
                    value={stageState.eaText || ''}
                    onChange={(e) => setStageEaText(student.id, activeStage.id, e.target.value)}
                    placeholder="Deine Lösung oder Idee (freiwillig)..."
                    className="w-full px-3 py-2 text-sm rounded-lg border border-amber-200 bg-white outline-none"
                  />
                </div>
              </div>

              {/* 🧠 Merksatz zum Mitnehmen */}
              {STAGE_TAKEAWAYS[activeStage.id] && (
                <div className="p-3.5 rounded-2xl bg-indigo-50 border border-indigo-200 flex items-start gap-2.5">
                  <span className="text-lg shrink-0">🧠</span>
                  <div className="text-xs sm:text-sm text-indigo-950">
                    <strong>Merksatz zum Mitnehmen:</strong> {STAGE_TAKEAWAYS[activeStage.id]}
                  </div>
                </div>
              )}

              {/* Daumen-Check + Navigation */}
              <div className="pt-5 border-t border-slate-100 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-bold text-slate-700 mb-1.5">
                      Daumen-Check: Wie sicher fühlst du dich?
                    </div>
                    <div className="flex items-center gap-2">
                      {[
                        { val: 'up' as const, label: '👍 Sicher' },
                        { val: 'mid' as const, label: '✋ Geht so' },
                        { val: 'down' as const, label: '👎 Noch unsicher' }
                      ].map((opt) => (
                        <button
                          key={opt.val}
                          type="button"
                          onClick={() => setStageThumb(student.id, activeStage.id, opt.val)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                            stageState.thumb === opt.val
                              ? 'bg-indigo-600 text-white border-indigo-600'
                              : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      toggleStageDone(student.id, activeStage.id, activeStage.isProduct)
                    }
                    className={`px-4 py-2 rounded-xl font-bold text-xs border transition cursor-pointer ${
                      activeUpdateKind === 'updated'
                        ? 'bg-orange-500 hover:bg-orange-600 text-white border-orange-500'
                        : stageState.done
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : 'bg-slate-900 text-white border-slate-900 hover:bg-indigo-600'
                    }`}
                  >
                    {activeUpdateKind === 'updated'
                      ? '✨ Update abschliessen & speichern'
                      : stageState.done
                        ? '✅ Als erledigt markiert'
                        : 'Als erledigt markieren'}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (activeStageIdx === 0) handleCloseToWorld();
                      else handleSelectStage(activeMod.stages[activeStageIdx - 1].id);
                    }}
                    className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs sm:text-sm cursor-pointer"
                  >
                    {activeStageIdx === 0 ? '← Zur 3D-Welt' : '← Vorherige Etappe'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      stopSpeaking();
                      completeStageAndNext(student.id, activeMod.id, activeStage.id);
                      scrollTop();
                    }}
                    className={`px-5 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm shadow-md cursor-pointer text-white ${
                      activeUpdateKind === 'updated'
                        ? 'bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600'
                        : 'bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700'
                    }`}
                  >
                    {activeUpdateKind === 'updated'
                      ? activeStageIdx + 1 < activeMod.stages.length
                        ? '✨ Update abschliessen & weiter →'
                        : '✨ Update abschliessen & zur 3-Sterne-Arena →'
                      : activeStageIdx + 1 < activeMod.stages.length
                        ? 'Abschliessen & weiter zur nächsten Etappe →'
                        : 'Abschliessen & ab in die 3-Sterne-Arena →'}
                  </button>
                </div>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}
