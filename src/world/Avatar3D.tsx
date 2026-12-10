import { forwardRef, useImperativeHandle, useMemo, useRef } from 'react';
import * as THREE from 'three';
import type { StudentAvatar } from '../types/state';
import { getFaceTexture } from './textures';
import { SignSprite } from './WorldProps';

export interface AvatarRigRefs {
  root: THREE.Group | null;
  leftLeg: THREE.Group | null;
  rightLeg: THREE.Group | null;
  leftArm: THREE.Group | null;
  rightArm: THREE.Group | null;
}

export const Avatar3D = forwardRef<AvatarRigRefs, { avatar: StudentAvatar }>(
  function Avatar3D({ avatar }, ref) {
    const faceTex = useMemo(() => getFaceTexture(avatar.skin || '#f5cba7'), [avatar.skin]);
    const rootRef = useRef<THREE.Group | null>(null);
    const leftLegRef = useRef<THREE.Group | null>(null);
    const rightLegRef = useRef<THREE.Group | null>(null);
    const leftArmRef = useRef<THREE.Group | null>(null);
    const rightArmRef = useRef<THREE.Group | null>(null);

    useImperativeHandle(
      ref,
      () => ({
        get root() {
          return rootRef.current;
        },
        get leftLeg() {
          return leftLegRef.current;
        },
        get rightLeg() {
          return rightLegRef.current;
        },
        get leftArm() {
          return leftArmRef.current;
        },
        get rightArm() {
          return rightArmRef.current;
        }
      }),
      []
    );

    const headMaterials = useMemo(() => {
      const skin = new THREE.MeshStandardMaterial({
        color: avatar.skin || '#f5cba7',
        roughness: 0.6
      });
      const face = new THREE.MeshStandardMaterial({
        map: faceTex,
        roughness: 0.55
      });
      return [skin, skin, skin, skin, face, skin];
    }, [avatar.skin, faceTex]);

    const shirtColor = avatar.shirt || '#4f46e5';
    const pantsColor = avatar.pants || '#1e293b';

    return (
      <group ref={rootRef}>
        {/* Linkes Bein */}
        <group ref={leftLegRef} position={[-0.36, 1.35, 0]}>
          <mesh position={[0, -0.675, 0]} castShadow>
            <boxGeometry args={[0.62, 1.35, 0.62]} />
            <meshStandardMaterial color={pantsColor} roughness={0.65} />
          </mesh>
        </group>

        {/* Rechtes Bein */}
        <group ref={rightLegRef} position={[0.36, 1.35, 0]}>
          <mesh position={[0, -0.675, 0]} castShadow>
            <boxGeometry args={[0.62, 1.35, 0.62]} />
            <meshStandardMaterial color={pantsColor} roughness={0.65} />
          </mesh>
        </group>

        {/* Oberkörper */}
        <mesh position={[0, 2.12, 0]} castShadow>
          <boxGeometry args={[1.45, 1.55, 0.78]} />
          <meshStandardMaterial color={shirtColor} roughness={0.55} />
        </mesh>

        {/* Linker Arm */}
        <group ref={leftArmRef} position={[-1.02, 2.8, 0]}>
          <mesh position={[0, -0.62, 0]} castShadow>
            <boxGeometry args={[0.52, 1.35, 0.54]} />
            <meshStandardMaterial color={shirtColor} roughness={0.55} />
          </mesh>
        </group>

        {/* Rechter Arm */}
        <group ref={rightArmRef} position={[1.02, 2.8, 0]}>
          <mesh position={[0, -0.62, 0]} castShadow>
            <boxGeometry args={[0.52, 1.35, 0.54]} />
            <meshStandardMaterial color={shirtColor} roughness={0.55} />
          </mesh>
        </group>

        {/* Kopf */}
        <mesh position={[0, 3.5, 0]} castShadow material={headMaterials}>
          <boxGeometry args={[1.15, 1.12, 1.12]} />
        </mesh>

        {/* 3D-Hüte */}
        {avatar.hat === 'cap' && (
          <group>
            <mesh position={[0, 4.18, 0]} castShadow>
              <boxGeometry args={[1.22, 0.42, 1.22]} />
              <meshStandardMaterial color="#ef4444" roughness={0.5} />
            </mesh>
            <mesh position={[0, 4.0, 0.72]}>
              <boxGeometry args={[1.18, 0.14, 0.65]} />
              <meshStandardMaterial color="#ef4444" roughness={0.5} />
            </mesh>
          </group>
        )}

        {avatar.hat === 'crown' && (
          <mesh position={[0, 4.25, 0]} castShadow>
            <cylinderGeometry args={[0.66, 0.62, 0.45, 6]} />
            <meshStandardMaterial color="#facc15" metalness={0.48} roughness={0.25} />
          </mesh>
        )}

        {avatar.hat === 'headphones' && (
          <group>
            <mesh position={[0, 3.65, 0]}>
              <torusGeometry args={[0.68, 0.1, 8, 16, Math.PI]} />
              <meshStandardMaterial color="#0ea5e9" roughness={0.3} />
            </mesh>
            <mesh position={[-0.68, 3.52, 0]}>
              <boxGeometry args={[0.24, 0.52, 0.52]} />
              <meshStandardMaterial color="#0ea5e9" roughness={0.3} />
            </mesh>
            <mesh position={[0.68, 3.52, 0]}>
              <boxGeometry args={[0.24, 0.52, 0.52]} />
              <meshStandardMaterial color="#0ea5e9" roughness={0.3} />
            </mesh>
          </group>
        )}

        {avatar.hat === 'visor' && (
          <mesh position={[0, 3.62, 0.55]}>
            <boxGeometry args={[1.18, 0.34, 0.25]} />
            <meshStandardMaterial
              color="#38bdf8"
              emissive="#0284c7"
              emissiveIntensity={0.5}
              roughness={0.2}
            />
          </mesh>
        )}

        {avatar.hat === 'grad' && (
          <group>
            <mesh position={[0, 4.18, 0]}>
              <boxGeometry args={[1.45, 0.12, 1.45]} />
              <meshStandardMaterial color="#1e293b" roughness={0.5} />
            </mesh>
            <mesh position={[0, 4.02, 0]}>
              <cylinderGeometry args={[0.52, 0.55, 0.28, 8]} />
              <meshStandardMaterial color="#1e293b" roughness={0.5} />
            </mesh>
            <mesh position={[0.66, 3.92, 0.52]}>
              <boxGeometry args={[0.1, 0.42, 0.1]} />
              <meshStandardMaterial color="#facc15" />
            </mesh>
          </group>
        )}

        {avatar.hat === 'rocket' && (
          <mesh position={[0, 3.52, 0]}>
            <sphereGeometry args={[0.88, 16, 16]} />
            <meshStandardMaterial color="#bae6fd" transparent opacity={0.42} roughness={0.1} />
          </mesh>
        )}

        <SignSprite
          line1={avatar.name || 'Spieler'}
          line2="★ 5. Klasse"
          bgColor="rgba(15,23,42,0.84)"
          borderColor="#38bdf8"
          position={[0, 5.3, 0]}
          scale={[4.2, 1.2, 1]}
        />
      </group>
    );
  }
);
