import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { getSkyGradientTexture } from './textures';

interface CloudDef {
  id: number;
  x: number;
  y: number;
  z: number;
  speed: number;
  scale: number;
}

export function SkyAndClouds() {
  const skyTex = useMemo(() => getSkyGradientTexture(), []);
  const cloudRefs = useRef<(THREE.Group | null)[]>([]);

  const clouds = useMemo<CloudDef[]>(() => {
    const arr: CloudDef[] = [];
    for (let i = 0; i < 20; i++) {
      // Deterministisch verteilt, kein Flackern beim Re-Render
      const rx = Math.sin(i * 12.9898) * 110;
      const rz = Math.cos(i * 78.233) * 100;
      arr.push({
        id: i,
        x: rx,
        y: 30 + (i % 5) * 3.2,
        z: rz,
        speed: 1.2 + (i % 3) * 0.55,
        scale: 0.85 + (i % 4) * 0.16
      });
    }
    return arr;
  }, []);

  useFrame((_, dt) => {
    const clampedDt = Math.min(dt, 0.08);
    clouds.forEach((c, idx) => {
      const grp = cloudRefs.current[idx];
      if (!grp) return;
      grp.position.x += c.speed * clampedDt;
      if (grp.position.x > 125) grp.position.x = -125;
    });
  });

  return (
    <group>
      {/* Atmosphere Fog & Sky Dome */}
      <color attach="background" args={['#38bdf8']} />
      <fogExp2 attach="fog" args={['#bae6fd', 0.0034]} />

      <mesh>
        <sphereGeometry args={[290, 24, 16]} />
        <meshBasicMaterial map={skyTex} side={THREE.BackSide} fog={false} />
      </mesh>

      {/* Glowing Sun Orb */}
      <mesh position={[105, 98, -95]}>
        <sphereGeometry args={[12, 20, 20]} />
        <meshBasicMaterial color="#fef08a" fog={false} />
      </mesh>

      {/* Three-Point Outdoor Lighting */}
      <hemisphereLight args={['#f0f9ff', '#0c4a6e', 0.98]} />
      <directionalLight
        position={[52, 78, 42]}
        intensity={1.32}
        color="#fffbeb"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={5}
        shadow-camera-far={230}
        shadow-camera-left={-105}
        shadow-camera-right={105}
        shadow-camera-top={105}
        shadow-camera-bottom={-105}
        shadow-bias={-0.0004}
      />

      {/* Fluffy Low-Poly Clouds */}
      {clouds.map((c, idx) => (
        <group
          key={c.id}
          ref={(el) => {
            cloudRefs.current[idx] = el;
          }}
          position={[c.x, c.y, c.z]}
          scale={c.scale}
        >
          <mesh>
            <boxGeometry args={[10.5, 2.5, 6]} />
            <meshStandardMaterial color="#ffffff" roughness={0.92} />
          </mesh>
          <mesh position={[2.2, 1.4, 0.5]}>
            <boxGeometry args={[6.5, 3.0, 4.5]} />
            <meshStandardMaterial color="#ffffff" roughness={0.92} />
          </mesh>
          <mesh position={[-3.2, 0.8, -0.4]}>
            <boxGeometry args={[5.5, 2.0, 4.2]} />
            <meshStandardMaterial color="#ffffff" roughness={0.92} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
