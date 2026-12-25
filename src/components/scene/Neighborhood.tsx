import React, { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import type { ViewMode } from '../../types/house';

interface NeighborhoodProps {
  viewMode: ViewMode;
  lampFactor: number;
}

interface NeighborMats {
  asphalt: THREE.MeshStandardMaterial;
  roadLine: THREE.MeshStandardMaterial;
  concrete: THREE.MeshStandardMaterial;
  earth: THREE.MeshStandardMaterial;
  grassBase: THREE.MeshStandardMaterial;
  paddyYoung: THREE.MeshStandardMaterial;
  paddyMature: THREE.MeshStandardMaterial;
  paddyGold: THREE.MeshStandardMaterial;
  paddyWater: THREE.MeshStandardMaterial;
  roofTerracotta: THREE.MeshStandardMaterial;
  roofDark: THREE.MeshStandardMaterial;
  neighborCream: THREE.MeshStandardMaterial;
  neighborSage: THREE.MeshStandardMaterial;
  neighborStone: THREE.MeshStandardMaterial;
  wood: THREE.MeshStandardMaterial;
  charcoal: THREE.MeshStandardMaterial;
  foliage: THREE.MeshStandardMaterial;
  foliageLight: THREE.MeshStandardMaterial;
  trunk: THREE.MeshStandardMaterial;
  windowGlow: THREE.MeshStandardMaterial;
  lampBulb: THREE.MeshStandardMaterial;
}

interface NeighborHouseProps {
  position: [number, number, number];
  rotationY?: number;
  wallMat: THREE.MeshStandardMaterial;
  roofMat: THREE.MeshStandardMaterial;
  mats: NeighborMats;
  twoStory?: boolean;
}

const NeighborHouse: React.FC<NeighborHouseProps> = ({
  position,
  rotationY = 0,
  wallMat,
  roofMat,
  mats,
  twoStory = false,
}) => {
  const h = twoStory ? 6.0 : 3.4;
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Lot base & yard */}
      <mesh position={[0, -0.1, 0]} receiveShadow material={mats.concrete}>
        <boxGeometry args={[9.4, 0.14, 12.2]} />
      </mesh>
      {/* Low perimeter fence (sides & front wings) */}
      <mesh position={[-4.6, 0.65, 0.4]} castShadow receiveShadow material={mats.neighborStone}>
        <boxGeometry args={[0.18, 1.35, 11.4]} />
      </mesh>
      <mesh position={[4.6, 0.65, 0.4]} castShadow receiveShadow material={mats.neighborStone}>
        <boxGeometry args={[0.18, 1.35, 11.4]} />
      </mesh>
      <mesh position={[0, 0.65, 6.0]} castShadow receiveShadow material={mats.neighborStone}>
        <boxGeometry args={[9.4, 1.35, 0.18]} />
      </mesh>
      <mesh position={[-2.6, 0.6, -5.8]} castShadow material={mats.neighborStone}>
        <boxGeometry args={[4.1, 1.2, 0.18]} />
      </mesh>
      <mesh position={[3.6, 0.6, -5.8]} castShadow material={mats.neighborStone}>
        <boxGeometry args={[2.0, 1.2, 0.18]} />
      </mesh>
      {/* Iron gate slats */}
      <mesh position={[1.0, 0.55, -5.8]} material={mats.charcoal}>
        <boxGeometry args={[3.0, 1.1, 0.08]} />
      </mesh>

      {/* Main building body */}
      <mesh position={[-0.2, h / 2 - 0.03, 0.8]} castShadow receiveShadow material={wallMat}>
        <boxGeometry args={[7.0, h, 8.0]} />
      </mesh>
      {/* Front terrace canopy */}
      <mesh position={[0.4, 2.85, -4.1]} castShadow material={mats.concrete}>
        <boxGeometry args={[5.8, 0.2, 2.0]} />
      </mesh>
      <mesh position={[3.15, 1.4, -4.95]} material={mats.charcoal}>
        <boxGeometry args={[0.14, 2.85, 0.14]} />
      </mesh>
      <mesh position={[-2.35, 1.4, -4.95]} material={mats.charcoal}>
        <boxGeometry args={[0.14, 2.85, 0.14]} />
      </mesh>

      {/* Main door & wood accent panel */}
      <mesh position={[0.5, 1.1, -3.22]} material={mats.wood}>
        <boxGeometry args={[1.05, 2.2, 0.08]} />
      </mesh>
      {/* Ground floor front & rear glowing windows */}
      <mesh position={[-1.8, 1.5, -3.23]} material={mats.windowGlow}>
        <boxGeometry args={[1.8, 1.25, 0.06]} />
      </mesh>
      <mesh position={[2.2, 1.5, -3.23]} material={mats.windowGlow}>
        <boxGeometry args={[1.3, 1.25, 0.06]} />
      </mesh>
      <mesh position={[-1.2, 1.5, 4.83]} material={mats.windowGlow}>
        <boxGeometry args={[1.7, 1.2, 0.06]} />
      </mesh>
      <mesh position={[1.8, 1.5, 4.83]} material={mats.windowGlow}>
        <boxGeometry args={[1.4, 1.2, 0.06]} />
      </mesh>
      {/* Side windows */}
      <mesh position={[-3.73, 1.6, 0.5]} material={mats.windowGlow}>
        <boxGeometry args={[0.06, 1.1, 1.8]} />
      </mesh>
      <mesh position={[3.33, 1.6, 0.5]} material={mats.windowGlow}>
        <boxGeometry args={[0.06, 1.1, 1.8]} />
      </mesh>

      {twoStory && (
        <>
          <mesh position={[-1.4, 4.45, -3.23]} material={mats.windowGlow}>
            <boxGeometry args={[2.0, 1.35, 0.06]} />
          </mesh>
          <mesh position={[1.9, 4.45, -3.23]} material={mats.windowGlow}>
            <boxGeometry args={[1.4, 1.35, 0.06]} />
          </mesh>
          <mesh position={[0.2, 4.45, 4.83]} material={mats.windowGlow}>
            <boxGeometry args={[2.2, 1.3, 0.06]} />
          </mesh>
          <mesh position={[0.2, 3.35, -3.28]} material={mats.wood}>
            <boxGeometry args={[6.8, 0.28, 0.14]} />
          </mesh>
        </>
      )}

      {/* Pitched Indonesian limasan/pyramid roof */}
      <mesh
        position={[-0.2, h + 1.05, 0.8]}
        rotation={[0, Math.PI / 4, 0]}
        castShadow
        receiveShadow
        material={roofMat}
      >
        <coneGeometry args={[6.2, 2.25, 4]} />
      </mesh>
      {/* Front decorative bush */}
      <mesh position={[-3.4, 0.35, -4.3]} material={mats.foliageLight}>
        <dodecahedronGeometry args={[0.55, 0]} />
      </mesh>
    </group>
  );
};

