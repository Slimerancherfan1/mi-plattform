import type { ModuleDef, RewardItem } from './curriculum';

export type HalfClassGroup = 'HK A' | 'HK B';

export type ModuleCheckStatus = 'open' | 'waiting' | 'approved' | 'revision';

export type ThumbValue = '' | 'up' | 'mid' | 'down';

export interface StageProgress {
  done: boolean;
  thumb: ThumbValue;
  eaText: string;
  tryOuts: Record<number | string, boolean>;
  data: Record<string, any>;
  completedVersion?: number;
  completedAt?: string;
}

export interface RubricScores {
  c1: number;
  c2: number;
  c3: number;
  c4: number;
}

export interface ModuleCheck {
  status: ModuleCheckStatus;
  requestedAt: string | null;
  reviewedAt: string | null;
  feedback: string;
  examAnswers?: Record<number, number>;
  profiAns?: Record<number, number>;
  profiSolved?: boolean;
  meisterInput?: string;
  meisterLocked?: boolean;
  meisterSolved?: boolean;
  meisterWrong?: boolean;
  rubric?: RubricScores;
  grade?: string;
  resetAt?: number;
}

export interface StudentProgress {
  stages: Record<string, StageProgress>;
  moduleChecks: Record<string, ModuleCheck>;
}

export type AvatarHat = 'none' | 'cap' | 'headphones' | 'visor' | 'crown' | 'grad' | 'rocket';

export interface StudentAvatar {
  name: string;
  shirt: string;
  pants: string;
  hat: AvatarHat;
  skin: string;
  customized?: boolean;
}

export interface StudentShop {
  owned: string[];
  equipped: string;
  redeemed: string[];
  spent?: number;
  bonusCoins?: number;
  collectedWorldCoins?: string[];
}

export interface Student {
  id: string;
  name: string;
  login: string;
  pass: string;
  group: HalfClassGroup;
  progress: StudentProgress;
  avatar?: StudentAvatar;
  shop?: StudentShop;
  updatedAt?: string;
}

export type ModuleAccessRule = 'sequential' | 'open' | 'locked';

export type ModuleAccessMap = Record<
  string,
  {
    'HK A': ModuleAccessRule;
    'HK B': ModuleAccessRule;
  }
>;

export type AppSession =
  | { role: 'student'; studentId: string }
  | { role: 'teacher' }
  | null;

export type ActiveHouseModal = null | 'avatar' | 'shop' | 'menu' | 'kompass' | 'sync' | 'module';

export type TeacherTab = 'overview' | 'unlocks' | 'builder' | 'solutions';

export interface AppSettings {
  moduleAccess: ModuleAccessMap;
  customModules: ModuleDef[] | null;
  customRewards: RewardItem[];
  deletedStudentIds?: string[];
}

export interface AppUiState {
  activeHouseModal: ActiveHouseModal;
  activeModuleId: string;
  activeStageId: string;
  winActivePin: number;
  teacherTab: TeacherTab;
  builderModuleId: string;
  teacherFilterGroup: 'ALL' | HalfClassGroup;
  teacherOnlyWaiting: boolean;
  teacherSearch: string;
  sfxEnabled: boolean;
}

export type SyncStatusKind = 'local' | 'syncing' | 'synced' | 'error';

export interface ToastItem {
  id: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
}
