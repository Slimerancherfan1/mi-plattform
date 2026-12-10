import type { StageDef } from '../../../types/curriculum';
import type { Student } from '../../../types/state';
import { CustomTaskWidget } from './CustomTaskWidget';
import { WinExplorerWidget, WinProductWidget, WinShortcutsWidget } from './M0Widgets';
import {
  CcProfileWidget,
  CopyrightLabWidget,
  FakeCheckWidget,
  SearchQuizWidget
} from './M1Widgets';
import { PerspectivesWidget, PixelEditorWidget, StoryboardWidget } from './M2Widgets';
import { CaesarPwWidget, DataTrafficWidget, NetiquetteWidget } from './M3Widgets';
import { CodingLogicWidget, RobotGridWidget } from './M4RobotWidget';
import {
  MinigameStudioWidget,
  ScratchStep1Widget,
  ScratchStep2Widget,
  ScratchStep3Widget,
  ScratchStep4Widget,
  ScratchStep5Widget
} from './M4ScratchWidgets';
import { MediaDiaryWidget, YearProductWidget } from './M5Widgets';
import { AiDetectiveWidget, AiPromptStudioWidget } from './M6Widgets';

export function StageWidgetRenderer({
  student,
  stage
}: {
  student: Student;
  stage: StageDef;
}) {
  switch (stage.type) {
    case 'win_explorer':
      return <WinExplorerWidget student={student} stage={stage} />;
    case 'win_shortcuts':
      return <WinShortcutsWidget student={student} stage={stage} />;
    case 'win_product':
      return <WinProductWidget student={student} stage={stage} />;
    case 'search_quiz':
      return <SearchQuizWidget student={student} stage={stage} />;
    case 'fake_check':
      return <FakeCheckWidget student={student} stage={stage} />;
    case 'copyright_lab':
      return <CopyrightLabWidget student={student} stage={stage} />;
    case 'cc_profile':
      return <CcProfileWidget student={student} stage={stage} />;
    case 'perspectives':
      return <PerspectivesWidget student={student} stage={stage} />;
    case 'pixel_editor':
      return <PixelEditorWidget student={student} stage={stage} />;
    case 'storyboard':
      return <StoryboardWidget student={student} stage={stage} />;
    case 'data_traffic':
      return <DataTrafficWidget student={student} stage={stage} />;
    case 'caesar_pw':
      return <CaesarPwWidget student={student} stage={stage} />;
    case 'netiquette':
      return <NetiquetteWidget student={student} stage={stage} />;
    case 'robot_grid':
      return <RobotGridWidget student={student} stage={stage} />;
    case 'coding_logic':
      return <CodingLogicWidget student={student} stage={stage} />;
    case 'scratch_step1':
      return <ScratchStep1Widget student={student} stage={stage} />;
    case 'scratch_step2':
      return <ScratchStep2Widget student={student} stage={stage} />;
    case 'scratch_step3':
      return <ScratchStep3Widget student={student} stage={stage} />;
    case 'scratch_step4':
      return <ScratchStep4Widget student={student} stage={stage} />;
    case 'scratch_step5':
      return <ScratchStep5Widget student={student} stage={stage} />;
    case 'minigame_studio':
      return <MinigameStudioWidget student={student} stage={stage} />;
    case 'media_diary':
      return <MediaDiaryWidget student={student} stage={stage} />;
    case 'year_product':
      return <YearProductWidget student={student} stage={stage} />;
    case 'ai_detective':
      return <AiDetectiveWidget student={student} stage={stage} />;
    case 'ai_prompt_studio':
      return <AiPromptStudioWidget student={student} stage={stage} />;
    case 'custom_task':
    default:
      return <CustomTaskWidget student={student} stage={stage} />;
  }
}
