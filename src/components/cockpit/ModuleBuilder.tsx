import { useEffect, useState } from 'react';
import { DEFAULT_REWARDS } from '../../data/shop';
import { useAppStore } from '../../store/useAppStore';
import type { ModuleDef, RewardItem } from '../../types/curriculum';

export function ModuleBuilder() {
  const getModules = useAppStore((s) => s.getModules);
  const customModules = useAppStore((s) => s.customModules);
  const customRewards = useAppStore((s) => s.customRewards);
  const builderModuleId = useAppStore((s) => s.ui.builderModuleId);
  const setBuilderModuleId = useAppStore((s) => s.setBuilderModuleId);
  const saveBuilderChanges = useAppStore((s) => s.saveBuilderChanges);
  const addCustomStage = useAppStore((s) => s.addCustomStage);
  const deleteCustomStage = useAppStore((s) => s.deleteCustomStage);
  const resetBuilderDefaults = useAppStore((s) => s.resetBuilderDefaults);
  const saveCustomRewards = useAppStore((s) => s.saveCustomRewards);

  const liveModules = customModules || getModules();
  const [draftMods, setDraftMods] = useState<ModuleDef[]>(() =>
    JSON.parse(JSON.stringify(liveModules))
  );
  const [draftRewards, setDraftRewards] = useState<RewardItem[]>(() =>
    JSON.parse(JSON.stringify(customRewards))
  );

  useEffect(() => {
    setDraftMods(JSON.parse(JSON.stringify(liveModules)));
  }, [liveModules]);

  useEffect(() => {
    setDraftRewards(JSON.parse(JSON.stringify(customRewards)));
  }, [customRewards]);

  const bModIdx = Math.max(
    0,
    draftMods.findIndex((m) => m.id === builderModuleId)
  );
  const bMod = draftMods[bModIdx] || draftMods[0];

  const updateModField = (field: 'title' | 'duration' | 'lp21', value: string) => {
    setDraftMods((prev) =>
      prev.map((m, i) => (i === bModIdx ? { ...m, [field]: value } : m))
    );
  };

  const updateStageField = (
    stageIdx: number,
    field: 'title' | 'goal' | 'nathinTip' | 'eaTask' | 'updateNote',
    value: string
  ) => {
    setDraftMods((prev) =>
      prev.map((m, i) =>
        i === bModIdx
          ? {
              ...m,
              stages: m.stages.map((st, si) =>
                si === stageIdx ? { ...st, [field]: value } : st
              )
            }
          : m
      )
    );
  };

  const markStageUpdated = (stageIdx: number) => {
    setDraftMods((prev) =>
      prev.map((m, i) =>
        i === bModIdx
          ? {
              ...m,
              stages: m.stages.map((st, si) =>
                si === stageIdx
                  ? {
                      ...st,
                      contentVersion: (st.contentVersion || 1) + 1,
                      updateNote:
                        st.updateNote && st.updateNote.trim()
                          ? st.updateNote
                          : 'Aufgabe wurde aktualisiert – bitte kurz anschauen und abschliessen!'
                    }
                  : st
              )
            }
          : m
      )
    );
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-black text-slate-900">
              🛠️ Modul- &amp; Aufgaben-Baukasten
            </h2>
            <p className="text-xs text-slate-500">
              Bearbeite Texte, Lernziele, Nathin-Tipps oder füge neue Etappen hinzu – Änderungen
              gelten sofort für alle SuS! Klicke bei überarbeiteten Etappen auf «Als aktualisiert
              markieren», damit auch Kinder, die schon weiter sind, den Hinweis sehen (alle
              bisherigen Spielstände bleiben dabei erhalten).
            </p>
          </div>
          <button
            type="button"
            onClick={resetBuilderDefaults}
            className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-700 text-xs font-bold cursor-pointer"
          >
            Standard wiederherstellen
          </button>
        </div>

        {/* Modul wählen */}
        <div className="flex flex-wrap gap-1.5 border-b pb-3">
          {draftMods.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setBuilderModuleId(m.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                m.id === bMod.id
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              M{m.number}: {m.title}
            </button>
          ))}
        </div>

        {/* Modul-Metadaten */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-xl bg-indigo-50/50 border border-indigo-200">
          <div>
            <label className="block text-[11px] font-bold text-indigo-900 mb-1">Modul-Titel</label>
            <input
              type="text"
              value={bMod.title}
              onChange={(e) => updateModField('title', e.target.value)}
              className="w-full px-3 py-1.5 text-xs rounded-lg border bg-white outline-none"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-indigo-900 mb-1">
              Dauer (Lektionen)
            </label>
            <input
              type="text"
              value={bMod.duration}
              onChange={(e) => updateModField('duration', e.target.value)}
              className="w-full px-3 py-1.5 text-xs rounded-lg border bg-white outline-none"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-indigo-900 mb-1">
              LP21-Kompetenz
            </label>
            <input
              type="text"
              value={bMod.lp21}
              onChange={(e) => updateModField('lp21', e.target.value)}
              className="w-full px-3 py-1.5 text-xs rounded-lg border bg-white outline-none"
            />
          </div>
        </div>

        {/* Etappen */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase text-slate-500">
              Etappen in Modul {bMod.number} ({bMod.stages.length})
            </span>
            <button
              type="button"
              onClick={() => addCustomStage(bMod.id)}
              className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
            >
              + Neue Etappe hinzufügen
            </button>
          </div>

          {bMod.stages.map((st, idx) => (
            <div key={st.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black text-indigo-700">
                    Etappe {st.code} {st.isProduct ? '🏆' : ''}
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800">
                    v{st.contentVersion || 1}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => markStageUpdated(idx)}
                    className="px-2.5 py-1 rounded-lg bg-amber-100 hover:bg-amber-200 border border-amber-300 text-amber-950 text-[11px] font-bold cursor-pointer transition"
                  >
                    🔄 Als aktualisiert markieren (v{st.contentVersion || 1} → v
                    {(st.contentVersion || 1) + 1})
                  </button>
                  {st.type === 'custom_task' ? (
                    <button
                      type="button"
                      onClick={() => deleteCustomStage(bMod.id, idx)}
                      className="text-xs text-rose-600 hover:underline font-bold cursor-pointer"
                    >
                      Löschen
                    </button>
                  ) : (
                    <span className="text-[11px] text-slate-400">Standard-Etappe (editierbar)</span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-0.5">
                    Titel
                  </label>
                  <input
                    type="text"
                    value={st.title}
                    onChange={(e) => updateStageField(idx, 'title', e.target.value)}
                    className="w-full px-2.5 py-1.5 text-xs rounded-lg border bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-0.5">
                    Lernziel
                  </label>
                  <input
                    type="text"
                    value={st.goal}
                    onChange={(e) => updateStageField(idx, 'goal', e.target.value)}
                    className="w-full px-2.5 py-1.5 text-xs rounded-lg border bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-0.5">
                    Nathin-Tipp (Sprechblase)
                  </label>
                  <input
                    type="text"
                    value={st.nathinTip || ''}
                    onChange={(e) => updateStageField(idx, 'nathinTip', e.target.value)}
                    className="w-full px-2.5 py-1.5 text-xs rounded-lg border bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-0.5">
                    ★ Erweiterter Anspruch (EA)
                  </label>
                  <input
                    type="text"
                    value={st.eaTask || ''}
                    onChange={(e) => updateStageField(idx, 'eaTask', e.target.value)}
                    className="w-full px-2.5 py-1.5 text-xs rounded-lg border bg-white"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-semibold text-amber-800 mb-0.5">
                    ✨ Hinweis für SuS bei Neu/Update (optional)
                  </label>
                  <input
                    type="text"
                    value={st.updateNote || ''}
                    onChange={(e) => updateStageField(idx, 'updateNote', e.target.value)}
                    placeholder="z. B. Neue Zusatzaufgabe zur Sicherheit hinzugefügt!"
                    className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-amber-200 bg-amber-50/40"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={() => saveBuilderChanges(draftMods)}
            className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-extrabold shadow-sm cursor-pointer"
          >
            💾 Änderungen speichern &amp; veröffentlichen
          </button>
        </div>
      </div>

      {/* Klassen-Gutscheine im Shop anpassen */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-black text-slate-900">
              🎟️ Shop-Gutscheine für die Klasse anpassen
            </h3>
            <p className="text-xs text-slate-500">
              Bestimme Kosten (in Münzen) und Beschreibung der realen Schul-Gutscheine.
            </p>
          </div>
          <button
            type="button"
            onClick={() => saveCustomRewards(DEFAULT_REWARDS)}
            className="text-xs font-bold text-slate-500 hover:text-slate-900 underline cursor-pointer"
          >
            Standard-Gutscheine
          </button>
        </div>

        <div className="space-y-2.5">
          {draftRewards.map((r, rIdx) => (
            <div
              key={r.id}
              className="grid grid-cols-1 sm:grid-cols-12 gap-2 p-3 rounded-xl bg-slate-50 border items-center"
            >
              <input
                type="text"
                value={r.icon}
                onChange={(e) =>
                  setDraftRewards((prev) =>
                    prev.map((x, i) => (i === rIdx ? { ...x, icon: e.target.value } : x))
                  )
                }
                className="sm:col-span-1 px-2 py-1.5 text-center rounded-lg border bg-white text-sm"
              />
              <input
                type="text"
                value={r.name}
                onChange={(e) =>
                  setDraftRewards((prev) =>
                    prev.map((x, i) => (i === rIdx ? { ...x, name: e.target.value } : x))
                  )
                }
                className="sm:col-span-4 px-2.5 py-1.5 rounded-lg border bg-white text-xs font-bold"
              />
              <input
                type="text"
                value={r.desc}
                onChange={(e) =>
                  setDraftRewards((prev) =>
                    prev.map((x, i) => (i === rIdx ? { ...x, desc: e.target.value } : x))
                  )
                }
                className="sm:col-span-5 px-2.5 py-1.5 rounded-lg border bg-white text-xs"
              />
              <input
                type="number"
                min={10}
                step={10}
                value={r.cost}
                onChange={(e) =>
                  setDraftRewards((prev) =>
                    prev.map((x, i) => (i === rIdx ? { ...x, cost: Number(e.target.value) } : x))
                  )
                }
                className="sm:col-span-2 px-2.5 py-1.5 rounded-lg border bg-white text-xs font-bold"
              />
            </div>
          ))}
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => saveCustomRewards(draftRewards)}
            className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-extrabold cursor-pointer"
          >
            🎟️ Gutscheine speichern
          </button>
        </div>
      </div>
    </div>
  );
}
