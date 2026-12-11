import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { getProceduralTexture, getSignTexture } from './textures';
import type { BuildingSpec, FlowerSpec, IslandSpec, LanternSpec, TreeSpec } from './worldData';

export function SignSprite({
  line1,
  line2,
  bgColor = 'rgba(15,23,42,0.88)',
  borderColor = '#fbbf24',
  position = [0, 9.5, 0],
  scale = [9.2, 2.7, 1]
}: {
  line1: string;
  line2: string;
  bgColor?: string;
  borderColor?: string;
  position?: [number, number, number];
  scale?: [number, number, number];
}) {
  const tex = useMemo(
    () => getSignTexture(line1, line2, bgColor, borderColor),
    [line1, line2, bgColor, borderColor]
  );

  return (
    <sprite position={position} scale={scale}>
      <spriteMaterial map={tex} transparent depthTest={false} />
    </sprite>
  );
}

export function StylizedTree({ x, z, scale }: TreeSpec) {
  const canopyRef = useRef<THREE.Group>(null);
  const phase = useMemo(() => (x * 0.7 + z * 0.3) % 6.28, [x, z]);

  useFrame(({ clock }) => {
    if (canopyRef.current) {
      const t = clock.getElapsedTime();
      canopyRef.current.rotation.z = Math.sin(t * 1.4 + phase) * 0.035;
      canopyRef.current.rotation.x = Math.cos(t * 1.1 + phase) * 0.025;
    }
  });

  return (
    <group position={[x, 0, z]} scale={scale}>
      <mesh position={[0, 1.45, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.34, 0.54, 2.9, 8]} />
        <meshStandardMaterial color="#78350f" roughness={0.9} />
      </mesh>
      <group ref={canopyRef}>
        <mesh position={[0, 3.2, 0]} castShadow>
          <boxGeometry args={[3.4, 1.8, 3.4]} />
          <meshStandardMaterial color="#15803d" roughness={0.78} />
        </mesh>
        <mesh position={[0, 4.5, 0]} castShadow>
          <boxGeometry args={[2.4, 1.5, 2.4]} />
          <meshStandardMaterial color="#22c55e" roughness={0.78} />
        </mesh>
        <mesh position={[0, 5.4, 0]} castShadow>
          <boxGeometry args={[1.3, 1.0, 1.3]} />
          <meshStandardMaterial color="#4ade80" roughness={0.76} />
        </mesh>
      </group>
    </group>
  );
}

export function StylizedFlower({ x, z, color }: FlowerSpec) {
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, 0.25, 0]}>
        <boxGeometry args={[0.12, 0.5, 0.12]} />
        <meshStandardMaterial color="#16a34a" />
      </mesh>
      <mesh position={[0, 0.55, 0]}>
        <boxGeometry args={[0.42, 0.34, 0.42]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.22} />
      </mesh>
    </group>
  );
}

export function StylizedLantern({ x, z }: LanternSpec) {
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, 1.55, 0]} castShadow>
        <boxGeometry args={[0.28, 3.1, 0.28]} />
        <meshStandardMaterial color="#334155" metalness={0.45} roughness={0.4} />
      </mesh>
      <mesh position={[0, 3.2, 0]}>
        <boxGeometry args={[0.64, 0.68, 0.64]} />
        <meshStandardMaterial color="#fef08a" emissive="#f59e0b" emissiveIntensity={1.0} />
      </mesh>
      <mesh position={[0, 3.65, 0]}>
        <coneGeometry args={[0.56, 0.35, 4]} />
        <meshStandardMaterial color="#1e293b" roughness={0.6} />
      </mesh>
    </group>
  );
}

