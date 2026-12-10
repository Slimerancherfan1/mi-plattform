import { useFrame } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { PlatformRuntimeState } from './physics';
import type { LaserBarrierSpec, PlatformSpec, WorldCoinSpec } from './worldData';
import { SignSprite } from './WorldProps';

export function ObbyParkour({
  platforms,
  platformStatesRef,
  coins,
  collectedCoinIds,
  laserBarriers
}: {
  platforms: PlatformSpec[];
  platformStatesRef: React.MutableRefObject<PlatformRuntimeState[]>;
  coins: WorldCoinSpec[];
  collectedCoinIds: string[];
  laserBarriers: LaserBarrierSpec[];
}) {
  const platMeshesRef = useRef<(THREE.Mesh | null)[]>([]);
  const coinMeshesRef = useRef<(THREE.Mesh | null)[]>([]);
  const beamRefs = useRef<(THREE.Mesh | null)[]>([]);

  useEffect(() => {
    platformStatesRef.current = platforms.map((p) => ({
      ...p,
      x: p.baseX,
      z: p.baseZ,
      dx: 0,
      dz: 0
    }));
  }, [platforms, platformStatesRef]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const states = platformStatesRef.current;

    for (let i = 0; i < states.length; i++) {
      const pl = states[i];
      if (!pl) continue;
      if (pl.moving) {
        const delta = Math.sin(t * 1.4 + pl.phase) * pl.amp;
        const oldX = pl.x;
        const oldZ = pl.z;
        pl.x = pl.baseX + (pl.axis === 'x' ? delta : 0);
        pl.z = pl.baseZ + (pl.axis === 'z' ? delta : 0);
        pl.dx = pl.x - oldX;
        pl.dz = pl.z - oldZ;
        const mesh = platMeshesRef.current[i];
        if (mesh) {
          mesh.position.x = pl.x;
          mesh.position.z = pl.z;
        }
      } else {
        pl.dx = 0;
        pl.dz = 0;
      }
    }

    for (let i = 0; i < coins.length; i++) {
      const mesh = coinMeshesRef.current[i];
      const c = coins[i];
      if (!mesh || !c) continue;
      mesh.rotation.z += 0.045;
      mesh.position.y = c.y + Math.sin(t * 3.5 + c.x) * 0.22;
    }

    for (let i = 0; i < beamRefs.current.length; i++) {
      const m = beamRefs.current[i];
      if (m) {
        const mat = m.material as THREE.MeshStandardMaterial;
        mat.emissiveIntensity = 0.65 + Math.sin(t * 5.0 + i) * 0.25;
      }
    }
  });

  return (
    <group>
      {/* Jump & Run Plattformen & Goldene Trampoline */}
      {platforms.map((p, idx) => (
        <mesh
          key={p.id}
          ref={(el) => {
            platMeshesRef.current[idx] = el;
          }}
          position={[p.baseX, p.topY - 0.275, p.baseZ]}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[p.halfW * 2, 0.55, p.halfD * 2]} />
          <meshStandardMaterial
            color={p.color}
            emissive={p.bounce ? '#f59e0b' : '#000000'}
            emissiveIntensity={p.bounce ? 0.42 : 0}
            roughness={0.42}
          />
          {p.bounce && (
            <mesh position={[0, 0.31, 0]}>
              <cylinderGeometry args={[p.halfW * 0.72, p.halfW * 0.78, 0.1, 16]} />
              <meshStandardMaterial color="#fef08a" emissive="#fbbf24" emissiveIntensity={0.65} />
            </mesh>
          )}
        </mesh>
      ))}

      {/* Einsammelbare 3D-Parkour-Münzen */}
      {coins.map((c, idx) => {
        const taken = collectedCoinIds.includes(c.id);
        return (
          <mesh
            key={c.id}
            ref={(el) => {
              coinMeshesRef.current[idx] = el;
            }}
            position={[c.x, c.y, c.z]}
            rotation={[Math.PI / 2, 0, 0]}
            visible={!taken}
          >
            <cylinderGeometry args={[0.52, 0.52, 0.16, 16]} />
            <meshStandardMaterial
              color="#facc15"
              emissive="#eab308"
              emissiveIntensity={0.5}
              metalness={0.65}
              roughness={0.2}
            />
          </mesh>
        );
      })}

      {/* Gesperrte Brücken mit roten Laser-Barrieren */}
      {laserBarriers.map((br, idx) => (
        <group key={br.id}>
          {/* Graues Brückendeck */}
          <mesh position={[br.mx, -0.1, br.mz]} rotation={[0, br.angle, 0]} receiveShadow>
            <boxGeometry args={[3.8, 0.35, br.length]} />
            <meshStandardMaterial color="#475569" roughness={0.85} />
          </mesh>

          {/* Laser-Pylone + pulsierende rote Laser-Wand */}
          <group position={[br.mx, 0, br.mz]} rotation={[0, br.angle, 0]}>
            <mesh position={[-2.4, 1.8, 0]} castShadow>
              <boxGeometry args={[0.45, 3.6, 0.45]} />
              <meshStandardMaterial color="#1e293b" metalness={0.4} />
            </mesh>
            <mesh position={[2.4, 1.8, 0]} castShadow>
              <boxGeometry args={[0.45, 3.6, 0.45]} />
              <meshStandardMaterial color="#1e293b" metalness={0.4} />
            </mesh>
            <mesh
              ref={(el) => {
                beamRefs.current[idx] = el;
              }}
              position={[0, 1.7, 0]}
            >
              <boxGeometry args={[4.6, 3.1, 0.25]} />
              <meshStandardMaterial
                color="#f43f5e"
                emissive="#e11d48"
                emissiveIntensity={0.8}
                transparent
                opacity={0.72}
              />
            </mesh>
            {[0.8, 1.7, 2.6].map((ly) => (
              <mesh key={ly} position={[0, ly, 0]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.08, 0.08, 4.7, 8]} />
                <meshBasicMaterial color="#fda4af" />
              </mesh>
            ))}
          </group>

          <SignSprite
            line1={`🔒 Insel ${br.targetModNumber} gesperrt`}
            line2={`Erst LP-Check ${br.reqIdx} / Freigabe abwarten`}
            bgColor="#9f1239"
            borderColor="#fda4af"
            position={[br.mx, 4.9, br.mz]}
            scale={[7.2, 2.0, 1]}
          />
        </group>
      ))}
    </group>
  );
}
