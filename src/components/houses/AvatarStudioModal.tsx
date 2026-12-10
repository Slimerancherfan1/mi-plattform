import { X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { AVATAR_HATS, AVATAR_PANTS, AVATAR_SHIRTS, AVATAR_SKINS } from '../../data/shop';
import { useAppStore } from '../../store/useAppStore';
import type { Student, StudentAvatar } from '../../types/state';
import { ensureStudentAvatar } from '../../utils/progress';

function drawRobloxPreview(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  av: StudentAvatar
) {
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  // Grass pedestal
  ctx.fillStyle = '#15803d';
  ctx.beginPath();
  ctx.ellipse(x, y + 7, 58, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#22c55e';
  ctx.beginPath();
  ctx.ellipse(x, y, 58, 18, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1.65, 1.65);

  ctx.fillStyle = 'rgba(15, 23, 42, 0.28)';
  ctx.beginPath();
  ctx.ellipse(0, 2, 14, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Legs
  ctx.fillStyle = av.pants || '#1e293b';
  ctx.fillRect(-9, -14, 8, 15);
  ctx.fillRect(1, -14, 8, 15);

  // Torso & Arms
  ctx.fillStyle = av.shirt || '#4f46e5';
  ctx.fillRect(-11, -33, 22, 20);
  ctx.fillRect(-17, -32, 6, 16);
  ctx.fillRect(11, -32, 6, 16);

  // Hands & Head
  ctx.fillStyle = av.skin || '#f5cba7';
  ctx.fillRect(-17, -19, 6, 4);
  ctx.fillRect(11, -19, 6, 4);
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(-10, -51, 20, 18, 5);
  else ctx.rect(-10, -51, 20, 18);
  ctx.fill();

  // Eyes & Smile
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(-3.5, -43, 1.8, 0, Math.PI * 2);
  ctx.arc(3.5, -43, 1.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(0, -40, 4, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();

  // Hats
  if (av.hat === 'cap') {
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(-11, -55, 22, 6);
    ctx.fillRect(-9, -51, 18, 3);
  } else if (av.hat === 'crown') {
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.moveTo(-9, -51);
    ctx.lineTo(-9, -60);
    ctx.lineTo(-4, -55);
    ctx.lineTo(0, -62);
    ctx.lineTo(4, -55);
    ctx.lineTo(9, -60);
    ctx.lineTo(9, -51);
    ctx.closePath();
    ctx.fill();
  } else if (av.hat === 'headphones') {
    ctx.strokeStyle = '#0ea5e9';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, -45, 12, Math.PI, 0);
    ctx.stroke();
    ctx.fillStyle = '#0284c7';
    ctx.fillRect(-13, -47, 4, 8);
    ctx.fillRect(9, -47, 4, 8);
  } else if (av.hat === 'visor') {
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(-9, -46, 18, 5);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(-7, -45, 14, 3);
  } else if (av.hat === 'grad') {
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(-13, -55, 26, 3);
    ctx.fillRect(-8, -53, 16, 4);
  } else if (av.hat === 'rocket') {
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, -42, 13.5, 0, Math.PI * 2);
    ctx.stroke();
  }

  if (av.name) {
    ctx.font = '800 10px Inter, sans-serif';
    const tw = ctx.measureText(av.name).width + 12;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.84)';
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(-tw / 2, -73, tw, 15, 7);
    else ctx.rect(-tw / 2, -73, tw, 15);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.fillText(av.name, 0, -62.5);
  }

  ctx.restore();
}

export function AvatarStudioModal({ student }: { student: Student }) {
  const setHouseModal = useAppStore((s) => s.setHouseModal);
  const updateStudentAvatar = useAppStore((s) => s.updateStudentAvatar);

  const [draft, setDraft] = useState<StudentAvatar>(() => ({
    ...ensureStudentAvatar(student)
  }));
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    if (ctx) drawRobloxPreview(ctx, 95, 148, draft);
  }, [draft]);

  const handleSave = () => {
    const cleanName = (draft.name || student.name.split(' ')[0]).trim();
    updateStudentAvatar(student.id, { ...draft, name: cleanName, customized: true });
    setHouseModal(null);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full p-6 space-y-5 pop-in max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-wider text-indigo-600">
              🏠 Haus «Avatar anpassen»
            </div>
            <h3 className="text-xl font-black text-slate-900">Erstelle deine 3D-Spielfigur!</h3>
          </div>
          <button
            type="button"
            onClick={() => setHouseModal(null)}
            className="text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
          <div className="sm:col-span-5 bg-gradient-to-b from-sky-400 via-sky-200 to-emerald-200 rounded-2xl border-2 border-indigo-200 p-4 flex flex-col items-center justify-center">
            <canvas ref={canvasRef} width={190} height={190} />
            <div className="text-[11px] font-bold text-slate-700 mt-1">
              Dein 3D-Charakter im Spiel
            </div>
          </div>

          <div className="sm:col-span-7 space-y-3.5">
            <div>
              <label className="block text-xs font-extrabold text-slate-700 mb-1">
                1. Name deiner Spielfigur:
              </label>
              <input
                type="text"
                maxLength={16}
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                placeholder="z. B. CyberLukas"
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>

            <div>
              <label className="block text-xs font-extrabold text-slate-700 mb-1">
                2. Hautton:
              </label>
              <div className="flex gap-2">
                {AVATAR_SKINS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setDraft({ ...draft, skin: c })}
                    style={{ background: c }}
                    className={`w-7 h-7 rounded-full border-2 cursor-pointer transition ${
                      draft.skin === c
                        ? 'border-indigo-600 scale-110 ring-2 ring-indigo-300'
                        : 'border-white shadow-xs'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-extrabold text-slate-700 mb-1">
                3. Shirt-Farbe:
              </label>
              <div className="flex gap-2">
                {AVATAR_SHIRTS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setDraft({ ...draft, shirt: c })}
                    style={{ background: c }}
                    className={`w-7 h-7 rounded-full border-2 cursor-pointer transition ${
                      draft.shirt === c
                        ? 'border-slate-900 scale-110 ring-2 ring-indigo-300'
                        : 'border-white shadow-xs'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-extrabold text-slate-700 mb-1">
                4. Hosen-Farbe:
              </label>
              <div className="flex gap-2">
                {AVATAR_PANTS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setDraft({ ...draft, pants: c })}
                    style={{ background: c }}
                    className={`w-7 h-7 rounded-full border-2 cursor-pointer transition ${
                      draft.pants === c
                        ? 'border-amber-400 scale-110 ring-2 ring-amber-200'
                        : 'border-white shadow-xs'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-extrabold text-slate-700 mb-1">
                5. Kopf-Accessoire:
              </label>
              <div className="flex flex-wrap gap-1.5">
                {AVATAR_HATS.map((h) => (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() => setDraft({ ...draft, hat: h.id })}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold border cursor-pointer transition ${
                      draft.hat === h.id
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-slate-50 border-slate-300 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {h.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-2 border-t">
          <button
            type="button"
            onClick={() => setHouseModal(null)}
            className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs sm:text-sm cursor-pointer"
          >
            Abbrechen
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs sm:text-sm cursor-pointer shadow-sm"
          >
            ✅ Avatar speichern &amp; zurück in die 3D-Welt!
          </button>
        </div>
      </div>
    </div>
  );
}
