import React from 'react';
import { useMaterials } from './MaterialsContext';
import { BoxMesh, CylMesh, Lamp } from './FurnitureHelpers';

interface SiteAndCarportProps {
  lampFactor: number;
}

const SiteAndCarportBase: React.FC<SiteAndCarportProps> = ({ lampFactor }) => {
  const mat = useMaterials();

  return (
    <group name="site-and-carport">
      {/* 8x16m Lot Foundation seated cleanly on neighborhood base terrain */}
      <BoxMesh
        size={[8.2, 0.14, 16.2]}
        position={[0, -0.07, 0]}
        material={mat.carportTile}
        castShadow={false}
        receiveShadow
      />

      {/* Carport Paving strictly OUTSIDE projected foyer & front wall (ZERO Z-fighting!) */}
      {/* Front strip: Z = -8.00..-5.00 */}
      <BoxMesh
        size={[8.0, 0.04, 3.0]}
        position={[0, 0.02, -6.5]}
        material={mat.carportTile}
        castShadow={false}
        receiveShadow
      />
      {/* East of foyer: X = -1.50..+4.00, Z = -5.00..-4.01 */}
      <BoxMesh
        size={[5.5, 0.04, 0.99]}
        position={[1.25, 0.02, -4.505]}
        material={mat.carportTile}
        castShadow={false}
        receiveShadow
      />

      {/* Front Garden Planter Strip (Right-Front, seated cleanly ON TOP of paving Y=0.04) */}
      <BoxMesh
        size={[2.6, 0.1, 0.95]}
        position={[2.55, 0.09, -7.45]}
        material={mat.grass}
        castShadow={false}
        receiveShadow
      />
      {[1.65, 2.35, 3.05, 3.55].map((bx, i) => (
        <mesh
          key={bx}
          position={[bx, 0.32 + (i % 2) * 0.04, -7.45]}
          castShadow
          material={i % 2 ? mat.foliage : mat.foliageLight}
        >
          <dodecahedronGeometry args={[0.28, 0]} />
        </mesh>
      ))}

      {/* Hidden Trash Bin Cabinet (Right-Front Corner, bottom flush at Y=0.04) */}
      <BoxMesh size={[0.7, 0.88, 0.56]} position={[3.5, 0.48, -6.55]} material={mat.conwood} />

      {/* EV Charger Wall Box on Right Carport Wall */}
      <BoxMesh size={[0.16, 0.46, 0.3]} position={[3.72, 1.38, -5.0]} material={mat.wallWhite} />
      <BoxMesh
        size={[0.03, 0.12, 0.12]}
        position={[3.625, 1.46, -5.0]}
        material={mat.ledGreen}
        castShadow={false}
        receiveShadow={false}
      />

      {/* Carport Right Boundary Wall trimmed cleanly to Z = -8.00..-4.01 */}
      <BoxMesh size={[0.2, 1.86, 3.99]} position={[3.9, 0.97, -6.005]} material={mat.wall} />

      {/* Wooden Porch Steps leading to Forward-Projected Main Door (bottom strictly at Y>=0.04, ZERO overlap!) */}
      <BoxMesh size={[1.65, 0.07, 0.38]} position={[-2.75, 0.075, -5.5]} material={mat.conwood} castShadow={false} />
      <BoxMesh size={[1.65, 0.14, 0.29]} position={[-2.75, 0.11, -5.155]} material={mat.conwood} castShadow={false} />

      {/* Carport High Canopy split cleanly outside foyer & front wall (ZERO Z-fighting!) */}
      {/* Front strip: Z = -8.00..-5.01 */}
      <BoxMesh size={[8.0, 0.2, 2.99]} position={[0, 3.55, -6.505]} material={mat.wallWhite} />
      {/* Right-of-foyer infill: X = -1.49..+4.00, Z = -5.01..-4.01 */}
      <BoxMesh size={[5.49, 0.2, 1.0]} position={[1.255, 3.55, -4.51]} material={mat.wallWhite} />
      {/* Dedicated Foyer Roof Slab seated cleanly ON TOP of foyer walls (Y = 3.60..3.80) */}
      <BoxMesh size={[2.5, 0.2, 1.0]} position={[-2.75, 3.7, -4.5]} material={mat.wallWhite} />
      {/* Front canopy fascia strictly in front of Z=-8.00 */}
      <BoxMesh size={[8.06, 0.24, 0.14]} position={[0, 3.55, -8.08]} material={mat.charcoal} />
      {/* Front Carport Steel Columns (strictly between paving Y=0.04 & canopy Y=3.45) */}
      <BoxMesh size={[0.14, 3.41, 0.14]} position={[-3.88, 1.745, -7.88]} material={mat.charcoal} />
      <BoxMesh size={[0.14, 3.41, 0.14]} position={[3.88, 1.745, -7.88]} material={mat.charcoal} />
      <Lamp position={[-2.2, 3.42, -6.3]} lampFactor={lampFactor} maxIntensity={0.8} />
      <Lamp position={[2.0, 3.42, -6.0]} lampFactor={lampFactor} maxIntensity={0.8} />

      {/* Minimalist Translucent Car shifted east to clear projected Foyer (>2.1m clearance!) */}
      <group position={[1.45, 0.04, -6.0]}>
        <BoxMesh size={[1.82, 0.56, 3.75]} position={[0, 0.54, 0]} material={mat.carBody} />
        <BoxMesh size={[1.5, 0.5, 1.98]} position={[0, 1.04, 0.18]} material={mat.carBody} />
        {[
          [-0.88, 0.27, -1.16],
          [0.88, 0.27, -1.16],
          [-0.88, 0.27, 1.16],
          [0.88, 0.27, 1.16],
        ].map(([wx, wy, wz]) => (
          <CylMesh
            key={`${wx}-${wz}`}
            args={[0.27, 0.27, 0.21, 14]}
            position={[wx, wy, wz]}
            rotation={[0, 0, Math.PI / 2]}
            material={mat.charcoal}
          />
        ))}
      </group>
    </group>
  );
};

export const SiteAndCarport = React.memo(SiteAndCarportBase);
