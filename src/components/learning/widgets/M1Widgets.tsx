import { playGameSfx } from '../../../services/sfx';
import { useAppStore } from '../../../store/useAppStore';
import type { WidgetProps } from './CustomTaskWidget';
import { FileUploadBox } from './FileUploadBox';

export function SearchQuizWidget({ student, stage }: WidgetProps) {
  const updateStageData = useAppStore((s) => s.updateStageData);
  const stData = student.progress.stages?.[stage.id]?.data || {};
  const simChoice = (stData.simChoice as string) || '';

  const simResults = [
    {
      v: 'ad',
      badge: 'Gesponsert · Werbung',
      title: 'Super-Plüsch-Rotfuchs jetzt nur CHF 19.90!!',
      url: 'www.spielzeug-mega-shop.ch/fuchs',
      desc: 'Schneller Versand in die Schweiz! Jetzt bestellen und 20 % sparen!'
    },
    {
      v: 'blog',
      badge: 'Privater Blog',
      title: 'KRASS! Rotfüchse können 200 Jahre alt werden und fliegen!',
      url: 'www.geheim-fakten-99.net',
      desc: 'Mein Nachbar hat gesagt, Füchse essen am liebsten Pizza...'
    },
    {
      v: 'klex',
      badge: 'Kinder-Lexikon',
      title: 'Rotfuchs – Klexikon (Das Kinderlexikon)',
      url: 'klexikon.zum.de/wiki/Rotfuchs',
      desc: 'Der Rotfuchs gehört zur Familie der Hunde. Er lebt in Wäldern, auf Feldern und oft auch in Städten...'
    }
  ];

  const items = [
    {
      k: 'q_a',
      text: 'a) Ich rufe nicht gleich wild die ersten Treffer und auch nicht einfach alle Suchergebnisse auf.',
      correct: 'ja'
    },
    {
      k: 'q_b',
      text: 'b) Ich weiss, dass die besten Suchergebnisse immer zuoberst stehen.',
      correct: 'nein'
    },
    {
      k: 'q_c',
      text: 'c) Ich lese den Titel und dann die Beschreibung, die unter dem Suchergebnis steht.',
      correct: 'ja'
    },
    {
      k: 'q_d',
      text: 'd) Ich öffne den Link und lese die aufgerufene Seite komplett durch, bevor ich schaue, ob sie passt.',
      correct: 'nein'
    },
    {
      k: 'q_e',
      text: 'e) Die Treffer weiter unten schaue ich gar nicht erst an.',
      correct: 'nein'
    }
  ];

  return (
    <div className="space-y-5">
      {/* 1. Kognitiver Konflikt: Realistischer Suchtreffer-Simulator */}
      <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
        <div className="text-xs font-extrabold text-slate-900">
          1. Kognitiver Konflikt: Du suchst Infos für ein Referat über den «Rotfuchs». Welchen
          Treffer klickst du an?
        </div>
        {simResults.map((r) => {
          const sel = simChoice === r.v;
          const ok = r.v === 'klex';
          return (
            <button
              key={r.v}
              type="button"
              onClick={() => {
                playGameSfx('click');
                updateStageData(student.id, stage.id, { simChoice: r.v });
              }}
              className={`w-full text-left p-3 rounded-xl border transition cursor-pointer ${
                sel
                  ? ok
                    ? 'bg-emerald-50 border-emerald-400 ring-2 ring-emerald-200'
                    : 'bg-rose-50 border-rose-400 ring-2 ring-rose-200'
                  : 'bg-white border-slate-200 hover:border-indigo-300'
              }`}
            >
              <div className="flex items-center gap-2 text-[10px] font-bold">
                <span
                  className={`px-1.5 py-0.5 rounded ${
                    r.v === 'ad' ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {r.badge}
                </span>
                <span className="text-slate-400">{r.url}</span>
              </div>
              <div className="text-sm font-bold text-indigo-700 mt-0.5">{r.title}</div>
              <div className="text-xs text-slate-600 mt-0.5">{r.desc}</div>
            </button>
          );
        })}
        {simChoice && (
          <div
            className={`text-xs font-bold ${
              simChoice === 'klex' ? 'text-emerald-700' : 'text-rose-600'
            }`}
          >
            {simChoice === 'klex'
              ? '✅ Genau! Obwohl Klexikon erst auf Platz 3 steht, ist es der einzige seriöse Treffer fürs Referat!'
              : '🤔 Aha-Moment: Schau genau auf «Gesponsert» oder den Quatsch-Inhalt! Platz 1 ist NICHT immer am besten!'}
          </div>
        )}
      </div>

      {/* 2. Inform@21 Aussagen a-e */}
      <div className="space-y-2">
        <div className="text-xs font-extrabold text-slate-900">
          2. Inform@21 «Alles wahr?» (S. 2): Kreuze Ja oder Nein an:
        </div>
        {items.map((it) => {
          const val = (stData[it.k] as string) || '';
          const isChecked = val !== '';
          const isRight = val === it.correct;
          return (
            <div
              key={it.k}
              className={`p-3 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                isChecked
                  ? isRight
                    ? 'bg-emerald-50/60 border-emerald-200'
                    : 'bg-rose-50/60 border-rose-200'
                  : 'bg-slate-50 border-slate-200'
              }`}
            >
              <span className="text-xs sm:text-sm">{it.text}</span>
              <div className="flex items-center gap-1.5 shrink-0">
                {(['ja', 'nein'] as const).map((ansVal) => (
                  <button
                    key={ansVal}
                    type="button"
                    onClick={() => {
                      playGameSfx('click');
                      updateStageData(student.id, stage.id, { [it.k]: ansVal });
                    }}
                    className={`px-3 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
                      val === ansVal
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-white border-slate-300'
                    }`}
                  >
                    {ansVal === 'ja' ? 'Ja' : 'Nein'}
                  </button>
                ))}
                {isChecked && <span className="text-xs font-bold ml-1">{isRight ? '✅' : '❌'}</span>}
              </div>
            </div>
          );
        })}
      </div>

      <div>
        <label className="block text-xs font-bold mb-1.5">
          3. Merksatz für Byte &amp; Dot (Warum darf man nicht einfach blind auf Platz 1 klicken?):
        </label>
        <textarea
          rows={2}
          value={String(stData.merksatz || '')}
          onChange={(e) => updateStageData(student.id, stage.id, { merksatz: e.target.value })}
          className="w-full px-3 py-2 text-sm rounded-xl border outline-none focus:ring-2 focus:ring-indigo-200"
        />
      </div>
    </div>
  );
}

export function FakeCheckWidget({ student, stage }: WidgetProps) {
  const updateStageData = useAppStore((s) => s.updateStageData);
  const stData = student.progress.stages?.[stage.id]?.data || {};

  const cases = [
    {
      k: 'f1',
      title:
        '«SENSATION!!! Ab morgen gibt es in der Schweiz nur noch 2 Tage Schule!! Klicke HIER für Gratis-Handy!»',
      ideal: 'fake',
      hint: 'Reisserische Sprache + Lockangebot = Fake/Clickbait.'
    },
    {
      k: 'f2',
      title:
        '«Klexikon – Der Rotfuchs: Der Rotfuchs gehört zur Familie der Hunde und lebt in Wäldern, auf Feldern und in Städten.»',
      ideal: 'fakt',
      hint: 'Sachlich, bekannte Kinder-Wissensseite, nachprüfbar.'
    },
    {
      k: 'f3',
      title:
        '«Gesponsert: Kaufe jetzt die magischen Super-Schuhe – damit rennst du 50 km/h schnell!»',
      ideal: 'fake',
      hint: 'Steht «Gesponsert» davor = bezahlte Werbung.'
    }
  ];

  return (
    <div className="space-y-3">
      {cases.map((c) => {
        const cur = (stData[c.k] as string) || '';
        const ok = cur === c.ideal;
        return (
          <div key={c.k} className="p-3.5 rounded-xl bg-slate-50 border space-y-2">
            <div className="text-xs sm:text-sm font-medium">{c.title}</div>
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => {
                  playGameSfx('click');
                  updateStageData(student.id, stage.id, { [c.k]: 'fakt' });
                }}
                className={`px-3 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
                  cur === 'fakt'
                    ? ok
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-rose-600 text-white border-rose-600'
                    : 'bg-white border-slate-300'
                }`}
              >
                ✅ Seriöse Quelle
              </button>
              <button
                type="button"
                onClick={() => {
                  playGameSfx('click');
                  updateStageData(student.id, stage.id, { [c.k]: 'fake' });
                }}
                className={`px-3 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
                  cur === 'fake'
                    ? ok
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-rose-600 text-white border-rose-600'
                    : 'bg-white border-slate-300'
                }`}
              >
                🚨 Fake / Werbung
              </button>
              {cur && (
                <span className={`text-xs font-semibold ${ok ? 'text-emerald-700' : 'text-rose-600'}`}>
                  {ok ? `✅ ${c.hint}` : '❌ Schau nochmals genau hin!'}
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function CopyrightLabWidget({ student, stage }: WidgetProps) {
  const updateStageData = useAppStore((s) => s.updateStageData);
  const stData = student.progress.stages?.[stage.id]?.data || {};

  const ccList = [
    { k: 'cc_by', sym: 'BY (Männchen-Symbol)', hint: 'Person = Urheber nennen', correct: 'nennung' },
    {
      k: 'cc_nc',
      sym: 'NC (Durchgestrichenes Geld)',
      hint: 'Kein Geld verdienen',
      correct: 'nicht_kommerziell'
    },
    {
      k: 'cc_nd',
      sym: 'ND (Gleichheitszeichen =)',
      hint: 'Muss genau gleich bleiben',
      correct: 'nicht_veraendern'
    },
    {
      k: 'cc_sa',
      sym: 'SA (Kreis-Pfeil)',
      hint: 'Gleiche Lizenz weitergeben',
      correct: 'gleiche_lizenz'
    }
  ];

  const opts = [
    { v: '', l: '– Bedeutung wählen –' },
    { v: 'nennung', l: 'Urheber/in muss immer genannt werden' },
    { v: 'nicht_kommerziell', l: 'Darf nicht zum Geldverdienen genutzt werden' },
    { v: 'nicht_veraendern', l: 'Werk darf nicht verändert werden' },
    { v: 'gleiche_lizenz', l: 'Muss unter derselben Lizenz weitergegeben werden' }
  ];

  const builtSource =
    stData.citeAuthor || stData.citePlatform
      ? `Bild: ${stData.citeAuthor || '???'} / ${stData.citePlatform || '???'}, ${
          stData.citeLicense || 'CC0 (Frei)'
        }`
      : 'Bild: [Name] / [Plattform], [Lizenz]';

  const renderIcon = (k: string) => {
    if (k === 'cc_by') {
      return (
        <svg viewBox="0 0 36 36" className="w-9 h-9 shrink-0">
          <circle cx="18" cy="18" r="16" fill="#eef2ff" stroke="#312e81" strokeWidth="2.5" />
          <circle cx="18" cy="12" r="3.5" fill="#312e81" />
          <path d="M12 27v-7a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v7" fill="#312e81" />
        </svg>
      );
    }
    if (k === 'cc_nc') {
      return (
        <svg viewBox="0 0 36 36" className="w-9 h-9 shrink-0">
          <circle cx="18" cy="18" r="16" fill="#fef2f2" stroke="#991b1b" strokeWidth="2.5" />
          <text x="18" y="23" textAnchor="middle" fontSize="16" fontWeight="900" fill="#991b1b">
            $
          </text>
          <line x1="8" y1="8" x2="28" y2="28" stroke="#dc2626" strokeWidth="2.8" />
        </svg>
      );
    }
    if (k === 'cc_nd') {
      return (
        <svg viewBox="0 0 36 36" className="w-9 h-9 shrink-0">
          <circle cx="18" cy="18" r="16" fill="#fffbeb" stroke="#92400e" strokeWidth="2.5" />
          <rect x="11" y="13" width="14" height="3.2" rx="1" fill="#92400e" />
          <rect x="11" y="19.5" width="14" height="3.2" rx="1" fill="#92400e" />
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 36 36" className="w-9 h-9 shrink-0">
        <circle cx="18" cy="18" r="16" fill="#ecfdf5" stroke="#065f46" strokeWidth="2.5" />
        <path
          d="M24 18a6 6 0 1 1-2-4.5"
          fill="none"
          stroke="#065f46"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <polygon points="22,9 26,14 20,15" fill="#065f46" />
      </svg>
    );
  };

  return (
    <div className="space-y-4">
      <div className="p-4 rounded-xl bg-slate-50 border space-y-2">
        <div className="text-xs font-bold">
          1. Darfst du einfach das erste Foto aus Google Bilder kopieren?
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              playGameSfx('click');
              updateStageData(student.id, stage.id, { googleOk: 'ja' });
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
              stData.googleOk === 'ja'
                ? 'bg-rose-600 text-white border-rose-600'
                : 'bg-white border-slate-300'
            }`}
          >
            Ja, alles ist gratis {stData.googleOk === 'ja' ? '❌' : ''}
          </button>
          <button
            type="button"
            onClick={() => {
              playGameSfx('click');
              updateStageData(student.id, stage.id, { googleOk: 'nein' });
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
              stData.googleOk === 'nein'
                ? 'bg-emerald-600 text-white border-emerald-600'
                : 'bg-white border-slate-300'
            }`}
          >
            Nein, Urheberrecht beachten! {stData.googleOk === 'nein' ? '✅' : ''}
          </button>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-indigo-50/50 border border-indigo-200 space-y-3">
        <div className="text-xs font-bold text-indigo-900">
          2. Schau dir die 4 echten Creative-Commons-Symbole genau an und ordne ihre Bedeutung zu:
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {ccList.map((c) => {
            const val = (stData[c.k] as string) || '';
            const ok = val === c.correct;
            return (
              <div
                key={c.k}
                className={`bg-white p-3 rounded-xl border space-y-2 ${
                  val ? (ok ? 'border-emerald-300' : 'border-rose-300') : 'border-slate-200'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  {renderIcon(c.k)}
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-extrabold text-slate-900 flex justify-between">
                      <span>{c.sym}</span>
                      {val && <span>{ok ? '✅' : '❌'}</span>}
                    </div>
                    <div className="text-[10px] text-slate-500">Tipp: {c.hint}</div>
                  </div>
                </div>
                <select
                  value={val}
                  onChange={(e) => updateStageData(student.id, stage.id, { [c.k]: e.target.value })}
                  className="w-full text-xs px-2.5 py-1.5 rounded-lg border bg-white"
                >
                  {opts.map((o) => (
                    <option key={o.v} value={o.v}>
                      {o.l}
                    </option>
                  ))}
                </select>
              </div>
            );
          })}
        </div>
      </div>

      <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200 space-y-3">
        <div className="text-xs font-bold text-emerald-950">3. Quellenangaben-Baukasten:</div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <input
            type="text"
            value={String(stData.citeAuthor || '')}
            onChange={(e) => updateStageData(student.id, stage.id, { citeAuthor: e.target.value })}
            placeholder="Urheber (z. B. Hans)"
            className="px-3 py-2 text-xs rounded-lg border bg-white outline-none"
          />
          <input
            type="text"
            value={String(stData.citePlatform || '')}
            onChange={(e) => updateStageData(student.id, stage.id, { citePlatform: e.target.value })}
            placeholder="Plattform (Pixabay)"
            className="px-3 py-2 text-xs rounded-lg border bg-white outline-none"
          />
          <select
            value={String(stData.citeLicense || 'CC0 (Frei)')}
            onChange={(e) => updateStageData(student.id, stage.id, { citeLicense: e.target.value })}
            className="px-3 py-2 text-xs rounded-lg border bg-white"
          >
            {['CC0 (Frei)', 'CC BY 4.0', 'CC BY-SA 4.0'].map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
        </div>
        <div className="p-3 rounded-lg bg-slate-900 text-emerald-300 font-mono text-xs">
          {builtSource}
        </div>
      </div>
    </div>
  );
}

