import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { playGameSfx } from '../services/sfx';
import { useAppStore } from '../store/useAppStore';
import type { StudentAvatar } from '../types/state';
import { Avatar3D, type AvatarRigRefs } from './Avatar3D';
import type { PlayerPoseRef } from './MiniMap';
import { getSupportAt, resolveSolidCollisions, type PlatformRuntimeState } from './physics';
import type { BuiltWorldLayout, PortalSpec } from './worldData';

interface DustParticle {
  mesh: THREE.Mesh;
  vx: number;
  vy: number;
  vz: number;
  life: number;
}

export function PlayerController({
  studentId,
  avatar,
  layout,
  platformStatesRef,
  collectedCoinIds,
  initialSpawn,
  paused,
  touchMoveRef,
  touchJumpQueueRef,
  playerPoseRef,
  onActivePortalChange,
  onTriggerPortal,
  onFirstMove
}: {
  studentId: string;
  avatar: StudentAvatar;
  layout: BuiltWorldLayout;
  platformStatesRef: React.MutableRefObject<PlatformRuntimeState[]>;
  collectedCoinIds: string[];
  initialSpawn: { x: number; z: number };
  paused: boolean;
  touchMoveRef: React.MutableRefObject<{ x: number; y: number }>;
  touchJumpQueueRef: React.MutableRefObject<boolean>;
  playerPoseRef: React.MutableRefObject<PlayerPoseRef>;
  onActivePortalChange: (portal: PortalSpec | null) => void;
  onTriggerPortal: (portal: PortalSpec) => void;
  onFirstMove: () => void;
}) {
  const { camera, gl, scene } = useThree();
  const collectWorldCoin = useAppStore((s) => s.collectWorldCoin);
  const addToast = useAppStore((s) => s.addToast);
  const worldTeleportTarget = useAppStore((s) => s.worldTeleportTarget);

  const rigRef = useRef<AvatarRigRefs | null>(null);
  const shadowRef = useRef<THREE.Mesh | null>(null);
  const keysRef = useRef<Record<string, boolean>>({});
  const dustPoolRef = useRef<DustParticle[]>([]);
  const lastPortalIdRef = useRef<string | null>(null);
  const lastBlockedToastRef = useRef<number>(0);
  const movedOnceRef = useRef(false);

  const playerRef = useRef({
    x: initialSpawn.x,
    y: 0.4,
    z: initialSpawn.z,
    vy: 0,
    rotY: 0,
    camYaw: Math.PI,
    camPitch: 0.34,
    onGround: false,
    coyoteTimer: 0,
    jumpBuffer: 0,
    walkPhase: 0,
    squash: 1,
    lastSafeX: initialSpawn.x,
    lastSafeZ: initialSpawn.z
  });

  // Wenn Kind über Quick-Menü zu einer Insel teleportiert
  useEffect(() => {
    if (!worldTeleportTarget) return;
    playerRef.current.x = worldTeleportTarget.x;
    playerRef.current.z = worldTeleportTarget.z;
    playerRef.current.y = 1.2;
    playerRef.current.vy = 0;
    playerRef.current.lastSafeX = worldTeleportTarget.x;
    playerRef.current.lastSafeZ = worldTeleportTarget.z;
  }, [worldTeleportTarget]);

  const spawnDust = useMemo(
    () => (x: number, y: number, z: number, col = '#ffffff') => {
      for (let i = 0; i < 4; i++) {
        const geo = new THREE.SphereGeometry(0.18 + Math.random() * 0.12, 6, 6);
        const mat = new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.78 });
        const m = new THREE.Mesh(geo, mat);
        m.position.set(x + (Math.random() - 0.5) * 0.6, y + 0.15, z + (Math.random() - 0.5) * 0.6);
        scene.add(m);
        dustPoolRef.current.push({
          mesh: m,
          vx: (Math.random() - 0.5) * 0.08,
          vy: 0.04 + Math.random() * 0.05,
          vz: (Math.random() - 0.5) * 0.08,
          life: 1.0
        });
      }
    },
    [scene]
  );

  // Aufräumen der Staubpartikel bei Unmount
  useEffect(() => {
    return () => {
      dustPoolRef.current.forEach((p) => {
        scene.remove(p.mesh);
        p.mesh.geometry.dispose();
        (p.mesh.material as THREE.Material).dispose();
      });
      dustPoolRef.current = [];
    };
  }, [scene]);

  // Tastatur & Pointer-Drag Kamera
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (paused) return;
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;

      const k = e.key.toLowerCase();
      keysRef.current[k] = true;
      if (k === ' ') {
        e.preventDefault();
        playerRef.current.jumpBuffer = 0.12;
      }
      if (k === 'e' && lastPortalIdRef.current) {
        const portal = layout.portals.find((p) => p.id === lastPortalIdRef.current);
        if (portal) onTriggerPortal(portal);
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      keysRef.current[e.key.toLowerCase()] = false;
    };

    const onBlur = () => {
      keysRef.current = {};
    };

    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    const domEl = gl.domElement;

    const onPointerDown = (e: PointerEvent) => {
      if (paused) return;
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!dragging || paused) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      playerRef.current.camYaw -= dx * 0.008;
      playerRef.current.camPitch = Math.max(
        0.1,
        Math.min(0.88, playerRef.current.camPitch + dy * 0.006)
      );
    };
    const onPointerUp = () => {
      dragging = false;
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);
    domEl.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
      domEl.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, [gl.domElement, layout.portals, onTriggerPortal, paused]);

  useFrame((state, rawDt) => {
    const dt = Math.min(rawDt, 0.05);
    const t = state.clock.getElapsedTime();
    const player = playerRef.current;
    const keys = keysRef.current;

    if (!paused) {
      if (touchJumpQueueRef.current) {
        touchJumpQueueRef.current = false;
        player.jumpBuffer = 0.12;
      }

      if (keys['q']) player.camYaw += 2.1 * dt;
      if (keys['r']) player.camYaw -= 2.1 * dt;

      // 1. Bewegung (Tastatur + Touch-Joystick)
      let inF = -touchMoveRef.current.y;
      let inR = touchMoveRef.current.x;
      if (keys['w'] || keys['arrowup']) inF += 1;
      if (keys['s'] || keys['arrowdown']) inF -= 1;
      if (keys['d'] || keys['arrowright']) inR += 1;
      if (keys['a'] || keys['arrowleft']) inR -= 1;

      const inputMag = Math.hypot(inF, inR);
      const moving = inputMag > 0.08;
      if (moving) {
        if (inputMag > 1) {
          inF /= inputMag;
          inR /= inputMag;
        }
        const speed = 15.5 * dt;
        const fwdX = -Math.sin(player.camYaw);
        const fwdZ = -Math.cos(player.camYaw);
        const rightX = Math.cos(player.camYaw);
        const rightZ = -Math.sin(player.camYaw);
        const vx = (fwdX * inF + rightX * inR) * speed;
        const vz = (fwdZ * inF + rightZ * inR) * speed;

        const targetRot = Math.atan2(vx, vz);
        let diff = targetRot - player.rotY;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        player.rotY += diff * Math.min(1, 14 * dt);

        const colRes = resolveSolidCollisions(
          player.x + vx,
          player.z + vz,
          layout.solidObstacles,
          layout.laserBarriers
        );
        player.x = colRes.x;
        player.z = colRes.z;
        player.walkPhase += 13.5 * dt;

        if (!movedOnceRef.current) {
          movedOnceRef.current = true;
          onFirstMove();
        }

        if (colRes.hitBarrier && Date.now() - lastBlockedToastRef.current > 2400) {
          lastBlockedToastRef.current = Date.now();
          playGameSfx('locked');
          addToast(
            `🔒 Insel ${colRes.hitBarrier.targetModNumber} gesperrt! Erst LP-Check ${colRes.hitBarrier.reqIdx} oder Freigabe abwarten!`,
            'warning'
          );
        }
      } else {
        player.walkPhase *= 0.85;
      }

      // 2. Plattform-Support, Schwerkraft, Sprung (Coyote + Jump Buffer)
      const sup = getSupportAt(
        player.x,
        player.z,
        player.y,
        layout.islands,
        platformStatesRef.current,
        layout.laserBarriers
      );

      if (sup.plat && player.onGround) {
        player.x += sup.plat.dx || 0;
        player.z += sup.plat.dz || 0;
      }

      if (player.jumpBuffer > 0) {
        player.jumpBuffer = Math.max(0, player.jumpBuffer - dt);
        if (player.onGround || player.coyoteTimer > 0) {
          player.vy = 14.5;
          player.onGround = false;
          player.coyoteTimer = 0;
          player.jumpBuffer = 0;
          player.squash = 1.24;
          playGameSfx('jump');
          spawnDust(player.x, player.y, player.z, '#ffffff');
        }
      }

      const wasOnGround = player.onGround;
      player.vy -= 36.0 * dt;
      player.y += player.vy * dt;

      if (sup.y > -50 && player.y <= sup.y && player.vy <= 0) {
        player.y = sup.y;
        if (!wasOnGround && player.vy < -5) {
          player.squash = 0.84;
          spawnDust(player.x, player.y, player.z, '#e2e8f0');
        }
        if (sup.plat?.bounce) {
          player.vy = 19.2;
          player.onGround = false;
          player.squash = 1.28;
          playGameSfx('bounce');
          spawnDust(player.x, player.y, player.z, '#facc15');
        } else {
          player.vy = 0;
          player.onGround = true;
          player.coyoteTimer = 0.14;
          if (sup.y === 0) {
            player.lastSafeX = player.x;
            player.lastSafeZ = player.z;
          }
        }
      } else {
        player.onGround = false;
        player.coyoteTimer = Math.max(0, player.coyoteTimer - dt);
      }

      // 3. Frustfreier Wasser-Respawn
      if (player.y < -2.3) {
        playGameSfx('splash');
        spawnDust(player.x, -2.0, player.z, '#bae6fd');
        player.x = player.lastSafeX;
        player.z = player.lastSafeZ;
        player.y = 1.5;
        player.vy = 0;
        addToast('💦 Platsch! Zurück auf die Insel – versuch den Sprung gleich nochmals!', 'info');
      }

      // 4. Einsammelbare 3D-Münzen
      for (const coin of layout.coins) {
        if (collectedCoinIds.includes(coin.id)) continue;
        if (
          Math.hypot(player.x - coin.x, player.z - coin.z) < 1.65 &&
          Math.abs(player.y + 1.8 - coin.y) < 2.3
        ) {
          spawnDust(coin.x, coin.y, coin.z, '#facc15');
          collectWorldCoin(studentId, coin.id, 5);
        }
      }

      // 5. Avatar-Animation + Squash/Stretch + Landeschatten
      player.squash += (1 - player.squash) * Math.min(1, 12 * dt);
      const swing = moving && player.onGround ? Math.sin(player.walkPhase) * 0.78 : 0;
      const idleBreath = !moving && player.onGround ? Math.sin(t * 2.8) * 0.04 : 0;

      const rig = rigRef.current;
      if (rig?.root) {
        rig.root.position.set(player.x, player.y + idleBreath, player.z);
        rig.root.rotation.y = player.rotY;
        const xzScale = 1 / Math.sqrt(player.squash);
        rig.root.scale.set(xzScale, player.squash, xzScale);
        if (rig.leftLeg) rig.leftLeg.rotation.x = player.onGround ? swing : 0.45;
        if (rig.rightLeg) rig.rightLeg.rotation.x = player.onGround ? -swing : -0.35;
        if (rig.leftArm) rig.leftArm.rotation.x = player.onGround ? -swing * 0.85 : -2.35;
        if (rig.rightArm) rig.rightArm.rotation.x = player.onGround ? swing * 0.85 : -2.35;
      }

      if (shadowRef.current) {
        if (sup.y > -50) {
          shadowRef.current.visible = true;
          shadowRef.current.position.set(player.x, sup.y + 0.05, player.z);
          const hDiff = Math.max(0, player.y - sup.y);
          const sScale = Math.max(0.35, 1 - hDiff * 0.12);
          shadowRef.current.scale.set(sScale, sScale, 1);
        } else {
          shadowRef.current.visible = false;
        }
      }

      // 6. Portal-Check
      let foundPortal: PortalSpec | null = null;
      for (const p of layout.portals) {
        if (Math.hypot(player.x - p.x, player.z - p.z) < p.radius) {
          foundPortal = p;
          break;
        }
      }
      const foundId = foundPortal?.id || null;
      if (foundId !== lastPortalIdRef.current) {
        lastPortalIdRef.current = foundId;
        onActivePortalChange(foundPortal);
      }
    }

    // 7. Staubpartikel aktualisieren (auch während Pause sauber ausfaden)
    for (let i = dustPoolRef.current.length - 1; i >= 0; i--) {
      const p = dustPoolRef.current[i];
      p.mesh.position.x += p.vx;
      p.mesh.position.y += p.vy;
      p.mesh.position.z += p.vz;
      p.life -= 2.4 * dt;
      const mat = p.mesh.material as THREE.MeshBasicMaterial;
      mat.opacity = Math.max(0, p.life);
      p.mesh.scale.setScalar(Math.max(0.01, p.life));
      if (p.life <= 0) {
        scene.remove(p.mesh);
        p.mesh.geometry.dispose();
        mat.dispose();
        dustPoolRef.current.splice(i, 1);
      }
    }

    // 8. Third-Person-Kamera weich nachführen
    const camDist = 14.5;
    const targetCamX =
      player.x + Math.sin(player.camYaw) * Math.cos(player.camPitch) * camDist;
    const targetCamY = Math.max(
      2.5,
      player.y + 3.8 + Math.sin(player.camPitch) * camDist
    );
    const targetCamZ =
      player.z + Math.cos(player.camYaw) * Math.cos(player.camPitch) * camDist;
    camera.position.lerp(new THREE.Vector3(targetCamX, targetCamY, targetCamZ), Math.min(1, 9 * dt));
    camera.lookAt(player.x, player.y + 2.3, player.z);

    // 9. Mini-Map-Ref aktualisieren
    playerPoseRef.current = {
      x: player.x,
      y: player.y,
      z: player.z,
      rotY: player.rotY,
      camYaw: player.camYaw
    };
  });

  return (
    <group>
      <Avatar3D ref={rigRef} avatar={avatar} />
      <mesh
        ref={shadowRef}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[initialSpawn.x, 0.05, initialSpawn.z]}
      >
        <circleGeometry args={[0.92, 20]} />
        <meshBasicMaterial color="#0f172a" transparent opacity={0.34} />
      </mesh>
    </group>
  );
}
