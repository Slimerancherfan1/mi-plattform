import { playGameSfx } from '../../../services/sfx';
import { useAppStore } from '../../../store/useAppStore';
import type { WidgetProps } from './CustomTaskWidget';
import { FileUploadBox } from './FileUploadBox';

export function AiDetectiveWidget({ student, stage }: WidgetProps) {
  const updateStageData = useAppStore((s) => s.updateStageData);
  const stData = student.progress.stages?.[stage.id]?.data || {};

  const qs = [
    {
      k: 'a1',
      text: '1. Eine KI behauptet: «Der Bielersee liegt im Kanton Zürich und ist 500 Meter tief.»',
      ideal: 'halluz',
      hint: 'Klassische KI-Halluzination! Immer gegenprüfen!'
    },
    {
      k: 'a2',
      text: '2. Du siehst ein Foto einer Katze mit 7 Fingern und komischer Schrift auf dem Schild dahinter.',
      ideal: 'halluz',
      hint: 'Typische Spuren von KI-generierten Bildern!'
    },
    {
      k: 'a3',
      text: '3. Du nutzt eine KI, um dir ein schwieriges Wort einfach erklären zu lassen, und prüfst es im Lexikon.',
      ideal: 'ok',
      hint: 'Genau so nutzt man KI schlau und verantwortungsvoll!'
    }
  ];

  return (
    <div className="space-y-3">
      {qs.map((c) => {
        const cur = (stData[c.k] as string) || '';
        const ok = cur === c.ideal;
        return (
          <div key={c.k} className="p-3.5 rounded-xl bg-slate-50 border space-y-2">
            <div className="text-xs sm:text-sm font-medium">{c.text}</div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  playGameSfx('click');
                  updateStageData(student.id, stage.id, { [c.k]: 'halluz' });
                }}
                className={`px-3 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
                  cur === 'halluz'
                    ? ok
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-rose-600 text-white border-rose-600'
                    : 'bg-white border-slate-300'
                }`}
              >
                🚨 KI-Fehler / Fake
              </button>
              <button
                type="button"
                onClick={() => {
                  playGameSfx('click');
                  updateStageData(student.id, stage.id, { [c.k]: 'ok' });
                }}
                className={`px-3 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
                  cur === 'ok'
                    ? ok
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-rose-600 text-white border-rose-600'
                    : 'bg-white border-slate-300'
                }`}
              >
                ✅ Schlaue KI-Nutzung
              </button>
              {cur && (
                <span className={`text-xs font-semibold ${ok ? 'text-emerald-700' : 'text-rose-600'}`}>
                  {ok ? `✅ ${c.hint}` : '❌ Schau nochmals genau!'}
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function AiPromptStudioWidget({ student, stage }: WidgetProps) {
  const updateStageData = useAppStore((s) => s.updateStageData);
  const stData = student.progress.stages?.[stage.id]?.data || {};

  return (
    <div className="space-y-4">
      <div className="p-4 rounded-xl bg-slate-50 border space-y-2">
        <div className="text-xs font-bold">
          1. Welcher Prompt hilft dir beim Lernen wirklich weiter?
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <button
            type="button"
            onClick={() => {
              playGameSfx('click');
              updateStageData(student.id, stage.id, { ap: 'bad' });
            }}
            className={`text-left px-3 py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
              stData.ap === 'bad' ? 'bg-rose-600 text-white border-rose-600' : 'bg-white'
            }`}
          >
            «Schreib mir einen fertigen Vortrag über Füchse.»{' '}
            {stData.ap === 'bad' ? '❌ (Nur abschreiben!)' : ''}
          </button>
          <button
            type="button"
            onClick={() => {
              playGameSfx('click');
              updateStageData(student.id, stage.id, { ap: 'good' });
            }}
            className={`text-left px-3 py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
              stData.ap === 'good' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white'
            }`}
          >
            «Erkläre mir für die 5. Klasse einfach, wie Füchse jagen, und stelle mir 3 Quizfragen!»{' '}
            {stData.ap === 'good' ? '✅ (Perfekter Lern-Prompt!)' : ''}
          </button>
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold mb-1">
          2. Meine 3 persönlichen KI-Goldregeln:
        </label>
        <textarea
          rows={3}
          value={String(stData.rules || '')}
          onChange={(e) => updateStageData(student.id, stage.id, { rules: e.target.value })}
          placeholder={'1. Fakten immer prüfen...\n2. Keine privaten Daten...\n3. ...'}
          className="w-full px-3 py-2 text-sm rounded-xl border outline-none"
        />
      </div>

      <FileUploadBox
        student={student}
        stageId={stage.id}
        title="✨ Deine KI-Regel-Karte (Word / PowerPoint) hochladen"
        emptyHint="Datei auswählen"
        buttonLabel="Hochladen"
        accept=".docx,.pptx,.pdf,image/*"
        prefix="ki_karte"
        fileNameKey="aiFileName"
        cloudUrlKey="aiCloudUrl"
        toastLabel="KI-Karte"
      />
    </div>
  );
}
