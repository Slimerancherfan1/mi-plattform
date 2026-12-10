import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

const WATER_VERTEX_SHADER = `
  uniform float uTime;
  varying vec2 vUv;
  varying float vWave;
  varying vec3 vWorldPos;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float w1 = sin(pos.x * 0.085 + uTime * 1.35) * 0.14;
    float w2 = cos(pos.y * 0.095 + uTime * 1.1) * 0.12;
    pos.z += w1 + w2;
    vWave = w1 + w2;
    vec4 worldPosition = modelMatrix * vec4(pos, 1.0);
    vWorldPos = worldPosition.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const WATER_FRAGMENT_SHADER = `
  uniform float uTime;
  varying vec2 vUv;
  varying float vWave;
  varying vec3 vWorldPos;

  void main() {
    float ripple1 = sin(vWorldPos.x * 0.25 + uTime * 1.6) * cos(vWorldPos.z * 0.22 - uTime * 1.2);
    float ripple2 = sin((vWorldPos.x + vWorldPos.z) * 0.18 + uTime * 2.1);
    float foamMask = smoothstep(0.55, 0.92, (ripple1 + ripple2) * 0.5 + vWave * 1.6);

    vec3 deepColor = vec3(0.015, 0.42, 0.67);     // #046bab
    vec3 shallowColor = vec3(0.055, 0.65, 0.91);  // #0ea5e9
    vec3 sparkleColor = vec3(0.88, 0.97, 1.0);

    float distFromHub = length(vWorldPos.xz) / 140.0;
    vec3 base = mix(shallowColor, deepColor, clamp(distFromHub, 0.0, 1.0));
    vec3 col = mix(base, sparkleColor, foamMask * 0.36);

    // Horizon blend into soft sky blue
    float horizon = smoothstep(130.0, 270.0, length(vWorldPos.xz));
    col = mix(col, vec3(0.73, 0.90, 0.99), horizon * 0.85);

    gl_FragColor = vec4(col, 0.96);
  }
`;

export function WaterOcean() {
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 }
    }),
    []
  );

  useFrame(({ clock }) => {
    if (matRef.current) {
      matRef.current.uniforms.uTime.value = clock.getElapsedTime();
    }
  });

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.35, 0]} receiveShadow>
      <planeGeometry args={[620, 620, 72, 72]} />
      <shaderMaterial
        ref={matRef}
        uniforms={uniforms}
        vertexShader={WATER_VERTEX_SHADER}
        fragmentShader={WATER_FRAGMENT_SHADER}
        transparent
      />
    </mesh>
  );
}
