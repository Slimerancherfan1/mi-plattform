import { MODULE_EXAMS } from '../data/exams';
import { createDefaultAvatar } from '../data/initialStudents';
import { MODULE_BADGES, SHOP_OUTFITS } from '../data/shop';
import type { ModuleBadge, ModuleDef, StageDef } from '../types/curriculum';
import type { ModuleAccessMap, ModuleCheck, Student, StudentAvatar } from '../types/state';

export type StageUpdateKind = 'normal' | 'new' | 'updated';

export interface PendingStageUpdate {
  mod: ModuleDef;
  stage: StageDef;
  kind: 'new' | 'updated';
  note?: string;
}

export const TEACHER_PIN = '5526';
export const STORAGE_KEY = 'mi_inform21_plaenke_v7';
export const LEGACY_STORAGE_KEY = 'mi_inform21_plaenke_v6';

export function mergeModulesWithDefaults(
  customModules: ModuleDef[] | null | undefined,
  defaultModules: ModuleDef[]
): ModuleDef[] {
  if (!Array.isArray(customModules) || customModules.length === 0) {
    return defaultModules;
  }

  const custMap = new Map(customModules.map((m) => [m.id, m]));
  const defaultIds = new Set(defaultModules.map((m) => m.id));

  const merged: ModuleDef[] = defaultModules.map((defMod) => {
    const custMod = custMap.get(defMod.id);
    if (!custMod) return defMod;

    const defStageMap = new Map(defMod.stages.map((s) => [s.id, s]));
    const updatedStages = (custMod.stages || []).map((custSt) => {
      const defSt = defStageMap.get(custSt.id);
      if (defSt && (defSt.contentVersion ?? 1) > (custSt.contentVersion ?? 1)) {
        return defSt;
      }
      return custSt;
    });

    const existingIds = new Set(updatedStages.map((s) => s.id));
    const missingDefaultStages = defMod.stages.filter((s) => !existingIds.has(s.id));

    if (missingDefaultStages.length > 0) {
      let insertAt = updatedStages.length;
      while (insertAt > 0 && updatedStages[insertAt - 1]?.type === 'custom_task') {
        insertAt--;
      }
      updatedStages.splice(insertAt, 0, ...missingDefaultStages);
    }

    return {
      ...custMod,
      stages: updatedStages
    };
  });

  customModules.forEach((cm) => {
    if (!defaultIds.has(cm.id)) {
      merged.push(cm);
    }
  });

  return merged;
}

export function getStageUpdateState(
  student: Student,
  mod: ModuleDef,
  stage: StageDef,
  modules: ModuleDef[]
): StageUpdateKind {
  const st = student.progress.stages?.[stage.id];
  const targetVer = stage.contentVersion ?? 1;
  if (st?.done) {
    const doneVer = st.completedVersion ?? 1;
    return targetVer > doneVer ? 'updated' : 'normal';
  }

  const modIdx = modules.findIndex((m) => m.id === mod.id);
  const modChk = student.progress.moduleChecks?.[mod.id];
  const modAlreadyFinished = modChk?.status === 'approved' || modChk?.status === 'waiting';
  const hasProgressInLaterModule =
    modIdx >= 0 &&
    modules.slice(modIdx + 1).some(
      (later) =>
        later.stages.some((ls) => Boolean(student.progress.stages?.[ls.id]?.done)) ||
        student.progress.moduleChecks?.[later.id]?.status === 'approved' ||
        student.progress.moduleChecks?.[later.id]?.status === 'waiting'
    );
  const hasDoneOtherInSameMod = mod.stages.some(
    (other) => other.id !== stage.id && Boolean(student.progress.stages?.[other.id]?.done)
  );
  const explicitlyMarkedNew =
    Boolean(stage.updateNote && stage.updateNote.trim()) || targetVer > 1;

  if (
    modAlreadyFinished ||
    hasProgressInLaterModule ||
    (explicitlyMarkedNew && hasDoneOtherInSameMod)
  ) {
    return 'new';
  }
  return 'normal';
}

