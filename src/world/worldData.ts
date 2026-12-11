import type { ModuleDef } from '../types/curriculum';
import type { ModuleAccessMap, Student } from '../types/state';
import {
  getModulePendingUpdates,
  getModuleStarCount,
  getModuleStats,
  isModuleUnlocked
} from '../utils/progress';

export type BuildingStyle =
  | 'hub'
  | 'tower'
  | 'lighthouse'
  | 'studio'
  | 'fortress'
  | 'factory'
  | 'dome'
  | 'ailab';

export type PortalActionType = 'avatar' | 'shop' | 'menu' | 'module';

export interface IslandSpec {
  id: string;
  x: number;
  z: number;
  r: number;
  topColor: string;
  unlocked: boolean;
  modIdx?: number;
}

export interface BuildingSpec {
  id: string;
  x: number;
  z: number;
  rotY: number;
  style: BuildingStyle;
  wallCol: string;
  roofCol: string;
  signL1: string;
  signL2: string;
  actionType: PortalActionType;
  actionPayload: string | null;
  unlocked: boolean;
  hasUpdates?: boolean;
  colRadius: number;
}

export interface PortalSpec {
  id: string;
  x: number;
  z: number;
  radius: number;
  label: string;
  sub: string;
  actionType: PortalActionType;
  actionPayload: string | null;
  unlocked: boolean;
}

export interface PlatformSpec {
  id: string;
  baseX: number;
  baseZ: number;
  halfW: number;
  halfD: number;
  topY: number;
  color: string;
  bounce: boolean;
  moving: boolean;
  axis: 'x' | 'z';
  amp: number;
  phase: number;
}

export interface WorldCoinSpec {
  id: string;
  x: number;
  y: number;
  z: number;
}

export interface SolidCircleCollider {
  x: number;
  z: number;
  r: number;
}

export interface LaserBarrierSpec {
  id: string;
  ax: number;
  az: number;
  bx: number;
  bz: number;
  mx: number;
  mz: number;
  angle: number;
  length: number;
  reqIdx: number;
  targetModNumber: number;
}

export interface TreeSpec {
  x: number;
  z: number;
  scale: number;
}

export interface FlowerSpec {
  x: number;
  z: number;
  color: string;
}

export interface LanternSpec {
  x: number;
  z: number;
}

export const HUB_ISLAND: IslandSpec = {
  id: 'hub',
  x: 0,
  z: 0,
  r: 17.0,
  topColor: '#4ade80',
  unlocked: true
};

export const NATHIN_POS = { x: -5.0, z: 5.8, rotY: 0.6, r: 1.0 };

export const BASE_MOD_ISLANDS = [
  { modIdx: 0, x: 0, z: 39, r: 11.0, top: '#4ade80', style: 'tower' as const, wall: '#3b82f6', roof: '#1d4ed8', rot: Math.PI },
  { modIdx: 1, x: 36, z: 52, r: 11.0, top: '#a3e635', style: 'lighthouse' as const, wall: '#ef4444', roof: '#b91c1c', rot: -Math.PI * 0.7 },
  { modIdx: 2, x: 70, z: 30, r: 11.0, top: '#34d399', style: 'studio' as const, wall: '#f43f5e', roof: '#be123c', rot: -Math.PI * 0.4 },
  { modIdx: 3, x: 76, z: -8, r: 11.0, top: '#818cf8', style: 'fortress' as const, wall: '#6366f1', roof: '#3730a3', rot: -Math.PI * 0.15 },
  { modIdx: 4, x: 52, z: -40, r: 11.4, top: '#fbbf24', style: 'factory' as const, wall: '#ea580c', roof: '#9a3412', rot: Math.PI * 0.15 },
  { modIdx: 5, x: 14, z: -52, r: 11.0, top: '#2dd4bf', style: 'dome' as const, wall: '#10b981', roof: '#047857', rot: Math.PI * 0.4 },
  { modIdx: 6, x: -24, z: -38, r: 11.0, top: '#c084fc', style: 'ailab' as const, wall: '#a855f7', roof: '#6b21a8', rot: Math.PI * 0.7 }
];

const STYLE_COL_RADIUS: Record<BuildingStyle, number> = {
  hub: 3.2,
  tower: 3.2,
  lighthouse: 3.0,
  studio: 3.5,
  fortress: 3.6,
  factory: 3.4,
  dome: 3.6,
  ailab: 3.3
};

export interface BuiltWorldLayout {
  islands: IslandSpec[];
  buildings: BuildingSpec[];
  portals: PortalSpec[];
  platforms: PlatformSpec[];
  coins: WorldCoinSpec[];
  trees: TreeSpec[];
  flowers: FlowerSpec[];
  lanterns: LanternSpec[];
  solidObstacles: SolidCircleCollider[];
  laserBarriers: LaserBarrierSpec[];
}

