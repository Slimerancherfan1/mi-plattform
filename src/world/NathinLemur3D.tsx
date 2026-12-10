import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';
import { NATHIN_POS } from './worldData';
import { SignSprite } from './WorldProps';

export function NathinLemur3D({ onClick }: { onClick?: () => void }) {
  const groupRef = useRef<THREE.Group>(null);
  const tailRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.position.y = Math.abs(Math.sin(t * 2.8)) * 0.28;
    }
    if (tailRef.current) {
      tailRef.current.rotation.z = Math.sin(t * 3.4) * 0.14;
    }
  });

  return (
    <group
      position={[NATHIN_POS.x, 0, NATHIN_POS.z]}
      rotation={[0, NATHIN_POS.rotY, 0]}
      onClick={(e) => {
        e.stopPropagation();
        onClick?.();
      }}
    >
      <group ref={groupRef}>
        {/* Körper */}
        <mesh position={[0, 0.8, 0]} castShadow>
          <boxGeometry args={[0.9, 1.1, 0.7]} />
          <meshStandardMaterial color="#94a3b8" roughness={0.68} />
        </mesh>
        {/* Weisser Bauch */}
        <mesh position={[0, 0.78, 0.31]}>
          <boxGeometry args={[0.62, 0.85, 0.12]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.7} />
        </mesh>
        {/* Beine */}
        <mesh position={[-0.24, 0.22, 0]} castShadow>
          <boxGeometry args={[0.3, 0.44, 0.35]} />
          <meshStandardMaterial color="#475569" roughness={0.7} />
        </mesh>
        <mesh position={[0.24, 0.22, 0]} castShadow>
          <boxGeometry args={[0.3, 0.44, 0.35]} />
          <meshStandardMaterial color="#475569" roughness={0.7} />
        </mesh>
        {/* Ärmchen */}
        <mesh position={[-0.58, 0.9, 0.08]} rotation={[0.2, 0, 0.2]} castShadow>
          <boxGeometry args={[0.26, 0.65, 0.26]} />
          <meshStandardMaterial color="#94a3b8" roughness={0.68} />
        </mesh>
        <mesh position={[0.58, 0.9, 0.08]} rotation={[0.2, 0, -0.2]} castShadow>
          <boxGeometry args={[0.26, 0.65, 0.26]} />
          <meshStandardMaterial color="#94a3b8" roughness={0.68} />
        </mesh>

        {/* Kopf */}
        <mesh position={[0, 1.75, 0]} castShadow>
          <boxGeometry args={[0.88, 0.82, 0.82]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.65} />
        </mesh>
        {/* Lemur-Augenmaske & Augen */}
        <mesh position={[-0.2, 1.82, 0.41]}>
          <boxGeometry args={[0.24, 0.2, 0.06]} />
          <meshStandardMaterial color="#1e293b" />
        </mesh>
        <mesh position={[0.2, 1.82, 0.41]}>
          <boxGeometry args={[0.24, 0.2, 0.06]} />
          <meshStandardMaterial color="#1e293b" />
        </mesh>
        <mesh position={[-0.2, 1.82, 0.45]}>
          <boxGeometry args={[0.1, 0.1, 0.04]} />
          <meshStandardMaterial color="#facc15" emissive="#eab308" emissiveIntensity={0.25} />
        </mesh>
        <mesh position={[0.2, 1.82, 0.45]}>
          <boxGeometry args={[0.1, 0.1, 0.04]} />
          <meshStandardMaterial color="#facc15" emissive="#eab308" emissiveIntensity={0.25} />
        </mesh>
        {/* Schnauze */}
        <mesh position={[0, 1.62, 0.44]}>
          <boxGeometry args={[0.24, 0.16, 0.14]} />
          <meshStandardMaterial color="#1e293b" />
        </mesh>

        {/* Ohren */}
        <mesh position={[-0.4, 2.2, 0]} castShadow>
          <boxGeometry args={[0.25, 0.35, 0.2]} />
          <meshStandardMaterial color="#1e293b" roughness={0.7} />
        </mesh>
        <mesh position={[0.4, 2.2, 0]} castShadow>
          <boxGeometry args={[0.25, 0.35, 0.2]} />
          <meshStandardMaterial color="#1e293b" roughness={0.7} />
        </mesh>

        {/* Geringelter Lemurenschwanz */}
        <group ref={tailRef} position={[0, 0.75, -0.4]}>
          <mesh position={[0, 0.28, -0.18]} rotation={[-0.48, 0, 0]}>
            <boxGeometry args={[0.26, 0.55, 0.26]} />
            <meshStandardMaterial color="#1e293b" />
          </mesh>
          <mesh position={[0, 0.72, -0.38]} rotation={[-0.42, 0, 0]}>
            <boxGeometry args={[0.26, 0.42, 0.26]} />
            <meshStandardMaterial color="#ffffff" />
          </mesh>
          <mesh position={[0, 1.08, -0.54]} rotation={[-0.35, 0, 0]}>
            <boxGeometry args={[0.26, 0.4, 0.26]} />
            <meshStandardMaterial color="#1e293b" />
          </mesh>
          <mesh position={[0, 1.42, -0.68]} rotation={[-0.25, 0, 0]}>
            <boxGeometry args={[0.24, 0.38, 0.24]} />
            <meshStandardMaterial color="#ffffff" />
          </mesh>
        </group>

        <SignSprite
          line1="🦝 Nathin"
          line2="Hüpf über die Inseln!"
          bgColor="rgba(15,23,42,0.84)"
          borderColor="#4ade80"
          position={[0, 3.3, 0]}
          scale={[4.4, 1.25, 1]}
        />
      </group>
    </group>
  );
}