const StreetLamp: React.FC<{
  position: [number, number, number];
  armDirZ: number;
  mats: NeighborMats;
}> = ({ position, armDirZ, mats }) => (
  <group position={position}>
    <mesh position={[0, 2.3, 0]} castShadow material={mats.charcoal}>
      <cylinderGeometry args={[0.055, 0.08, 4.6, 8]} />
    </mesh>
    <mesh position={[0, 4.56, armDirZ * 0.45]} material={mats.charcoal}>
      <boxGeometry args={[0.08, 0.08, 0.95]} />
    </mesh>
    <mesh position={[0, 4.46, armDirZ * 0.85]} material={mats.lampBulb}>
      <boxGeometry args={[0.26, 0.1, 0.36]} />
    </mesh>
  </group>
);

const CoconutPalm: React.FC<{
  position: [number, number, number];
  height?: number;
  leanX?: number;
  mats: NeighborMats;
}> = ({ position, height = 7.2, leanX = 0.25, mats }) => {
  const segs = 5;
  const segH = height / segs;
  const topX = leanX * segs * 0.55;
  return (
    <group position={position}>
      {Array.from({ length: segs }, (_, i) => (
        <mesh
          key={i}
          position={[leanX * i * 0.55, segH * (i + 0.5) - 0.08, 0]}
          rotation={[0, 0, -leanX * 0.35]}
          castShadow
          material={mats.trunk}
        >
          <cylinderGeometry args={[0.14 - i * 0.015, 0.18 - i * 0.015, segH + 0.1, 7]} />
        </mesh>
      ))}
      <group position={[topX, height - 0.08, 0]}>
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const ang = (i / 6) * Math.PI * 2;
          return (
            <group key={i} rotation={[0, ang, 0]}>
              <mesh
                position={[1.25, -0.15, 0]}
                rotation={[0, 0, -0.35]}
                castShadow
                material={i % 2 ? mats.foliageLight : mats.foliage}
              >
                <boxGeometry args={[2.5, 0.08, 0.42]} />
              </mesh>
            </group>
          );
        })}
      </group>
    </group>
  );
};

