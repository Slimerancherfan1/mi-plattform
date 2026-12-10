import { Cloud, KeyRound, LayoutDashboard, Rocket } from 'lucide-react';
import { useEffect, useState } from 'react';
import { IMG_HERO } from '../../data/images';
import { useAppStore } from '../../store/useAppStore';
import type { HalfClassGroup } from '../../types/state';
import {
  getStudentOverallPercent,
  getStudentWaitingCount,
  getStudentXpAndRank
} from '../../utils/progress';

export function LoginScreen() {
  const students = useAppStore((s) => s.students);
  const customModules = useAppStore((s) => s.customModules);
  const getModules = useAppStore((s) => s.getModules);
  const cloudEndpoint = useAppStore((s) => s.cloudEndpoint);
  const loadFromCloud = useAppStore((s) => s.loadFromCloud);
  const loginStudent = useAppStore((s) => s.loginStudent);
  const quickLoginStudent = useAppStore((s) => s.quickLoginStudent);
  const loginTeacher = useAppStore((s) => s.loginTeacher);
  const addToast = useAppStore((s) => s.addToast);

  const modules = customModules || getModules();

  const [loginName, setLoginName] = useState('');
  const [loginCode, setLoginCode] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [groupFilter, setGroupFilter] = useState<'ALL' | HalfClassGroup>('ALL');
  const [showTeacherPinModal, setShowTeacherPinModal] = useState(false);
  const [teacherPin, setTeacherPin] = useState('');
  const [teacherPinError, setTeacherPinError] = useState(false);

  // Beim Start automatisch Klassenliste aus Cloud abholen, falls URL konfiguriert
  useEffect(() => {
    if (cloudEndpoint && cloudEndpoint.startsWith('https://')) {
      void loadFromCloud(cloudEndpoint, true);
    }
  }, [cloudEndpoint, loadFromCloud]);

  const waitingTotal = students.reduce(
    (acc, st) => acc + getStudentWaitingCount(st, modules),
    0
  );

  const visibleStudents = students.filter(
    (st) => groupFilter === 'ALL' || st.group === groupFilter
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Falls LP versehentlich hier "lehrperson" + PIN eingibt
    if (loginName.trim().toLowerCase() === 'lehrperson') {
      if (loginTeacher(loginCode)) return;
      setErrorMsg('Falscher LP-PIN (Standard: 5526).');
      return;
    }

    if (cloudEndpoint && cloudEndpoint.startsWith('https://')) {
      await loadFromCloud(cloudEndpoint, true);
    }
    const res = loginStudent(loginName, loginCode);
    if (!res.ok) {
      setErrorMsg(res.error || 'Login oder Klassen-Code stimmt nicht.');
    }
  };

  const handleTeacherPinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginTeacher(teacherPin)) {
      setShowTeacherPinModal(false);
      setTeacherPin('');
      setTeacherPinError(false);
    } else {
      setTeacherPinError(true);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-sky-50 py-6 px-4 sm:px-6 flex items-center justify-center">
      <div className="w-full max-w-5xl space-y-6 fade-in">
        {/* Hero-Karte */}
        <div className="rounded-3xl overflow-hidden shadow-xl border border-indigo-100 bg-slate-900 grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 relative min-h-[220px] sm:min-h-[270px]">
            <img
              src={IMG_HERO}
              alt="Nathin am Laptop im M&I-Unterricht"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/85 via-slate-900/25 to-transparent flex flex-col justify-end p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-extrabold shadow-sm">
                  ✨ Inform@21 &amp; LP21 · 5. Klasse Plänke Biel
                </span>
                {cloudEndpoint && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/90 text-white text-[11px] font-bold">
                    <Cloud className="w-3.5 h-3.5" /> Cloud-Sync aktiv
                  </span>
                )}
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Dein M&amp;I-Abenteuer mit Nathin
              </h1>
              <p className="text-xs sm:text-sm text-slate-200 mt-1">
                Direktstart in deine 3D-Lernwelt mit 7 Modul-Inseln, 3-Sterne-Arena (⭐ Basis · ⭐⭐
                Profi · ⭐⭐⭐ Meister), Scratch-Akademie und deinen Office-Produkten!
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900">Einloggen &amp; losspielen</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Melde dich mit deinem Vornamen und deinem einfachen Klassen-Code an.
              </p>
              <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
                <div>
                  <label
                    htmlFor="login-user"
                    className="block text-[11px] font-bold text-slate-700 uppercase tracking-wide mb-1"
                  >
                    Vorname / Login
                  </label>
                  <input
                    id="login-user"
                    type="text"
                    required
                    value={loginName}
                    onChange={(e) => setLoginName(e.target.value)}
                    placeholder="z. B. noah oder lukas"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="login-pass"
                    className="block text-[11px] font-bold text-slate-700 uppercase tracking-wide mb-1"
                  >
                    Klassen-Code
                  </label>
                  <input
                    id="login-pass"
                    type="password"
                    required
                    value={loginCode}
                    onChange={(e) => setLoginCode(e.target.value)}
                    placeholder="z. B. biel1"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none text-sm"
                  />
                </div>
                {errorMsg && (
                  <div className="text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 px-3 py-2 rounded-lg">
                    {errorMsg}
                  </div>
                )}
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-bold text-sm shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Rocket className="w-4 h-4" /> In die 3D-Welt starten
                </button>
              </form>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
              <span>Datenschutzfreundlich · Ohne E-Mail</span>
              {cloudEndpoint && (
                <button
                  type="button"
                  onClick={() => void loadFromCloud(cloudEndpoint, false)}
                  className="text-indigo-600 hover:underline font-semibold cursor-pointer"
                >
                  Klassenstand aktualisieren
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Klassen-Schnellauswahl & LP-Cockpit */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-600">
                Schulhaus Plänke · Klassen-Schnellwahl ({students.length} Kinder)
              </span>
              <p className="text-xs text-slate-500">
                Klicke auf deinen Namen (zum direkten Starten oder Einsetzen ins Login-Feld).
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-xl bg-slate-100 p-1 text-xs font-bold">
                {(['ALL', 'HK A', 'HK B'] as const).map((grp) => (
                  <button
                    key={grp}
                    type="button"
                    onClick={() => setGroupFilter(grp)}
                    className={`px-2.5 py-1 rounded-lg transition cursor-pointer ${
                      groupFilter === grp
                        ? 'bg-white text-indigo-700 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {grp === 'ALL' ? 'Alle' : grp}
                  </button>
                ))}
              </div>

              <button
                id="quick-teacher"
                type="button"
                onClick={() => {
                  setTeacherPin('');
                  setTeacherPinError(false);
                  setShowTeacherPinModal(true);
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-indigo-600 text-white text-xs font-bold transition cursor-pointer shadow-xs"
              >
                <LayoutDashboard className="w-4 h-4" />
                Lehrpersonen-Cockpit (PIN)
                {waitingTotal > 0 && (
                  <span className="bg-amber-400 text-slate-950 px-2 py-0.5 rounded-full text-[10px] font-black">
                    {waitingTotal}
                  </span>
                )}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {visibleStudents.map((st) => {
              const pct = getStudentOverallPercent(st, modules);
              const wait = getStudentWaitingCount(st, modules);
              const { xp } = getStudentXpAndRank(st, modules);
              const isDemo = /^stu_[1-6]$/.test(st.id);
              return (
                <button
                  key={st.id}
                  type="button"
                  data-quick-student={st.id}
                  onClick={() => {
                    setLoginName(st.login);
                    if (isDemo) {
                      setLoginCode(st.pass);
                      quickLoginStudent(st.id);
                    } else {
                      setLoginCode('');
                      addToast(`Login «${st.name}» gewählt – gib jetzt deinen Klassen-Code ein!`, 'info');
                      document.getElementById('login-pass')?.focus();
                    }
                  }}
                  className="card-lift text-left p-3 rounded-xl bg-slate-50 hover:bg-indigo-50/70 border border-slate-200 hover:border-indigo-300 cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-bold text-xs text-slate-900 truncate">{st.name}</span>
                    <span className="text-[10px] font-bold text-indigo-600 shrink-0">
                      {st.group}
                    </span>
                  </div>
                  <div className="mt-1.5 text-[11px] font-semibold text-amber-700">
                    ⭐ {xp} XP · {pct}%
                  </div>
                  <div className="mt-1 text-[10px] text-slate-500">
                    {wait > 0
                      ? '⏳ Wartet auf LP'
                      : isDemo
                        ? `Demo: ${st.login} / ${st.pass}`
                        : `Login: ${st.login} · Code nötig`}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* LP-PIN-Modal (PIN 5526) */}
      {showTeacherPinModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-sm w-full p-6 space-y-4 pop-in">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center">
                  <KeyRound className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="text-base font-black text-slate-900">Lehrpersonen-Cockpit</h3>
                  <p className="text-[11px] text-slate-500">Bitte 4-stelligen LP-PIN eingeben</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowTeacherPinModal(false)}
                className="text-slate-400 hover:text-slate-700 text-sm font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>
            <form onSubmit={handleTeacherPinSubmit} className="space-y-3">
              <input
                type="password"
                inputMode="numeric"
                autoFocus
                required
                value={teacherPin}
                onChange={(e) => {
                  setTeacherPin(e.target.value);
                  setTeacherPinError(false);
                }}
                placeholder="LP-PIN (5526)"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold tracking-widest outline-none focus:ring-2 focus:ring-indigo-300"
              />
              {teacherPinError && (
                <div className="text-xs font-semibold text-rose-600">
                  Falscher LP-PIN. Bitte nochmals versuchen.
                </div>
              )}
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowTeacherPinModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold cursor-pointer"
                >
                  Abbrechen
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-indigo-600 text-white text-xs font-bold cursor-pointer"
                >
                  Cockpit öffnen →
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
