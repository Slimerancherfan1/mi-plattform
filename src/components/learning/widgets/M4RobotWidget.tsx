import confetti from 'canvas-confetti';
import { useEffect, useMemo, useState } from 'react';
import { ROBOT_LEVELS } from '../../../data/robotLevels';
import { playGameSfx } from '../../../services/sfx';
import { useAppStore } from '../../../store/useAppStore';
import type { WidgetProps } from './CustomTaskWidget';

const DX = [0, 1, 0, -1];
const DY = [-1, 0, 1, 0];
const ARROWS = ['⬆️', '➡️', '⬇️', '⬅️'];

type RobotCmd = 'F' | 'L' | 'R' | 'F3';

export function RobotGridWidget({ student, stage }: WidgetProps) {
  const updateStageData = useAppStore((s) => s.updateStageData);
  const addToast = useAppStore((s) => s.addToast);

  const stData = student.progress.stages?.[stage.id]?.data || {};
  const lvlNum = Number(stData.lvl || 1);
  const levelCmds: Record<number, RobotCmd[]> = stData.levelCmds || {};
  const solvedLevels: Record<number, boolean> = stData.solvedLevels || {};

  // Abwärtskompatibel falls früher cmds direkt als Array in s4_1 gespeichert war
  const curLvl = ROBOT_LEVELS.find((l) => l.id === lvlNum) || ROBOT_LEVELS[0];
  const cmds: RobotCmd[] =
    levelCmds[curLvl.id] || (curLvl.id === 1 && Array.isArray(stData.cmds) ? stData.cmds : []);

  const [animStep, setAnimStep] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const wallSet = useMemo(() => new Set(curLvl.walls), [curLvl]);

  const seq = useMemo(() => {
    const out: { cmd: 'F' | 'L' | 'R'; src: number }[] = [];
    cmds.forEach((c, idx) => {
      if (c === 'F3') {
        out.push({ cmd: 'F', src: idx }, { cmd: 'F', src: idx }, { cmd: 'F', src: idx });
      } else {
        out.push({ cmd: c, src: idx });
      }
    });
    return out;
  }, [cmds]);

  const runSim = (limit: number) => {
    let [rx, ry, dir] = curLvl.start;
    let hasKey = !curLvl.key;
    let crashed = false;
    let bugIdx = -1;
    let reached = false;

    for (let i = 0; i < Math.min(limit, seq.length); i++) {
      const { cmd, src } = seq[i];
      if (cmd === 'L') dir = (dir + 3) % 4;
      else if (cmd === 'R') dir = (dir + 1) % 4;
      else if (cmd === 'F') {
        const nx = rx + DX[dir];
        const ny = ry + DY[dir];
        if (nx < 0 || nx > 3 || ny < 0 || ny > 3 || wallSet.has(`${nx},${ny}`)) {
          crashed = true;
          bugIdx = src;
          break;
        }
        rx = nx;
        ry = ny;
        if (curLvl.key && rx === curLvl.key[0] && ry === curLvl.key[1]) hasKey = true;
        if (rx === curLvl.goal[0] && ry === curLvl.goal[1] && hasKey) reached = true;
      }
    }
    return { rx, ry, dir, hasKey, crashed, bugIdx, reached };
  };

  useEffect(() => {
    if (!isPlaying) return;
    if (seq.length === 0) {
      setIsPlaying(false);
      return;
    }

    const timer = setInterval(() => {
      setAnimStep((prev) => {
        const next = prev + 1;
        const sim = runSim(next);
        const finished = next >= seq.length || sim.crashed;
        if (finished) {
          setIsPlaying(false);
          setShowResult(true);
          if (sim.reached) {
            playGameSfx('success');
            confetti({ particleCount: 55, spread: 60, origin: { y: 0.7 } });
            updateStageData(student.id, stage.id, {
              solvedLevels: { ...solvedLevels, [curLvl.id]: true }
            });
          } else if (sim.crashed) {
            playGameSfx('locked');
          }
        } else {
          playGameSfx('click');
        }
        return next;
      });
    }, 340);

    return () => clearInterval(timer);
  }, [isPlaying, seq.length, curLvl.id]);

  const sim = runSim(animStep);
  const solvedCount = ROBOT_LEVELS.filter((l) => Boolean(solvedLevels[l.id])).length;

  const setLevel = (id: number) => {
    setIsPlaying(false);
    setAnimStep(0);
    setShowResult(false);
    updateStageData(student.id, stage.id, { lvl: id });
  };

  const addCmd = (cmd: RobotCmd) => {
    if (cmds.length >= curLvl.maxCmds) {
      addToast(`Maximal ${curLvl.maxCmds} Blöcke in diesem Level!`, 'warning');
      return;
    }
    setIsPlaying(false);
    setAnimStep(0);
    setShowResult(false);
    playGameSfx('click');
    updateStageData(student.id, stage.id, {
      levelCmds: { ...levelCmds, [curLvl.id]: [...cmds, cmd] }
    });
  };

  const undoCmd = () => {
    setIsPlaying(false);
    setAnimStep(0);
    setShowResult(false);
    updateStageData(student.id, stage.id, {
      levelCmds: { ...levelCmds, [curLvl.id]: cmds.slice(0, -1) }
    });
  };

  const resetCmds = () => {
    setIsPlaying(false);
    setAnimStep(0);
    setShowResult(false);
    updateStageData(student.id, stage.id, {
      levelCmds: { ...levelCmds, [curLvl.id]: [] }
    });
  };

  const playTest = () => {
    if (seq.length === 0) {
      addToast('Füge zuerst Befehle hinzu!', 'info');
      return;
    }
    setAnimStep(0);
    setShowResult(false);
    setIsPlaying(true);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {ROBOT_LEVELS.map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => setLevel(l.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer transition ${
                l.id === curLvl.id
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : solvedLevels[l.id]
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              L{l.id} {solvedLevels[l.id] ? '✅' : ''}
            </button>
          ))}
        </div>
        <span className="text-xs font-extrabold text-indigo-700">
          {solvedCount}/{ROBOT_LEVELS.length} Levels gelöst
        </span>
      </div>

      <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950">
        <strong>{curLvl.name}:</strong> {curLvl.hint}{' '}
        <span className="font-bold">(Max. {curLvl.maxCmds} Blöcke)</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
        <div>
          <div className="grid grid-cols-4 gap-1.5 p-2.5 bg-slate-100 rounded-xl border max-w-[260px]">
            {Array.from({ length: 16 }).map((_, cellIdx) => {
              const x = cellIdx % 4;
              const y = Math.floor(cellIdx / 4);
              const isBot = x === sim.rx && y === sim.ry;
              const isWall = wallSet.has(`${x},${y}`);
              const isGoal = x === curLvl.goal[0] && y === curLvl.goal[1];
              const isKey = curLvl.key && !sim.hasKey && x === curLvl.key[0] && y === curLvl.key[1];

              return (
                <div
                  key={cellIdx}
                  className={`aspect-square rounded-lg flex items-center justify-center text-lg font-bold border transition-all duration-200 ${
                    isWall
                      ? 'bg-slate-700 border-slate-800'
                      : isGoal
                        ? 'bg-amber-100 border-amber-300'
                        : isBot
                          ? sim.crashed
                            ? 'bg-rose-200 border-rose-500'
                            : 'bg-indigo-100 border-indigo-400 scale-105'
                          : 'bg-white border-slate-200'
                  }`}
                >
                  {isBot ? (
                    <>
                      🤖<span className="text-xs">{ARROWS[sim.dir]}</span>
                    </>
                  ) : isWall ? (
                    '🧱'
                  ) : isKey ? (
                    '🔑'
                  ) : isGoal ? (
                    sim.hasKey ? (
                      '⭐'
                    ) : (
                      '🔒'
                    )
                  ) : (
                    ''
                  )}
                </div>
              );
            })}
          </div>

          <div
            className={`mt-2.5 text-xs ${
              !showResult
                ? 'font-semibold text-slate-500'
                : sim.reached
                  ? 'font-extrabold text-emerald-700'
                  : sim.crashed
                    ? 'font-extrabold text-rose-600'
                    : 'font-bold text-amber-700'
            }`}
          >
            {!showResult
              ? isPlaying
                ? '🤖 Roboter fährt...'
                : 'Der Roboter wartet am Start! Plane deinen Algorithmus und drücke ▶ Code testen.'
              : sim.reached
                ? `🎉 Level ${curLvl.id} gemeistert! Super programmiert!`
                : sim.crashed
                  ? `🐞 BUG bei Befehl #${sim.bugIdx + 1}! Der Roboter ist gegen eine Mauer gestossen – debugge deinen Code!`
                  : curLvl.key && !sim.hasKey
                    ? '🔑 Du hast den Schlüssel noch nicht eingesammelt! Prüfe deinen Weg.'
                    : '🤔 Noch nicht am Stern angekommen! Ergänze oder korrigiere deine Befehle.'}
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => addCmd('F')}
              className="px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer"
            >
              ⬆️ Vorwärts
            </button>
            <button
              type="button"
              onClick={() => addCmd('L')}
              className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold cursor-pointer"
            >
              ↩️ Links
            </button>
            <button
              type="button"
              onClick={() => addCmd('R')}
              className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold cursor-pointer"
            >
              ↪️ Rechts
            </button>
            {curLvl.id >= 4 && (
              <button
                type="button"
                onClick={() => addCmd('F3')}
                className="px-3 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold cursor-pointer"
              >
                🔁 3× Vorwärts
              </button>
            )}
          </div>

          <div className="p-3 rounded-xl bg-slate-50 border min-h-[76px]">
            <div className="text-[11px] font-semibold text-slate-500 mb-1.5">
              Geplanter Code ({cmds.length}/{curLvl.maxCmds} Blöcke):
            </div>
            <div className="flex flex-wrap gap-1.5">
              {cmds.length === 0 ? (
                <span className="text-xs text-slate-400">Klicke oben Befehle an...</span>
              ) : (
                cmds.map((c, i) => (
                  <span
                    key={i}
                    className={`px-2 py-0.5 rounded border text-xs font-mono font-bold ${
                      c === 'F3'
                        ? 'bg-amber-100 border-amber-300 text-amber-900'
                        : 'bg-white border-slate-300'
                    }`}
                  >
                    #{i + 1} {c === 'F' ? '⬆️' : c === 'L' ? '↩️' : c === 'R' ? '↪️' : '🔁3×⬆️'}
                  </span>
                ))
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={playTest}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-xs cursor-pointer"
            >
              ▶ Code testen &amp; abspielen
            </button>
            <button
              type="button"
              onClick={undoCmd}
              className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold cursor-pointer"
            >
              Letzten weg
            </button>
            <button
              type="button"
              onClick={resetCmds}
              className="px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold cursor-pointer"
            >
              Neu
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CodingLogicWidget({ student, stage }: WidgetProps) {
  const updateStageData = useAppStore((s) => s.updateStageData);
  const stData = student.progress.stages?.[stage.id]?.data || {};
  const loopOk = stData.q_loop === '4x';
  const condOk = stData.q_cond === 'wenn';

  return (
    <div className="space-y-4">
      <div className="p-4 rounded-xl bg-slate-50 border space-y-2">
        <div className="text-xs font-bold">
          1. Quadrat zeichnen (4 Seiten, 90° drehen) – was ist kürzer?
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              playGameSfx('click');
              updateStageData(student.id, stage.id, { q_loop: 'lang' });
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
              stData.q_loop === 'lang'
                ? 'bg-rose-600 text-white border-rose-600'
                : 'bg-white border-slate-300'
            }`}
          >
            8 einzelne Blöcke {stData.q_loop === 'lang' ? '❌' : ''}
          </button>
          <button
            type="button"
            onClick={() => {
              playGameSfx('click');
              updateStageData(student.id, stage.id, { q_loop: '4x' });
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
              loopOk
                ? 'bg-emerald-600 text-white border-emerald-600'
                : 'bg-white border-slate-300'
            }`}
          >
            Wiederhole 4× (Vorwärts + 90°) {loopOk ? '✅' : ''}
          </button>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-slate-50 border space-y-2">
        <div className="text-xs font-bold">
          2. Bedingung (Migros-Tür): Welcher Baustein passt?
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              playGameSfx('click');
              updateStageData(student.id, stage.id, { q_cond: 'wenn' });
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
              condOk
                ? 'bg-emerald-600 text-white border-emerald-600'
                : 'bg-white border-slate-300'
            }`}
          >
            Wenn jemand davor steht, dann öffne {condOk ? '✅' : ''}
          </button>
          <button
            type="button"
            onClick={() => {
              playGameSfx('click');
              updateStageData(student.id, stage.id, { q_cond: 'immer' });
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
              stData.q_cond === 'immer'
                ? 'bg-rose-600 text-white border-rose-600'
                : 'bg-white border-slate-300'
            }`}
          >
            Wiederhole 10× Tür öffnen {stData.q_cond === 'immer' ? '❌' : ''}
          </button>
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold mb-1">
          3. Was ist ein «Bug» und wie findest du ihn?
        </label>
        <textarea
          rows={2}
          value={String(stData.idea || '')}
          onChange={(e) => updateStageData(student.id, stage.id, { idea: e.target.value })}
          className="w-full px-3 py-2 text-sm rounded-xl border outline-none"
        />
      </div>
    </div>
  );
}
