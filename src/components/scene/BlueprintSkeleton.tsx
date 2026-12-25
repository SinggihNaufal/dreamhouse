import React, { useEffect, useMemo } from 'react';
import * as THREE from 'three';

interface BlueprintSkeletonProps {
  opacity: number;
  solidReveal?: number;
}

interface BoxSpec {
  size: [number, number, number];
  pos: [number, number, number];
  rot?: [number, number, number];
  group: 'primary' | 'secondary' | 'accent';
  fill?: boolean;
}

/**
 * Pure architectural CAD quad-edge skeleton built with THREE.EdgesGeometry.
 * Zero diagonal triangle slashes — crisp blueprint elevation & structure lines.
 * Includes a glowing horizontal cyan scan ring synchronized with vertical solid reveal.
 */
const BLUEPRINT_BOXES: BoxSpec[] = [
  // === SITE & LOT PERIMETER (8m x 16m) ===
  { size: [8.0, 0.04, 16.0], pos: [0, 0.02, 0], group: 'secondary' },

  // === CARPORT CANOPY & FRONT COLUMNS ===
  { size: [8.0, 0.2, 3.0], pos: [0, 3.55, -6.5], group: 'primary', fill: true },
  { size: [5.5, 0.2, 1.0], pos: [1.25, 3.55, -4.5], group: 'primary', fill: true },
  { size: [2.5, 0.2, 1.0], pos: [-2.75, 3.7, -4.5], group: 'primary', fill: true },
  { size: [0.16, 3.45, 0.16], pos: [-3.88, 1.725, -7.88], group: 'accent', fill: true },
  { size: [0.16, 3.45, 0.16], pos: [3.88, 1.725, -7.88], group: 'accent', fill: true },
  { size: [0.2, 1.86, 4.0], pos: [3.9, 0.97, -6.0], group: 'secondary' },
  // Porch steps
  { size: [1.65, 0.07, 0.38], pos: [-2.75, 0.075, -5.5], group: 'accent' },
  { size: [1.65, 0.14, 0.29], pos: [-2.75, 0.11, -5.155], group: 'accent' },

  // === FLOOR 1 SLABS (WITH COURTYARD CUTOUT X:+0.2..+3.8, Z:+0.2..+3.4) ===
  { size: [2.25, 0.2, 0.95], pos: [-2.725, 0.1, -4.375], group: 'primary', fill: true },
  { size: [7.65, 0.2, 4.1], pos: [-0.025, 0.1, -1.85], group: 'primary', fill: true },
  { size: [4.05, 0.2, 3.2], pos: [-1.825, 0.1, 1.8], group: 'primary', fill: true },
  { size: [7.65, 0.2, 4.4], pos: [-0.025, 0.1, 5.6], group: 'primary', fill: true },

  // === STRUCTURAL COLUMNS (GRID CORNERS & VOID CORNERS) ===
  { size: [0.22, 7.2, 0.22], pos: [-3.89, 3.6, -3.89], group: 'accent', fill: true },
  { size: [0.22, 7.2, 0.22], pos: [3.89, 3.6, -3.89], group: 'accent', fill: true },
  { size: [0.22, 7.2, 0.22], pos: [-3.89, 3.6, 7.89], group: 'accent', fill: true },
  { size: [0.22, 7.2, 0.22], pos: [3.89, 3.6, 7.89], group: 'accent', fill: true },
  { size: [0.2, 3.6, 0.2], pos: [-3.9, 1.8, -4.9], group: 'accent', fill: true },
  { size: [0.2, 3.6, 0.2], pos: [-1.6, 1.8, -4.9], group: 'accent', fill: true },
  { size: [0.16, 7.2, 0.16], pos: [0.2, 3.6, 0.2], group: 'accent', fill: true },
  { size: [0.16, 7.2, 0.16], pos: [0.2, 3.6, 3.4], group: 'accent', fill: true },
  { size: [0.16, 7.2, 0.16], pos: [3.8, 3.6, 0.2], group: 'accent', fill: true },
  { size: [0.16, 7.2, 0.16], pos: [3.8, 3.6, 3.4], group: 'accent', fill: true },

  // === PROJECTED FOYER & MAIN DOOR FRAME ===
  { size: [2.5, 3.6, 0.2], pos: [-2.75, 1.8, -4.9], group: 'primary', fill: true },
  { size: [1.05, 2.35, 0.24], pos: [-2.775, 1.375, -4.9], group: 'accent' },
  { size: [0.4, 1.84, 0.24], pos: [-1.95, 1.625, -4.9], group: 'secondary' },
  { size: [0.2, 3.6, 0.8], pos: [-1.6, 1.8, -4.4], group: 'primary' },

  // === FLOOR 1 EXTERIOR WALLS & WINDOWS ===
  { size: [5.6, 3.6, 0.2], pos: [1.2, 1.8, -3.9], group: 'primary', fill: true },
  { size: [2.3, 1.2, 0.24], pos: [1.95, 2.02, -3.9], group: 'accent' },
  { size: [0.2, 3.6, 11.6], pos: [3.9, 1.8, 2.0], group: 'primary', fill: true },
  { size: [0.2, 3.6, 12.6], pos: [-3.9, 1.8, 1.5], group: 'primary', fill: true },
  { size: [8.0, 3.6, 0.2], pos: [0, 1.8, 7.9], group: 'primary', fill: true },
  { size: [1.0, 0.5, 0.24], pos: [-2.05, 2.8, 7.9], group: 'secondary' },

  // === FLOOR 1 INTERIOR PARTITIONS ===
  { size: [0.14, 3.4, 4.0], pos: [-0.2, 1.9, -1.8], group: 'secondary' },
  { size: [0.14, 3.4, 2.05], pos: [-0.6, 1.9, 6.775], group: 'secondary' },
  { size: [3.25, 3.4, 0.14], pos: [-2.225, 1.9, 5.75], group: 'secondary' },
  // Courtyard L1 glass perimeter
  { size: [3.6, 3.4, 0.08], pos: [2.0, 1.9, 0.2], group: 'secondary' },
  { size: [3.6, 3.4, 0.08], pos: [2.0, 1.9, 3.4], group: 'secondary' },
  { size: [0.08, 3.4, 3.2], pos: [0.2, 1.9, 1.8], group: 'secondary' },

  // === FLOOR 1 STAIRCASE (17 TREADS + BALUSTRADE) ===
  ...Array.from({ length: 17 }, (_, i) => ({
    size: [1.12, 0.08, 0.24] as [number, number, number],
    pos: [-3.24, 0.4 + i * 0.2, 0.75 + i * 0.23] as [number, number, number],
    group: 'accent' as const,
  })),
  {
    size: [0.06, 0.06, 4.88],
    pos: [-2.7, 2.9, 2.59],
    rot: [-Math.atan2(3.2, 3.68), 0, 0],
    group: 'accent',
  },

  // === FLOOR 2 SLABS (WITH COURTYARD & STAIRWELL CUTOUTS) ===
  { size: [7.65, 0.2, 4.0], pos: [-0.025, 3.7, -1.8], group: 'primary', fill: true },
  { size: [2.85, 0.2, 4.35], pos: [-1.225, 3.7, 2.375], group: 'primary', fill: true },
  { size: [4.05, 0.2, 1.2], pos: [-1.825, 3.7, 5.15], group: 'primary', fill: true },
  { size: [3.6, 0.2, 4.4], pos: [2.0, 3.7, 5.6], group: 'primary', fill: true },
  { size: [4.05, 0.2, 2.05], pos: [-1.825, 3.7, 6.775], group: 'primary', fill: true },

  // === FLOOR 2 EXTERIOR WALLS & WINDOWS ===
  { size: [8.0, 3.6, 0.2], pos: [0, 5.4, -3.9], group: 'primary', fill: true },
  { size: [3.32, 2.15, 0.24], pos: [-1.9, 5.725, -3.9], group: 'accent' },
  { size: [0.56, 2.0, 0.24], pos: [1.2, 5.65, -3.9], group: 'accent' },
  { size: [0.2, 3.6, 11.6], pos: [3.9, 5.4, 2.0], group: 'primary', fill: true },
  { size: [0.2, 3.6, 11.6], pos: [-3.9, 5.4, 2.0], group: 'primary', fill: true },
  { size: [8.0, 3.6, 0.2], pos: [0, 5.4, 7.9], group: 'primary', fill: true },
  { size: [0.84, 0.5, 0.24], pos: [-2.8, 6.4, 7.9], group: 'secondary' },

  // === FLOOR 2 INTERIOR PARTITIONS ===
  { size: [0.14, 3.4, 4.0], pos: [0.2, 5.5, -1.8], group: 'secondary' },
  { size: [0.14, 3.4, 3.6], pos: [0.2, 5.5, 5.2], group: 'secondary' },
  { size: [4.0, 3.4, 0.14], pos: [-1.8, 5.5, 5.75], group: 'secondary' },
  { size: [0.14, 3.4, 2.05], pos: [-1.6, 5.5, 6.775], group: 'secondary' },
  { size: [3.6, 3.4, 0.14], pos: [2.0, 5.5, 7.0], group: 'secondary' },
  // Courtyard L2 lightwell glass frame
  { size: [3.6, 3.4, 0.08], pos: [2.0, 5.5, 0.2], group: 'secondary' },
  { size: [3.6, 3.4, 0.08], pos: [2.0, 5.5, 3.4], group: 'secondary' },
  { size: [0.08, 3.4, 3.2], pos: [0.2, 5.5, 1.8], group: 'secondary' },

  // === ROOF RING BEAMS & SKYLIGHT TRUSS ===
  { size: [8.2, 0.24, 4.4], pos: [0, 7.32, -2.0], group: 'primary', fill: true },
  { size: [4.3, 0.24, 5.55], pos: [-1.95, 7.32, 2.975], group: 'primary', fill: true },
  { size: [2.5, 0.24, 2.35], pos: [-2.85, 7.32, 6.925], group: 'primary', fill: true },
  { size: [3.9, 0.24, 3.7], pos: [2.15, 7.32, 5.25], group: 'primary', fill: true },
  // Raised courtyard skylight frame
  { size: [3.9, 0.12, 3.4], pos: [2.05, 7.62, 1.8], group: 'accent' },
  { size: [0.08, 0.42, 0.08], pos: [0.32, 7.42, 0.32], group: 'accent' },
  { size: [0.08, 0.42, 0.08], pos: [0.32, 7.42, 3.28], group: 'accent' },
  { size: [0.08, 0.42, 0.08], pos: [3.78, 7.42, 0.32], group: 'accent' },
  { size: [0.08, 0.42, 0.08], pos: [3.78, 7.42, 3.28], group: 'accent' },
  { size: [0.06, 0.08, 3.42], pos: [1.15, 7.62, 1.8], group: 'secondary' },
  { size: [0.06, 0.08, 3.42], pos: [2.05, 7.62, 1.8], group: 'secondary' },
  { size: [0.06, 0.08, 3.42], pos: [2.95, 7.62, 1.8], group: 'secondary' },
  // Laundry skylight frame
  { size: [1.8, 0.08, 2.15], pos: [-0.7, 7.22, 6.8], group: 'accent' },
];