export function IslandMesh({ island }: { island: IslandSpec }) {
  const grassTex = useMemo(() => getProceduralTexture('grass', 3, 3), []);
  const stoneTex = useMemo(() => getProceduralTexture('stone', 3, 3), []);
  const foamRef = useRef<THREE.Mesh>(null);
  const { x, z, r, topColor, unlocked, id } = island;

  useFrame(({ clock }) => {
    if (foamRef.current) {
      const s = 1 + Math.sin(clock.getElapsedTime() * 2.1 + x * 0.1) * 0.035;
      foamRef.current.scale.set(s, s, 1);
    }
  });

  return (
    <group position={[x, 0, z]}>
      {/* Sandstrand */}
      <mesh position={[0, -0.95, 0]} receiveShadow>
        <cylinderGeometry args={[r + 0.65, r + 1.05, 0.85, 28]} />
        <meshStandardMaterial color={unlocked ? '#fde68a' : '#64748b'} roughness={0.9} />
      </mesh>

      {/* Gras- / Themen-Oberfläche */}
      <mesh position={[0, -0.45, 0]} receiveShadow>
        <cylinderGeometry args={[r, r * 0.98, 1.0, 28]} />
        <meshStandardMaterial
          map={unlocked ? grassTex : undefined}
          color={unlocked ? topColor : '#64748b'}
          roughness={0.78}
        />
      </mesh>

      {/* Felsen-Unterbau */}
      <mesh position={[0, -3.1, 0]}>
        <cylinderGeometry args={[r * 0.96, r * 0.56, 3.8, 14]} />
        <meshStandardMaterial color="#78716c" roughness={0.95} />
      </mesh>

      {/* Schaumring im Wasser */}
      <mesh ref={foamRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.22, 0]}>
        <ringGeometry args={[r + 0.9, r + 1.95, 32]} />
        <meshBasicMaterial color="#e0f2fe" transparent opacity={0.58} side={THREE.DoubleSide} />
      </mesh>

      {/* Stein-Plaza auf der Start-Insel */}
      {id === 'hub' && (
        <mesh position={[0, 0.08, 0]} receiveShadow>
          <cylinderGeometry args={[7.2, 7.5, 0.16, 24]} />
          <meshStandardMaterial map={stoneTex} roughness={0.78} />
        </mesh>
      )}
    </group>
  );
}