const RoadsideTree: React.FC<{
  position: [number, number, number];
  scale?: number;
  mats: NeighborMats;
}> = ({ position, scale = 1, mats }) => (
  <group position={position} scale={[scale, scale, scale]}>
    <mesh position={[0, 1.45, 0]} castShadow material={mats.trunk}>
      <cylinderGeometry args={[0.14, 0.22, 2.9, 7]} />
    </mesh>
    <mesh position={[0, 3.45, 0]} castShadow material={mats.foliage}>
      <dodecahedronGeometry args={[1.35, 0]} />
    </mesh>
    <mesh position={[0.65, 3.1, 0.45]} castShadow material={mats.foliageLight}>
      <dodecahedronGeometry args={[0.92, 0]} />
    </mesh>
    <mesh position={[-0.6, 3.2, -0.35]} castShadow material={mats.foliageLight}>
      <dodecahedronGeometry args={[0.88, 0]} />
    </mesh>
  </group>
);

const SaungSawah: React.FC<{
  position: [number, number, number];
  mats: NeighborMats;
}> = ({ position, mats }) => (
  <group position={position}>
    {/* Bamboo stilts */}
    {[
      [-1.3, -1.1],
      [1.3, -1.1],
      [-1.3, 1.1],
      [1.3, 1.1],
    ].map(([sx, sz], i) => (
      <mesh key={i} position={[sx, 1.35, sz]} castShadow material={mats.wood}>
        <cylinderGeometry args={[0.075, 0.085, 2.8, 6]} />
      </mesh>
    ))}
    {/* Raised wooden deck */}
    <mesh position={[0, 0.65, 0]} castShadow receiveShadow material={mats.wood}>
      <boxGeometry args={[3.0, 0.14, 2.6]} />
    </mesh>
    {/* Half railing */}
    <mesh position={[0, 1.12, 1.2]} material={mats.wood}>
      <boxGeometry args={[2.6, 0.08, 0.08]} />
    </mesh>
    {/* Pitched thatch/terracotta roof */}
    <mesh position={[0, 3.15, 0]} rotation={[0, Math.PI / 4, 0]} castShadow material={mats.roofTerracotta}>
      <coneGeometry args={[2.95, 1.45, 4]} />
    </mesh>
  </group>
);

interface PaddyPlot {
  x: number;
  z: number;
  w: number;
  d: number;
  kind: 'young' | 'mature' | 'gold' | 'water';
  withRows?: boolean;
}

