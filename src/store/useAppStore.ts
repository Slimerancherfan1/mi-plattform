import confetti from 'canvas-confetti';
import { create } from 'zustand';
import {
  createDefaultAvatar,
  createDefaultModuleAccess,
  createEmptyProgress,
  INITIAL_STUDENTS
} from '../data/initialStudents';
import { DEFAULT_MODULES } from '../data/modules';
import { DEFAULT_REWARDS } from '../data/shop';
import { playGameSfx, setSfxEnabled } from '../services/sfx';
import { getSyncAdapter } from '../services/sync';
import type { ModuleDef, RewardItem, StageDef } from '../types/curriculum';
import type {
  ActiveHouseModal,
  AppSession,
  AppSettings,
  AppUiState,
  HalfClassGroup,
  ModuleAccessMap,
  ModuleAccessRule,
  ModuleCheck,
  ModuleCheckStatus,
  RubricScores,
  StageProgress,
  Student,
  StudentAvatar,
  SyncStatusKind,
  TeacherTab,
  ThumbValue,
  ToastItem
} from '../types/state';
import {
  getModulePendingUpdates,
  getNowTimeLabel,
  getStudentXpAndRank,
  LEGACY_STORAGE_KEY,
  mergeModulesWithDefaults,
  STORAGE_KEY
} from '../utils/progress';

interface PersistedData {
  cloudEndpoint: string;
  students: Student[];
  session: AppSession;
  customModules: ModuleDef[] | null;
  customRewards: RewardItem[];
  moduleAccess: ModuleAccessMap;
  deletedStudentIds: string[];
  ui: Partial<AppUiState>;
}

const DEFAULT_ENV_ENDPOINT = (import.meta.env.VITE_CLOUD_ENDPOINT || '').trim();

const DEFAULT_UI: AppUiState = {
  activeHouseModal: null,
  activeModuleId: 'm0',
  activeStageId: 's0_1',
  winActivePin: 1,
  teacherTab: 'overview',
  builderModuleId: 'm0',
  teacherFilterGroup: 'ALL',
  teacherOnlyWaiting: false,
  teacherSearch: '',
  sfxEnabled: true
};

function cloneDeep<T>(val: T): T {
  return JSON.parse(JSON.stringify(val));
}

function normalizeStudent(raw: Student, modules: ModuleDef[]): Student {
  const empty = createEmptyProgress(modules);
  const stages: Record<string, StageProgress> = { ...empty.stages };
  if (raw.progress?.stages) {
    Object.entries(raw.progress.stages).forEach(([sid, st]) => {
      const done = Boolean(st?.done);
      stages[sid] = {
        done,
        thumb: (st?.thumb || '') as ThumbValue,
        eaText: String(st?.eaText || ''),
        tryOuts: st?.tryOuts || {},
        data: st?.data || {},
        completedVersion:
          typeof st?.completedVersion === 'number'
            ? st.completedVersion
            : done
              ? 1
              : undefined,
        completedAt: typeof st?.completedAt === 'string' ? st.completedAt : undefined
      };
    });
  }

  const moduleChecks: Record<string, ModuleCheck> = { ...empty.moduleChecks };
  if (raw.progress?.moduleChecks) {
    Object.entries(raw.progress.moduleChecks).forEach(([mid, chk]) => {
      moduleChecks[mid] = {
        status: (chk?.status || 'open') as ModuleCheckStatus,
        requestedAt: chk?.requestedAt ?? null,
        reviewedAt: chk?.reviewedAt ?? null,
        feedback: String(chk?.feedback || ''),
        examAnswers: chk?.examAnswers ? { ...chk.examAnswers } : undefined,
        profiAns: chk?.profiAns ? { ...chk.profiAns } : undefined,
        profiSolved: chk?.profiSolved,
        meisterInput: chk?.meisterInput,
        meisterLocked: chk?.meisterLocked,
        meisterSolved: chk?.meisterSolved,
        meisterWrong: chk?.meisterWrong,
        rubric: chk?.rubric,
        grade: chk?.grade,
        resetAt: chk?.resetAt
      };
    });
  }

  return {
    ...raw,
    group: raw.group === 'HK B' ? 'HK B' : 'HK A',
    progress: { stages, moduleChecks },
    avatar: raw.avatar || createDefaultAvatar(raw.name),
    shop: {
      owned: Array.isArray(raw.shop?.owned) ? raw.shop.owned : [],
      equipped: String(raw.shop?.equipped || ''),
      redeemed: Array.isArray(raw.shop?.redeemed) ? raw.shop.redeemed : [],
      spent: Number(raw.shop?.spent || 0),
      bonusCoins: Number(raw.shop?.bonusCoins || 0),
      collectedWorldCoins: Array.isArray(raw.shop?.collectedWorldCoins)
        ? raw.shop.collectedWorldCoins
        : []
    }
  };
}

function loadInitialPersisted(): {
  cloudEndpoint: string;
  students: Student[];
  session: AppSession;
  customModules: ModuleDef[] | null;
  customRewards: RewardItem[];
  moduleAccess: ModuleAccessMap;
  deletedStudentIds: string[];
  ui: AppUiState;
} {
  try {
    const rawStr = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY);
    if (rawStr) {
      const parsed = JSON.parse(rawStr) as Partial<PersistedData>;
      if (parsed && Array.isArray(parsed.students)) {
        const hasCustom =
          Array.isArray(parsed.customModules) && parsed.customModules.length > 0;
        const mods = hasCustom
          ? mergeModulesWithDefaults(parsed.customModules, cloneDeep(DEFAULT_MODULES))
          : cloneDeep(DEFAULT_MODULES);
        const uiMerged: AppUiState = {
          ...DEFAULT_UI,
          ...(parsed.ui || {}),
          activeHouseModal: parsed.ui?.activeHouseModal ?? null
        };
        setSfxEnabled(uiMerged.sfxEnabled);
        return {
          cloudEndpoint:
            typeof parsed.cloudEndpoint === 'string' && parsed.cloudEndpoint.trim()
              ? parsed.cloudEndpoint.trim()
              : DEFAULT_ENV_ENDPOINT,
          students: parsed.students.map((st) => normalizeStudent(st, mods)),
          session: parsed.session ?? null,
          customModules: hasCustom ? mods : null,
          customRewards:
            Array.isArray(parsed.customRewards) && parsed.customRewards.length > 0
              ? parsed.customRewards
              : cloneDeep(DEFAULT_REWARDS),
          moduleAccess: parsed.moduleAccess || createDefaultModuleAccess(mods),
          deletedStudentIds: Array.isArray(parsed.deletedStudentIds)
            ? parsed.deletedStudentIds
            : [],
          ui: uiMerged
        };
      }
    }
  } catch {
    // fallback to clean initial state
  }

  const mods = cloneDeep(DEFAULT_MODULES);
  return {
    cloudEndpoint: DEFAULT_ENV_ENDPOINT,
    students: cloneDeep(INITIAL_STUDENTS).map((st) => normalizeStudent(st, mods)),
    session: null,
    customModules: null,
    customRewards: cloneDeep(DEFAULT_REWARDS),
    moduleAccess: createDefaultModuleAccess(mods),
    deletedStudentIds: [],
    ui: { ...DEFAULT_UI }
  };
}