export function buildWorldLayout(
  student: Student,
  modules: ModuleDef[],
  moduleAccess: ModuleAccessMap
): BuiltWorldLayout {
  const islands: IslandSpec[] = [HUB_ISLAND];
  const buildings: BuildingSpec[] = [];
  const portals: PortalSpec[] = [];
  const platforms: PlatformSpec[] = [];
  const coins: WorldCoinSpec[] = [];
  const trees: TreeSpec[] = [
    { x: -13, z: 7, scale: 1.1 },
    { x: 13, z: 7, scale: 1.05 },
    { x: -13.8, z: -1.5, scale: 0.9 },
    { x: 13.8, z: -1.5, scale: 0.95 }
  ];
  const flowers: FlowerSpec[] = [
    { x: -9, z: 8.5, color: '#f43f5e' },
    { x: -8, z: 9.8, color: '#facc15' },
    { x: 9, z: 8.5, color: '#a855f7' },
    { x: 8.2, z: 9.5, color: '#38bdf8' }
  ];
  const lanterns: LanternSpec[] = [
    { x: -4.5, z: 13 },
    { x: 4.5, z: 13 }
  ];
  const solidObstacles: SolidCircleCollider[] = [
    { x: NATHIN_POS.x, z: NATHIN_POS.z, r: NATHIN_POS.r },
    ...trees.map((t) => ({ x: t.x, z: t.z, r: 1.0 * t.scale })),
    ...lanterns.map((l) => ({ x: l.x, z: l.z, r: 0.6 }))
  ];
  const laserBarriers: LaserBarrierSpec[] = [];

  const registerBuilding = (b: Omit<BuildingSpec, 'colRadius'>) => {
    const colRadius = STYLE_COL_RADIUS[b.style];
    buildings.push({ ...b, colRadius });
    solidObstacles.push({ x: b.x, z: b.z, r: colRadius });
    const padX = b.x + Math.sin(b.rotY) * 4.9;
    const padZ = b.z + Math.cos(b.rotY) * 4.9;
    portals.push({
      id: `portal_${b.id}`,
      x: padX,
      z: padZ,
      radius: 3.1,
      label: b.signL1,
      sub: b.signL2,
      actionType: b.actionType,
      actionPayload: b.actionPayload,
      unlocked: b.unlocked
    });
  };

  // 3 begehbare Hub-Häuser auf der Start-Insel
  registerBuilding({
    id: 'hub_avatar',
    x: -9.2,
    z: -7.8,
    rotY: Math.PI * 0.22,
    style: 'hub',
    wallCol: '#6366f1',
    roofCol: '#312e81',
    signL1: '🧍 Avatar anpassen',
    signL2: 'Figur & Name stylen',
    actionType: 'avatar',
    actionPayload: null,
    unlocked: true
  });
  registerBuilding({
    id: 'hub_shop',
    x: 0,
    z: -11.4,
    rotY: 0,
    style: 'hub',
    wallCol: '#f59e0b',
    roofCol: '#b45309',
    signL1: '🪙 Shop & Stats',
    signL2: 'Münzen, XP & Fortschritt',
    actionType: 'shop',
    actionPayload: null,
    unlocked: true
  });
  registerBuilding({
    id: 'hub_menu',
    x: 9.2,
    z: -7.8,
    rotY: -Math.PI * 0.22,
    style: 'hub',
    wallCol: '#0ea5e9',
    roofCol: '#0369a1',
    signL1: '🗺️ Menü',
    signL2: 'Alle 7 Inseln auf einen Blick',
    actionType: 'menu',
    actionPayload: null,
    unlocked: true
  });

  // Hub Bonus-Parkour (Trampolin -> schwebende Plattform -> Münze)
  platforms.push({
    id: 'hub_bounce',
    baseX: -9.5,
    baseZ: 3.0,
    halfW: 1.4,
    halfD: 1.4,
    topY: 0.65,
    color: '#facc15',
    bounce: true,
    moving: false,
    axis: 'x',
    amp: 0,
    phase: 0.4
  });
  platforms.push({
    id: 'hub_high',
    baseX: -11.5,
    baseZ: 0.2,
    halfW: 1.6,
    halfD: 1.6,
    topY: 2.4,
    color: '#38bdf8',
    bounce: false,
    moving: false,
    axis: 'x',
    amp: 0,
    phase: 1.2
  });
  coins.push({ id: 'coin_hub_bonus', x: -11.5, y: 3.45, z: 0.2 });

  // 7 thematische Modul-Inseln
  BASE_MOD_ISLANDS.forEach((isl) => {
    const mod = modules[isl.modIdx];
    if (!mod) return;
    const unlocked = isModuleUnlocked(student, isl.modIdx, modules, moduleAccess);
    const stats = getModuleStats(student, mod);
    const stars = getModuleStarCount(student, mod);
    const starStr = `${stars.star1 ? '★' : '☆'}${stars.star2 ? '★' : '☆'}${stars.star3 ? '★' : '☆'}`;
    const pending = unlocked ? getModulePendingUpdates(student, mod, modules) : [];

    islands.push({
      id: mod.id,
      x: isl.x,
      z: isl.z,
      r: isl.r,
      topColor: isl.top,
      unlocked,
      modIdx: isl.modIdx
    });

    const shortT = mod.title.length > 18 ? `${mod.title.slice(0, 17)}…` : mod.title;
    registerBuilding({
      id: `mod_${mod.id}`,
      x: isl.x,
      z: isl.z,
      rotY: isl.rot,
      style: isl.style,
      wallCol: isl.wall,
      roofCol: isl.roof,
      signL1: `Insel ${mod.number}: ${shortT}`,
      signL2: !unlocked
        ? '🔒 Gesperrt (LP-Check)'
        : pending.length > 0
          ? `✨ ${pending.length} NEU/UPDATE! · ${starStr}`
          : `${starStr} · ${stats.done}/${stats.total} Etappen`,
      actionType: 'module',
      actionPayload: mod.id,
      unlocked,
      hasUpdates: unlocked && pending.length > 0
    });

    if (unlocked) {
      const tx = isl.x + 7.2;
      const tz = isl.z + 6.0;
      trees.push({ x: tx, z: tz, scale: 0.9 });
      solidObstacles.push({ x: tx, z: tz, r: 0.9 });
      flowers.push({ x: isl.x - 6.5, z: isl.z + 4.8, color: '#facc15' });
      lanterns.push({ x: isl.x - 7.4, z: isl.z - 4.8 });
      solidObstacles.push({ x: isl.x - 7.4, z: isl.z - 4.8, r: 0.6 });
    }
  });

  // Jump & Run (Obby) Parcours + Laser-Barrieren zwischen Inseln
  const bridgePairs = [
    {
      a: { x: HUB_ISLAND.x, z: HUB_ISLAND.z, r: HUB_ISLAND.r },
      b: BASE_MOD_ISLANDS[0],
      open: isModuleUnlocked(student, 0, modules, moduleAccess),
      reqIdx: 0,
      targetModNumber: 0
    },
    ...BASE_MOD_ISLANDS.slice(0, -1).map((m, i) => ({
      a: m,
      b: BASE_MOD_ISLANDS[i + 1],
      open:
        isModuleUnlocked(student, i, modules, moduleAccess) &&
        isModuleUnlocked(student, i + 1, modules, moduleAccess),
      reqIdx: i,
      targetModNumber: i + 1
    }))
  ];

  const obbyCols = ['#fbbf24', '#38bdf8', '#a855f7', '#34d399', '#fb7185'];

  bridgePairs.forEach((bp, bIdx) => {
    const dx = bp.b.x - bp.a.x;
    const dz = bp.b.z - bp.a.z;
    const dist = Math.hypot(dx, dz);
    const angle = Math.atan2(dx, dz);
    const mx = (bp.a.x + bp.b.x) / 2;
    const mz = (bp.a.z + bp.b.z) / 2;

    if (bp.open) {
      const steps = 3;
      const ux = dx / dist;
      const uz = dz / dist;
      const startDist = bp.a.r || 11;
      const endDist = dist - (bp.b.r || 11);
      const span = Math.max(6, endDist - startDist);

      for (let s = 0; s < steps; s++) {
        const frac = (s + 0.5) / steps;
        const dAlong = startDist + frac * span;
        const px = bp.a.x + ux * dAlong;
        const pz = bp.a.z + uz * dAlong;
        const py = s === 1 ? 1.1 : 0.4;
        const isBounce = bIdx % 2 === 1 && s === 0;
        const isMoving = bIdx >= 2 && s === 1;
        const axis: 'x' | 'z' = Math.abs(ux) > Math.abs(uz) ? 'z' : 'x';

        platforms.push({
          id: `obby_${bIdx}_${s}`,
          baseX: px,
          baseZ: pz,
          halfW: 1.55,
          halfD: 1.55,
          topY: py,
          color: isBounce ? '#facc15' : obbyCols[(bIdx + s) % obbyCols.length],
          bounce: isBounce,
          moving: isMoving,
          axis,
          amp: isMoving ? 1.8 : 0,
          phase: bIdx * 1.1 + s * 0.7
        });

        if (s === 1) {
          coins.push({
            id: `coin_bridge_${bIdx}`,
            x: px,
            y: py + 1.15,
            z: pz
          });
        }
      }
    } else {
      laserBarriers.push({
        id: `barrier_${bIdx}`,
        ax: bp.a.x,
        az: bp.a.z,
        bx: bp.b.x,
        bz: bp.b.z,
        mx,
        mz,
        angle,
        length: Math.max(8, dist - 14),
        reqIdx: bp.reqIdx,
        targetModNumber: bp.targetModNumber
      });
    }
  });

  return {
    islands,
    buildings,
    portals,
    platforms,
    coins,
    trees,
    flowers,
    lanterns,
    solidObstacles,
    laserBarriers
  };
}