const REAR_PADDIES: PaddyPlot[] = (() => {
  const plots: PaddyPlot[] = [];
  const kinds: PaddyPlot['kind'][] = ['young', 'mature', 'gold', 'water', 'mature', 'young', 'gold'];
  const rowCount = 4;
  const colCount = 7;
  const cellW = 14.4;
  const cellD = 10.6;
  const startX = -((colCount - 1) * cellW) / 2;
  const startZ = 15.2;

  for (let r = 0; r < rowCount; r++) {
    for (let c = 0; c < colCount; c++) {
      plots.push({
        x: startX + c * cellW,
        z: startZ + r * cellD,
        w: cellW - 0.55,
        d: cellD - 0.55,
        kind: kinds[(r * 3 + c) % kinds.length],
        withRows: r <= 1 && c >= 1 && c <= 5,
      });
    }
  }
  return plots;
})();

const FRONT_PADDIES: PaddyPlot[] = [
  // Central open green rice field right across the road (X: -10..+10)
  { x: -4.8, z: -22.2, w: 9.0, d: 9.8, kind: 'young', withRows: true },
  { x: 4.8, z: -22.2, w: 9.0, d: 9.8, kind: 'mature', withRows: true },
  { x: -4.8, z: -32.6, w: 9.0, d: 9.8, kind: 'gold' },
  { x: 4.8, z: -32.6, w: 9.0, d: 9.8, kind: 'water' },
  { x: 0, z: -43.5, w: 20.0, d: 10.5, kind: 'mature' },
  // Flanking far west & east rice fields
  { x: -34.0, z: -23.0, w: 18.0, d: 12.0, kind: 'mature' },
  { x: 34.0, z: -23.0, w: 18.0, d: 12.0, kind: 'young' },
  { x: -34.5, z: 1.0, w: 15.0, d: 14.0, kind: 'gold' },
  { x: 34.5, z: 1.0, w: 15.0, d: 14.0, kind: 'young' },
];

