import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { CourtyardStyle } from '../../types/house';
import { useMaterials } from './MaterialsContext';
import { BoxMesh, CylMesh } from './FurnitureHelpers';

interface CourtyardProps {
  style: CourtyardStyle;
  hour: number;
  sunPosition: [number, number, number];
}

const KOI_CONFIG = [
  { color: '#f97316', cx: 2.0, cz: 1.8, rx: 0.58, rz: 0.7, speed: 0.58, phase: 0 },
  { color: '#ef4444', cx: 2.0, cz: 1.8, rx: 0.82, rz: 0.5, speed: 0.74, phase: 1.6 },
  { color: '#fef08a', cx: 2.0, cz: 1.8, rx: 0.5, rz: 0.78, speed: 0.66, phase: 3.1 },
  { color: '#fb923c', cx: 2.0, cz: 1.8, rx: 0.72, rz: 0.62, speed: 0.84, phase: 4.7 },
];

const CourtyardBase: React.FC<CourtyardProps> = ({ style, hour, sunPosition }) => {
  const mat = useMaterials();
  const fishRefs = useRef<(THREE.Mesh | null)[]>([]);

  // Courtyard clear interior: X = +0.20..+3.80 (width 3.6m), Z = +0.20..+3.40 (depth 3.2m)
  useFrame(({ clock }) => {
    if (style !== 'pond') return;
    const t = clock.elapsedTime;
    KOI_CONFIG.forEach((cfg, i) => {
      const mesh = fishRefs.current[i];
      if (!mesh) return;
      const ang = t * cfg.speed + cfg.phase;
      const nx = cfg.cx + Math.cos(ang) * cfg.rx;
      const nz = cfg.cz + Math.sin(ang) * cfg.rz;
      const dx = -Math.sin(ang) * cfg.rx;
      const dz = Math.cos(ang) * cfg.rz;
      mesh.position.set(nx, 0.23, nz);
      mesh.rotation.z = -Math.atan2(dz, dx) + Math.PI / 2;
    });
  });

  const isSunny = hour >= 7.5 && hour <= 16.5;
  const sunShaftOpacity = useMemo(() => {
    if (!isSunny) return 0;
    const dist = Math.abs(hour - 12);
    return THREE.MathUtils.clamp(0.11 - dist * 0.012, 0.04, 0.11);
  }, [hour, isSunny]);

  const shaftRotZ = THREE.MathUtils.clamp(-sunPosition[0] * 0.014, -0.28, 0.28);
  const shaftRotX = THREE.MathUtils.clamp(sunPosition[2] * 0.012, -0.18, 0.18);

  return (
    <group name="inner-courtyard">
      {style === 'tropical' && (
        <>
          {/* Non-overlapping grass (X: +0.20..+3.24) & white gravel (X: +3.24..+3.80) */}
          <BoxMesh
            size={[3.04, 0.16, 3.2]}
            position={[1.72, 0.08, 1.8]}
            material={mat.grass}
            castShadow={false}
            receiveShadow
          />
          <BoxMesh
            size={[0.56, 0.16, 3.2]}
            position={[3.52, 0.08, 1.8]}
            material={mat.gravel}
            castShadow={false}
            receiveShadow
          />
          {[0, 1, 2, 3].map((i) => (
            <BoxMesh
              key={i}
              size={[0.74, 0.04, 0.46]}
              position={[0.74 + i * 0.34, 0.185, 0.68 + i * 0.7]}
              material={mat.stone}
              castShadow={false}
              receiveShadow
            />
          ))}
          {/* Teak Garden Bench inside right gravel border */}
          <BoxMesh size={[0.48, 0.08, 1.6]} position={[3.3, 0.52, 1.85]} material={mat.conwood} />
          <BoxMesh size={[0.42, 0.36, 0.08]} position={[3.3, 0.32, 1.24]} material={mat.charcoal} />
          <BoxMesh size={[0.42, 0.36, 0.08]} position={[3.3, 0.32, 2.46]} material={mat.charcoal} />
          {/* Centered Tropical Tree — foliage strictly inside X:+0.55..+3.55, Z:+0.55..+3.05 (ZERO glass clipping!) */}
          <CylMesh args={[0.08, 0.15, 4.5, 8]} position={[2.05, 2.3, 1.8]} material={mat.trunk} />
          {[
            { pos: [2.05, 4.95, 1.8] as [number, number, number], r: 0.95 },
            { pos: [1.45, 4.55, 2.1] as [number, number, number], r: 0.72 },
            { pos: [2.62, 4.68, 1.5] as [number, number, number], r: 0.72 },
            { pos: [2.02, 5.5, 1.82] as [number, number, number], r: 0.68 },
          ].map((leaf, i) => (
            <mesh
              key={i}
              position={leaf.pos}
              scale={[1.1, 0.65, 1.1]}
              castShadow
              material={i % 2 ? mat.foliageLight : mat.foliage}
            >
              <dodecahedronGeometry args={[leaf.r, 1]} />
            </mesh>
          ))}
          {/* Lower tropical shrubs */}
          {[
            [0.64, 0.34, 2.86],
            [2.68, 0.32, 0.72],
            [1.62, 0.32, 2.82],
            [0.75, 0.3, 0.76],
          ].map(([fx, fy, fz], i) => (
            <mesh
              key={i}
              position={[fx, fy, fz]}
              material={i % 2 ? mat.foliageLight : mat.foliage}
            >
              <dodecahedronGeometry args={[0.3, 0]} />
            </mesh>
          ))}
        </>
      )}

      {style === 'pond' && (
        <>
          {/* Layer 1: Deck base (Y: 0..0.16) */}
          <BoxMesh
            size={[3.6, 0.16, 3.2]}
            position={[2.0, 0.08, 1.8]}
            material={mat.conwood}
            castShadow={false}
            receiveShadow
          />
          {/* Layer 2: 4-rail Charcoal Pond Coping Frame (Y: 0.162..0.225, zero overlap with water!) */}
          <BoxMesh size={[2.55, 0.063, 0.1]} position={[2.05, 0.1935, 0.625]} material={mat.charcoal} castShadow={false} />
          <BoxMesh size={[2.55, 0.063, 0.1]} position={[2.05, 0.1935, 2.975]} material={mat.charcoal} castShadow={false} />
          <BoxMesh size={[0.1, 0.063, 2.25]} position={[0.825, 0.1935, 1.8]} material={mat.charcoal} castShadow={false} />
          <BoxMesh size={[0.1, 0.063, 2.25]} position={[3.275, 0.1935, 1.8]} material={mat.charcoal} castShadow={false} />
          {/* Layer 3: Water surface cleanly inside coping (Y: 0.165..0.205) */}
          <BoxMesh
            size={[2.35, 0.04, 2.25]}
            position={[2.05, 0.185, 1.8]}
            material={mat.water}
            castShadow={false}
            receiveShadow
          />
          {/* Layer 4: Stepping stones cleanly above water (Y: 0.21..0.24) */}
          {[0, 1, 2].map((i) => (
            <BoxMesh
              key={i}
              size={[0.66, 0.03, 0.44]}
              position={[1.32, 0.225, 1.0 + i * 0.8]}
              material={mat.stone}
              castShadow={false}
              receiveShadow
            />
          ))}
          {KOI_CONFIG.map((cfg, i) => (
            <mesh
              key={cfg.color}
              ref={(el) => {
                fishRefs.current[i] = el;
              }}
              rotation={[Math.PI / 2, 0, 0]}
              position={[cfg.cx, 0.23, cfg.cz]}
            >
              <coneGeometry args={[0.055, 0.25, 6]} />
              <meshStandardMaterial color={cfg.color} roughness={0.3} />
            </mesh>
          ))}
          <CylMesh args={[0.065, 0.11, 3.7, 8]} position={[3.15, 1.85, 0.95]} material={mat.trunk} />
          <mesh position={[3.05, 3.98, 0.95]} castShadow material={mat.foliageLight}>
            <dodecahedronGeometry args={[0.62, 1]} />
          </mesh>
        </>
      )}

      {style === 'zen' && (
        <>
          <BoxMesh
            size={[3.6, 0.16, 3.2]}
            position={[2.0, 0.08, 1.8]}
            material={mat.gravel}
            castShadow={false}
            receiveShadow
          />
          <mesh position={[2.0, 0.34, 1.65]} scale={[1.35, 0.65, 1.1]} castShadow material={mat.stone}>
            <dodecahedronGeometry args={[0.48, 0]} />
          </mesh>
          <mesh position={[2.72, 0.26, 2.35]} castShadow material={mat.stone}>
            <dodecahedronGeometry args={[0.3, 0]} />
          </mesh>
          <mesh position={[1.25, 0.24, 2.2]} castShadow material={mat.stone}>
            <dodecahedronGeometry args={[0.24, 0]} />
          </mesh>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <CylMesh
              key={i}
              args={[0.036, 0.042, 4.7 + (i % 2) * 0.6, 6]}
              position={[3.38, 2.35, 0.65 + i * 0.46]}
              material={mat.bamboo}
            />
          ))}
        </>
      )}

      {isSunny && sunShaftOpacity > 0 && (
        <group position={[2.0, 3.9, 1.8]} rotation={[shaftRotX, 0, shaftRotZ]}>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[2.2, 7.2, 1.75]} />
            <meshBasicMaterial
              color="#fff7d6"
              transparent
              opacity={sunShaftOpacity * 0.55}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
              side={THREE.DoubleSide}
            />
          </mesh>
          <mesh position={[0.2, -0.2, 0.55]} rotation={[0.14, 0, 0]}>
            <planeGeometry args={[2.4, 7.0]} />
            <meshBasicMaterial
              color="#fef08a"
              transparent
              opacity={sunShaftOpacity}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>
      )}
    </group>
  );
};

export const Courtyard = React.memo(CourtyardBase);
