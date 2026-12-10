import { useState } from 'react';
import { MODULE_EXAMS, MODULE_STAR_CHALLENGES } from '../../data/exams';
import { useAppStore } from '../../store/useAppStore';
import type { ModuleDef } from '../../types/curriculum';
import type { Student } from '../../types/state';
import {
  getModuleStarCount,
  getModuleStats,
  getStatusLabel,
  TEACHER_PIN
} from '../../utils/progress';

export function StarArena({
  student,
  activeMod,
  activeModIdx,
  onSelectModule
}: {
  student: Student;
  activeMod: ModuleDef;
  activeModIdx: number;
  onSelectModule: (moduleId: string) => void;
}) {
  const getModules = useAppStore((s) => s.getModules);
  const customModules = useAppStore((s) => s.customModules);
  const answerBasisExam = useAppStore((s) => s.answerBasisExam);
  const answerProfiChallenge = useAppStore((s) => s.answerProfiChallenge);
  const submitMeisterAnswer = useAppStore((s) => s.submitMeisterAnswer);
  const requestModuleCheck = useAppStore((s) => s.requestModuleCheck);
  const submitModuleDecision = useAppStore((s) => s.submitModuleDecision);

  const modules = customModules || getModules();
  const modStats = getModuleStats(student, activeMod);
  const questions = MODULE_EXAMS[activeMod.id] || [];
  const chk = student.progress.moduleChecks?.[activeMod.id] || {
    status: 'open',
    requestedAt: null,
    reviewedAt: null,
    feedback: ''
  };
  const ans = chk.examAnswers || {};
  const profiAns = chk.profiAns || {};
  const answeredCount = questions.filter((_, idx) => ans[idx] !== undefined).length;
  const correctCount = questions.filter((q, idx) => ans[idx] === q.ans).length;
  const allBasisAnswered = answeredCount === questions.length;
  const examPassed =
    questions.length === 0 || correctCount >= Math.ceil(questions.length * 0.67);
  const starInfo = getModuleStarCount(student, activeMod);
  const sc = MODULE_STAR_CHALLENGES[activeMod.id];
  const profiAllAnswered = sc
    ? profiAns[0] !== undefined && profiAns[1] !== undefined
    : false;

  const [meisterDraft, setMeisterDraft] = useState(chk.meisterInput || '');
  const [deskModalOpen, setDeskModalOpen] = useState(false);
  const [deskPin, setDeskPin] = useState('');
  const [deskFeedback, setDeskFeedback] = useState('');
  const [deskPinError, setDeskPinError] = useState(false);

  const statusInfo = getStatusLabel(modStats.check.status);

  const handleDeskDecision = (status: 'approved' | 'revision') => {
    if (deskPin.trim() !== TEACHER_PIN) {
      setDeskPinError(true);
      return;
    }
    submitModuleDecision(
      student.id,
      activeMod.id,
      status,
      deskFeedback ||
        (status === 'approved'
          ? 'Am Platz kontrolliert und freigegeben!'
          : 'Bitte nochmals kurz anschauen.')
    );
    setDeskModalOpen(false);
    setDeskPin('');
    setDeskFeedback('');
    setDeskPinError(false);
  };

  return (
    <div className="space-y-5">
      {/* 3-STERNE-FORTSCHRITTSBALKEN */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-5 sm:p-6 shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
              🏆 3-Sterne-Arena · Modul {activeMod.number}
            </div>
            <h2 className="text-xl font-black mt-0.5">
              Prüfungs-Modus: Jede Antwort zählt sofort! 🔒
            </h2>
            <p className="text-xs text-slate-300 mt-1">
              Überlege gut, bevor du klickst: Einmal gewählte Antworten werden fix gespeichert und
              können nicht mehr geändert werden.
            </p>
          </div>

          <div className="px-4 py-2 rounded-2xl bg-white/10 border border-white/15 text-center">
            <div className="text-lg leading-none tracking-wide">
              <span className={starInfo.star1 ? 'text-amber-400' : 'text-slate-400'}>
                {starInfo.star1 ? '★' : '☆'}
              </span>
              <span className={starInfo.star2 ? 'text-amber-400' : 'text-slate-400'}>
                {starInfo.star2 ? '★' : '☆'}
              </span>
              <span className={starInfo.star3 ? 'text-amber-400' : 'text-slate-400'}>
                {starInfo.star3 ? '★' : '☆'}
              </span>
            </div>
            <div className="text-[11px] font-bold text-slate-200 mt-1">
              {starInfo.count} von 3 Sternen verdient
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mt-4 text-xs">
          <div
            className={`p-3 rounded-2xl border ${
              starInfo.star1
                ? 'bg-emerald-500/20 border-emerald-400/50'
                : 'bg-white/5 border-white/15'
            }`}
          >
            <div className="font-extrabold">⭐ 1. Stern: Basis (Pflicht)</div>
            <div className="text-[11px] text-slate-200 mt-0.5">
              {starInfo.star1
                ? '✅ Verdient! Alle Etappen + Basis-Check bestanden.'
                : 'Alle Etappen + Basis-Check (min. 2/3) bestehen.'}
            </div>
          </div>
          <div
            className={`p-3 rounded-2xl border ${
              starInfo.star2
                ? 'bg-amber-500/25 border-amber-400/60'
                : 'bg-white/5 border-white/15'
            }`}
          >
            <div className="font-extrabold">⭐⭐ 2. Stern: Profi (+80 XP)</div>
            <div className="text-[11px] text-slate-200 mt-0.5">
              {starInfo.star2
                ? '✅ Verdient! Beide Profi-Aufgaben richtig.'
                : profiAllAnswered
                  ? '🔒 Abgegeben (nicht alle richtig).'
                  : '1 Versuch pro Aufgabe – gut überlegen!'}
            </div>
          </div>
          <div
            className={`p-3 rounded-2xl border ${
              starInfo.star3
                ? 'bg-violet-500/30 border-violet-300/70'
                : 'bg-white/5 border-white/15'
            }`}
          >
            <div className="font-extrabold">⭐⭐⭐ 3. Stern: Meister (+150 XP)</div>
            <div className="text-[11px] text-slate-200 mt-0.5">
              {starInfo.star3
                ? '👑 Meister-Status erreicht!'
                : chk.meisterLocked
                  ? '🔒 Versuch abgegeben.'
                  : starInfo.star2
                    ? 'Freigeschaltet – 1 Versuch!'
                    : '🔒 Erst ⭐⭐ Profi lösen.'}
            </div>
          </div>
        </div>
      </div>

      {/* STUFE 1: BASIS-PRÜFUNG (GESPERRT NACH 1. KLICK!) */}
      <div className="bg-white rounded-3xl border border-indigo-200 p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-600">
              ⭐ Stufe 1 · Basis-Check (1 Versuch pro Frage 🔒)
            </span>
            <h3 className="text-lg font-black text-slate-900">
              Hast du alles aus Modul {activeMod.number} gecheckt?
            </h3>
          </div>
          <span
            className={`px-3 py-1 rounded-full text-xs font-extrabold border ${
              allBasisAnswered
                ? examPassed
                  ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
                  : 'bg-rose-100 text-rose-800 border-rose-200'
                : 'bg-amber-100 text-amber-800 border-amber-200'
            }`}
          >
            {correctCount} / {questions.length} richtig{' '}
            {allBasisAnswered
              ? examPassed
                ? '✅ Bestanden!'
                : '🔒 Abgegeben (LP sieht Ergebnis)'
              : `(${answeredCount}/${questions.length} beantwortet)`}
          </span>
        </div>

        <div className="space-y-3">
          {questions.map((q, qIdx) => {
            const chosen = ans[qIdx];
            const isLocked = chosen !== undefined;
            return (
              <div
                key={qIdx}
                className={`p-3.5 rounded-2xl border space-y-2 ${
                  isLocked ? 'bg-slate-100/80 border-slate-300' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="text-xs sm:text-sm font-bold text-slate-900">
                    {qIdx + 1}. {q.q}
                  </div>
                  {isLocked && (
                    <span className="text-[10px] font-extrabold text-slate-500 bg-white px-2 py-0.5 rounded-full border shrink-0">
                      🔒 Gespeichert
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {q.opts.map((opt, oIdx) => {
                    const isSel = chosen === oIdx;
                    const isRight = oIdx === q.ans;
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        disabled={isLocked}
                        data-exam-q={qIdx}
                        data-exam-o={oIdx}
                        onClick={() => answerBasisExam(student.id, activeMod.id, qIdx, oIdx)}
                        className={`text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold border-2 transition ${
                          isSel
                            ? isRight
                              ? 'bg-emerald-600 text-white border-emerald-600'
                              : 'bg-rose-600 text-white border-rose-600'
                            : isLocked
                              ? 'bg-white/60 text-slate-400 border-slate-200 cursor-not-allowed'
                              : 'bg-white text-slate-700 border-slate-300 hover:bg-indigo-50 cursor-pointer'
                        }`}
                      >
                        {opt} {isSel ? (isRight ? '✅' : '❌') : ''}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* STUFE 2 & 3: PROFI & MEISTER */}
      {sc && (
        <>
          <div
            className={`bg-white rounded-3xl border-2 p-5 sm:p-6 shadow-sm space-y-4 ${
              starInfo.star2 ? 'border-amber-400 bg-amber-50/20' : 'border-amber-200'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-amber-600">
                  ⭐⭐ Stufe 2 · Anspruchsvoll (+80 XP · 1 Versuch 🔒)
                </span>
                <h3 className="text-lg font-black text-slate-900">{sc.profi.title}</h3>
                <p className="text-xs text-slate-600 mt-0.5">{sc.profi.desc}</p>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-extrabold ${
                  starInfo.star2
                    ? 'bg-amber-400 text-slate-950'
                    : profiAllAnswered
                      ? 'bg-slate-200 text-slate-700'
                      : 'bg-slate-100 text-slate-600'
                }`}
              >
                {starInfo.star2
                  ? '⭐⭐ Profi verdient!'
                  : profiAllAnswered
                    ? '🔒 Abgegeben'
                    : 'Offen'}
              </span>
            </div>

            <div className="space-y-3">
              {[sc.profi.q1, sc.profi.q2].map((pq, pIdx) => {
                const chosen = profiAns[pIdx];
                const isLocked = chosen !== undefined;
                const isOk = chosen === pq.ans;
                return (
                  <div
                    key={pIdx}
                    className="p-3.5 rounded-2xl bg-amber-50/50 border border-amber-200 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="text-xs sm:text-sm font-bold text-slate-900">{pq.label}</div>
                      {isLocked && (
                        <span className="text-[10px] font-extrabold text-slate-500 bg-white px-2 py-0.5 rounded-full border shrink-0">
                          🔒 Fixiert
                        </span>
                      )}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {pq.opts.map((opt, oIdx) => {
                        const isSel = chosen === oIdx;
                        return (
                          <button
                            key={oIdx}
                            type="button"
                            disabled={isLocked}
                            onClick={() =>
                              answerProfiChallenge(
                                student.id,
                                activeMod.id,
                                pIdx,
                                oIdx,
                                sc.profi.q1.ans,
                                sc.profi.q2.ans
                              )
                            }
                            className={`text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold border-2 transition ${
                              isSel
                                ? oIdx === pq.ans
                                  ? 'bg-emerald-600 text-white border-emerald-600'
                                  : 'bg-rose-600 text-white border-rose-600'
                                : isLocked
                                  ? 'bg-white/60 text-slate-400 border-amber-100 cursor-not-allowed'
                                  : 'bg-white text-slate-700 border-amber-200 hover:bg-amber-100 cursor-pointer'
                            }`}
                          >
                            {opt} {isSel ? (oIdx === pq.ans ? '✅' : '❌') : ''}
                          </button>
                        );
                      })}
                    </div>
                    {isLocked && (
                      <div
                        className={`text-xs font-semibold ${
                          isOk ? 'text-emerald-700' : 'text-rose-700'
                        }`}
                      >
                        {isOk
                          ? `✅ ${pq.why}`
                          : '❌ Leider falsch (gespeichert für Herrn Elsässer).'}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div
            className={`bg-white rounded-3xl border-2 p-5 sm:p-6 shadow-sm space-y-4 ${
              starInfo.star3
                ? 'border-violet-500 bg-violet-50/30'
                : starInfo.star2
                  ? 'border-violet-300'
                  : 'border-slate-200 opacity-75'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-violet-700">
                  ⭐⭐⭐ Stufe 3 · Echte Kopfnuss (+150 XP · 1 Versuch 🔒)
                </span>
                <h3 className="text-lg font-black text-slate-900">{sc.meister.title}</h3>
                <p className="text-xs text-slate-600 mt-0.5">{sc.meister.desc}</p>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-extrabold ${
                  starInfo.star3
                    ? 'bg-violet-600 text-white'
                    : chk.meisterLocked
                      ? 'bg-rose-100 text-rose-800'
                      : starInfo.star2
                        ? 'bg-violet-100 text-violet-800'
                        : 'bg-slate-200 text-slate-500'
                }`}
              >
                {starInfo.star3
                  ? '👑 ⭐⭐⭐ Meister!'
                  : chk.meisterLocked
                    ? '🔒 Versuch verbraucht'
                    : starInfo.star2
                      ? '🔓 Freigeschaltet'
                      : '🔒 Erst ⭐⭐ Profi lösen'}
              </span>
            </div>

            {!starInfo.star2 ? (
              <div className="p-4 rounded-2xl bg-slate-100 text-xs font-semibold text-slate-600 text-center">
                Löse zuerst beide ⭐⭐ Profi-Aufgaben oben richtig, um die ⭐⭐⭐
                Meister-Knacknuss freizuschalten!
              </div>
            ) : (
              <div className="p-4 rounded-2xl bg-violet-50 border border-violet-200 space-y-3">
                <p
                  className="text-xs sm:text-sm text-slate-900 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: sc.meister.prompt }}
                />
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    disabled={Boolean(chk.meisterLocked)}
                    value={chk.meisterLocked ? chk.meisterInput || '' : meisterDraft}
                    onChange={(e) => setMeisterDraft(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !chk.meisterLocked) {
                        submitMeisterAnswer(
                          student.id,
                          activeMod.id,
                          meisterDraft,
                          sc.meister.accepted,
                          sc.meister.solutionText
                        );
                      }
                    }}
                    placeholder={sc.meister.placeholder}
                    className={`flex-1 px-3.5 py-2.5 rounded-xl border border-violet-300 text-sm font-bold outline-none focus:ring-2 focus:ring-violet-400 ${
                      chk.meisterLocked ? 'bg-slate-100 text-slate-500 cursor-not-allowed' : 'bg-white'
                    }`}
                  />
                  <button
                    type="button"
                    disabled={Boolean(chk.meisterLocked)}
                    onClick={() =>
                      submitMeisterAnswer(
                        student.id,
                        activeMod.id,
                        meisterDraft,
                        sc.meister.accepted,
                        sc.meister.solutionText
                      )
                    }
                    className={`px-5 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm shrink-0 ${
                      chk.meisterLocked
                        ? 'bg-slate-300 text-slate-500 cursor-not-allowed'
                        : 'bg-violet-600 hover:bg-violet-700 text-white cursor-pointer shadow-xs'
                    }`}
                  >
                    {chk.meisterLocked ? '🔒 Abgegeben' : '👑 Definitiv abgeben'}
                  </button>
                </div>

                {chk.meisterSolved ? (
                  <div className="p-3 rounded-xl bg-emerald-100 border border-emerald-300 text-xs font-bold text-emerald-900">
                    🎉 Richtig geknackt! Du hast dir den 3. Stern (⭐⭐⭐ Meister) verdient! (
                    {sc.meister.solutionText})
                  </div>
                ) : chk.meisterLocked ? (
                  <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-800">
                    🔒 Deine Antwort «{chk.meisterInput || ''}» wurde gespeichert (nicht ganz
                    richtig). Herr Elsässer kann dein Ergebnis im Cockpit einsehen.
                  </div>
                ) : null}
              </div>
            )}
          </div>
        </>
      )}

      {/* LP-Check Karte */}
      <div
        className={`bg-white rounded-3xl border-2 p-6 sm:p-7 shadow-sm text-center space-y-4 ${
          modStats.check.status === 'approved'
            ? 'border-emerald-300'
            : modStats.check.status === 'waiting'
              ? 'border-amber-300'
              : 'border-indigo-200'
        }`}
      >
        <div className="text-4xl">
          {modStats.check.status === 'approved'
            ? '🎉'
            : modStats.check.status === 'waiting'
              ? '⏳'
              : '🛑'}
        </div>
        <div className="space-y-1.5 max-w-lg mx-auto">
          <div>
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border ${statusInfo.badgeClass}`}
            >
              {statusInfo.label}
            </span>
          </div>
          <h2 className="text-xl font-black text-slate-900">{activeMod.checkpointTitle}</h2>
          <p className="text-sm text-slate-600">{activeMod.checkpointHint}</p>

          {modStats.check.status === 'waiting' && (
            <div className="mt-2 p-3 rounded-2xl bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-950">
              ✋ <strong>Kein Stau am Pult!</strong> Herr Elsässer sieht deine Anmeldung live auf
              seinem Bildschirm. Nutze die Wartezeit für die{' '}
              <strong>⭐⭐/⭐⭐⭐ Sternen-Arena</strong> oben oder sammle Parkour-Münzen in der
              3D-Welt!
            </div>
          )}

          {chk.grade && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-800 text-xs font-black mt-1">
              📊 Beurteilung / Note: {chk.grade}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          {modStats.check.status === 'approved' ? (
            activeModIdx + 1 < modules.length ? (
              <button
                type="button"
                onClick={() => onSelectModule(modules[activeModIdx + 1].id)}
                className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-md cursor-pointer"
              >
                Weiter zu Modul {modules[activeModIdx + 1].number} →
              </button>
            ) : (
              <span className="text-sm font-extrabold text-emerald-700 px-4 py-2 bg-emerald-50 rounded-xl">
                🏆 Du hast alle Module gemeistert!
              </span>
            )
          ) : (
            <>
              <button
                type="button"
                disabled={
                  !modStats.allStagesDone ||
                  !allBasisAnswered ||
                  modStats.check.status === 'waiting'
                }
                onClick={() => requestModuleCheck(student.id, activeMod.id)}
                className={`px-6 py-3 rounded-2xl font-extrabold text-sm transition ${
                  modStats.allStagesDone &&
                  allBasisAnswered &&
                  modStats.check.status !== 'waiting'
                    ? 'bg-amber-500 hover:bg-amber-600 text-white cursor-pointer shadow-md'
                    : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                }`}
              >
                {modStats.check.status === 'waiting'
                  ? '⏳ Angemeldet – bleib ruhig am Platz!'
                  : !modStats.allStagesDone
                    ? `Erst noch ${modStats.total - modStats.done} Etappe(n) lösen`
                    : !allBasisAnswered
                      ? 'Erst alle Basis-Check-Fragen beantworten!'
                      : '✋ Jetzt bei Herrn Elsässer zur Kontrolle anmelden'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setDeskPin('');
                  setDeskFeedback('');
                  setDeskPinError(false);
                  setDeskModalOpen(true);
                }}
                className="px-4 py-3 rounded-2xl border border-slate-300 hover:border-indigo-400 text-slate-700 text-xs font-bold cursor-pointer"
              >
                🔑 LP-Freigabe am Platz (PIN)
              </button>
            </>
          )}
        </div>
      </div>

      {/* LP-Freigabe am Platz Modal */}
      {deskModalOpen && (
        <div className="fixed inset-0 z-[70] bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 space-y-4 pop-in">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">LP-Freigabe am Platz</h3>
              <button
                type="button"
                onClick={() => setDeskModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>
            <p className="text-sm text-slate-600">
              Modul {activeMod.number} für <strong>{student.name}</strong> freigeben.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleDeskDecision('approved');
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-xs font-semibold mb-1">
                  LP-PIN (Standard: 5526)
                </label>
                <input
                  type="password"
                  required
                  value={deskPin}
                  onChange={(e) => {
                    setDeskPin(e.target.value);
                    setDeskPinError(false);
                  }}
                  placeholder="4-stelliger PIN"
                  className="w-full px-3 py-2 rounded-xl border text-sm outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Rückmeldung (optional)</label>
                <input
                  type="text"
                  value={deskFeedback}
                  onChange={(e) => setDeskFeedback(e.target.value)}
                  placeholder="z. B. Tolles Produkt!"
                  className="w-full px-3 py-2 rounded-xl border text-sm outline-none"
                />
              </div>
              {deskPinError && (
                <div className="text-xs text-rose-600 font-medium">Falscher LP-PIN.</div>
              )}
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => handleDeskDecision('revision')}
                  className="px-4 py-2 rounded-xl bg-rose-100 text-rose-800 text-xs font-bold cursor-pointer"
                >
                  🔄 Nachbessern
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold cursor-pointer"
                >
                  ✅ Freigeben
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