export function getModulePendingUpdates(
  student: Student,
  mod: ModuleDef,
  modules: ModuleDef[]
): PendingStageUpdate[] {
  const res: PendingStageUpdate[] = [];
  mod.stages.forEach((stage) => {
    const kind = getStageUpdateState(student, mod, stage, modules);
    if (kind === 'new' || kind === 'updated') {
      res.push({ mod, stage, kind, note: stage.updateNote });
    }
  });
  return res;
}

export function getAllStudentPendingUpdates(
  student: Student,
  modules: ModuleDef[],
  moduleAccess?: ModuleAccessMap
): PendingStageUpdate[] {
  const all: PendingStageUpdate[] = [];
  modules.forEach((mod, idx) => {
    if (!isModuleUnlocked(student, idx, modules, moduleAccess)) return;
    all.push(...getModulePendingUpdates(student, mod, modules));
  });
  return all;
}

export function ensureStudentAvatar(student: Student): StudentAvatar {
  if (!student.avatar) {
    return createDefaultAvatar(student.name);
  }
  return student.avatar;
}

export function isModuleUnlocked(
  student: Student,
  moduleIndex: number,
  modules: ModuleDef[],
  moduleAccess?: ModuleAccessMap
): boolean {
  const mod = modules[moduleIndex];
  if (!mod) return false;
  const ownStatus = student.progress.moduleChecks?.[mod.id]?.status;
  if (ownStatus === 'approved') return true;

  const rule = moduleAccess?.[mod.id]?.[student.group];
  if (rule === 'open') return true;
  if (rule === 'locked') return false;

  if (moduleIndex === 0) return true;
  const prevMod = modules[moduleIndex - 1];
  return student.progress.moduleChecks?.[prevMod.id]?.status === 'approved';
}

export function getModuleStats(student: Student, mod: ModuleDef) {
  const total = mod.stages.length;
  const done = mod.stages.filter((st) => student.progress.stages?.[st.id]?.done).length;
  const eaCount = mod.stages.filter(
    (st) => (student.progress.stages?.[st.id]?.eaText || '').trim().length > 0
  ).length;
  const check: ModuleCheck = student.progress.moduleChecks?.[mod.id] || {
    status: 'open',
    requestedAt: null,
    reviewedAt: null,
    feedback: ''
  };
  return { total, done, allStagesDone: done === total && total > 0, eaCount, check };
}

export function getModuleStarCount(student: Student, mod: ModuleDef) {
  const stats = getModuleStats(student, mod);
  const chk = student.progress.moduleChecks?.[mod.id] || ({} as Partial<ModuleCheck>);
  const qs = MODULE_EXAMS[mod.id] || [];
  const ans = chk.examAnswers || {};
  const correctCount = qs.filter((q, idx) => ans[idx] === q.ans).length;
  const examPassed = qs.length === 0 || correctCount >= Math.ceil(qs.length * 0.67);
  const star1 = (stats.allStagesDone && examPassed) || chk.status === 'approved';
  const star2 = !!chk.profiSolved;
  const star3 = !!(chk.profiSolved && chk.meisterSolved);
  const count = (star1 ? 1 : 0) + (star2 ? 1 : 0) + (star3 ? 1 : 0);
  return { star1, star2, star3, count };
}

export function getStudentTotalStars(student: Student, modules: ModuleDef[]) {
  const earned = modules.reduce((acc, m) => acc + getModuleStarCount(student, m).count, 0);
  const max = modules.length * 3;
  return { earned, max };
}

export function getStudentOverallPercent(student: Student, modules: ModuleDef[]): number {
  const totalStages = modules.reduce((acc, m) => acc + m.stages.length, 0);
  if (totalStages === 0) return 0;
  const doneStages = modules.reduce(
    (acc, m) => acc + m.stages.filter((st) => student.progress.stages?.[st.id]?.done).length,
    0
  );
  return Math.round((doneStages / totalStages) * 100);
}