const NeighborhoodBase: React.FC<NeighborhoodProps> = ({ viewMode, lampFactor }) => {
  const mats = useMemo<NeighborMats>(
    () => ({
      asphalt: new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.94 }),
      roadLine: new THREE.MeshStandardMaterial({ color: '#f1f5f9', roughness: 0.7 }),
      concrete: new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.88 }),
      earth: new THREE.MeshStandardMaterial({ color: '#6b5a45', roughness: 0.96 }),
      grassBase: new THREE.MeshStandardMaterial({ color: '#3f6212', roughness: 0.96 }),
      paddyYoung: new THREE.MeshStandardMaterial({ color: '#65a30d', roughness: 0.92 }),
      paddyMature: new THREE.MeshStandardMaterial({ color: '#4d7c0f', roughness: 0.92 }),
      paddyGold: new THREE.MeshStandardMaterial({ color: '#ca8a04', roughness: 0.9 }),
      paddyWater: new THREE.MeshStandardMaterial({
        color: '#38bdf8',
        transparent: true,
        opacity: 0.62,
        roughness: 0.14,
        metalness: 0.2,
      }),
      roofTerracotta: new THREE.MeshStandardMaterial({ color: '#9a3412', roughness: 0.85 }),
      roofDark: new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.82 }),
      neighborCream: new THREE.MeshStandardMaterial({ color: '#efe9dc', roughness: 0.88 }),
      neighborSage: new THREE.MeshStandardMaterial({ color: '#c7d3c4', roughness: 0.88 }),
      neighborStone: new THREE.MeshStandardMaterial({ color: '#94a3b8', roughness: 0.9 }),
      wood: new THREE.MeshStandardMaterial({ color: '#8f5d34', roughness: 0.75 }),
      charcoal: new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.5, metalness: 0.45 }),
      foliage: new THREE.MeshStandardMaterial({ color: '#365314', roughness: 0.9 }),
      foliageLight: new THREE.MeshStandardMaterial({ color: '#4d7c0f', roughness: 0.88 }),
      trunk: new THREE.MeshStandardMaterial({ color: '#5c4033', roughness: 0.95 }),
      windowGlow: new THREE.MeshStandardMaterial({
        color: '#1e293b',
        emissive: '#fbbf24',
        emissiveIntensity: 0.08,
        roughness: 0.25,
        metalness: 0.35,
      }),
      lampBulb: new THREE.MeshStandardMaterial({
        color: '#fef3c7',
        emissive: '#f59e0b',
        emissiveIntensity: 0.12,
        roughness: 0.2,
      }),
    }),
    []
  );

  useEffect(() => {
    mats.windowGlow.emissiveIntensity = 0.04 + lampFactor * 1.15;
    mats.windowGlow.color.set(lampFactor > 0.25 ? '#fef3c7' : '#334155');
    mats.lampBulb.emissiveIntensity = 0.1 + lampFactor * 1.7;
  }, [lampFactor, mats]);

  useEffect(() => {
    return () => {
      Object.values(mats).forEach((m) => m.dispose());
    };
  }, [mats]);

  const showWestNeighbors = viewMode === 'exterior';

  const getPaddyMat = (kind: PaddyPlot['kind']) => {
    if (kind === 'young') return mats.paddyYoung;
    if (kind === 'mature') return mats.paddyMature;
    if (kind === 'gold') return mats.paddyGold;
    return mats.paddyWater;
  };

  return (
    <group name="neighborhood-environment">
      {/* Expansive base earth / grass terrain (Y top = -0.22, safely below lot & road!) */}
      <mesh position={[0, -0.32, 0]} receiveShadow material={mats.grassBase}>
        <boxGeometry args={[144, 0.2, 144]} />
      </mesh>

      {/* === FRONT RESIDENTIAL ROAD & SIDEWALKS === */}
      {/* South sidewalk / apron along house row */}
      <mesh position={[0, -0.08, -8.68]} receiveShadow material={mats.concrete}>
        <boxGeometry args={[124, 0.08, 1.15]} />
      </mesh>
      {/* Asphalt road surface (Y top = -0.06) */}
      <mesh position={[0, -0.09, -12.15]} receiveShadow material={mats.asphalt}>
        <boxGeometry args={[124, 0.06, 5.8]} />
      </mesh>
      {/* Raised concrete curbs */}
      <mesh position={[0, -0.05, -9.22]} receiveShadow material={mats.neighborStone}>
        <boxGeometry args={[124, 0.12, 0.16]} />
      </mesh>
      <mesh position={[0, -0.05, -15.08]} receiveShadow material={mats.neighborStone}>
        <boxGeometry args={[124, 0.12, 0.16]} />
      </mesh>
      {/* Dashed road lane markings */}
      {Array.from({ length: 18 }, (_, i) => -38 + i * 4.4).map((dx) => (
        <mesh key={dx} position={[dx, -0.052, -12.15]} material={mats.roadLine}>
          <boxGeometry args={[2.1, 0.012, 0.14]} />
        </mesh>
      ))}
      {/* North sidewalk */}
      <mesh position={[0, -0.08, -15.68]} receiveShadow material={mats.concrete}>
        <boxGeometry args={[124, 0.08, 1.1]} />
      </mesh>

      {/* Street Lamps (PJU) */}
      <StreetLamp position={[-10.5, -0.04, -8.92]} armDirZ={-1} mats={mats} />
      <StreetLamp position={[9.5, -0.04, -8.92]} armDirZ={-1} mats={mats} />
      <StreetLamp position={[-25.5, -0.04, -8.92]} armDirZ={-1} mats={mats} />
      <StreetLamp position={[25.5, -0.04, -8.92]} armDirZ={-1} mats={mats} />
      <StreetLamp position={[-16.0, -0.04, -15.42]} armDirZ={1} mats={mats} />
      <StreetLamp position={[16.0, -0.04, -15.42]} armDirZ={1} mats={mats} />

      {/* Roadside Shade Trees (kept clear of X: -10..+10 facade view!) */}
      <RoadsideTree position={[-15.6, -0.04, -8.75]} scale={0.95} mats={mats} />
      <RoadsideTree position={[15.4, -0.04, -8.75]} scale={1.0} mats={mats} />
      <RoadsideTree position={[-28.5, -0.04, -8.75]} scale={1.1} mats={mats} />
      <RoadsideTree position={[28.5, -0.04, -8.75]} scale={1.05} mats={mats} />
      <RoadsideTree position={[-11.8, -0.04, -15.85]} scale={0.9} mats={mats} />
      <RoadsideTree position={[11.8, -0.04, -15.85]} scale={0.95} mats={mats} />

      {/* === NEIGHBORING HOUSES (RUMAH WARGA) === */}
      {/* Immediate East Neighbor (always visible) */}
      <NeighborHouse
        position={[10.2, 0, 1.0]}
        wallMat={mats.neighborCream}
        roofMat={mats.roofTerracotta}
        mats={mats}
        twoStory={false}
      />
      {/* Far East Neighbor */}
      <NeighborHouse
        position={[21.5, 0, 1.5]}
        wallMat={mats.neighborSage}
        roofMat={mats.roofDark}
        mats={mats}
        twoStory
      />
      {/* West Neighbors (ONLY shown in exterior mode so Cutaway/Floor views stay 100% open!) */}
      {showWestNeighbors && (
        <>
          <NeighborHouse
            position={[-10.2, 0, 1.0]}
            wallMat={mats.neighborSage}
            roofMat={mats.roofTerracotta}
            mats={mats}
            twoStory={false}
          />
          <NeighborHouse
            position={[-21.5, 0, 1.5]}
            wallMat={mats.neighborCream}
            roofMat={mats.roofDark}
            mats={mats}
            twoStory
          />
        </>
      )}
      {/* Across-the-street Village Houses (North side, flanking open central rice-field view!) */}
      <NeighborHouse
        position={[-16.8, 0, -23.0]}
        rotationY={Math.PI}
        wallMat={mats.neighborCream}
        roofMat={mats.roofTerracotta}
        mats={mats}
        twoStory={false}
      />
      <NeighborHouse
        position={[16.8, 0, -23.0]}
        rotationY={Math.PI}
        wallMat={mats.neighborSage}
        roofMat={mats.roofTerracotta}
        mats={mats}
        twoStory={false}
      />

      {/* === IRRIGATION CANAL (PARIT SAWAH) & WOODEN FOOTBRIDGE === */}
      <mesh position={[0, -0.15, 8.55]} receiveShadow material={mats.concrete}>
        <boxGeometry args={[118, 0.16, 0.35]} />
      </mesh>
      <mesh position={[0, -0.16, 9.15]} receiveShadow material={mats.paddyWater}>
        <boxGeometry args={[118, 0.08, 0.92]} />
      </mesh>
      <mesh position={[0, -0.15, 9.75]} receiveShadow material={mats.concrete}>
        <boxGeometry args={[118, 0.16, 0.35]} />
      </mesh>
      {/* Wooden footbridge crossing canal to rice fields */}
      <group position={[6.2, -0.02, 9.15]}>
        <mesh material={mats.wood} castShadow receiveShadow>
          <boxGeometry args={[1.65, 0.08, 1.5]} />
        </mesh>
        <mesh position={[-0.76, 0.42, 0]} material={mats.wood}>
          <boxGeometry args={[0.07, 0.08, 1.4]} />
        </mesh>
        <mesh position={[0.76, 0.42, 0]} material={mats.wood}>
          <boxGeometry args={[0.07, 0.08, 1.4]} />
        </mesh>
      </group>

      {/* === REAR & SURROUNDING INDONESIAN RICE FIELDS (PERSAWAHAN) === */}
      {/* Earthen bund frame (pematang sawah) behind house */}
      <mesh position={[0, -0.16, 31.2]} receiveShadow material={mats.earth}>
        <boxGeometry args={[102, 0.12, 43.2]} />
      </mesh>
      {REAR_PADDIES.map((plot, idx) => {
        const yOff = plot.kind === 'water' ? -0.13 : -0.105;
        return (
          <group key={idx} position={[plot.x, yOff, plot.z]}>
            <mesh receiveShadow material={getPaddyMat(plot.kind)}>
              <boxGeometry args={[plot.w, 0.08, plot.d]} />
            </mesh>
            {plot.withRows &&
              plot.kind !== 'water' &&
              Array.from({ length: 6 }, (_, ri) => -plot.d * 0.38 + ri * (plot.d * 0.152)).map(
                (rz) => (
                  <mesh key={rz} position={[0, 0.14, rz]} material={getPaddyMat(plot.kind)}>
                    <boxGeometry args={[plot.w - 0.6, 0.22, 0.28]} />
                  </mesh>
                )
              )}
          </group>
        );
      })}

      {/* Front & Flank Rice Fields */}
      {FRONT_PADDIES.map((plot, idx) => (
        <group key={`f-${idx}`} position={[plot.x, plot.kind === 'water' ? -0.17 : -0.14, plot.z]}>
          {/* Subtle bund border under plot */}
          <mesh position={[0, -0.04, 0]} receiveShadow material={mats.earth}>
            <boxGeometry args={[plot.w + 0.55, 0.08, plot.d + 0.55]} />
          </mesh>
          <mesh receiveShadow material={getPaddyMat(plot.kind)}>
            <boxGeometry args={[plot.w, 0.08, plot.d]} />
          </mesh>
          {plot.withRows &&
            plot.kind !== 'water' &&
            Array.from({ length: 5 }, (_, ri) => -plot.d * 0.36 + ri * (plot.d * 0.18)).map(
              (rz) => (
                <mesh key={rz} position={[0, 0.14, rz]} material={getPaddyMat(plot.kind)}>
                  <boxGeometry args={[plot.w - 0.6, 0.2, 0.26]} />
                </mesh>
              )
            )}
        </group>
      ))}

      {/* Traditional Saung / Gubuk Sawah */}
      <SaungSawah position={[13.2, -0.08, 20.5]} mats={mats} />

      {/* Coconut Palms along paddy bunds */}
      <CoconutPalm position={[-8.8, -0.08, 12.2]} height={7.6} leanX={0.28} mats={mats} />
      <CoconutPalm position={[8.6, -0.08, 16.4]} height={6.8} leanX={0.22} mats={mats} />
      <CoconutPalm position={[16.2, -0.08, 14.8]} height={7.4} leanX={0.24} mats={mats} />
      <CoconutPalm position={[-18.5, -0.08, 22.8]} height={8.0} leanX={-0.26} mats={mats} />
      <CoconutPalm position={[24.0, -0.08, 29.0]} height={7.2} leanX={0.2} mats={mats} />
      <CoconutPalm position={[-12.2, -0.08, 34.5]} height={7.5} leanX={0.22} mats={mats} />
      <CoconutPalm position={[0.2, -0.08, -27.2]} height={6.9} leanX={-0.2} mats={mats} />
      <CoconutPalm position={[8.6, -0.08, -38.5]} height={7.4} leanX={0.25} mats={mats} />
      <CoconutPalm position={[-9.5, -0.08, -38.5]} height={7.2} leanX={-0.24} mats={mats} />

      {/* Distant soft green tropical hills fading into horizon fog */}
      {[
        { pos: [-28, -2.5, 64] as [number, number, number], s: [32, 9.5, 16] as [number, number, number] },
        { pos: [16, -2.5, 66] as [number, number, number], s: [38, 11.5, 18] as [number, number, number] },
        { pos: [48, -2.5, 58] as [number, number, number], s: [24, 8.2, 16] as [number, number, number] },
        { pos: [-22, -2.5, -62] as [number, number, number], s: [34, 9.0, 16] as [number, number, number] },
        { pos: [26, -2.5, -64] as [number, number, number], s: [34, 10.0, 16] as [number, number, number] },
      ].map((hill, i) => (
        <mesh key={i} position={hill.pos} scale={hill.s} material={i % 2 ? mats.foliage : mats.foliageLight}>
          <sphereGeometry args={[1, 12, 8]} />
        </mesh>
      ))}
    </group>
  );
};

export const Neighborhood = React.memo(NeighborhoodBase);