function mergeStudentProtectingLocks(
  local: Student | undefined,
  cloud: Student,
  modules: ModuleDef[]
): Student {
  const normCloud = normalizeStudent(cloud, modules);
  if (!local) return normCloud;
  const normLocal = normalizeStudent(local, modules);

  const mergedStages: Record<string, StageProgress> = { ...normCloud.progress.stages };
  Object.entries(normLocal.progress.stages).forEach(([sid, lSt]) => {
    const cSt = mergedStages[sid];
    if (!cSt) {
      mergedStages[sid] = lSt;
      return;
    }
    if (cSt.done && lSt.done) {
      const cVer = cSt.completedVersion ?? 1;
      const lVer = lSt.completedVersion ?? 1;
      if (lVer > cVer) {
        mergedStages[sid] = {
          ...cSt,
          completedVersion: lVer,
          completedAt: lSt.completedAt || cSt.completedAt
        };
      }
    }
  });

  const mergedChecks: Record<string, ModuleCheck> = { ...normCloud.progress.moduleChecks };
  modules.forEach((m) => {
    const lChk = normLocal.progress.moduleChecks[m.id];
    const cChk = normCloud.progress.moduleChecks[m.id];
    if (!lChk || !cChk) return;

    const cloudWasReset = (cChk.resetAt || 0) > (lChk.resetAt || 0);
    if (cloudWasReset) {
      mergedChecks[m.id] = { ...cChk };
      return;
    }

    // Strikte Sperre: Lokal beantwortete 1-Klick-Antworten dürfen bei gleichzeitigem Cloud-Pull nicht verschwinden
    const mergedExam = { ...(cChk.examAnswers || {}), ...(lChk.examAnswers || {}) };
    const mergedProfi = { ...(cChk.profiAns || {}), ...(lChk.profiAns || {}) };
    const localLockedMeister = Boolean(lChk.meisterLocked);

    mergedChecks[m.id] = {
      ...cChk,
      examAnswers: Object.keys(mergedExam).length ? mergedExam : undefined,
      profiAns: Object.keys(mergedProfi).length ? mergedProfi : undefined,
      profiSolved: Boolean(lChk.profiSolved || cChk.profiSolved),
      meisterInput: localLockedMeister ? lChk.meisterInput : cChk.meisterInput,
      meisterLocked: Boolean(lChk.meisterLocked || cChk.meisterLocked),
      meisterSolved: Boolean(lChk.meisterSolved || cChk.meisterSolved),
      meisterWrong: localLockedMeister ? lChk.meisterWrong : cChk.meisterWrong
    };
  });

  return {
    ...normCloud,
    progress: {
      stages: mergedStages,
      moduleChecks: mergedChecks
    }
  };
}

