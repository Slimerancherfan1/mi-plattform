export type ScreenshotType =
  | 'windows'
  | 'word'
  | 'pixabay'
  | 'word_steckbrief'
  | 'ppt_persp'
  | 'clipchamp'
  | 'ppt_netiquette'
  | 'scratch_ui'
  | 'excel_media';

export type StageWidgetType =
  | 'win_explorer'
  | 'win_shortcuts'
  | 'win_product'
  | 'search_quiz'
  | 'fake_check'
  | 'copyright_lab'
  | 'cc_profile'
  | 'perspectives'
  | 'pixel_editor'
  | 'storyboard'
  | 'data_traffic'
  | 'caesar_pw'
  | 'netiquette'
  | 'robot_grid'
  | 'coding_logic'
  | 'scratch_step1'
  | 'scratch_step2'
  | 'scratch_step3'
  | 'scratch_step4'
  | 'scratch_step5'
  | 'minigame_studio'
  | 'media_diary'
  | 'year_product'
  | 'ai_detective'
  | 'ai_prompt_studio'
  | 'custom_task';

export interface StageDef {
  id: string;
  code: string;
  title: string;
  isProduct: boolean;
  nathinTip: string;
  goal: string;
  learnHtml?: string;
  screenshotType?: ScreenshotType;
  tryOuts?: string[];
  basisTip: string;
  eaTask: string;
  type: StageWidgetType;
  contentVersion?: number;
  updateNote?: string;
}

export interface ModuleDef {
  id: string;
  number: number;
  title: string;
  duration: string;
  lp21: string;
  icon: string;
  banner: string;
  nathinIntro: string;
  checkpointTitle: string;
  checkpointHint: string;
  stages: StageDef[];
}

export interface ExamQuestion {
  q: string;
  opts: string[];
  ans: number;
}

export interface ProfiQuestion {
  label: string;
  opts: string[];
  ans: number;
  why: string;
}

export interface StarChallenge {
  profi: {
    title: string;
    desc: string;
    q1: ProfiQuestion;
    q2: ProfiQuestion;
  };
  meister: {
    title: string;
    desc: string;
    prompt: string;
    placeholder: string;
    accepted: string[];
    hint: string;
    solutionText: string;
  };
}

export interface LpSolutionModule {
  mod: string;
  items: string[];
}

export interface ModuleBadge {
  icon: string;
  name: string;
  desc: string;
}

export interface ShopOutfitItem {
  id: string;
  icon: string;
  name: string;
  cost: number;
  desc: string;
}

export interface RewardItem {
  id: string;
  icon: string;
  name: string;
  cost: number;
  desc: string;
}

export interface RobotLevel {
  id: number;
  name: string;
  hint: string;
  start: [number, number, number];
  goal: [number, number];
  key: [number, number] | null;
  maxCmds: number;
  walls: string[];
}