export function getStudentWaitingCount(student: Student, modules: ModuleDef[]): number {
  return modules.filter((m) => student.progress.moduleChecks?.[m.id]?.status === 'waiting').length;
}

export function getStudentUploadCount(student: Student): number {
  let c = 0;
  const st = student.progress.stages || {};
  Object.values(st).forEach((s) => {
    const d = s.data || {};
    if (
      d.uploadedFileName ||
      d.filmFileName ||
      d.productFileName ||
      d.perspFileName ||
      d.netFileName ||
      d.winFileName ||
      d.gameFileName ||
      d.excelFileName ||
      d.customFileName
    ) {
      c++;
    }
  });
  return c;
}

export function getStudentXpAndRank(student: Student, modules: ModuleDef[]) {
  let xp = 0;
  let earnedCoins = student.shop?.bonusCoins || 0;

  modules.forEach((m) => {
    m.stages.forEach((s) => {
      const st = student.progress.stages?.[s.id];
      if (st?.done) {
        xp += s.isProduct ? 100 : 50;
        earnedCoins += s.isProduct ? 50 : 20;
      }
      if ((st?.eaText || '').trim().length > 0) {
        xp += 30;
        earnedCoins += 15;
      }
    });
    const mc = student.progress.moduleChecks?.[m.id];
    if (mc?.status === 'approved') {
      xp += 75;
      earnedCoins += 35;
    }
    if (mc?.profiSolved) {
      xp += 80;
      earnedCoins += 40;
    }
    if (mc?.meisterSolved) {
      xp += 150;
      earnedCoins += 80;
    }
  });

  let rank = '🌱 PC-Starter';
  if (xp >= 1200) rank = '🏆 M&I-Champion';
  else if (xp >= 800) rank = '🤖 Code-Meister';
  else if (xp >= 450) rank = '🎬 Medien-Profi';
  else if (xp >= 200) rank = '🔍 Netz-Entdecker';

  const shop = student.shop || { owned: [], equipped: '', redeemed: [], spent: 0 };
  const spent = shop.spent || 0;
  const coins = Math.max(0, earnedCoins - spent);
  const badges: ModuleBadge[] = modules
    .filter((m) => student.progress.moduleChecks?.[m.id]?.status === 'approved')
    .map((m) => MODULE_BADGES[m.id])
    .filter((b): b is ModuleBadge => Boolean(b));
  const equippedIcon = SHOP_OUTFITS.find((o) => o.id === shop.equipped)?.icon || '';

  return { xp, rank, coins, earnedCoins, badges, equippedIcon };
}

export function calcChGrade(pts: number, maxP = 16): string {
  return (Math.round((1 + (pts / maxP) * 5) * 2) / 2).toFixed(1);
}

export function getNowTimeLabel(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `Heute, ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function formatBytes(bytes: number): string {
  if (!bytes) return '';
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function compressImageToDataUrl(file: File, maxWidth = 800): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Datei konnte nicht gelesen werden.'));
    reader.onload = (ev) => {
      const img = new Image();
      img.onerror = () => reject(new Error('Bild konnte nicht geladen werden.'));
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(ev.target?.result || ''));
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', 0.72));
      };
      img.src = String(ev.target?.result || '');
    };
    reader.readAsDataURL(file);
  });
}

export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Datei konnte nicht gelesen werden.'));
    reader.onload = (ev) => resolve(String(ev.target?.result || ''));
    reader.readAsDataURL(file);
  });
}

export function getStatusLabel(status: string): { label: string; badgeClass: string } {
  switch (status) {
    case 'approved':
      return {
        label: '✅ Freigegeben',
        badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200'
      };
    case 'waiting':
      return {
        label: '⏳ Wartet auf LP',
        badgeClass: 'bg-amber-100 text-amber-800 border-amber-200'
      };
    case 'revision':
      return {
        label: '🔄 Nachbessern',
        badgeClass: 'bg-rose-100 text-rose-800 border-rose-200'
      };
    default:
      return {
        label: '📝 In Arbeit',
        badgeClass: 'bg-slate-100 text-slate-700 border-slate-200'
      };
  }
}
