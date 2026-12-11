import {
  Cloud,
  CloudOff,
  Compass,
  LogOut,
  Map,
  RefreshCw,
  ShoppingBag,
  UserCog,
  Volume2,
  VolumeX
} from 'lucide-react';
import { useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import type { Student } from '../../types/state';
import {
  ensureStudentAvatar,
  getAllStudentPendingUpdates,
  getStudentOverallPercent,
  getStudentTotalStars,
  getStudentXpAndRank
} from '../../utils/progress';

export function WorldHud({ student }: { student: Student }) {
  const getModules = useAppStore((s) => s.getModules);
  const customModules = useAppStore((s) => s.customModules);
  const moduleAccess = useAppStore((s) => s.moduleAccess);
  const syncStatus = useAppStore((s) => s.syncStatus);
  const syncLabel = useAppStore((s) => s.syncLabel);
  const sfxEnabled = useAppStore((s) => s.ui.sfxEnabled);
  const toggleSfx = useAppStore((s) => s.toggleSfx);
  const setHouseModal = useAppStore((s) => s.setHouseModal);
  const openModuleOverlay = useAppStore((s) => s.openModuleOverlay);
  const logout = useAppStore((s) => s.logout);
  const cloudEndpoint = useAppStore((s) => s.cloudEndpoint);
  const loadFromCloud = useAppStore((s) => s.loadFromCloud);

  const modules = customModules || getModules();
  const av = ensureStudentAvatar(student);
  const xpInfo = getStudentXpAndRank(student, modules);
  const pct = getStudentOverallPercent(student, modules);
  const stars = getStudentTotalStars(student, modules);

  const pendingUpdates = getAllStudentPendingUpdates(student, modules, moduleAccess);
  const pendingSig = pendingUpdates.map((u) => `${u.stage.id}:${u.kind}`).join('|');
  const [dismissedKey, setDismissedKey] = useState('');
  const firstUpdate = pendingUpdates[0];

  return (
    <header className="fixed top-0 inset-x-0 z-30 p-3 sm:p-4 pointer-events-none">
      <div className="max-w-7xl mx-auto flex flex-wrap items-start justify-between gap-2.5">
        {/* Links: Schüler-Profil, Sterne, Fortschritt & Schnellzugriff auf Häuser */}
        <div className="pointer-events-auto flex flex-wrap items-center gap-2 bg-slate-900/85 backdrop-blur-md text-white px-3.5 py-2 rounded-2xl border border-white/20 shadow-xl">
          <div className="flex items-center gap-2 pr-2 border-r border-white/15">
            <span
              className="w-8 h-8 rounded-xl flex items-center justify-center text-sm font-black text-white shadow-inner border border-white/20"
              style={{ backgroundColor: av.shirt }}
            >
              {xpInfo.equippedIcon || '🦝'}
            </span>
            <div>
              <div className="flex items-center gap-1.5 text-xs font-black leading-tight">
                <span>{student.name}</span>
                <span className="px-1.5 py-0.5 rounded-md bg-indigo-500/80 text-[10px]">
                  {student.group}
                </span>
              </div>
              <div className="text-[10px] font-semibold text-sky-200">
                {xpInfo.rank} · {pct} %
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-xs font-black">
            <span className="px-2.5 py-1 rounded-xl bg-amber-400/20 border border-amber-300/40 text-amber-200">
              ★ {stars.earned}/{stars.max}
            </span>
            <span className="px-2.5 py-1 rounded-xl bg-yellow-400 text-slate-950 font-black">
              🪙 {xpInfo.coins}
            </span>
            <span className="hidden md:inline-flex px-2.5 py-1 rounded-xl bg-indigo-500/30 border border-indigo-300/30 text-indigo-100">
              ⚡ {xpInfo.xp} XP
            </span>
          </div>

          {/* Direkte Haus-Buttons für Komfort / iPads */}
          <div className="hidden lg:flex items-center gap-1 pl-2 border-l border-white/15">
            <button
              type="button"
              onClick={() => setHouseModal('avatar')}
              className="px-2.5 py-1 rounded-xl bg-white/10 hover:bg-white/20 text-[11px] font-bold flex items-center gap-1 cursor-pointer transition"
              title="Avatar anpassen"
            >
              <UserCog className="w-3.5 h-3.5" /> Avatar
            </button>
            <button
              type="button"
              onClick={() => setHouseModal('shop')}
              className="px-2.5 py-1 rounded-xl bg-white/10 hover:bg-white/20 text-[11px] font-bold flex items-center gap-1 cursor-pointer transition"
              title="Shop & Stats"
            >
              <ShoppingBag className="w-3.5 h-3.5" /> Shop
            </button>
            <button
              type="button"
              onClick={() => setHouseModal('menu')}
              className="px-2.5 py-1 rounded-xl bg-white/10 hover:bg-white/20 text-[11px] font-bold flex items-center gap-1 cursor-pointer transition"
              title="Alle 7 Module"
            >
              <Map className="w-3.5 h-3.5" /> Menü
              {pendingUpdates.length > 0 && (
                <span className="ml-0.5 px-1.5 py-0.5 rounded-full bg-orange-500 text-white text-[10px] font-black">
                  ✨{pendingUpdates.length}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setHouseModal('kompass')}
              className="px-2.5 py-1 rounded-xl bg-emerald-500/25 hover:bg-emerald-500/40 text-emerald-100 text-[11px] font-bold flex items-center gap-1 cursor-pointer transition"
              title="Alltags-Kompass"
            >
              <Compass className="w-3.5 h-3.5" /> Kompass
            </button>
          </div>
        </div>

        {/* Rechts: Sync-Badge, Sound-Mute, Mobil-Menü & Abmelden */}
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => setHouseModal('menu')}
            className="lg:hidden px-3 py-2 rounded-2xl bg-slate-900/85 backdrop-blur-md text-white border border-white/20 shadow-xl text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
          >
            <Map className="w-4 h-4 text-sky-300" /> Menü
            {pendingUpdates.length > 0 && (
              <span className="px-1.5 py-0.5 rounded-full bg-orange-500 text-white text-[10px] font-black">
                ✨{pendingUpdates.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              if (cloudEndpoint) void loadFromCloud(cloudEndpoint, false);
              else setHouseModal('sync');
            }}
            title={cloudEndpoint ? 'Cloud-Stand jetzt abgleichen' : 'Backup-Code anzeigen'}
            className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl border backdrop-blur-md shadow-xl text-xs font-bold cursor-pointer transition ${
              syncStatus === 'synced'
                ? 'bg-emerald-900/80 border-emerald-400/40 text-emerald-100'
                : syncStatus === 'syncing'
                  ? 'bg-indigo-900/85 border-indigo-400/50 text-indigo-100'
                  : syncStatus === 'error'
                    ? 'bg-amber-900/85 border-amber-400/50 text-amber-100'
                    : 'bg-slate-900/80 border-white/20 text-slate-200'
            }`}
          >
            {syncStatus === 'syncing' ? (
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            ) : cloudEndpoint ? (
              <Cloud className="w-3.5 h-3.5" />
            ) : (
              <CloudOff className="w-3.5 h-3.5" />
            )}
            <span>{syncLabel}</span>
          </button>

          <button
            type="button"
            onClick={toggleSfx}
            aria-label={sfxEnabled ? 'Ton ausschalten' : 'Ton einschalten'}
            title={sfxEnabled ? 'Spiel-Sounds stummschalten' : 'Spiel-Sounds einschalten'}
            className="p-2.5 rounded-2xl bg-slate-900/85 hover:bg-slate-800 backdrop-blur-md text-white border border-white/20 shadow-xl cursor-pointer transition"
          >
            {sfxEnabled ? (
              <Volume2 className="w-4 h-4 text-emerald-300" />
            ) : (
              <VolumeX className="w-4 h-4 text-rose-300" />
            )}
          </button>

          <button
            type="button"
            onClick={logout}
            title="Abmelden"
            className="px-3 py-2 rounded-2xl bg-slate-900/85 hover:bg-rose-700 backdrop-blur-md text-white border border-white/20 shadow-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Abmelden</span>
          </button>
        </div>
      </div>

      {/* Hinweis-Banner bei neuen oder aktualisierten Aufgaben */}
      {firstUpdate && dismissedKey !== pendingSig && (
        <div className="max-w-2xl mx-auto mt-2.5 pointer-events-auto pop-in">
          <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-white rounded-2xl px-4 py-2.5 shadow-xl border border-amber-200/70 flex flex-wrap items-center justify-between gap-2.5">
            <div className="min-w-0 flex-1">
              <div className="text-[11px] font-black uppercase tracking-wider text-amber-100">
                ✨ Neu für dich! (
                {pendingUpdates.length === 1
                  ? '1 neue/aktualisierte Aufgabe'
                  : `${pendingUpdates.length} neue/aktualisierte Aufgaben`}
                )
              </div>
              <div className="text-xs sm:text-sm font-extrabold truncate">
                M{firstUpdate.mod.number} · {firstUpdate.stage.code} {firstUpdate.stage.title}
              </div>
              {firstUpdate.note && (
                <div className="text-[11px] text-amber-50 truncate">{firstUpdate.note}</div>
              )}
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => openModuleOverlay(firstUpdate.mod.id, firstUpdate.stage.id)}
                className="px-3 py-1.5 rounded-xl bg-white hover:bg-amber-50 text-orange-700 text-xs font-black shadow-sm cursor-pointer transition"
              >
                👉 Direkt öffnen
              </button>
              {pendingUpdates.length > 1 && (
                <button
                  type="button"
                  onClick={() => setHouseModal('menu')}
                  className="px-2.5 py-1.5 rounded-xl bg-slate-900/35 hover:bg-slate-900/55 text-white text-xs font-bold cursor-pointer transition"
                >
                  Alle zeigen
                </button>
              )}
              <button
                type="button"
                aria-label="Hinweis ausblenden"
                onClick={() => setDismissedKey(pendingSig)}
                className="px-2 py-1 rounded-lg hover:bg-white/20 text-white text-sm font-black cursor-pointer"
              >
                ×
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
