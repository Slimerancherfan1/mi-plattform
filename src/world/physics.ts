import type {
  IslandSpec,
  LaserBarrierSpec,
  PlatformSpec,
  SolidCircleCollider
} from './worldData';

export interface PlatformRuntimeState extends PlatformSpec {
  x: number;
  z: number;
  dx: number;
  dz: number;
}

export interface SupportResult {
  y: number;
  plat: PlatformRuntimeState | null;
}

export function getSupportAt(
  px: number,
  pz: number,
  py: number,
  islands: IslandSpec[],
  platforms: PlatformRuntimeState[],
  laserBarriers: LaserBarrierSpec[]
): SupportResult {
  let bestY = -100;
  let bestPlat: PlatformRuntimeState | null = null;

  for (const isl of islands) {
    if (!isl.unlocked) continue;
    const dist = Math.hypot(px - isl.x, pz - isl.z);
    if (dist <= isl.r + 0.45 && py >= -1.2) {
      if (0 > bestY) {
        bestY = 0;
        bestPlat = null;
      }
    }
  }

  for (const pl of platforms) {
    if (
      Math.abs(px - pl.x) <= pl.halfW + 0.45 &&
      Math.abs(pz - pl.z) <= pl.halfD + 0.45 &&
      py >= pl.topY - 0.9
    ) {
      if (pl.topY > bestY) {
        bestY = pl.topY;
        bestPlat = pl;
      }
    }
  }

  // Gesperrte Brücke trägt den Avatar nur bis kurz vor die Laser-Barriere
  for (const br of laserBarriers) {
    const dx = br.bx - br.ax;
    const dz = br.bz - br.az;
    const len = Math.hypot(dx, dz) || 1;
    const ux = dx / len;
    const uz = dz / len;
    const relX = px - br.mx;
    const relZ = pz - br.mz;
    const along = relX * ux + relZ * uz;
    const perp = -relX * uz + relZ * ux;
    if (Math.abs(along) <= br.length * 0.5 && Math.abs(perp) <= 2.2 && py >= -1.0) {
      if (0.08 > bestY) {
        bestY = 0.08;
        bestPlat = null;
      }
    }
  }

  return { y: bestY, plat: bestPlat };
}

export function resolveSolidCollisions(
  nx: number,
  nz: number,
  solidObstacles: SolidCircleCollider[],
  laserBarriers: LaserBarrierSpec[],
  playerRadius = 0.65
): { x: number; z: number; hitBarrier: LaserBarrierSpec | null } {
  let rx = nx;
  let rz = nz;
  let hitBarrier: LaserBarrierSpec | null = null;

  for (const obs of solidObstacles) {
    const dx = rx - obs.x;
    const dz = rz - obs.z;
    const dist = Math.hypot(dx, dz);
    const minDist = obs.r + playerRadius;
    if (dist < minDist) {
      const ang = dist > 0.001 ? Math.atan2(dz, dx) : 0;
      rx = obs.x + Math.cos(ang) * minDist;
      rz = obs.z + Math.sin(ang) * minDist;
    }
  }

  // Solide Kollision gegen jede rote Laser-Barriere (OOB entlang der Brücke)
  for (const br of laserBarriers) {
    const dx = br.bx - br.ax;
    const dz = br.bz - br.az;
    const len = Math.hypot(dx, dz) || 1;
    const ux = dx / len;
    const uz = dz / len;

    const relX = rx - br.mx;
    const relZ = rz - br.mz;
    const along = relX * ux + relZ * uz;
    const perp = -relX * uz + relZ * ux;

    const halfThick = 0.8 + playerRadius;
    const halfWidth = 2.8 + playerRadius;

    if (Math.abs(along) < halfThick && Math.abs(perp) < halfWidth) {
      hitBarrier = br;
      const pushedAlong = along >= 0 ? halfThick : -halfThick;
      rx = br.mx + pushedAlong * ux - perp * uz;
      rz = br.mz + pushedAlong * uz + perp * ux;
    }
  }

  return { x: rx, z: rz, hitBarrier };
}