export function CcProfileWidget({ student, stage }: WidgetProps) {
  const updateStageData = useAppStore((s) => s.updateStageData);
  const stData = student.progress.stages?.[stage.id]?.data || {};

  const checks = [
    {
      k: 'chk_wer',
      t: 'Ich habe meinen Steckbrief in Microsoft Word gestaltet (Titel Grösse 20–22 Fett, Text Grösse 11–12).'
    },
    {
      k: 'chk_wie',
      t: 'Alle Fakten stammen von einer geprüften Kinderseite (z. B. Helles Köpfchen oder Klexikon).'
    },
    {
      k: 'chk_warum',
      t: 'Mein Bild stammt von Pixabay (CC0) und hat das Layout «Quadrat».'
    },
    {
      k: 'chk_werbung',
      t: 'Unter dem Bild steht meine vollständige Bildquelle in Grösse 9 Kursiv.'
    }
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Mein gewähltes Lieblingstier
          </label>
          <input
            type="text"
            value={String(stData.animal || '')}
            onChange={(e) => updateStageData(student.id, stage.id, { animal: e.target.value })}
            placeholder="z. B. Schneeeule"
            className="w-full px-3 py-2 text-sm rounded-xl border bg-white outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Meine verwendete Bildquelle (aus dem Word)
          </label>
          <input
            type="text"
            value={String(stData.source || '')}
            onChange={(e) => updateStageData(student.id, stage.id, { source: e.target.value })}
            placeholder="Bild: Name / Pixabay, CC0"
            className="w-full px-3 py-2 text-sm rounded-xl border bg-white outline-none"
          />
        </div>
      </div>

      <div className="p-4 rounded-xl bg-slate-50 border space-y-2">
        <div className="text-xs font-bold text-slate-800">
          Qualitäts-Check vor der Word-Abgabe:
        </div>
        {checks.map((c) => (
          <label key={c.k} className="flex items-start gap-2.5 text-xs sm:text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={Boolean(stData[c.k])}
              onChange={(e) => updateStageData(student.id, stage.id, { [c.k]: e.target.checked })}
              className="w-4 h-4 mt-0.5 rounded text-indigo-600"
            />
            <span>{c.t}</span>
          </label>
        ))}
      </div>

      <FileUploadBox
        student={student}
        stageId={stage.id}
        title="📘 Fertigen Word-Steckbrief hochladen (.docx oder .pdf)"
        emptyHint="Liegt in «Dokumente → MI_5Klasse → 02_Texte_und_Steckbriefe»."
        buttonLabel="Word-Datei abgeben"
        accept=".docx,.doc,.pdf,image/*"
        prefix="steckbrief"
        fileNameKey="uploadedFileName"
        previewKey="imagePreview"
        cloudUrlKey="cloudFileUrl"
        borderColorClass="border-[#2b579a]"
        titleColorClass="text-[#2b579a]"
        buttonColorClass="bg-[#2b579a] hover:bg-indigo-700"
        toastLabel="Word-Steckbrief"
      />
    </div>
  );
}
