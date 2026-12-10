import { useEffect, useRef } from 'react';
import type { IslandSpec } from './worldData';

export interface PlayerPoseRef {
  x: number;
  y: number;
  z: number;
  rotY: number;
  camYaw: number;
}

export function MiniMap({
  islands,
  playerPoseRef
}: {
  islands: IslandSpec[];
  playerPoseRef: React.MutableRefObject<PlayerPoseRef>;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    let raf = 0;
    const draw = () => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const mw = canvas.width;
          const mh = canvas.height;
          ctx.clearRect(0, 0, mw, mh);

          // Ozean-Hintergrund
          ctx.fillStyle = '#0369a1';
          ctx.fillRect(0, 0, mw, mh);

          // Feines Radar-Kreisnetz
          ctx.strokeStyle = 'rgba(255,255,255,0.12)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(mw / 2, mh / 2, 24, 0, Math.PI * 2);
          ctx.arc(mw / 2, mh / 2, 46, 0, Math.PI * 2);
          ctx.stroke();

          const toM = (wx: number, wz: number): [number, number] => [
            mw / 2 + (wx - 22) * 0.62,
            mh / 2 + wz * 0.62
          ];

          // Verbindungslinien zwischen aufeinanderfolgenden Inseln
          ctx.strokeStyle = 'rgba(255,255,255,0.22)';
          ctx.lineWidth = 2;
          for (let i = 0; i < islands.length - 1; i++) {
            const [x1, y1] = toM(islands[i].x, islands[i].z);
            const [x2, y2] = toM(islands[i + 1].x, islands[i + 1].z);
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
          }

          // Inseln
          islands.forEach((isl) => {
            const [ix, iy] = toM(isl.x, isl.z);
            const rad = isl.id === 'hub' ? 11 : 7;
            ctx.fillStyle = isl.id === 'hub' ? '#4ade80' : isl.unlocked ? '#34d399' : '#64748b';
            ctx.beginPath();
            ctx.arc(ix, iy, rad, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = isl.unlocked ? '#ffffff' : '#94a3b8';
            ctx.lineWidth = 1.2;
            ctx.stroke();
          });

          // Spieler + Blickrichtung
          const pose = playerPoseRef.current;
          const [px, py] = toM(pose.x, pose.z);
          ctx.save();
          ctx.translate(px, py);
          ctx.fillStyle = 'rgba(250, 204, 21, 0.35)';
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.arc(0, 0, 12, -pose.rotY + Math.PI / 2 - 0.5, -pose.rotY + Math.PI / 2 + 0.5);
          ctx.closePath();
          ctx.fill();

          ctx.fillStyle = '#facc15';
          ctx.beginPath();
          ctx.arc(0, 0, 4.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 1.6;
          ctx.stroke();
          ctx.restore();
        }
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [islands, playerPoseRef]);

  return (
    <div className="pointer-events-none select-none rounded-2xl overflow-hidden border-2 border-white/60 shadow-xl bg-sky-900/90 backdrop-blur-md">
      <div className="px-2.5 py-1 bg-slate-900/80 text-[10px] font-extrabold text-sky-200 tracking-wide flex items-center justify-between">
        <span>🧭 INS-RADAR</span>
        <span className="text-emerald-300">● LIVE</span>
      </div>
      <canvas ref={canvasRef} width={128} height={128} className="block w-28 h-28 sm:w-32 sm:h-32" />
    </div>
  );
}
