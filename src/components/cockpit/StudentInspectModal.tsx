import { X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { MODULE_EXAMS, MODULE_STAR_CHALLENGES } from '../../data/exams';
import { useAppStore } from '../../store/useAppStore';
import type { RubricScores } from '../../types/state';
import {
  calcChGrade,
  getStageUpdateState,
  getStatusLabel,
  getStudentOverallPercent,
  getStudentTotalStars
} from '../../utils/progress';

const RUBRIC_CRITERIA: { k: keyof RubricScores; l: string }[] = [
  { k: 'c1', l: 'Inhalt & Fachwissen' },
  { k: 'c2', l: 'Gestaltung & Struktur' },
  { k: 'c3', l: 'Quellen / Technik' },
  { k: 'c4', l: 'Selbstständigkeit' }
];

export function StudentInspectModal({
  studentId,
  initialModuleId,
  onClose
}: {
  studentId: string;
  initialModuleId: string;
  onClose: () => void;
}) {
  const students = useAppStore((s) => s.students);
  const getModules = useAppStore((s) => s.getModules);
  const customModules = useAppStore((s) => s.customModules);
  const resetStudentExam = useAppStore((s) => s.resetStudentExam);
  const setModuleRubric = useAppStore((s) => s.setModuleRubric);
  const submitModuleDecision = useAppStore((s) => s.submitModuleDecision);
  const addToast = useAppStore((s) => s.addToast);

  const [moduleId, setModuleId] = useState(initialModuleId);
  const modules = customModules || getModules();
  const student = students.find((s) => s.id === studentId);
  const mod = modules.find((m) => m.id === moduleId) || modules[0];

  const check = student?.progress.moduleChecks?.[mod.id] || {
    status: 'open' as const,
    requestedAt: null,
    reviewedAt: null,
    feedback: ''
  };

  const [rubric, setRubric] = useState<RubricScores>(
    check.rubric || { c1: 3, c2: 3, c3: 3, c4: 3 }
  );
  const [gradeVal, setGradeVal] = useState(check.grade || '');
  const [feedbackVal, setFeedbackVal] = useState(check.feedback || '');

  useEffect(() => {
    setRubric(check.rubric || { c1: 3, c2: 3, c3: 3, c4: 3 });
    setGradeVal(check.grade || '');
    setFeedbackVal(check.feedback || '');
  }, [moduleId, studentId]);

  if (!student) return null;

  const qs = MODULE_EXAMS[mod.id] || [];
  const sc = MODULE_STAR_CHALLENGES[mod.id];
  const ans = check.examAnswers || {};
  const pAns = check.profiAns || {};

  const rubSum = rubric.c1 + rubric.c2 + rubric.c3 + rubric.c4;
  const suggestedGrade = calcChGrade(rubSum, 16);
  const starsTotal = getStudentTotalStars(student, modules);
  const statusInfo = getStatusLabel(check.status);

  const thumbMap: Record<string, string> = {
    up: '👍 Sicher',
    mid: '✋ Geht so',
    down: '👎 Unsicher',
    '': '–'
  };

  const skipKeys = new Set([
    'imagePreview',
    'vogelPreview',
    'froschPreview',
    'winPreview',
    'gamePreview',
    'step',
    'blueprint'
  ]);

  const handleRubricChange = (key: keyof RubricScores, val: number) => {
    const next = { ...rubric, [key]: val };
    setRubric(next);
    setModuleRubric(student.id, mod.id, next, gradeVal);
  };

  const handleApplyGrade = () => {
    setGradeVal(suggestedGrade);
    setModuleRubric(student.id, mod.id, rubric, suggestedGrade);
    addToast(`Note ${suggestedGrade} übernommen!`, 'success');
  };

  const handleDecision = (status: 'approved' | 'revision') => {
    submitModuleDecision(student.id, mod.id, status, feedbackVal, gradeVal.trim(), rubric);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full p-6 space-y-4 pop-in max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-xs font-bold text-indigo-600">
              {student.name} ({student.group}) · {getStudentOverallPercent(student, modules)} % · ★{' '}
              {starsTotal.earned}/{starsTotal.max}
            </div>
            <h3 className="text-lg font-extrabold text-slate-900">
              Modul {mod.number}: {mod.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modul-Umschalter */}
        <div className="flex flex-wrap gap-1.5 border-b pb-3">
          {modules.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setModuleId(m.id)}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                m.id === mod.id
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              M{m.number}
            </button>
          ))}
        </div>

        {/* Gesperrtes Prüfungs-Protokoll */}
        <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-200 space-y-2.5 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-black text-indigo-950">
              🔒 Gesperrtes Prüfungs-Protokoll (1. Versuch — unveränderbar)
            </span>
            <button
              type="button"
              onClick={() => resetStudentExam(student.id, mod.id)}
              className="px-2.5 py-1 rounded-lg bg-white hover:bg-rose-50 border border-rose-200 text-rose-700 font-bold text-[11px] cursor-pointer"
            >
              🔓 Für Nachprüfung zurücksetzen
            </button>
          </div>
          <div className="space-y-1">
            {qs.map((q, idx) => {
              const ch = ans[idx];
              if (ch === undefined) {
                return (
                  <div key={idx} className="text-slate-500">
                    • Basis {idx + 1}: <em>noch nicht beantwortet</em>
                  </div>
                );
              }
              const ok = ch === q.ans;
              return (
                <div key={idx} className={ok ? 'text-emerald-800' : 'text-rose-700 font-bold'}>
                  • Basis {idx + 1}:{' '}
                  {ok
                    ? '✅ Richtig'
                    : `❌ Falsch gewählt: «${q.opts[ch]}» (Richtig wäre: «${q.opts[q.ans]}»)`}
                </div>
              );
            })}
          </div>

          {sc && (
            <div className="pt-1.5 border-t border-indigo-200 space-y-1">
              <div className="font-bold text-amber-800">
                ⭐⭐ Profi:{' '}
                {[sc.profi.q1, sc.profi.q2]
                  .map((pq, i) =>
                    pAns[i] === undefined
                      ? `F${i + 1}: offen`
                      : pAns[i] === pq.ans
                        ? `F${i + 1}: ✅`
                        : `F${i + 1}: ❌ («${pq.opts[pAns[i]]}»)`
                  )
                  .join(' · ')}
              </div>
              <div className="font-bold text-violet-800">
                ⭐⭐⭐ Meister:{' '}
                {check.meisterLocked
                  ? check.meisterSolved
                    ? `✅ Geknackt («${check.meisterInput || ''}»)`
                    : `❌ Falsch («${check.meisterInput || ''}»)`
                  : 'noch offen'}
              </div>
            </div>
          )}
        </div>

        {/* CH-Notenrechner (1–6) */}
        <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200 space-y-3 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-black text-emerald-950">
              📊 Produkt-Beurteilung &amp; CH-Notenrechner (1–6, optional)
            </span>
            <span className="px-2.5 py-1 rounded-full bg-emerald-600 text-white font-black">
              Vorschlag: Note {suggestedGrade} ({rubSum}/16 P.)
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {RUBRIC_CRITERIA.map((cr) => (
              <label key={cr.k} className="block bg-white p-2 rounded-xl border border-emerald-200">
                <span className="block text-[10px] font-bold text-slate-600 mb-1">{cr.l}</span>
                <select
                  value={rubric[cr.k]}
                  onChange={(e) => handleRubricChange(cr.k, Number(e.target.value))}
                  className="w-full text-xs font-bold bg-slate-50 rounded-lg px-2 py-1 border"
                >
                  {[0, 1, 2, 3, 4].map((v) => (
                    <option key={v} value={v}>
                      {v} / 4 P.
                    </option>
                  ))}
                </select>
              </label>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              value={gradeVal}
              onChange={(e) => setGradeVal(e.target.value)}
              placeholder="z. B. 5.5 (leer = formativ ohne Note)"
              className="flex-1 min-w-[200px] px-3 py-1.5 rounded-xl border bg-white font-bold outline-none"
            />
            <button
              type="button"
              onClick={handleApplyGrade}
              className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold cursor-pointer"
            >
              Note {suggestedGrade} übernehmen
            </button>
          </div>
        </div>

        {/* Etappen-Details */}
        <div className="space-y-3">
          {mod.stages.map((st) => {
            const ss = student.progress.stages?.[st.id] || {
              done: false,
              thumb: '',
              eaText: '',
              data: {}
            };
            const updateKind = getStageUpdateState(student, mod, st, modules);
            const d = ss.data || {};
            const entries = Object.entries(d).filter(
              ([k, v]) =>
                !skipKeys.has(k) &&
                v !== '' &&
                v !== false &&
                v !== null &&
                v !== undefined &&
                !(Array.isArray(v) && v.length === 0)
            );
            const cloudLinks = [
              d.winCloudUrl,
              d.cloudFileUrl,
              d.vogelCloudUrl,
              d.froschCloudUrl,
              d.pptCloudUrl,
              d.filmCloudUrl,
              d.nqCloudUrl,
              d.gameCloudUrl,
              d.excelCloudUrl,
              d.productCloudUrl,
              d.aiCloudUrl,
              d.customCloudUrl
            ].filter((u): u is string => typeof u === 'string' && u.startsWith('http'));

            return (
              <div key={st.id} className="p-3.5 rounded-xl bg-slate-50 border space-y-1.5">
                <div className="flex justify-between gap-2">
                  <span className="text-xs font-bold">
                    {st.code} {st.title}
                  </span>
                  <span className="text-xs font-semibold shrink-0 flex items-center gap-1.5">
                    {updateKind === 'updated' ? (
                      <span className="text-orange-700 font-bold">
                        🔄 Update offen (v{ss.completedVersion || 1} → v{st.contentVersion || 1})
                      </span>
                    ) : updateKind === 'new' ? (
                      <span className="text-fuchsia-700 font-bold">✨ Neu (offen)</span>
                    ) : (
                      <span>{ss.done ? '✅ Erledigt' : 'Offen'}</span>
                    )}
                    <span>· {thumbMap[ss.thumb || '']}</span>
                  </span>
                </div>

                {d.winPreview && (
                  <img src={String(d.winPreview)} alt="Windows" className="h-24 rounded-lg border mt-2" />
                )}
                {d.imagePreview && (
                  <img src={String(d.imagePreview)} alt="Bild" className="h-24 rounded-lg border mt-2" />
                )}
                {(d.vogelPreview || d.froschPreview) && (
                  <div className="mt-2 flex gap-2 flex-wrap">
                    {d.vogelPreview && (
                      <img src={String(d.vogelPreview)} alt="Vogel" className="h-20 rounded border" />
                    )}
                    {d.froschPreview && (
                      <img src={String(d.froschPreview)} alt="Frosch" className="h-20 rounded border" />
                    )}
                  </div>
                )}
                {d.gamePreview && (
                  <img src={String(d.gamePreview)} alt="Spiel" className="h-24 rounded-lg border mt-2" />
                )}

                {d.filmFileName && (
                  <div className="mt-1.5 inline-flex px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
                    🎬 {String(d.filmFileName)}
                  </div>
                )}
                {d.productFileName && (
                  <div className="mt-1.5 inline-flex px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
                    📄 {String(d.productFileName)}
                  </div>
                )}

                {cloudLinks.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {cloudLinks.map((url, idx) => (
                      <a
                        key={idx}
                        href={url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[11px] font-bold text-indigo-600 underline"
                      >
                        ☁️ Google-Drive-Datei {cloudLinks.length > 1 ? idx + 1 : ''} öffnen
                      </a>
                    ))}
                  </div>
                )}

                {entries.length > 0 && (
                  <div className="text-[11px] text-slate-600 break-words">
                    {entries.map(([k, v]) => `${k}: ${JSON.stringify(v)}`).join(' · ')}
                  </div>
                )}
                {ss.eaText && (
                  <div className="text-[11px] text-amber-800 bg-amber-50 p-1.5 rounded">
                    ★ EA: {ss.eaText}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Freigabe & Rückmeldung */}
        <div className="pt-4 border-t space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold">LP-Check Status:</span>
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border ${statusInfo.badgeClass}`}
            >
              {statusInfo.label}
            </span>
          </div>
          <textarea
            rows={2}
            value={feedbackVal}
            onChange={(e) => setFeedbackVal(e.target.value)}
            placeholder="Kurze Rückmeldung ans Kind..."
            className="w-full px-3 py-2 text-sm rounded-xl border outline-none"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => handleDecision('revision')}
              className="px-4 py-2 rounded-xl bg-rose-100 hover:bg-rose-200 text-rose-800 text-xs font-bold cursor-pointer"
            >
              🔄 Nachbessern
            </button>
            <button
              type="button"
              onClick={() => handleDecision('approved')}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
            >
              ✅ Modul freigeben
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