function persistToLocal(state: AppStore) {
  try {
    const payload: PersistedData = {
      cloudEndpoint: state.cloudEndpoint,
      students: state.students,
      session: state.session,
      customModules: state.customModules,
      customRewards: state.customRewards,
      moduleAccess: state.moduleAccess,
      deletedStudentIds: state.deletedStudentIds,
      ui: state.ui
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // ignore storage quota errors
  }
}

let studentSyncTimers: Record<string, ReturnType<typeof setTimeout>> = {};
let settingsSyncTimer: ReturnType<typeof setTimeout> | null = null;
const pendingStudentIds = new Set<string>();
let pendingSettingsSync = false;

export interface AppStore {
  cloudEndpoint: string;
  students: Student[];
  session: AppSession;
  customModules: ModuleDef[] | null;
  customRewards: RewardItem[];
  moduleAccess: ModuleAccessMap;
  deletedStudentIds: string[];
  ui: AppUiState;
  syncStatus: SyncStatusKind;
  syncLabel: string;
  lastSyncedAt: string | null;
  toasts: ToastItem[];
  worldTeleportTarget: { x: number; z: number; nonce: number } | null;

  // Derived helpers
  getModules: () => ModuleDef[];
  getActiveStudent: () => Student | null;

  // Toasts & SFX
  addToast: (message: string, type?: ToastItem['type']) => void;
  removeToast: (id: string) => void;
  toggleSfx: () => void;

  // Session & Navigation
  loginStudent: (login: string, pass: string) => { ok: boolean; error?: string };
  quickLoginStudent: (studentId: string, pass?: string) => boolean;
  loginTeacher: (pin: string) => boolean;
  logout: () => void;

  setHouseModal: (modal: ActiveHouseModal) => void;
  openModuleOverlay: (moduleId: string, stageId?: string) => void;
  setActiveStage: (stageId: string) => void;
  setWinActivePin: (pin: number) => void;
  teleportInWorld: (x: number, z: number) => void;

  // Student updates
  updateStudentAvatar: (studentId: string, avatar: StudentAvatar) => void;
  collectWorldCoin: (studentId: string, coinId: string, value?: number) => void;
  buyOutfit: (studentId: string, outfitId: string, cost: number, name: string) => void;
  equipOutfit: (studentId: string, outfitId: string) => void;
  redeemReward: (studentId: string, rewardId: string, cost: number, name: string) => void;

  updateStageData: (studentId: string, stageId: string, patch: Record<string, any>) => void;
  toggleStageTryOut: (studentId: string, stageId: string, index: number, checked: boolean) => void;
  setStageThumb: (studentId: string, stageId: string, thumb: ThumbValue) => void;
  setStageEaText: (studentId: string, stageId: string, text: string) => void;
  toggleStageDone: (studentId: string, stageId: string, isProduct?: boolean) => void;
  completeStageAndNext: (studentId: string, moduleId: string, currentStageId: string) => void;
  importStudentProgressCode: (studentId: string, code: string) => boolean;

  // 3-Sterne-Arena (strikt 1-Klick-Sperre!)
  answerBasisExam: (studentId: string, moduleId: string, qIdx: number, optIdx: number) => void;
  answerProfiChallenge: (
    studentId: string,
    moduleId: string,
    qIdx: number,
    optIdx: number,
    q1Ans: number,
    q2Ans: number
  ) => void;
  submitMeisterAnswer: (
    studentId: string,
    moduleId: string,
    rawInput: string,
    acceptedList: string[],
    solutionText: string
  ) => void;
  requestModuleCheck: (studentId: string, moduleId: string) => void;
  submitModuleDecision: (
    studentId: string,
    moduleId: string,
    status: ModuleCheckStatus,
    feedback: string,
    grade?: string,
    rubric?: RubricScores
  ) => void;

  // LP Cockpit
  setTeacherTab: (tab: TeacherTab) => void;
  setTeacherFilterGroup: (group: 'ALL' | HalfClassGroup) => void;
  setTeacherOnlyWaiting: (only: boolean) => void;
  setTeacherSearch: (q: string) => void;
  setBuilderModuleId: (modId: string) => void;

  resetStudentExam: (studentId: string, moduleId: string) => void;
  setModuleRubric: (studentId: string, moduleId: string, rubric: RubricScores, grade?: string) => void;
  setModuleAccessRule: (moduleId: string, group: HalfClassGroup, rule: ModuleAccessRule) => void;
  setAllModulesAccessForGroup: (group: HalfClassGroup, rule: ModuleAccessRule) => void;

  addStudent: (name: string, login: string, pass: string, group: HalfClassGroup) => boolean;
  bulkImportStudents: (namesText: string, group: HalfClassGroup) => number;
  updateStudentInfo: (
    studentId: string,
    patch: Partial<Pick<Student, 'name' | 'login' | 'pass' | 'group'>>
  ) => void;
  deleteStudent: (studentId: string) => void;

  saveBuilderChanges: (modules: ModuleDef[]) => void;
  addCustomStage: (moduleId: string) => void;
  deleteCustomStage: (moduleId: string, stageIndex: number) => void;
  resetBuilderDefaults: () => void;
  saveCustomRewards: (rewards: RewardItem[]) => void;

  // Cloud Sync
  setCloudEndpoint: (url: string) => void;
  syncStudentNow: (studentId: string) => Promise<void>;
  syncRosterNow: () => Promise<boolean>;
  syncSettingsNow: () => Promise<boolean>;
  loadFromCloud: (endpointOverride?: string, silent?: boolean) => Promise<boolean>;
  flushPendingSync: () => Promise<void>;
}

const init = loadInitialPersisted();

export const useAppStore = create<AppStore>((set, get) => {
  const scheduleStudentSync = (studentId: string) => {
    const endpoint = get().cloudEndpoint;
    if (!endpoint || !endpoint.startsWith('https://')) {
      set({ syncStatus: 'local', syncLabel: 'Lokal gespeichert' });
      return;
    }
    pendingStudentIds.add(studentId);
    set({ syncStatus: 'syncing', syncLabel: 'Cloud synchronisiert...' });
    if (studentSyncTimers[studentId]) clearTimeout(studentSyncTimers[studentId]);
    studentSyncTimers[studentId] = setTimeout(() => {
      void get().syncStudentNow(studentId);
    }, 600);
  };

  const scheduleSettingsSync = () => {
    const endpoint = get().cloudEndpoint;
    if (!endpoint || !endpoint.startsWith('https://')) {
      set({ syncStatus: 'local', syncLabel: 'Lokal gespeichert' });
      return;
    }
    pendingSettingsSync = true;
    set({ syncStatus: 'syncing', syncLabel: 'Einstellungen werden synchronisiert...' });
    if (settingsSyncTimer) clearTimeout(settingsSyncTimer);
    settingsSyncTimer = setTimeout(() => {
      void get().syncSettingsNow();
    }, 450);
  };

  const commitStudentUpdate = (
    studentId: string,
    updater: (student: Student, modules: ModuleDef[]) => Student,
    triggerSync = true
  ) => {
    const modules = get().getModules();
    set((state) => {
      const nextStudents = state.students.map((st) =>
        st.id === studentId ? updater(cloneDeep(st), modules) : st
      );
      const nextState = { ...state, students: nextStudents };
      persistToLocal(nextState as AppStore);
      return { students: nextStudents };
    });
    if (triggerSync) scheduleStudentSync(studentId);
  };

  const commitUi = (patch: Partial<AppUiState>) => {
    set((state) => {
      const nextUi = { ...state.ui, ...patch };
      const nextState = { ...state, ui: nextUi };
      persistToLocal(nextState as AppStore);
      return { ui: nextUi };
    });
  };

  return {
    cloudEndpoint: init.cloudEndpoint,
    students: init.students,
    session: init.session,
    customModules: init.customModules,
    customRewards: init.customRewards,
    moduleAccess: init.moduleAccess,
    deletedStudentIds: init.deletedStudentIds,
    ui: init.ui,
    syncStatus: init.cloudEndpoint ? 'synced' : 'local',
    syncLabel: init.cloudEndpoint ? 'Cloud verbunden' : 'Lokal gespeichert',
    lastSyncedAt: null,
    toasts: [],
    worldTeleportTarget: null,

    getModules: () => {
      const cm = get().customModules;
      return Array.isArray(cm) && cm.length > 0
        ? mergeModulesWithDefaults(cm, DEFAULT_MODULES)
        : DEFAULT_MODULES;
    },

    getActiveStudent: () => {
      const { session, students } = get();
      if (!session || session.role !== 'student') return null;
      return students.find((s) => s.id === session.studentId) || null;
    },

    addToast: (message, type = 'info') => {
      const id = `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      set((state) => ({ toasts: [...state.toasts.slice(-3), { id, message, type }] }));
      setTimeout(() => {
        get().removeToast(id);
      }, 3600);
    },

    removeToast: (id) => {
      set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) }));
    },

    toggleSfx: () => {
      const next = !get().ui.sfxEnabled;
      setSfxEnabled(next);
      commitUi({ sfxEnabled: next });
      if (next) playGameSfx('click');
      get().addToast(next ? '🔊 Spiel-Sounds aktiviert' : '🔇 Spiel-Sounds stummgeschaltet', 'info');
    },

    loginStudent: (login, pass) => {
      const cleanLogin = login.trim().toLowerCase();
      const cleanPass = pass.trim().toLowerCase();
      const st = get().students.find(
        (s) =>
          (s.login.toLowerCase() === cleanLogin || s.name.toLowerCase() === cleanLogin) &&
          s.pass.toLowerCase() === cleanPass
      );
      if (!st) {
        return { ok: false, error: 'Vorname/Login oder Klassen-Code stimmt nicht.' };
      }
      set((state) => {
        const next: AppStore = {
          ...state,
          session: { role: 'student', studentId: st.id },
          ui: { ...state.ui, activeHouseModal: null }
        };
        persistToLocal(next);
        return { session: next.session, ui: next.ui };
      });
      playGameSfx('portal');
      get().addToast(`Hoi ${st.name}! Willkommen in deiner 3D-Lernwelt!`, 'success');
      return { ok: true };
    },

    quickLoginStudent: (studentId, pass) => {
      const st = get().students.find((s) => s.id === studentId);
      if (!st) return false;
      if (pass !== undefined && pass.trim().toLowerCase() !== st.pass.toLowerCase()) {
        return false;
      }
      set((state) => {
        const next: AppStore = {
          ...state,
          session: { role: 'student', studentId: st.id },
          ui: { ...state.ui, activeHouseModal: null }
        };
        persistToLocal(next);
        return { session: next.session, ui: next.ui };
      });
      playGameSfx('portal');
      get().addToast(`Hoi ${st.name}! Direktstart in die 3D-Welt!`, 'success');
      return true;
    },

    loginTeacher: (pin) => {
      if (pin.trim() !== '5526') return false;
      set((state) => {
        const next: AppStore = {
          ...state,
          session: { role: 'teacher' },
          ui: { ...state.ui, activeHouseModal: null }
        };
        persistToLocal(next);
        return { session: next.session, ui: next.ui };
      });
      get().addToast('Im Lehrpersonen-Cockpit angemeldet.', 'success');
      return true;
    },

    logout: () => {
      set((state) => {
        const next: AppStore = {
          ...state,
          session: null,
          ui: { ...state.ui, activeHouseModal: null }
        };
        persistToLocal(next);
        return { session: null, ui: next.ui };
      });
      get().addToast('Sauber abgemeldet!', 'info');
    },

    setHouseModal: (modal) => commitUi({ activeHouseModal: modal }),

    openModuleOverlay: (moduleId, stageId) => {
      const modules = get().getModules();
      const mod = modules.find((m) => m.id === moduleId) || modules[0];
      const activeStudent = get().getActiveStudent();
      let targetStage = stageId;
      if (!targetStage && activeStudent) {
        const pending = getModulePendingUpdates(activeStudent, mod, modules);
        if (pending.length > 0) {
          targetStage = pending[0].stage.id;
        }
      }
      if (!targetStage) {
        targetStage = mod.stages[0]?.id || 'CHECKPOINT';
      }
      commitUi({
        activeHouseModal: 'module',
        activeModuleId: mod.id,
        activeStageId: targetStage
      });
      playGameSfx('portal');
    },

    setActiveStage: (stageId) => commitUi({ activeStageId: stageId }),
    setWinActivePin: (pin) => commitUi({ winActivePin: pin }),
    teleportInWorld: (x, z) =>
      set({ worldTeleportTarget: { x, z, nonce: Date.now() } }),

    updateStudentAvatar: (studentId, avatar) => {
      commitStudentUpdate(studentId, (st) => ({
        ...st,
        avatar: { ...avatar, customized: true }
      }));
      playGameSfx('success');
      get().addToast('Dein 3D-Avatar wurde gespeichert!', 'success');
    },

    collectWorldCoin: (studentId, coinId, value = 5) => {
      let collected = false;
      commitStudentUpdate(studentId, (st) => {
        const shop = st.shop || { owned: [], equipped: '', redeemed: [], spent: 0, bonusCoins: 0, collectedWorldCoins: [] };
        const list = shop.collectedWorldCoins || [];
        if (list.includes(coinId)) return st;
        collected = true;
        return {
          ...st,
          shop: {
            ...shop,
            bonusCoins: (shop.bonusCoins || 0) + value,
            collectedWorldCoins: [...list, coinId]
          }
        };
      });
      if (collected) {
        playGameSfx('coin');
        get().addToast(`🪙 +${value} Parkour-Münzen eingesammelt!`, 'success');
      }
    },

    buyOutfit: (studentId, outfitId, cost, name) => {
      const st = get().students.find((s) => s.id === studentId);
      if (!st) return;
      const { coins } = getStudentXpAndRank(st, get().getModules());
      if (coins < cost) {
        get().addToast('Noch nicht genügend Münzen!', 'warning');
        return;
      }
      commitStudentUpdate(studentId, (curr) => {
        const shop = curr.shop || { owned: [], equipped: '', redeemed: [], spent: 0 };
        if (shop.owned.includes(outfitId)) return curr;
        return {
          ...curr,
          shop: {
            ...shop,
            spent: (shop.spent || 0) + cost,
            owned: [...shop.owned, outfitId],
            equipped: outfitId
          }
        };
      });
      confetti({ particleCount: 55, spread: 60, origin: { y: 0.7 } });
      playGameSfx('success');
      get().addToast(`Juhu! Ausgerüstet: ${name}!`, 'success');
    },

    equipOutfit: (studentId, outfitId) => {
      commitStudentUpdate(studentId, (curr) => {
        const shop = curr.shop || { owned: [], equipped: '', redeemed: [], spent: 0 };
        return {
          ...curr,
          shop: {
            ...shop,
            equipped: shop.equipped === outfitId ? '' : outfitId
          }
        };
      });
      playGameSfx('click');
    },

    redeemReward: (studentId, rewardId, cost, name) => {
      const st = get().students.find((s) => s.id === studentId);
      if (!st) return;
      const { coins } = getStudentXpAndRank(st, get().getModules());
      if (coins < cost) {
        get().addToast('Noch nicht genügend Münzen!', 'warning');
        return;
      }
      commitStudentUpdate(studentId, (curr) => {
        const shop = curr.shop || { owned: [], equipped: '', redeemed: [], spent: 0 };
        const redeemed = shop.redeemed || [];
        if (redeemed.includes(rewardId)) return curr;
        return {
          ...curr,
          shop: {
            ...shop,
            spent: (shop.spent || 0) + cost,
            redeemed: [...redeemed, rewardId]
          }
        };
      });
      confetti({ particleCount: 65, spread: 70, origin: { y: 0.7 } });
      playGameSfx('success');
      get().addToast(`Gutschein «${name}» eingelöst! Zeige das Herrn Elsässer!`, 'success');
    },

    updateStageData: (studentId, stageId, patch) => {
      commitStudentUpdate(studentId, (st) => {
        const prev = st.progress.stages[stageId] || {
          done: false,
          thumb: '',
          eaText: '',
          tryOuts: {},
          data: {}
        };
        return {
          ...st,
          progress: {
            ...st.progress,
            stages: {
              ...st.progress.stages,
              [stageId]: {
                ...prev,
                data: { ...(prev.data || {}), ...patch }
              }
            }
          }
        };
      });
    },

    toggleStageTryOut: (studentId, stageId, index, checked) => {
      commitStudentUpdate(studentId, (st) => {
        const prev = st.progress.stages[stageId] || {
          done: false,
          thumb: '',
          eaText: '',
          tryOuts: {},
          data: {}
        };
        return {
          ...st,
          progress: {
            ...st.progress,
            stages: {
              ...st.progress.stages,
              [stageId]: {
                ...prev,
                tryOuts: { ...(prev.tryOuts || {}), [index]: checked }
              }
            }
          }
        };
      });
      playGameSfx('click');
    },

    setStageThumb: (studentId, stageId, thumb) => {
      commitStudentUpdate(studentId, (st) => {
        const prev = st.progress.stages[stageId] || {
          done: false,
          thumb: '',
          eaText: '',
          tryOuts: {},
          data: {}
        };
        return {
          ...st,
          progress: {
            ...st.progress,
            stages: {
              ...st.progress.stages,
              [stageId]: { ...prev, thumb }
            }
          }
        };
      });
      playGameSfx('click');
    },

    setStageEaText: (studentId, stageId, eaText) => {
      commitStudentUpdate(studentId, (st) => {
        const prev = st.progress.stages[stageId] || {
          done: false,
          thumb: '',
          eaText: '',
          tryOuts: {},
          data: {}
        };
        return {
          ...st,
          progress: {
            ...st.progress,
            stages: {
              ...st.progress.stages,
              [stageId]: { ...prev, eaText }
            }
          }
        };
      });
    },

    toggleStageDone: (studentId, stageId, isProduct = false) => {
      const mods = get().getModules();
      const stageDef = mods.flatMap((m) => m.stages).find((s) => s.id === stageId);
      const targetVer = stageDef?.contentVersion ?? 1;
      let didDone = false;
      let didUpdated = false;
      commitStudentUpdate(studentId, (st) => {
        const prev = st.progress.stages[stageId] || {
          done: false,
          thumb: '',
          eaText: '',
          tryOuts: {},
          data: {}
        };
        if (prev.done && targetVer > (prev.completedVersion ?? 1)) {
          didUpdated = true;
          return {
            ...st,
            progress: {
              ...st.progress,
              stages: {
                ...st.progress.stages,
                [stageId]: {
                  ...prev,
                  done: true,
                  completedVersion: targetVer,
                  completedAt: getNowTimeLabel()
                }
              }
            }
          };
        }
        const nowDone = !prev.done;
        didDone = nowDone;
        return {
          ...st,
          progress: {
            ...st.progress,
            stages: {
              ...st.progress.stages,
              [stageId]: {
                ...prev,
                done: nowDone,
                completedVersion: nowDone ? targetVer : prev.completedVersion,
                completedAt: nowDone ? getNowTimeLabel() : prev.completedAt
              }
            }
          }
        };
      });
      if (didDone) {
        confetti({ particleCount: 55, spread: 60, origin: { y: 0.7 } });
        playGameSfx('success');
        get().addToast(`Stark! +${isProduct ? 100 : 50} XP!`, 'success');
      } else if (didUpdated) {
        confetti({ particleCount: 55, spread: 60, origin: { y: 0.7 } });
        playGameSfx('success');
        get().addToast('✨ Update abgeschlossen & gespeichert!', 'success');
      }
    },

    completeStageAndNext: (studentId, moduleId, currentStageId) => {
      const mods = get().getModules();
      const mod = mods.find((m) => m.id === moduleId);
      if (!mod) return;
      const idx = mod.stages.findIndex((s) => s.id === currentStageId);
      const curStage = mod.stages[idx];
      const targetVer = curStage?.contentVersion ?? 1;
      let newlyDone = false;
      let newlyUpdated = false;
      commitStudentUpdate(studentId, (st) => {
        const prev = st.progress.stages[currentStageId] || {
          done: false,
          thumb: '',
          eaText: '',
          tryOuts: {},
          data: {}
        };
        if (!prev.done) newlyDone = true;
        else if (targetVer > (prev.completedVersion ?? 1)) newlyUpdated = true;
        return {
          ...st,
          progress: {
            ...st.progress,
            stages: {
              ...st.progress.stages,
              [currentStageId]: {
                ...prev,
                done: true,
                completedVersion: targetVer,
                completedAt: getNowTimeLabel()
              }
            }
          }
        };
      });
      if (newlyDone && curStage) {
        confetti({ particleCount: 55, spread: 60, origin: { y: 0.7 } });
        playGameSfx('success');
        get().addToast(
          `Etappe ${curStage.code} geschafft! +${curStage.isProduct ? 100 : 50} XP!`,
          'success'
        );
      } else if (newlyUpdated && curStage) {
        confetti({ particleCount: 55, spread: 60, origin: { y: 0.7 } });
        playGameSfx('success');
        get().addToast(
          `✨ Update für Etappe ${curStage.code} abgeschlossen & gespeichert!`,
          'success'
        );
      }
      const nextId =
        idx >= 0 && idx + 1 < mod.stages.length ? mod.stages[idx + 1].id : 'CHECKPOINT';
      commitUi({ activeStageId: nextId });
    },

    importStudentProgressCode: (studentId, code) => {
      try {
        const decoded = JSON.parse(decodeURIComponent(escape(atob(code.trim()))));
        if (decoded && decoded.stages && decoded.moduleChecks) {
          commitStudentUpdate(studentId, (st) => ({ ...st, progress: decoded }));
          get().addToast('Spielstand geladen!', 'success');
          return true;
        }
      } catch {
        // invalid
      }
      get().addToast('Ungültiger Code.', 'error');
      return false;
    },

    // Strikt dauerhafte 1.-Klick-Sperre (⭐ Basis-Check)
    answerBasisExam: (studentId, moduleId, qIdx, optIdx) => {
      let lockedNow = false;
      commitStudentUpdate(studentId, (st) => {
        const chk = st.progress.moduleChecks[moduleId] || {
          status: 'open',
          requestedAt: null,
          reviewedAt: null,
          feedback: ''
        };
        const examAnswers = { ...(chk.examAnswers || {}) };
        if (examAnswers[qIdx] !== undefined) {
          return st; // Strikt gesperrt!
        }
        examAnswers[qIdx] = optIdx;
        lockedNow = true;
        return {
          ...st,
          progress: {
            ...st.progress,
            moduleChecks: {
              ...st.progress.moduleChecks,
              [moduleId]: { ...chk, examAnswers }
            }
          }
        };
      });
      if (lockedNow) playGameSfx('click');
    },

    // Strikt dauerhafte 1.-Klick-Sperre (⭐⭐ Profi-Challenge)
    answerProfiChallenge: (studentId, moduleId, qIdx, optIdx, q1Ans, q2Ans) => {
      let earnedStar2 = false;
      let lockedNow = false;
      commitStudentUpdate(studentId, (st) => {
        const chk = st.progress.moduleChecks[moduleId] || {
          status: 'open',
          requestedAt: null,
          reviewedAt: null,
          feedback: ''
        };
        const profiAns = { ...(chk.profiAns || {}) };
        if (profiAns[qIdx] !== undefined) {
          return st; // Strikt gesperrt!
        }
        profiAns[qIdx] = optIdx;
        lockedNow = true;
        let profiSolved = Boolean(chk.profiSolved);
        if (profiAns[0] === q1Ans && profiAns[1] === q2Ans && !profiSolved) {
          profiSolved = true;
          earnedStar2 = true;
        }
        return {
          ...st,
          progress: {
            ...st.progress,
            moduleChecks: {
              ...st.progress.moduleChecks,
              [moduleId]: { ...chk, profiAns, profiSolved }
            }
          }
        };
      });
      if (earnedStar2) {
        confetti({ particleCount: 70, spread: 70, origin: { y: 0.7 } });
        playGameSfx('success');
        get().addToast('⭐⭐ Profi-Stern verdient! (+80 XP)', 'success');
      } else if (lockedNow) {
        playGameSfx('click');
      }
    },

    // Strikt dauerhafte Sperre nach Abgabe (⭐⭐⭐ Meister-Knacknuss)
    submitMeisterAnswer: (studentId, moduleId, rawInput, acceptedList, _solutionText) => {
      const raw = rawInput.trim();
      if (!raw) {
        get().addToast('Bitte gib zuerst eine Antwort ein!', 'warning');
        return;
      }
      const val = raw.toLowerCase().replace("'", '');
      let solved = false;
      let updated = false;
      commitStudentUpdate(studentId, (st) => {
        const chk = st.progress.moduleChecks[moduleId] || {
          status: 'open',
          requestedAt: null,
          reviewedAt: null,
          feedback: ''
        };
        if (chk.meisterLocked) return st; // Strikt gesperrt!
        updated = true;
        solved = acceptedList.includes(val);
        return {
          ...st,
          progress: {
            ...st.progress,
            moduleChecks: {
              ...st.progress.moduleChecks,
              [moduleId]: {
                ...chk,
                meisterInput: raw,
                meisterLocked: true,
                meisterSolved: solved,
                meisterWrong: !solved
              }
            }
          }
        };
      });
      if (updated) {
        if (solved) {
          confetti({ particleCount: 90, spread: 80, origin: { y: 0.6 } });
          playGameSfx('success');
          get().addToast('👑 ⭐⭐⭐ Meister-Stern geknackt! (+150 XP)', 'success');
        } else {
          playGameSfx('locked');
          get().addToast('Antwort definitiv gespeichert (leider nicht ganz richtig).', 'warning');
        }
      }
    },

    requestModuleCheck: (studentId, moduleId) => {
      commitStudentUpdate(studentId, (st) => {
        const chk = st.progress.moduleChecks[moduleId] || {
          status: 'open',
          requestedAt: null,
          reviewedAt: null,
          feedback: ''
        };
        return {
          ...st,
          progress: {
            ...st.progress,
            moduleChecks: {
              ...st.progress.moduleChecks,
              [moduleId]: {
                ...chk,
                status: 'waiting',
                requestedAt: getNowTimeLabel()
              }
            }
          }
        };
      });
      playGameSfx('portal');
      get().addToast('Du bist bei Herrn Elsässer zur Kontrolle angemeldet!', 'warning');
    },

    submitModuleDecision: (studentId, moduleId, status, feedback, grade, rubric) => {
      const mod = get().getModules().find((m) => m.id === moduleId);
      commitStudentUpdate(studentId, (st) => {
        const chk = st.progress.moduleChecks[moduleId] || {
          status: 'open',
          requestedAt: null,
          reviewedAt: null,
          feedback: ''
        };
        return {
          ...st,
          progress: {
            ...st.progress,
            moduleChecks: {
              ...st.progress.moduleChecks,
              [moduleId]: {
                ...chk,
                status,
                grade: grade !== undefined ? grade : chk.grade,
                rubric: rubric || chk.rubric,
                requestedAt: chk.requestedAt || getNowTimeLabel(),
                reviewedAt: getNowTimeLabel(),
                feedback:
                  feedback.trim() ||
                  (status === 'approved'
                    ? 'Gut gearbeitet, nächstes Modul ist frei!'
                    : 'Bitte nochmals kurz anschauen.')
              }
            }
          }
        };
      });
      if (status === 'approved') {
        confetti({ particleCount: 70, spread: 70, origin: { y: 0.65 } });
        playGameSfx('success');
        get().addToast(`Modul ${mod?.number ?? ''} freigegeben!`, 'success');
      } else {
        get().addToast('Rückmeldung zur Nachbesserung gesendet.', 'warning');
      }
    },

    setTeacherTab: (teacherTab) => commitUi({ teacherTab }),
    setTeacherFilterGroup: (teacherFilterGroup) => commitUi({ teacherFilterGroup }),
    setTeacherOnlyWaiting: (teacherOnlyWaiting) => commitUi({ teacherOnlyWaiting }),
    setTeacherSearch: (teacherSearch) => commitUi({ teacherSearch }),
    setBuilderModuleId: (builderModuleId) => commitUi({ builderModuleId }),

    resetStudentExam: (studentId, moduleId) => {
      commitStudentUpdate(studentId, (st) => {
        const chk = st.progress.moduleChecks[moduleId] || {
          status: 'open',
          requestedAt: null,
          reviewedAt: null,
          feedback: ''
        };
        return {
          ...st,
          progress: {
            ...st.progress,
            moduleChecks: {
              ...st.progress.moduleChecks,
              [moduleId]: {
                ...chk,
                examAnswers: {},
                profiAns: {},
                profiSolved: false,
                meisterInput: '',
                meisterLocked: false,
                meisterSolved: false,
                meisterWrong: false,
                resetAt: Date.now()
              }
            }
          }
        };
      });
      get().addToast('Prüfungs-Antworten für Nachprüfung zurückgesetzt!', 'warning');
    },

    setModuleRubric: (studentId, moduleId, rubric, grade) => {
      commitStudentUpdate(studentId, (st) => {
        const chk = st.progress.moduleChecks[moduleId] || {
          status: 'open',
          requestedAt: null,
          reviewedAt: null,
          feedback: ''
        };
        return {
          ...st,
          progress: {
            ...st.progress,
            moduleChecks: {
              ...st.progress.moduleChecks,
              [moduleId]: {
                ...chk,
                rubric,
                grade: grade !== undefined ? grade : chk.grade
              }
            }
          }
        };
      });
    },

    setModuleAccessRule: (moduleId, group, rule) => {
      set((state) => {
        const prevMod = state.moduleAccess[moduleId] || { 'HK A': 'sequential', 'HK B': 'sequential' };
        const nextAccess: ModuleAccessMap = {
          ...state.moduleAccess,
          [moduleId]: {
            ...prevMod,
            [group]: rule
          }
        };
        const nextState = { ...state, moduleAccess: nextAccess };
        persistToLocal(nextState as AppStore);
        return { moduleAccess: nextAccess };
      });
      scheduleSettingsSync();
    },

    setAllModulesAccessForGroup: (group, rule) => {
      const mods = get().getModules();
      set((state) => {
        const nextAccess: ModuleAccessMap = { ...state.moduleAccess };
        mods.forEach((m, idx) => {
          const prevMod = nextAccess[m.id] || { 'HK A': 'sequential', 'HK B': 'sequential' };
          const targetRule =
            rule === 'sequential' ? (idx === 0 ? 'open' : 'sequential') : rule;
          nextAccess[m.id] = {
            ...prevMod,
            [group]: targetRule
          };
        });
        const nextState = { ...state, moduleAccess: nextAccess };
        persistToLocal(nextState as AppStore);
        return { moduleAccess: nextAccess };
      });
      scheduleSettingsSync();
      get().addToast(`Modul-Freischaltung für ${group} aktualisiert!`, 'success');
    },

    addStudent: (name, login, pass, group) => {
      const cleanLogin = login.trim().toLowerCase();
      if (get().students.some((s) => s.login.toLowerCase() === cleanLogin)) {
        get().addToast('Benutzername existiert bereits.', 'error');
        return false;
      }
      const mods = get().getModules();
      const newStudent = normalizeStudent(
        {
          id: `stu_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          name: name.trim(),
          login: cleanLogin,
          pass: pass.trim(),
          group,
          progress: createEmptyProgress(mods)
        },
        mods
      );
      set((state) => {
        const nextStudents = [...state.students, newStudent];
        const nextState = { ...state, students: nextStudents };
        persistToLocal(nextState as AppStore);
        return { students: nextStudents };
      });
      scheduleStudentSync(newStudent.id);
      get().addToast(`Login für ${newStudent.name} erstellt!`, 'success');
      return true;
    },

    bulkImportStudents: (namesText, group) => {
      const lines = namesText
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean);
      if (!lines.length) return 0;
      const mods = get().getModules();
      const existingLogins = new Set(get().students.map((s) => s.login.toLowerCase()));
      const added: Student[] = [];

      lines.forEach((rawLine, idx) => {
        // Format: "Vorname" oder "Vorname;Code" oder "Vorname, Code"
        const parts = rawLine.split(/[;,]/).map((p) => p.trim());
        const displayName = parts[0];
        if (!displayName) return;
        const baseLogin = displayName
          .toLowerCase()
          .replace(/ä/g, 'ae')
          .replace(/ö/g, 'oe')
          .replace(/ü/g, 'ue')
          .replace(/[^a-z0-9]/g, '');
        let login = baseLogin || `kind${get().students.length + idx + 1}`;
        let suffix = 2;
        while (existingLogins.has(login)) {
          login = `${baseLogin}${suffix++}`;
        }
        existingLogins.add(login);
        const pass = parts[1] || `biel${get().students.length + added.length + 1}`;
        added.push(
          normalizeStudent(
            {
              id: `stu_${Date.now()}_${idx}_${Math.random().toString(36).slice(2, 5)}`,
              name: displayName,
              login,
              pass,
              group,
              progress: createEmptyProgress(mods)
            },
            mods
          )
        );
      });

      if (added.length > 0) {
        set((state) => {
          const nextStudents = [...state.students, ...added];
          const nextState = { ...state, students: nextStudents };
          persistToLocal(nextState as AppStore);
          return { students: nextStudents };
        });
        void get().syncRosterNow();
        get().addToast(`${added.length} Kinder in ${group} importiert!`, 'success');
      }
      return added.length;
    },

    updateStudentInfo: (studentId, patch) => {
      commitStudentUpdate(studentId, (st) => ({
        ...st,
        ...patch,
        login: patch.login !== undefined ? patch.login.trim().toLowerCase() : st.login
      }));
      get().addToast('Schüler-Daten aktualisiert!', 'success');
    },

    deleteStudent: (studentId) => {
      const target = get().students.find((s) => s.id === studentId);
      set((state) => {
        const nextStudents = state.students.filter((s) => s.id !== studentId);
        const nextDeleted = [...new Set([...state.deletedStudentIds, studentId])];
        const nextState = {
          ...state,
          students: nextStudents,
          deletedStudentIds: nextDeleted
        };
        persistToLocal(nextState as AppStore);
        return { students: nextStudents, deletedStudentIds: nextDeleted };
      });
      const endpoint = get().cloudEndpoint;
      if (endpoint && endpoint.startsWith('https://')) {
        void getSyncAdapter().deleteStudent(endpoint, studentId);
        scheduleSettingsSync();
      }
      if (target) get().addToast(`${target.name} aus der Klassenliste entfernt.`, 'info');
    },

    saveBuilderChanges: (modules) => {
      set((state) => {
        const nextState = { ...state, customModules: cloneDeep(modules) };
        persistToLocal(nextState as AppStore);
        return { customModules: nextState.customModules };
      });
      scheduleSettingsSync();
      get().addToast('Baukasten-Änderungen live gespeichert!', 'success');
    },

    addCustomStage: (moduleId) => {
      const mods = cloneDeep(get().getModules());
      const mod = mods.find((m) => m.id === moduleId);
      if (!mod) return;
      const nextNum = mod.stages.length + 1;
      const newStage: StageDef = {
        id: `custom_${mod.id}_${Date.now()}`,
        code: `${mod.number}.${nextNum}`,
        title: 'Neue eigene Aufgabe (bitte Titel anpassen)',
        isProduct: false,
        nathinTip: 'Lies den Auftrag in Ruhe durch und lade dein Ergebnis hoch!',
        goal: 'Ich bearbeite die Zusatzaufgabe sorgfältig.',
        tryOuts: ['Öffne das passende Programm auf deinem Windows-PC und arbeite sauber.'],
        basisTip: 'Frage bei Unklarheiten kurz deine Pultnachbarin oder deinen Pultnachbarn.',
        eaTask: 'Vertiefe deine Arbeit mit einer eigenen kreativen Idee.',
        type: 'custom_task',
        contentVersion: 1,
        updateNote: 'Neue Aufgabe von Herrn Elsässer!'
      };
      mod.stages.push(newStage);
      set((state) => {
        const nextState = { ...state, customModules: mods };
        persistToLocal(nextState as AppStore);
        return { customModules: mods };
      });
      scheduleSettingsSync();
      get().addToast('Neue Etappe hinzugefügt! Du kannst sie jetzt direkt beschriften.', 'success');
    },

    deleteCustomStage: (moduleId, stageIndex) => {
      const mods = cloneDeep(get().getModules());
      const mod = mods.find((m) => m.id === moduleId);
      if (!mod) return;
      mod.stages.splice(stageIndex, 1);
      set((state) => {
        const nextState = { ...state, customModules: mods };
        persistToLocal(nextState as AppStore);
        return { customModules: mods };
      });
      scheduleSettingsSync();
      get().addToast('Eigene Etappe entfernt.', 'info');
    },

    resetBuilderDefaults: () => {
      set((state) => {
        const nextState = { ...state, customModules: null };
        persistToLocal(nextState as AppStore);
        return { customModules: null };
      });
      scheduleSettingsSync();
      get().addToast('Standard-Inhalte wiederhergestellt.', 'info');
    },

    saveCustomRewards: (rewards) => {
      set((state) => {
        const nextState = { ...state, customRewards: cloneDeep(rewards) };
        persistToLocal(nextState as AppStore);
        return { customRewards: nextState.customRewards };
      });
      scheduleSettingsSync();
      get().addToast('Shop-Gutscheine gespeichert!', 'success');
    },

    setCloudEndpoint: (url) => {
      const trimmed = url.trim();
      set((state) => {
        const nextState = {
          ...state,
          cloudEndpoint: trimmed,
          syncStatus: (trimmed ? 'syncing' : 'local') as SyncStatusKind,
          syncLabel: trimmed ? 'Verbinde Cloud...' : 'Lokal gespeichert'
        };
        persistToLocal(nextState as AppStore);
        return {
          cloudEndpoint: trimmed,
          syncStatus: nextState.syncStatus,
          syncLabel: nextState.syncLabel
        };
      });
    },

    syncStudentNow: async (studentId) => {
      const endpoint = get().cloudEndpoint;
      if (!endpoint || !endpoint.startsWith('https://')) return;
      const student = get().students.find((s) => s.id === studentId);
      if (!student) return;
      try {
        const ok = await getSyncAdapter().saveStudent(endpoint, student);
        if (ok) {
          pendingStudentIds.delete(studentId);
          set({
            syncStatus: 'synced',
            syncLabel: 'In Google Cloud gespeichert',
            lastSyncedAt: getNowTimeLabel()
          });
        } else {
          set({ syncStatus: 'error', syncLabel: 'Lokal (Cloud-Warteschlange)' });
        }
      } catch {
        set({ syncStatus: 'error', syncLabel: 'Lokal gespeichert (Offline)' });
      }
    },

    syncRosterNow: async () => {
      const endpoint = get().cloudEndpoint;
      if (!endpoint || !endpoint.startsWith('https://')) return false;
      set({ syncStatus: 'syncing', syncLabel: 'Klassenliste wird gespeichert...' });
      try {
        const ok = await getSyncAdapter().saveRoster(endpoint, get().students);
        if (ok) {
          set({
            syncStatus: 'synced',
            syncLabel: 'In Google Cloud gespeichert',
            lastSyncedAt: getNowTimeLabel()
          });
        } else {
          set({ syncStatus: 'error', syncLabel: 'Lokal (Cloud-Fehler)' });
        }
        return ok;
      } catch {
        set({ syncStatus: 'error', syncLabel: 'Lokal gespeichert (Offline)' });
        return false;
      }
    },

    syncSettingsNow: async () => {
      const endpoint = get().cloudEndpoint;
      if (!endpoint || !endpoint.startsWith('https://')) return false;
      const { moduleAccess, customModules, customRewards, deletedStudentIds } = get();
      const settings: Partial<AppSettings> = {
        moduleAccess,
        customModules,
        customRewards,
        deletedStudentIds
      };
      try {
        const ok = await getSyncAdapter().saveSettings(endpoint, settings);
        if (ok) {
          pendingSettingsSync = false;
          set({
            syncStatus: 'synced',
            syncLabel: 'In Google Cloud gespeichert',
            lastSyncedAt: getNowTimeLabel()
          });
        } else {
          set({ syncStatus: 'error', syncLabel: 'Lokal (Cloud-Fehler)' });
        }
        return ok;
      } catch {
        set({ syncStatus: 'error', syncLabel: 'Lokal gespeichert (Offline)' });
        return false;
      }
    },

    loadFromCloud: async (endpointOverride, silent = false) => {
      const endpoint = (endpointOverride ?? get().cloudEndpoint).trim();
      if (!endpoint || !endpoint.startsWith('https://')) return false;
      try {
        const snap = await getSyncAdapter().loadAll(endpoint);
        if (!snap.ok) {
          if (!silent) get().addToast('Cloud-Antwort nicht gültig.', 'error');
          return false;
        }

        const state = get();
        const hasCloudCustom =
          Array.isArray(snap.settings?.customModules) && snap.settings.customModules.length > 0;
        const cloudClearedCustom =
          snap.settings !== undefined &&
          'customModules' in snap.settings &&
          snap.settings.customModules === null;
        const nextCustomModules = hasCloudCustom
          ? mergeModulesWithDefaults(snap.settings!.customModules, cloneDeep(DEFAULT_MODULES))
          : cloudClearedCustom
            ? null
            : state.customModules
              ? mergeModulesWithDefaults(state.customModules, cloneDeep(DEFAULT_MODULES))
              : null;
        const modules = nextCustomModules || DEFAULT_MODULES;
        const nextRewards =
          Array.isArray(snap.settings?.customRewards) && snap.settings.customRewards.length > 0
            ? snap.settings.customRewards
            : state.customRewards;
        const nextAccess = snap.settings?.moduleAccess
          ? { ...state.moduleAccess, ...snap.settings.moduleAccess }
          : state.moduleAccess;
        const deletedIds = new Set(
          snap.settings?.deletedStudentIds || state.deletedStudentIds || []
        );

        let mergedStudents = state.students;
        if (snap.students.length > 0) {
          const localMap = new Map(state.students.map((s) => [s.id, s]));
          const cloudIds = new Set<string>();
          const combined: Student[] = [];

          snap.students.forEach((cSt) => {
            if (!cSt?.id || deletedIds.has(cSt.id)) return;
            cloudIds.add(cSt.id);
            if (pendingStudentIds.has(cSt.id) && localMap.has(cSt.id)) {
              // Unsynchronisierte lokale Änderungen behalten Vorrang
              combined.push(localMap.get(cSt.id)!);
            } else {
              combined.push(mergeStudentProtectingLocks(localMap.get(cSt.id), cSt, modules));
            }
          });

          // Behalte lokale Kinder, die noch nicht in der Cloud sind (falls nicht gelöscht)
          state.students.forEach((lSt) => {
            if (!cloudIds.has(lSt.id) && !deletedIds.has(lSt.id) && pendingStudentIds.has(lSt.id)) {
              combined.push(lSt);
            }
          });

          if (combined.length > 0) mergedStudents = combined;
        }

        set((curr) => {
          const nextState: AppStore = {
            ...curr,
            students: mergedStudents,
            customModules: nextCustomModules ?? null,
            customRewards: nextRewards,
            moduleAccess: nextAccess,
            deletedStudentIds: [...deletedIds],
            syncStatus: 'synced',
            syncLabel: 'In Google Cloud gespeichert',
            lastSyncedAt: getNowTimeLabel()
          };
          persistToLocal(nextState);
          return {
            students: nextState.students,
            customModules: nextState.customModules,
            customRewards: nextState.customRewards,
            moduleAccess: nextState.moduleAccess,
            deletedStudentIds: nextState.deletedStudentIds,
            syncStatus: nextState.syncStatus,
            syncLabel: nextState.syncLabel,
            lastSyncedAt: nextState.lastSyncedAt
          };
        });

        if (!silent) get().addToast('Klassenstand aus Google Cloud geladen!', 'success');
        return true;
      } catch {
        set({ syncStatus: 'error', syncLabel: 'Lokal-Modus (Offline)' });
        if (!silent) get().addToast('Cloud-Verbindung fehlgeschlagen. Lokal-Modus aktiv.', 'error');
        return false;
      }
    },

    flushPendingSync: async () => {
      const endpoint = get().cloudEndpoint;
      if (!endpoint || !endpoint.startsWith('https://')) return;
      for (const sid of [...pendingStudentIds]) {
        await get().syncStudentNow(sid);
      }
      if (pendingSettingsSync) {
        await get().syncSettingsNow();
      }
    }
  };
});