export const BlueprintSkeleton: React.FC<BlueprintSkeletonProps> = ({
  opacity,
  solidReveal = 0,
}) => {
  const {
    items,
    primaryLineMat,
    secondaryLineMat,
    accentLineMat,
    fillMat,
    gridGeo,
    gridMat,
    scanRingGeo,
    scanBandGeo,
    scanRingMat,
    scanBandMat,
  } = useMemo(() => {
    const built = BLUEPRINT_BOXES.map((spec) => {
      const box = new THREE.BoxGeometry(spec.size[0], spec.size[1], spec.size[2]);
      const edges = new THREE.EdgesGeometry(box);
      return { spec, box, edges };
    });

    const primaryLineMat = new THREE.LineBasicMaterial({
      color: '#38bdf8',
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
    });
    const secondaryLineMat = new THREE.LineBasicMaterial({
      color: '#7dd3fc',
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
    });
    const accentLineMat = new THREE.LineBasicMaterial({
      color: '#fbbf24',
      transparent: true,
      opacity: 0.88,
      depthWrite: false,
    });
    const fillMat = new THREE.MeshBasicMaterial({
      color: '#0284c7',
      transparent: true,
      opacity: 0.055,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    // Architectural ground CAD grid (32m x 36m, 2m cells)
    const gVerts: number[] = [];
    for (let x = -16; x <= 16; x += 2) {
      gVerts.push(x, 0.005, -18, x, 0.005, 18);
    }
    for (let z = -18; z <= 18; z += 2) {
      gVerts.push(-16, 0.005, z, 16, 0.005, z);
    }
    const gridGeo = new THREE.BufferGeometry();
    gridGeo.setAttribute('position', new THREE.Float32BufferAttribute(gVerts, 3));
    const gridMat = new THREE.LineBasicMaterial({
      color: '#0ea5e9',
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
    });

    // Horizontal cyan architectural scan ring synchronized with clipPlane sweep
    const scanBox = new THREE.BoxGeometry(8.55, 0.06, 16.55);
    const scanRingGeo = new THREE.EdgesGeometry(scanBox);
    scanBox.dispose();
    const scanRingMat = new THREE.LineBasicMaterial({
      color: '#7dd3fc',
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
    });

    const scanBandGeo = new THREE.PlaneGeometry(8.55, 16.55);
    scanBandGeo.rotateX(-Math.PI / 2);
    const scanBandMat = new THREE.MeshBasicMaterial({
      color: '#38bdf8',
      transparent: true,
      opacity: 0.14,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    });

    return {
      items: built,
      primaryLineMat,
      secondaryLineMat,
      accentLineMat,
      fillMat,
      gridGeo,
      gridMat,
      scanRingGeo,
      scanBandGeo,
      scanRingMat,
      scanBandMat,
    };
  }, []);

  useEffect(() => {
    primaryLineMat.opacity = 0.95 * opacity;
    secondaryLineMat.opacity = 0.52 * opacity;
    accentLineMat.opacity = 0.88 * opacity;
    fillMat.opacity = 0.055 * opacity;
    gridMat.opacity = 0.28 * opacity;
  }, [opacity, primaryLineMat, secondaryLineMat, accentLineMat, fillMat, gridMat]);

  useEffect(() => {
    return () => {
      items.forEach(({ box, edges }) => {
        box.dispose();
        edges.dispose();
      });
      primaryLineMat.dispose();
      secondaryLineMat.dispose();
      accentLineMat.dispose();
      fillMat.dispose();
      gridGeo.dispose();
      gridMat.dispose();
      scanRingGeo.dispose();
      scanBandGeo.dispose();
      scanRingMat.dispose();
      scanBandMat.dispose();
    };
  }, [
    items,
    primaryLineMat,
    secondaryLineMat,
    accentLineMat,
    fillMat,
    gridGeo,
    gridMat,
    scanRingGeo,
    scanBandGeo,
    scanRingMat,
    scanBandMat,
  ]);

  const showScanRing = solidReveal > 0.008 && solidReveal < 0.992;
  const scanY = THREE.MathUtils.lerp(-0.35, 9.2, solidReveal);

  if (opacity <= 0.005 && !showScanRing) return null;

  return (
    <group name="blueprint-skeleton">
      {opacity > 0.005 && (
        <>
          <lineSegments geometry={gridGeo} material={gridMat} />
          {items.map(({ spec, box, edges }, idx) => {
            const lineMat =
              spec.group === 'accent'
                ? accentLineMat
                : spec.group === 'secondary'
                ? secondaryLineMat
                : primaryLineMat;
            return (
              <group key={idx} position={spec.pos} rotation={spec.rot}>
                {spec.fill && <mesh geometry={box} material={fillMat} renderOrder={1} />}
                <lineSegments geometry={edges} material={lineMat} renderOrder={2} />
              </group>
            );
          })}
        </>
      )}

      {showScanRing && (
        <group position={[0, scanY, 0]}>
          <mesh geometry={scanBandGeo} material={scanBandMat} renderOrder={3} />
          <lineSegments geometry={scanRingGeo} material={scanRingMat} renderOrder={4} />
        </group>
      )}
    </group>
  );
};
