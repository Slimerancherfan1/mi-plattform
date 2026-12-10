import { Canvas } from '@react-three/fiber';
import { Component, type ReactNode, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { playGameSfx } from '../services/sfx';
import { useAppStore } from '../store/useAppStore';
import type { Student } from '../types/state';
import { ensureStudentAvatar, isModuleUnlocked } from '../utils/progress';
import { MiniMap, type PlayerPoseRef } from './MiniMap';
import { NathinLemur3D } from './NathinLemur3D';
import { ObbyParkour } from './ObbyParkour';
import type { PlatformRuntimeState } from './physics';
import { PlayerController } from './PlayerController';
import { SkyAndClouds } from './SkyAndClouds';
import { WaterOcean } from './WaterOcean';
import { BASE_MOD_ISLANDS, buildWorldLayout, type BuildingSpec, type PortalSpec } from './worldData';
import {
  IslandMesh,
  StyledBuildingMesh,
  StylizedFlower,
  StylizedLantern,
  StylizedTree
} from './WorldProps';

class WebGLErrorBoundary extends Component<
  { children: ReactNode; onFallbackMenu: () => void },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full bg-gradient-to-b from-sky-500 to-sky-700 flex flex-col items-center justify-center p-6 text-white text-center space-y-4">
          <div className="text-5xl">🏝️</div>
          <h2 className="text-xl font-black">3D-Ansicht wird in diesem Browser nicht unterstützt</h2>
          <p className="text-xs sm:text-sm text-sky-100 max-w-md">
            Kein Problem! Du kannst alle 7 Module, Etappen und die 3-Sterne-Arena direkt über das
            Schnell-Menü öffnen.
          </p>
          <button
            type="button"
            onClick={this.props.onFallbackMenu}
            className="px-5 py-2.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm shadow-lg cursor-pointer"
          >
            🗺️ Alle 7 Module öffnen
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export function WorldScene({ student }: { student: Student }) {
  const customModules = useAppStore((s) => s.customModules);
  const getModules = useAppStore((s) => s.getModules);
  const moduleAccess = useAppStore((s) => s.moduleAccess);
  const activeHouseModal = useAppStore((s) => s.ui.activeHouseModal);
  const activeModuleId = useAppStore((s) => s.ui.activeModuleId);
  const setHouseModal = useAppStore((s) => s.setHouseModal);
  const openModuleOverlay = useAppStore((s) => s.openModuleOverlay);
  const addToast = useAppStore((s) => s.addToast);

  const modules = useMemo(() => getModules(), [getModules, customModules]);
  const layout = useMemo(
    () => buildWorldLayout(student, modules, moduleAccess),
    [student, modules, moduleAccess]
  );

  const avatar = useMemo(() => ensureStudentAvatar(student), [student]);
  const collectedCoinIds = student.shop?.collectedWorldCoins || [];
  const platformStatesRef = useRef<PlatformRuntimeState[]>([]);
  const playerPoseRef = useRef<PlayerPoseRef>({ x: 0, y: 0.4, z: 5.2, rotY: 0, camYaw: Math.PI });
  const touchMoveRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const touchJumpQueueRef = useRef<boolean>(false);

  const [activePortal, setActivePortal] = useState<PortalSpec | null>(null);
  const [showWelcomeHint, setShowWelcomeHint] = useState(true);
  const [joyKnob, setJoyKnob] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [touchUiEnabled, setTouchUiEnabled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia?.('(pointer: coarse)').matches ||
      (navigator.maxTouchPoints ?? 0) > 0
    );
  });
  const joyBaseRef = useRef<HTMLDivElement | null>(null);

  const initialSpawn = useMemo(() => {
    const lastIdx = modules.findIndex((m) => m.id === activeModuleId);
    if (lastIdx > 0 && isModuleUnlocked(student, lastIdx, modules, moduleAccess) && BASE_MOD_ISLANDS[lastIdx]) {
      return {
        x: BASE_MOD_ISLANDS[lastIdx].x,
        z: BASE_MOD_ISLANDS[lastIdx].z + 5.2
      };
    }
    return { x: 0, z: 5.2 };
  }, []); // Nur beim Erst-Mount ausführen

  useEffect(() => {
    const timer = setTimeout(() => setShowWelcomeHint(false), 9500);
    return () => clearTimeout(timer);
  }, []);

  const triggerPortalAction = useCallback(
    (portal: PortalSpec) => {
      if (!portal.unlocked) {
        playGameSfx('locked');
        addToast(
          '🔒 Diese Insel ist noch gesperrt! Erst vorherigen LP-Check bestehen oder auf Freischaltung warten.',
          'warning'
        );
        return;
      }
      if (portal.actionType === 'avatar') setHouseModal('avatar');
      else if (portal.actionType === 'shop') setHouseModal('shop');
      else if (portal.actionType === 'menu') setHouseModal('menu');
      else if (portal.actionType === 'module' && portal.actionPayload) {
        openModuleOverlay(portal.actionPayload);
      }
    },
    [addToast, openModuleOverlay, setHouseModal]
  );

  const handleBuildingClick = useCallback(
    (b: BuildingSpec) => {
      const portal = layout.portals.find((p) => p.id === `portal_${b.id}`);
      if (portal) triggerPortalAction(portal);
    },
    [layout.portals, triggerPortalAction]
  );

  // Touch Joystick Handling (iPad / Tablet)
  const updateJoystick = (clientX: number, clientY: number) => {
    const base = joyBaseRef.current;
    if (!base) return;
    const rect = base.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const maxR = rect.width * 0.42;
    let dx = clientX - cx;
    let dy = clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > maxR) {
      dx = (dx / dist) * maxR;
      dy = (dy / dist) * maxR;
    }
    touchMoveRef.current = { x: dx / maxR, y: dy / maxR };
    setJoyKnob({ x: dx, y: dy });
  };

  const resetJoystick = () => {
    touchMoveRef.current = { x: 0, y: 0 };
    setJoyKnob({ x: 0, y: 0 });
  };

  const paused = activeHouseModal !== null;

  return (
    <div className="fixed inset-0 bg-sky-400 select-none overflow-hidden">
      <WebGLErrorBoundary onFallbackMenu={() => setHouseModal('menu')}>
        <Canvas
          shadows
          dpr={[1, 1.75]}
          camera={{ fov: 52, near: 0.3, far: 450, position: [0, 7, 19] }}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
        >
          <SkyAndClouds />
          <WaterOcean />

          {layout.islands.map((isl) => (
            <IslandMesh key={isl.id} island={isl} />
          ))}

          {layout.trees.map((t, idx) => (
            <StylizedTree key={`tree_${idx}`} {...t} />
          ))}
          {layout.flowers.map((f, idx) => (
            <StylizedFlower key={`flower_${idx}`} {...f} />
          ))}
          {layout.lanterns.map((l, idx) => (
            <StylizedLantern key={`lantern_${idx}`} {...l} />
          ))}

          {layout.buildings.map((b) => (
            <StyledBuildingMesh
              key={b.id}
              building={b}
              onClickPortal={handleBuildingClick}
            />
          ))}

          <NathinLemur3D
            onClick={() => {
              playGameSfx('portal');
              addToast(
                '🦝 Nathin: «Hüpf über die Plattformen zu den Modul-Inseln oder betrete ein Haus!»',
                'info'
              );
            }}
          />

          <ObbyParkour
            platforms={layout.platforms}
            platformStatesRef={platformStatesRef}
            coins={layout.coins}
            collectedCoinIds={collectedCoinIds}
            laserBarriers={layout.laserBarriers}
          />

          <PlayerController
            studentId={student.id}
            avatar={avatar}
            layout={layout}
            platformStatesRef={platformStatesRef}
            collectedCoinIds={collectedCoinIds}
            initialSpawn={initialSpawn}
            paused={paused}
            touchMoveRef={touchMoveRef}
            touchJumpQueueRef={touchJumpQueueRef}
            playerPoseRef={playerPoseRef}
            onActivePortalChange={setActivePortal}
            onTriggerPortal={triggerPortalAction}
            onFirstMove={() => setShowWelcomeHint(false)}
          />
        </Canvas>
      </WebGLErrorBoundary>

      {/* Mini-Map unten links (oder über Touch-Joystick auf Tablet) */}
      <div className={`fixed left-4 z-20 hidden sm:block ${touchUiEnabled ? 'bottom-36' : 'bottom-4'}`}>
        <MiniMap islands={layout.islands} playerPoseRef={playerPoseRef} />
      </div>

      {/* Steuerungs-Banner beim Start */}
      {showWelcomeHint && !paused && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-20 pointer-events-none px-4 w-full max-w-xl">
          <div className="mx-auto bg-slate-900/85 backdrop-blur-md text-white px-4 py-2.5 rounded-2xl border border-white/20 shadow-xl text-center text-xs sm:text-sm font-semibold">
            🎮 <span className="text-amber-300 font-extrabold">WASD / Pfeile</span> = Laufen ·{' '}
            <span className="text-amber-300 font-extrabold">Leertaste</span> = Springen ·{' '}
            <span className="text-amber-300 font-extrabold">Maus ziehen</span> = Kamera ·{' '}
            <span className="text-amber-300 font-extrabold">[E]</span> = Haus / Insel betreten
          </div>
        </div>
      )}

      {/* Portal-Aktionsbutton (erscheint automatisch auf goldenen Pads) */}
      {activePortal && !paused && (
        <div className="fixed bottom-24 sm:bottom-8 left-1/2 -translate-x-1/2 z-30">
          <button
            type="button"
            onClick={() => triggerPortalAction(activePortal)}
            className={`px-6 py-3.5 rounded-2xl font-black text-sm sm:text-base shadow-2xl border-2 transition transform hover:scale-105 active:scale-95 cursor-pointer flex items-center gap-2 ${
              activePortal.unlocked
                ? 'bg-gradient-to-r from-amber-400 to-yellow-300 text-slate-950 border-white'
                : 'bg-rose-900/95 text-rose-100 border-rose-300'
            }`}
          >
            <span>[E] {activePortal.label} betreten →</span>
          </button>
        </div>
      )}

      {/* Touch-Steuerung (Joystick auf Touchscreens/iPads + Sprung-Knopf + Toggle) */}
      {!paused && (
        <div className="fixed inset-x-0 bottom-4 px-4 flex items-end justify-between pointer-events-none z-20">
          {touchUiEnabled ? (
            <div
              ref={joyBaseRef}
              onPointerDown={(e) => {
                e.stopPropagation();
                (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
                updateJoystick(e.clientX, e.clientY);
              }}
              onPointerMove={(e) => {
                if (e.buttons > 0 || e.pointerType === 'touch') {
                  e.stopPropagation();
                  updateJoystick(e.clientX, e.clientY);
                }
              }}
              onPointerUp={(e) => {
                e.stopPropagation();
                resetJoystick();
              }}
              onPointerCancel={resetJoystick}
              className="pointer-events-auto relative w-28 h-28 rounded-full bg-slate-900/50 border-2 border-white/60 backdrop-blur-sm touch-none flex items-center justify-center shadow-xl"
            >
              <div
                style={{ transform: `translate(${joyKnob.x}px, ${joyKnob.y}px)` }}
                className="w-11 h-11 rounded-full bg-white/95 shadow-lg border-2 border-indigo-500"
              />
            </div>
          ) : (
            <div className="sm:pl-36 pointer-events-auto">
              <button
                type="button"
                onClick={() => setTouchUiEnabled(true)}
                className="px-3 py-1.5 rounded-xl bg-slate-900/70 hover:bg-slate-900/90 text-white/90 text-[11px] font-bold border border-white/25 backdrop-blur-sm cursor-pointer"
                title="Touch-Joystick für iPad/Tablet einblenden"
              >
                🕹️ Touch-Steuerung
              </button>
            </div>
          )}

          <div className="flex items-end gap-2 pointer-events-auto">
            {touchUiEnabled && (
              <button
                type="button"
                onClick={() => setTouchUiEnabled(false)}
                className="px-2.5 py-1.5 rounded-xl bg-slate-900/70 text-white/80 text-[10px] font-bold border border-white/20 cursor-pointer"
              >
                🕹️ Aus
              </button>
            )}
            <button
              type="button"
              aria-label="Springen"
              onPointerDown={(e) => {
                e.stopPropagation();
                touchJumpQueueRef.current = true;
              }}
              className="w-16 h-16 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 text-slate-950 font-black text-xs shadow-xl border-2 border-white active:scale-90 transition cursor-pointer flex flex-col items-center justify-center"
            >
              <span className="text-lg leading-none">⬆️</span>
              <span className="text-[10px]">Hüpf</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
