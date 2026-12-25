import React from 'react';
import type { SkylightMode, ViewMode } from '../../types/house';
import { useMaterials } from './MaterialsContext';
import { BoxMesh } from './FurnitureHelpers';

interface RoofAndShellProps {
  viewMode: ViewMode;
  skylightMode: SkylightMode;
}

const RoofAndShellBase: React.FC<RoofAndShellProps> = ({ viewMode, skylightMode }) => {
  const mat = useMaterials();
  const Y = 7.2;

  const showCutawayRoof = viewMode === 'cutaway';
  const showFullRoof = viewMode === 'exterior';
  const showLeftWall = viewMode === 'exterior';
  const showSkylight =
    skylightMode === 'glass_louver' && (viewMode === 'cutaway' || viewMode === 'exterior');

  return (
    <group name="roof-and-shell">
      {/* Cutaway Roof (covers right wing so left cutaway stays cleanly open; rear trimmed to Z=+7.10 so Laundry skylight stays visible!) */}
      {showCutawayRoof && (
        <group>
          {/* Over Ruang Office (X: +0.1..+4.0, Z: -4.0..+0.2) */}
          <BoxMesh size={[3.9, 0.24, 4.2]} position={[2.05, Y + 0.12, -1.9]} material={mat.wall} />
          {/* Over Kamar Tidur 2 (X: +0.1..+4.0, Z: +3.4..+7.1) */}
          <BoxMesh size={[3.9, 0.24, 3.7]} position={[2.05, Y + 0.12, 5.25]} material={mat.wall} />
          {/* Right perimeter beam framing courtyard void */}
          <BoxMesh size={[0.26, 0.24, 3.2]} position={[3.87, Y + 0.12, 1.8]} material={mat.charcoal} />
        </group>
      )}

      {/* Full Exterior Roof (Leaves Courtyard Void X:+0.2..+3.9, Z:+0.2..+3.4 & Laundry Skylight OPEN!) */}
      {showFullRoof && (
        <group>
          {/* Front main roof over Ruang TV Lt. 2 + Ruang Office */}
          <BoxMesh size={[8.2, 0.24, 4.4]} position={[0, Y + 0.12, -2.0]} material={mat.wall} />
          {/* Left middle roof over Corridor + Stairwell (X: -4.1..+0.2, Z: +0.2..+5.75) */}
          <BoxMesh size={[4.3, 0.24, 5.55]} position={[-1.95, Y + 0.12, 2.975]} material={mat.wall} />
          {/* Back-left roof over Bathroom Lt. 2 ONLY (leaves Laundry X: -1.6..+0.2 OPEN for skylight!) */}
          <BoxMesh size={[2.5, 0.24, 2.35]} position={[-2.85, Y + 0.12, 6.925]} material={mat.wall} />
          {/* Right rear roof over Bedroom 2 (X: +0.2..+4.1, Z: +3.4..+7.1) */}
          <BoxMesh size={[3.9, 0.24, 3.7]} position={[2.15, Y + 0.12, 5.25]} material={mat.wall} />
          {/* Front roof fascia trim strictly in front of Z = -4.20 (zero overlap!) */}
          <BoxMesh size={[8.24, 0.36, 0.16]} position={[0, Y + 0.24, -4.28]} material={mat.charcoal} />
        </group>
      )}

      {/* Courtyard Raised Glass Skylight with Ventilated Louver Air Gap (Y = 7.58) */}
      {showSkylight && (
        <group name="courtyard-skylight">
          {[
            [0.32, 1.8],
            [0.32, 0.32],
            [0.32, 3.28],
            [3.78, 0.32],
            [3.78, 3.28],
          ].map(([px, pz], i) => (
            <BoxMesh
              key={i}
              size={[0.08, 0.42, 0.08]}
              position={[px, Y + 0.24, pz]}
              material={mat.charcoal}
            />
          ))}
          <mesh position={[2.05, Y + 0.46, 1.8]} material={mat.skylight}>
            <boxGeometry args={[3.9, 0.05, 3.4]} />
          </mesh>
          {[0.25, 1.15, 2.05, 2.95, 3.85].map((mx) => (
            <BoxMesh
              key={mx}
              size={[0.06, 0.09, 3.42]}
              position={[mx, Y + 0.4, 1.8]}
              material={mat.charcoal}
            />
          ))}
          {[0.2, 1.8, 3.4].map((mz) => (
            <BoxMesh
              key={mz}
              size={[3.92, 0.08, 0.06]}
              position={[2.05, Y + 0.4, mz]}
              material={mat.charcoal}
            />
          ))}
        </group>
      )}

      {/* Left Exterior Wall (Strictly fitted between front & rear walls to eliminate exterior corner Z-fighting!) */}
      {showLeftWall && (
        <group name="left-exterior-wall">
          {/* Floor 1 left wall: Z = -4.80..+7.80 */}
          <BoxMesh size={[0.2, 3.6, 12.6]} position={[-3.9, 1.8, 1.5]} material={mat.wall} />
          {/* Floor 2 left wall: Z = -3.80..+7.80 */}
          <BoxMesh size={[0.2, 3.6, 11.6]} position={[-3.9, 5.4, 2.0]} material={mat.wall} />
        </group>
      )}
    </group>
  );
};

export const RoofAndShell = React.memo(RoofAndShellBase);