export function StyledBuildingMesh({
  building,
  onClickPortal
}: {
  building: BuildingSpec;
  onClickPortal: (building: BuildingSpec) => void;
}) {
  const wallTex = useMemo(() => getProceduralTexture('wall', 2, 2), []);
  const spinnerRef = useRef<THREE.Group>(null);
  const padRef = useRef<THREE.Mesh>(null);
  const { x, z, rotY, style, wallCol, roofCol, signL1, signL2, actionType, unlocked, hasUpdates } =
    building;

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (spinnerRef.current && unlocked) {
      if (style === 'lighthouse') spinnerRef.current.rotation.y += 0.025;
      else if (style === 'factory') spinnerRef.current.rotation.y += 0.03;
      else if (style === 'ailab') {
        spinnerRef.current.rotation.y += 0.035;
        spinnerRef.current.position.y = 5.8 + Math.sin(t * 2.5) * 0.42;
      } else if (actionType === 'shop') {
        spinnerRef.current.rotation.z += 0.04;
      } else if (actionType === 'menu') {
        spinnerRef.current.rotation.y += 0.025;
      }
    }
    if (padRef.current && unlocked) {
      padRef.current.position.y = 0.08 + Math.sin(t * 3.0) * 0.03;
    }
  });

  const activeWallCol = unlocked ? wallCol : '#64748b';
  const activeRoofCol = unlocked ? roofCol : '#475569';

  return (
    <group position={[x, 0, z]} rotation={[0, rotY, 0]}>
      {/* Architektur nach Baustil */}
      {style === 'lighthouse' && (
        <group>
          <mesh position={[0, 1.3, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[2.1, 2.8, 2.6, 14]} />
            <meshStandardMaterial map={unlocked ? wallTex : undefined} color={activeWallCol} roughness={0.55} />
          </mesh>
          <mesh position={[0, 3.8, 0]} castShadow>
            <cylinderGeometry args={[1.7, 2.1, 2.4, 14]} />
            <meshStandardMaterial color="#ffffff" roughness={0.6} />
          </mesh>
          <mesh position={[0, 5.9, 0]} castShadow>
            <cylinderGeometry args={[1.5, 1.7, 1.8, 14]} />
            <meshStandardMaterial color={activeRoofCol} roughness={0.58} />
          </mesh>
          <mesh position={[0, 7.2, 0]}>
            <cylinderGeometry args={[1.1, 1.1, 1.1, 14]} />
            <meshStandardMaterial color="#facc15" emissive="#eab308" emissiveIntensity={0.5} metalness={0.55} roughness={0.22} />
          </mesh>
          <mesh position={[0, 8.4, 0]}>
            <coneGeometry args={[1.5, 1.4, 14]} />
            <meshStandardMaterial color={activeRoofCol} roughness={0.58} />
          </mesh>
          <group ref={spinnerRef}>
            <mesh position={[5, 7.2, 0]} rotation={[0, 0, Math.PI / 2]}>
              <coneGeometry args={[1.7, 10, 12, 1, true]} />
              <meshBasicMaterial color="#fef08a" transparent opacity={0.28} side={THREE.DoubleSide} />
            </mesh>
          </group>
        </group>
      )}

      {style === 'tower' && (
        <group>
          <mesh position={[0, 3.1, 0]} castShadow receiveShadow>
            <boxGeometry args={[5.2, 6.2, 4.4]} />
            <meshStandardMaterial map={unlocked ? wallTex : undefined} color={activeWallCol} roughness={0.55} />
          </mesh>
          <mesh position={[0, 4.0, 2.2]}>
            <boxGeometry args={[3.8, 2.6, 0.25]} />
            <meshStandardMaterial
              color={unlocked ? '#bae6fd' : '#475569'}
              emissive={unlocked ? '#38bdf8' : '#000000'}
              emissiveIntensity={0.35}
              roughness={0.15}
              metalness={0.3}
            />
          </mesh>
          <mesh position={[0, 6.4, 0]} castShadow>
            <boxGeometry args={[5.8, 0.6, 5.0]} />
            <meshStandardMaterial color={activeRoofCol} roughness={0.58} />
          </mesh>
        </group>
      )}

      {style === 'studio' && (
        <group>
          <mesh position={[0, 2.1, 0]} castShadow receiveShadow>
            <boxGeometry args={[6.2, 4.2, 4.8]} />
            <meshStandardMaterial map={unlocked ? wallTex : undefined} color={activeWallCol} roughness={0.55} />
          </mesh>
          <mesh position={[0, 5.4, 0.6]} rotation={[0, 0, 0.08]} castShadow>
            <boxGeometry args={[5.0, 2.0, 0.5]} />
            <meshStandardMaterial color="#0f172a" />
          </mesh>
          <mesh position={[0, 6.5, 0.6]} rotation={[0, 0, 0.16]}>
            <boxGeometry args={[5.1, 0.55, 0.55]} />
            <meshStandardMaterial color="#ffffff" />
          </mesh>
        </group>
      )}

      {style === 'fortress' && (
        <group>
          <mesh position={[0, 2.2, 0]} castShadow receiveShadow>
            <boxGeometry args={[5.4, 4.4, 4.6]} />
            <meshStandardMaterial map={unlocked ? wallTex : undefined} color={activeWallCol} roughness={0.55} />
          </mesh>
          {[
            [-2.7, -2.3],
            [2.7, -2.3],
            [-2.7, 2.3],
            [2.7, 2.3]
          ].map(([tx, tz], i) => (
            <mesh key={i} position={[tx, 2.9, tz]} castShadow>
              <boxGeometry args={[1.5, 5.8, 1.5]} />
              <meshStandardMaterial color={activeRoofCol} roughness={0.58} />
            </mesh>
          ))}
        </group>
      )}

      {style === 'factory' && (
        <group>
          <mesh position={[0, 1.2, 0]} castShadow receiveShadow>
            <boxGeometry args={[5.8, 2.4, 4.6]} />
            <meshStandardMaterial color={unlocked ? '#4C97FF' : '#64748b'} />
          </mesh>
          <mesh position={[0, 3.5, 0]} castShadow>
            <boxGeometry args={[5.0, 2.2, 4.0]} />
            <meshStandardMaterial color={unlocked ? '#FFAB19' : '#475569'} />
          </mesh>
          <mesh position={[0, 5.4, 0]} castShadow>
            <boxGeometry args={[3.6, 1.6, 3.2]} />
            <meshStandardMaterial color={unlocked ? '#9966FF' : '#334155'} />
          </mesh>
          <group ref={spinnerRef} position={[0, 7.2, 0]}>
            <mesh>
              <torusGeometry args={[1.2, 0.28, 6, 8]} />
              <meshStandardMaterial color="#facc15" emissive="#eab308" emissiveIntensity={0.45} metalness={0.55} roughness={0.22} />
            </mesh>
          </group>
        </group>
      )}

      {style === 'dome' && (
        <group>
          <mesh position={[0, 1.2, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[3.4, 3.8, 2.4, 16]} />
            <meshStandardMaterial map={unlocked ? wallTex : undefined} color={activeWallCol} roughness={0.55} />
          </mesh>
          <mesh position={[0, 2.4, 0]}>
            <sphereGeometry args={[3.2, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial
              color={unlocked ? '#bae6fd' : '#475569'}
              emissive={unlocked ? '#38bdf8' : '#000000'}
              emissiveIntensity={0.35}
              roughness={0.15}
              metalness={0.3}
            />
          </mesh>
        </group>
      )}

      {style === 'ailab' && (
        <group>
          <mesh position={[0, 1.8, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[3.0, 3.4, 3.6, 8]} />
            <meshStandardMaterial map={unlocked ? wallTex : undefined} color={activeWallCol} roughness={0.55} />
          </mesh>
          <group ref={spinnerRef} position={[0, 5.8, 0]}>
            <mesh>
              <octahedronGeometry args={[1.4, 0]} />
              <meshStandardMaterial
                color="#e879f9"
                emissive="#c026d3"
                emissiveIntensity={0.68}
                roughness={0.1}
              />
            </mesh>
          </group>
        </group>
      )}

      {style === 'hub' && (
        <group>
          <mesh position={[0, 2.1, 0]} castShadow receiveShadow>
            <boxGeometry args={[5.6, 4.2, 4.6]} />
            <meshStandardMaterial map={wallTex} color={activeWallCol} roughness={0.55} />
          </mesh>
          <mesh position={[0, 5.4, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
            <coneGeometry args={[4.7, 2.5, 4]} />
            <meshStandardMaterial color={activeRoofCol} roughness={0.58} />
          </mesh>
          <mesh position={[-1.7, 2.4, 2.32]}>
            <boxGeometry args={[1.1, 1.1, 0.2]} />
            <meshStandardMaterial color="#bae6fd" emissive="#38bdf8" emissiveIntensity={0.35} />
          </mesh>
          <mesh position={[1.7, 2.4, 2.32]}>
            <boxGeometry args={[1.1, 1.1, 0.2]} />
            <meshStandardMaterial color="#bae6fd" emissive="#38bdf8" emissiveIntensity={0.35} />
          </mesh>
          <mesh position={[0, 2.9, 2.65]} rotation={[0.25, 0, 0]}>
            <boxGeometry args={[2.6, 0.25, 1.0]} />
            <meshStandardMaterial color={activeRoofCol} />
          </mesh>

          {actionType === 'shop' && (
            <group ref={spinnerRef} position={[0, 7.6, 0]}>
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[1.1, 1.1, 0.26, 18]} />
                <meshStandardMaterial color="#facc15" emissive="#eab308" emissiveIntensity={0.45} metalness={0.6} roughness={0.2} />
              </mesh>
            </group>
          )}
          {actionType === 'menu' && (
            <group ref={spinnerRef} position={[0, 7.5, 0]}>
              <mesh>
                <icosahedronGeometry args={[0.95, 0]} />
                <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.4} metalness={0.3} roughness={0.25} />
              </mesh>
            </group>
          )}
          {actionType === 'avatar' && (
            <mesh position={[0, 7.4, 0]}>
              <boxGeometry args={[1.3, 1.3, 1.3]} />
              <meshStandardMaterial color="#c084fc" emissive="#7c3aed" emissiveIntensity={0.35} />
            </mesh>
          )}
        </group>
      )}

      {/* Goldene Tür & Eingangs-Portal-Pad (auch direkt anklickbar!) */}
      <mesh
        position={[0, 1.3, 2.32]}
        onClick={(e) => {
          e.stopPropagation();
          onClickPortal(building);
        }}
      >
        <boxGeometry args={[1.8, 2.6, 0.35]} />
        <meshStandardMaterial
          color={unlocked ? '#fef08a' : '#334155'}
          emissive={unlocked ? '#f59e0b' : '#000000'}
          emissiveIntensity={0.6}
        />
      </mesh>
      <mesh
        ref={padRef}
        position={[0, 0.08, 4.9]}
        onClick={(e) => {
          e.stopPropagation();
          onClickPortal(building);
        }}
      >
        <cylinderGeometry args={[1.75, 1.9, 0.16, 20]} />
        <meshStandardMaterial
          color={unlocked ? '#facc15' : '#94a3b8'}
          emissive={unlocked ? '#f59e0b' : '#000000'}
          emissiveIntensity={0.55}
        />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.24, 4.9]}>
        <torusGeometry args={[1.85, 0.12, 8, 24]} />
        <meshBasicMaterial color={unlocked ? '#fef08a' : '#64748b'} />
      </mesh>

      <SignSprite
        line1={signL1}
        line2={signL2}
        bgColor={
          !unlocked
            ? 'rgba(51,65,85,0.85)'
            : hasUpdates
              ? 'rgba(124,45,18,0.92)'
              : 'rgba(15,23,42,0.88)'
        }
        borderColor={!unlocked ? '#94a3b8' : hasUpdates ? '#f97316' : '#fbbf24'}
        position={[0, 9.5, 0]}
        scale={[9.2, 2.7, 1]}
      />
    </group>
  );
}
