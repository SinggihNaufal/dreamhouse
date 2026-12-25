import React from 'react';
import { ROOM_PRESETS } from '../../data/rooms';
import type { DoorStates, RoomId } from '../../types/house';
import { useMaterials } from './MaterialsContext';
import {
  AccentArmchair,
  BoxMesh,
  CylMesh,
  DetailedBed,
  DiningChair,
  FloorLamp,
  Lamp,
  PottedPlant,
  RoomLabel3D,
  SlidingDoor,
} from './FurnitureHelpers';

interface Floor1Props {
  doors: DoorStates;
  lampFactor: number;
  showLabels: boolean;
  onSelectRoom: (id: RoomId) => void;
}

const Floor1Base: React.FC<Floor1Props> = ({
  doors,
  lampFactor,
  showLabels,
  onSelectRoom,
}) => {
  const mat = useMaterials();
  const FY = 0.2; // Floor 1 top surface
  const H = 3.4; // Clear height (Y: 0.20..3.60)
  const CY = FY + H / 2; // Wall vertical center = 1.90

  // Straight staircase cleanly behind Ruang Tamu:
  // X: -3.80..-2.68 (width 1.12m), Z: +0.75..+4.43 (17 treads; step 18 = Floor 2 landing at Y=3.80, Z=4.55)
  const stairSteps = Array.from({ length: 17 }, (_, i) => i);
  const handrailAngle = -Math.atan2(3.2, 3.68); // -0.716 rad

  return (
    <group name="floor-1">
      {/* === FLOOR 1 SLABS — STRICTLY NON-OVERLAPPING & INSIDE EXTERIOR WALLS (ZERO Z-FIGHTING!) === */}
      {/* Projected Foyer: X: -3.85..-1.60, Z: -4.85..-3.90 */}
      <BoxMesh
        size={[2.25, 0.2, 0.95]}
        position={[-2.725, 0.1, -4.375]}
        material={mat.floorTile}
        castShadow={false}
        receiveShadow
      />
      {/* Ruang Tamu: X: -3.85..-0.20, Z: -3.90..+0.20 */}
      <BoxMesh
        size={[3.65, 0.2, 4.1]}
        position={[-2.025, 0.1, -1.85]}
        material={mat.floorTile}
        castShadow={false}
        receiveShadow
      />
      {/* Kamar Utama (warm wood): X: -0.20..+3.80, Z: -3.90..+0.20 */}
      <BoxMesh
        size={[4.0, 0.2, 4.1]}
        position={[1.8, 0.1, -1.85]}
        material={mat.floorWood}
        castShadow={false}
        receiveShadow
      />
      {/* Hallway & Staircase beside Courtyard: X: -3.85..+0.20, Z: +0.20..+3.40 */}
      <BoxMesh
        size={[4.05, 0.2, 3.2]}
        position={[-1.825, 0.1, 1.8]}
        material={mat.floorTile}
        castShadow={false}
        receiveShadow
      />
      {/* Hallway in front of KM Lt. 1 (NO overlap with Kitchen!): X: -3.85..-0.60, Z: +3.40..+5.75 */}
      <BoxMesh
        size={[3.25, 0.2, 2.35]}
        position={[-2.225, 0.1, 4.575]}
        material={mat.floorTile}
        castShadow={false}
        receiveShadow
      />
      {/* Dapur Letter-L & Ruang Makan (granite): X: -0.60..+3.80, Z: +3.40..+7.80 */}
      <BoxMesh
        size={[4.4, 0.2, 4.4]}
        position={[1.6, 0.1, 5.6]}
        material={mat.floorTile}
        castShadow={false}
        receiveShadow
      />
      {/* Bathroom L1 (terrazzo): X: -3.85..-0.60, Z: +5.75..+7.80 */}
      <BoxMesh
        size={[3.25, 0.2, 2.05]}
        position={[-2.225, 0.1, 6.775]}
        material={mat.terrazzo}
        castShadow={false}
        receiveShadow
      />

      {/* === EXTERIOR CLOSED WALLS (SEALED TIGHT, ZERO CORNER Z-FIGHTING!) === */}
      {/* Right party wall: strictly between front (Z=-3.80) & rear (Z=+7.80) */}
      <BoxMesh size={[0.2, 3.6, 11.6]} position={[3.9, 1.8, 2.0]} material={mat.wall} />
      {/* Rear wall split cleanly around KM Lt. 1 high frosted transom window (X: -2.55..-1.55, Y: 2.55..3.05) */}
      <BoxMesh size={[1.45, 3.6, 0.2]} position={[-3.275, 1.8, 7.9]} material={mat.wall} />
      <BoxMesh size={[5.55, 3.6, 0.2]} position={[1.225, 1.8, 7.9]} material={mat.wall} />
      <BoxMesh size={[1.0, 2.55, 0.2]} position={[-2.05, 1.275, 7.9]} material={mat.wall} />
      <BoxMesh size={[1.0, 0.55, 0.2]} position={[-2.05, 3.325, 7.9]} material={mat.wall} />
      <BoxMesh size={[0.98, 0.04, 0.21]} position={[-2.05, 2.57, 7.9]} material={mat.charcoal} castShadow={false} />
      <BoxMesh size={[0.98, 0.04, 0.21]} position={[-2.05, 3.03, 7.9]} material={mat.charcoal} castShadow={false} />

      {/* Projected Foyer Front Wall (Z = -4.9, X: -4.00..-1.50) with sealed charcoal door & sidelight frames */}
      <BoxMesh size={[0.7, 3.6, 0.2]} position={[-3.65, 1.8, -4.9]} material={mat.wall} />
      <BoxMesh size={[1.05, 1.05, 0.2]} position={[-2.775, 3.075, -4.9]} material={mat.wall} />
      <BoxMesh size={[1.05, 0.2, 0.2]} position={[-2.775, 0.1, -4.9]} material={mat.wall} />
      {/* Hinged Inward-Opening Main Door (swings +Z into foyer around west jamb X=-3.26) */}
      <group position={[-3.26, FY, -4.86]} rotation={[0, -doors.main * 1.62, 0]}>
        <BoxMesh size={[0.97, 2.3, 0.07]} position={[0.485, 1.15, 0]} material={mat.conwood} />
        <BoxMesh size={[0.04, 0.52, 0.04]} position={[0.88, 1.12, -0.055]} material={mat.chrome} castShadow={false} />
        <BoxMesh size={[0.04, 0.52, 0.04]} position={[0.88, 1.12, 0.055]} material={mat.chrome} castShadow={false} />
      </group>
      {/* Door frame trim strictly inside X: -3.30..-2.25 (zero Z-fighting with wall!) */}
      <BoxMesh size={[0.04, 2.35, 0.21]} position={[-3.28, 1.375, -4.9]} material={mat.charcoal} />
      <BoxMesh size={[0.04, 2.35, 0.21]} position={[-2.27, 1.375, -4.9]} material={mat.charcoal} />
      <BoxMesh size={[0.97, 0.04, 0.21]} position={[-2.775, 2.53, -4.9]} material={mat.charcoal} />

      {/* Mullion & Frosted glass sidelight (X: -2.15..-1.75) */}
      <BoxMesh size={[0.1, 3.6, 0.2]} position={[-2.2, 1.8, -4.9]} material={mat.wall} />
      <BoxMesh size={[0.4, 1.05, 0.2]} position={[-1.95, 3.075, -4.9]} material={mat.wall} />
      <BoxMesh size={[0.4, 0.7, 0.2]} position={[-1.95, 0.35, -4.9]} material={mat.wall} />
      <BoxMesh
        size={[0.38, 1.77, 0.06]}
        position={[-1.95, 1.625, -4.9]}
        material={mat.frostedGlass}
        castShadow={false}
      />
      <BoxMesh size={[0.39, 0.04, 0.21]} position={[-1.95, 0.72, -4.9]} material={mat.charcoal} />
      <BoxMesh size={[0.39, 0.04, 0.21]} position={[-1.95, 2.53, -4.9]} material={mat.charcoal} />
      <BoxMesh size={[0.25, 3.6, 0.2]} position={[-1.625, 1.8, -4.9]} material={mat.wall} />

      {/* Exterior warm porch sconce beside front door */}
      <BoxMesh size={[0.1, 0.28, 0.08]} position={[-3.48, 1.95, -5.02]} material={mat.charcoal} castShadow={false} />
      <BoxMesh size={[0.08, 0.2, 0.03]} position={[-3.48, 1.95, -5.05]} material={mat.ledWarm} castShadow={false} />

      {/* Right projected foyer return wall: strictly between Z = -4.80 & Z = -4.00 */}
      <BoxMesh size={[0.2, 3.6, 0.8]} position={[-1.6, 1.8, -4.4]} material={mat.wall} />

      {/* Main Front Wall cleanly aligned at Z = -3.9 across Ruang Tamu (X: -1.60..-0.20) & Kamar Utama (X: -0.20..+4.00) */}
      <BoxMesh size={[1.4, 3.6, 0.2]} position={[-0.9, 1.8, -3.9]} material={mat.wall} />
      <BoxMesh size={[1.0, 3.6, 0.2]} position={[0.3, 1.8, -3.9]} material={mat.wall} />
      <BoxMesh size={[0.9, 3.6, 0.2]} position={[3.55, 1.8, -3.9]} material={mat.wall} />
      {/* Kamar Utama Front Wall Window (raised sill Y=1.42 so King headboard Y=1.38 sits cleanly below!) */}
      <BoxMesh size={[2.3, 1.42, 0.2]} position={[1.95, 0.71, -3.9]} material={mat.wall} />
      <BoxMesh size={[2.3, 0.98, 0.2]} position={[1.95, 3.11, -3.9]} material={mat.wall} />
      <BoxMesh
        size={[2.28, 1.08, 0.06]}
        position={[1.95, 2.02, -3.9]}
        material={mat.reflectiveGlass}
        castShadow={false}
        receiveShadow={false}
      />
      <BoxMesh size={[2.28, 0.05, 0.21]} position={[1.95, 1.445, -3.9]} material={mat.charcoal} />
      <BoxMesh size={[2.28, 0.05, 0.21]} position={[1.95, 2.595, -3.9]} material={mat.charcoal} />
      {/* Privacy exterior vertical wood louver slats across bedroom window */}
      {[0.96, 1.32, 1.68, 2.04, 2.4, 2.76].map((lx) => (
        <BoxMesh key={lx} size={[0.07, 1.24, 0.08]} position={[lx, 2.02, -4.04]} material={mat.conwood} />
      ))}

      {/* === INTERIOR PARTITIONS (Ruang Tamu wood slats REMOVED completely!) === */}
      {/* Solid partition separating Ruang Tamu & Kamar Utama (X = -0.2, Z: -3.80..+0.20) */}
      <BoxMesh size={[0.14, H, 2.95]} position={[-0.2, CY, -2.325]} material={mat.wallWhite} />
      {/* Bedroom doorway at Z: -0.85..-0.02 with animated hinged conwood door */}
      <BoxMesh size={[0.14, 1.05, 0.85]} position={[-0.2, FY + 2.875, -0.435]} material={mat.wallWhite} />
      <BoxMesh size={[0.14, H, 0.26]} position={[-0.2, CY, 0.11]} material={mat.wallWhite} />
      <BoxMesh size={[0.15, 2.35, 0.03]} position={[-0.2, FY + 1.175, -0.84]} material={mat.charcoal} castShadow={false} />
      <BoxMesh size={[0.15, 2.35, 0.03]} position={[-0.2, FY + 1.175, -0.02]} material={mat.charcoal} castShadow={false} />
      <BoxMesh size={[0.15, 0.03, 0.85]} position={[-0.2, FY + 2.34, -0.43]} material={mat.charcoal} castShadow={false} />
      {/* Hinged Kamar Utama door (swings inward +X into bedroom!) */}
      <group position={[-0.16, FY, -0.83]} rotation={[0, doors.master * 1.55, 0]}>
        <BoxMesh size={[0.05, 2.28, 0.8]} position={[0, 1.14, 0.4]} material={mat.conwood} />
        <BoxMesh size={[0.035, 0.2, 0.04]} position={[-0.04, 1.05, 0.7]} material={mat.chrome} castShadow={false} />
        <BoxMesh size={[0.035, 0.2, 0.04]} position={[0.04, 1.05, 0.7]} material={mat.chrome} castShadow={false} />
      </group>

      {/* Kitchen / Hallway solid divider separating wet plumbing from KM Lt. 1 (X = -0.6, Z: +5.75..+7.80) */}
      <BoxMesh size={[0.14, H, 2.05]} position={[-0.6, CY, 6.775]} material={mat.wallWhite} />
      {/* Short corner return framing Kitchen archway & Courtyard south glass */}
      <BoxMesh size={[0.8, H, 0.14]} position={[-0.2, CY, 3.4]} material={mat.wallWhite} />

      {/* Bathroom L1 Front Wall (Z = +5.75, X: -3.85..-0.60) with animated hinged door at X: -2.4..-1.6 */}
      <BoxMesh size={[1.45, H, 0.14]} position={[-3.125, CY, 5.75]} material={mat.wallWhite} />
      <BoxMesh size={[0.8, 1.05, 0.14]} position={[-2.0, FY + 2.875, 5.75]} material={mat.wallWhite} />
      <BoxMesh size={[1.0, H, 0.14]} position={[-1.1, CY, 5.75]} material={mat.wallWhite} />
      <BoxMesh size={[0.03, 2.35, 0.15]} position={[-2.39, FY + 1.175, 5.75]} material={mat.charcoal} castShadow={false} />
      <BoxMesh size={[0.03, 2.35, 0.15]} position={[-1.61, FY + 1.175, 5.75]} material={mat.charcoal} castShadow={false} />
      <BoxMesh size={[0.81, 0.03, 0.15]} position={[-2.0, FY + 2.34, 5.75]} material={mat.charcoal} castShadow={false} />
      {/* Hinged KM Lt. 1 door (swings inward +Z into bathroom!) */}
      <group position={[-2.38, FY, 5.8]} rotation={[0, -doors.km1 * 1.55, 0]}>
        <BoxMesh size={[0.78, 2.28, 0.05]} position={[0.39, 1.14, 0]} material={mat.conwood} />
        <BoxMesh size={[0.04, 0.2, 0.035]} position={[0.68, 1.05, -0.04]} material={mat.chrome} castShadow={false} />
        <BoxMesh size={[0.04, 0.2, 0.035]} position={[0.68, 1.05, 0.04]} material={mat.chrome} castShadow={false} />
      </group>

      {/* === TOPI-TOPIAN (Concrete Rain Ledges around Courtyard Floor 1 — zero corner overlap!) === */}
      <BoxMesh size={[3.6, 0.12, 0.5]} position={[2.0, 3.54, 0.45]} material={mat.wall} />
      <BoxMesh size={[3.6, 0.12, 0.5]} position={[2.0, 3.54, 3.15]} material={mat.wall} />
      <BoxMesh size={[0.5, 0.12, 2.2]} position={[0.45, 3.54, 1.8]} material={mat.wall} />

      {/* === COURTYARD FLOOR-TO-CEILING GLASS WALLS & SLIDING DOORS (SEALED WITH TRACKS & MULLIONS) === */}
      {/* Corner vertical mullions */}
      <BoxMesh size={[0.09, H, 0.09]} position={[0.2, CY, 0.2]} material={mat.charcoal} />
      <BoxMesh size={[0.09, H, 0.09]} position={[0.2, CY, 3.4]} material={mat.charcoal} />
      {/* Top & bottom aluminum tracks trimmed cleanly inside corner mullions */}
      <BoxMesh size={[3.54, 0.06, 0.12]} position={[2.02, FY + 0.03, 0.2]} material={mat.charcoal} />
      <BoxMesh size={[3.54, 0.06, 0.12]} position={[2.02, FY + H - 0.03, 0.2]} material={mat.charcoal} />
      <BoxMesh size={[3.54, 0.06, 0.12]} position={[2.02, FY + 0.03, 3.4]} material={mat.charcoal} />
      <BoxMesh size={[3.54, 0.06, 0.12]} position={[2.02, FY + H - 0.03, 3.4]} material={mat.charcoal} />
      <BoxMesh size={[0.12, 0.06, 3.1]} position={[0.2, FY + 0.03, 1.8]} material={mat.charcoal} />
      <BoxMesh size={[0.12, 0.06, 3.1]} position={[0.2, FY + H - 0.03, 1.8]} material={mat.charcoal} />

      {/* North: Kamar Utama -> Courtyard */}
      <mesh position={[3.0, FY + H / 2, 0.2]} material={mat.glass}>
        <boxGeometry args={[1.6, H - 0.12, 0.06]} />
      </mesh>
      <SlidingDoor
        position={[1.18, FY + 0.03, 0.26]}
        size={[1.82, H - 0.06, 0.06]}
        axis="x"
        slideDelta={1.55}
        openRatio={doors.courtyard}
      />
      {/* West: Corridor -> Courtyard */}
      <mesh position={[0.2, FY + H / 2, 2.6]} material={mat.glass}>
        <boxGeometry args={[0.06, H - 0.12, 1.56]} />
      </mesh>
      <SlidingDoor
        position={[0.14, FY + 0.03, 1.0]}
        size={[0.06, H - 0.06, 1.6]}
        axis="z"
        slideDelta={1.35}
        openRatio={doors.courtyard}
      />
      {/* South: Dapur & Makan -> Courtyard */}
      <mesh position={[3.0, FY + H / 2, 3.4]} material={mat.glass}>
        <boxGeometry args={[1.6, H - 0.12, 0.06]} />
      </mesh>
      <SlidingDoor
        position={[1.18, FY + 0.03, 3.34]}
        size={[1.82, H - 0.06, 0.06]}
        axis="x"
        slideDelta={1.55}
        openRatio={doors.courtyard}
      />

      {/* === PROJECTED FOYER INTERIOR === */}
      <BoxMesh
        size={[1.05, 0.018, 0.65]}
        position={[-2.775, FY + 0.015, -4.35]}
        material={mat.fabricGrey}
        castShadow={false}
        receiveShadow
      />
      {/* Shoe credenza & round wall mirror sitting cleanly proud against foyer return wall (X = -1.70) */}
      <BoxMesh size={[0.3, 0.7, 0.8]} position={[-1.87, FY + 0.35, -4.4]} material={mat.conwood} />
      <BoxMesh size={[0.32, 0.04, 0.82]} position={[-1.87, FY + 0.72, -4.4]} material={mat.wallWhite} castShadow={false} />
      <CylMesh args={[0.06, 0.05, 0.16, 10]} position={[-1.87, FY + 0.82, -4.58]} material={mat.stone} castShadow={false} />
      <mesh position={[-1.725, FY + 1.56, -4.4]} rotation={[0, 0, Math.PI / 2]} material={mat.mirror}>
        <cylinderGeometry args={[0.34, 0.34, 0.03, 24]} />
      </mesh>
      <mesh position={[-1.715, FY + 1.56, -4.4]} rotation={[0, Math.PI / 2, 0]} material={mat.charcoal}>
        <torusGeometry args={[0.34, 0.02, 8, 24]} />
      </mesh>
      <Lamp position={[-2.75, 3.45, -4.35]} lampFactor={lampFactor} maxIntensity={0.65} />

      {/* === RUANG TAMU FORMAL — CLEAN & OPEN, TANPA KAYU SEKAT, TANPA TV! === */}
      <BoxMesh
        size={[2.2, 0.02, 2.35]}
        position={[-1.52, FY + 0.015, -2.3]}
        material={mat.fabricGrey}
        castShadow={false}
        receiveShadow
      />
      {/* 3-Seater Guest Sofa (well north of Kamar Utama doorway Z = -0.85..-0.02!) */}
      <group position={[-0.75, FY, -2.3]}>
        <BoxMesh size={[0.84, 0.18, 2.02]} position={[0, 0.2, 0]} material={mat.conwood} />
        {[-0.58, 0, 0.58].map((sz) => (
          <BoxMesh key={sz} size={[0.74, 0.14, 0.54]} position={[-0.04, 0.36, sz]} material={mat.fabricLight} />
        ))}
        <BoxMesh size={[0.18, 0.44, 2.02]} position={[0.33, 0.58, 0]} material={mat.fabricLight} />
        <BoxMesh size={[0.82, 0.34, 0.15]} position={[0, 0.48, -0.94]} material={mat.fabricLight} />
        <BoxMesh size={[0.82, 0.34, 0.15]} position={[0, 0.48, 0.94]} material={mat.fabricLight} />
        <BoxMesh size={[0.14, 0.3, 0.32]} position={[0.16, 0.56, -0.66]} material={mat.fabricAccent} castShadow={false} />
        <BoxMesh size={[0.14, 0.28, 0.28]} position={[0.16, 0.55, 0.0]} material={mat.fabricGrey} castShadow={false} />
        <BoxMesh size={[0.14, 0.3, 0.32]} position={[0.16, 0.56, 0.66]} material={mat.fabricAccent} castShadow={false} />
      </group>
      {/* 3-Piece Framed Gallery Art & Picture Accent Light on solid East Wall above sofa */}
      {[-2.85, -2.3, -1.75].map((az, i) => (
        <React.Fragment key={az}>
          <BoxMesh size={[0.04, 0.64, 0.44]} position={[-0.28, FY + 1.65, az]} material={mat.charcoal} castShadow={false} />
          <BoxMesh
            size={[0.05, 0.54, 0.34]}
            position={[-0.29, FY + 1.65, az]}
            material={i === 1 ? mat.fabricAccent : mat.fabricLight}
            castShadow={false}
          />
        </React.Fragment>
      ))}
      <BoxMesh size={[0.08, 0.03, 1.4]} position={[-0.31, FY + 2.08, -2.3]} material={mat.ledWarm} castShadow={false} />

      {/* Two Angled Accent Armchairs cleanly inside seating pocket (West walkway 100% clear!) */}
      <AccentArmchair position={[-2.22, FY, -3.18]} rotationY={0.72} />
      <AccentArmchair position={[-2.22, FY, -1.42]} rotationY={2.42} />

      {/* Compact Detailed Coffee Table centered in seating pocket */}
      <group position={[-1.78, FY, -2.3]}>
        <BoxMesh size={[0.6, 0.05, 1.05]} position={[0, 0.35, 0]} material={mat.conwood} />
        {[
          [-0.24, 0.17, -0.45],
          [0.24, 0.17, -0.45],
          [-0.24, 0.17, 0.45],
          [0.24, 0.17, 0.45],
        ].map(([lx, ly, lz]) => (
          <CylMesh key={`${lx}-${lz}`} args={[0.02, 0.016, 0.34, 8]} position={[lx, ly, lz]} material={mat.charcoal} />
        ))}
        <BoxMesh size={[0.32, 0.025, 0.44]} position={[0, 0.385, -0.06]} material={mat.charcoal} castShadow={false} />
        <BoxMesh size={[0.18, 0.032, 0.24]} position={[0.04, 0.415, 0.24]} material={mat.wallWhite} castShadow={false} />
        <BoxMesh size={[0.14, 0.028, 0.2]} position={[0.04, 0.446, 0.24]} material={mat.fabricAccent} castShadow={false} />
        <CylMesh args={[0.05, 0.068, 0.2, 12]} position={[-0.03, 0.49, -0.1]} material={mat.bedding} castShadow={false} />
        <mesh position={[-0.03, 0.65, -0.1]} material={mat.foliageLight}>
          <dodecahedronGeometry args={[0.08, 0]} />
        </mesh>
      </group>

      {/* Corner Floor Lamp & Potted Plant tucked neatly at front-east corner */}
      <FloorLamp position={[-0.62, FY, -3.54]} lampFactor={lampFactor} />
      <PottedPlant position={[-1.22, FY, -3.52]} scale={0.85} />
      <Lamp position={[-1.52, 3.45, -2.3]} lampFactor={lampFactor} maxIntensity={1.0} />

      {/* === KAMAR UTAMA — DEPAN KANAN (X: -0.2..+3.8, Z: -3.8..+0.2 = 16.8 m²) === */}
      <BoxMesh
        size={[2.8, 0.02, 2.6]}
        position={[2.18, FY + 0.015, -2.25]}
        material={mat.fabricGrey}
        castShadow={false}
        receiveShadow
      />
      <DetailedBed
        position={[2.18, FY, -2.52]}
        width={1.85}
        length={2.0}
        headboardWidth={2.55}
        accentColor="accent"
        lampFactor={lampFactor}
        rotationY={0}
      />
      <BoxMesh size={[0.62, 0.72, 0.04]} position={[0.45, FY + 1.85, -3.77]} material={mat.charcoal} castShadow={false} />
      <BoxMesh size={[0.52, 0.62, 0.05]} position={[0.45, FY + 1.85, -3.75]} material={mat.fabricLight} castShadow={false} />

      {/* Grooved wardrobe + lit open niche along west wall */}
      <BoxMesh size={[0.52, 2.55, 1.68]} position={[0.16, FY + 1.275, -2.72]} material={mat.wallWhite} />
      {[-0.55, -0.18, 0.18, 0.55].map((gz) => (
        <BoxMesh key={gz} size={[0.02, 2.45, 0.02]} position={[0.43, FY + 1.275, -2.72 + gz]} material={mat.charcoal} castShadow={false} />
      ))}
      <BoxMesh size={[0.5, 1.5, 0.52]} position={[0.16, FY + 1.45, -1.6]} material={mat.conwood} />
      <BoxMesh size={[0.04, 0.03, 0.44]} position={[0.4, FY + 2.18, -1.6]} material={mat.ledWarm} castShadow={false} />

      {/* Vanity / work desk + backlit round mirror + stool along east wall */}
      <BoxMesh size={[0.54, 0.06, 1.3]} position={[3.52, FY + 0.74, -0.95]} material={mat.conwood} />
      <BoxMesh size={[0.48, 0.72, 0.05]} position={[3.52, FY + 0.36, -1.55]} material={mat.charcoal} />
      <BoxMesh size={[0.48, 0.72, 0.05]} position={[3.52, FY + 0.36, -0.35]} material={mat.charcoal} />
      <CylMesh args={[0.19, 0.19, 0.42, 14]} position={[2.98, FY + 0.21, -0.95]} material={mat.fabricLight} />
      <mesh position={[3.78, FY + 1.42, -0.95]} rotation={[0, 0, Math.PI / 2]} material={mat.mirror}>
        <cylinderGeometry args={[0.36, 0.36, 0.03, 24]} />
      </mesh>
      <mesh position={[3.77, FY + 1.42, -0.95]} rotation={[0, Math.PI / 2, 0]} material={mat.ledWarm}>
        <torusGeometry args={[0.37, 0.018, 8, 24]} />
      </mesh>

      <AccentArmchair position={[1.05, FY, -0.52]} rotationY={0.35} />
      <CylMesh args={[0.2, 0.18, 0.42, 12]} position={[1.65, FY + 0.21, -0.36]} material={mat.conwood} />
      <PottedPlant position={[3.35, FY, -0.25]} scale={0.78} />
      <Lamp position={[2.0, 3.45, -1.7]} lampFactor={lampFactor} maxIntensity={1.0} />

      {/* === DAPUR LETTER-L & RUANG MAKAN — BELAKANG KANAN (X: -0.6..+3.8, Z: +3.4..+7.8 = 20.25 m²) === */}
      <BoxMesh size={[3.34, 0.62, 0.04]} position={[2.12, FY + 1.2, 7.77]} material={mat.bedding} castShadow={false} />
      <BoxMesh size={[0.04, 1.4, 2.25]} position={[3.78, FY + 1.6, 6.38]} material={mat.bedding} castShadow={false} />

      <BoxMesh size={[3.33, 0.86, 0.62]} position={[2.115, FY + 0.43, 7.48]} material={mat.wallWhite} />
      <BoxMesh size={[3.36, 0.06, 0.66]} position={[2.115, FY + 0.89, 7.48]} material={mat.charcoal} />
      <BoxMesh size={[0.64, 0.05, 0.42]} position={[1.55, FY + 0.91, 7.48]} material={mat.chrome} castShadow={false} />
      <CylMesh args={[0.018, 0.02, 0.3, 8]} position={[1.55, FY + 1.07, 7.66]} material={mat.chrome} castShadow={false} />
      <BoxMesh size={[0.03, 0.03, 0.16]} position={[1.55, FY + 1.22, 7.59]} material={mat.chrome} castShadow={false} />
      <BoxMesh size={[0.26, 0.32, 0.28]} position={[0.75, FY + 1.08, 7.52]} material={mat.charcoal} castShadow={false} />
      <BoxMesh size={[0.14, 0.04, 0.08]} position={[0.75, FY + 1.04, 7.36]} material={mat.chrome} castShadow={false} />

      {/* East counter trimmed to Z: 5.25..7.17 so it butts cleanly against rear counter (ZERO L-corner Z-fighting!) */}
      <BoxMesh size={[0.62, 0.86, 1.92]} position={[3.48, FY + 0.43, 6.21]} material={mat.wallWhite} />
      <BoxMesh size={[0.66, 0.06, 1.94]} position={[3.48, FY + 0.89, 6.21]} material={mat.charcoal} />
      <BoxMesh size={[0.46, 0.03, 0.76]} position={[3.48, FY + 0.93, 6.2]} material={mat.reflectiveGlass} castShadow={false} />
      <CylMesh args={[0.11, 0.1, 0.12, 12]} position={[3.48, FY + 1.0, 6.0]} material={mat.chrome} castShadow={false} />
      <CylMesh args={[0.12, 0.11, 0.05, 12]} position={[3.48, FY + 0.97, 6.38]} material={mat.charcoal} castShadow={false} />
      {/* Upper wood cabinets split cleanly around cooker hood + vertical chrome chimney duct */}
      <BoxMesh size={[0.42, 0.76, 0.57]} position={[3.58, FY + 2.48, 5.535]} material={mat.conwood} />
      <BoxMesh size={[0.42, 0.76, 1.18]} position={[3.58, FY + 2.48, 7.17]} material={mat.conwood} />
      <BoxMesh size={[0.04, 0.025, 0.52]} position={[3.42, FY + 2.09, 5.535]} material={mat.ledWarm} castShadow={false} />
      <BoxMesh size={[0.04, 0.025, 1.1]} position={[3.42, FY + 2.09, 7.17]} material={mat.ledWarm} castShadow={false} />
      <BoxMesh size={[0.56, 0.18, 0.74]} position={[3.48, FY + 1.98, 6.2]} material={mat.chrome} />
      <BoxMesh size={[0.32, 1.5, 0.34]} position={[3.56, FY + 2.82, 6.2]} material={mat.chrome} />

      <BoxMesh size={[0.74, 1.96, 0.72]} position={[-0.15, FY + 0.98, 7.42]} material={mat.charcoal} />
      <BoxMesh size={[0.03, 0.56, 0.03]} position={[-0.19, FY + 1.24, 7.05]} material={mat.chrome} castShadow={false} />
      <BoxMesh size={[0.03, 0.56, 0.03]} position={[-0.11, FY + 1.24, 7.05]} material={mat.chrome} castShadow={false} />

      <group position={[1.45, FY, 4.85]}>
        <BoxMesh size={[1.8, 0.06, 0.92]} position={[0, 0.76, 0]} material={mat.conwood} />
        <BoxMesh size={[0.08, 0.73, 0.68]} position={[-0.72, 0.365, 0]} material={mat.charcoal} />
        <BoxMesh size={[0.08, 0.73, 0.68]} position={[0.72, 0.365, 0]} material={mat.charcoal} />
        <CylMesh args={[0.14, 0.08, 0.08, 12]} position={[0, 0.83, 0]} material={mat.bedding} castShadow={false} />
        <CylMesh args={[0.11, 0.09, 0.02, 12]} position={[-0.48, 0.8, 0.24]} material={mat.wallWhite} castShadow={false} />
        <CylMesh args={[0.11, 0.09, 0.02, 12]} position={[0.48, 0.8, -0.24]} material={mat.wallWhite} castShadow={false} />
      </group>
      <DiningChair position={[0.92, FY, 4.24]} rotationY={0} />
      <DiningChair position={[1.98, FY, 4.24]} rotationY={0} />
      <DiningChair position={[0.92, FY, 5.46]} rotationY={Math.PI} />
      <DiningChair position={[1.98, FY, 5.46]} rotationY={Math.PI} />
      <Lamp position={[1.05, 2.66, 4.85]} lampFactor={lampFactor} maxIntensity={0.75} isPendant />
      <Lamp position={[1.85, 2.66, 4.85]} lampFactor={lampFactor} maxIntensity={0.75} isPendant />
      <PottedPlant position={[3.35, FY, 3.95]} scale={0.85} />

      {/* === EXTERNAL HANDWASHING WASTAFEL — FLUSH ON BATHROOM L1 FRONT WALL (Z = +5.68, X = -1.10) === */}
      <group position={[-1.1, FY, 5.68]}>
        {/* Floating conwood vanity cabinet */}
        <BoxMesh size={[0.86, 0.4, 0.44]} position={[0, 0.56, -0.23]} material={mat.conwood} />
        <BoxMesh size={[0.02, 0.34, 0.02]} position={[0, 0.56, -0.46]} material={mat.charcoal} castShadow={false} />
        {/* Stone countertop */}
        <BoxMesh size={[0.88, 0.04, 0.46]} position={[0, 0.78, -0.23]} material={mat.stone} />
        {/* Ceramic vessel sink basin */}
        <CylMesh args={[0.18, 0.14, 0.12, 16]} position={[0, 0.86, -0.24]} material={mat.bedding} castShadow={false} />
        {/* Chrome gooseneck faucet */}
        <CylMesh args={[0.015, 0.018, 0.24, 8]} position={[0, 0.92, -0.07]} material={mat.chrome} castShadow={false} />
        <BoxMesh size={[0.025, 0.025, 0.14]} position={[0, 1.04, -0.14]} material={mat.chrome} castShadow={false} />
        {/* Soap dispenser bottle */}
        <CylMesh args={[0.032, 0.032, 0.12, 10]} position={[0.28, 0.86, -0.16]} material={mat.charcoal} castShadow={false} />
        {/* Wall-mounted rectangular LED-backlit mirror flush on wall Z = +5.66 */}
        <BoxMesh size={[0.7, 0.82, 0.03]} position={[0, 1.46, -0.02]} material={mat.mirror} castShadow={false} />
        <BoxMesh size={[0.72, 0.025, 0.02]} position={[0, 1.88, -0.03]} material={mat.ledWarm} castShadow={false} />
        <BoxMesh size={[0.72, 0.025, 0.02]} position={[0, 1.04, -0.03]} material={mat.ledWarm} castShadow={false} />
        {/* Chrome towel ring beside mirror */}
        <mesh position={[-0.39, 0.96, -0.06]} material={mat.chrome}>
          <torusGeometry args={[0.075, 0.01, 8, 18]} />
        </mesh>
      </group>

      {/* === KAMAR MANDI LANTAI 1 (X: -3.85..-0.60, Z: +5.75..+7.80 = 7.1 m²) === */}
      {/* Walk-in shower partition shortened to Z: 6.55..7.80 (0.72m clear walk-in opening!) */}
      <mesh position={[-2.65, FY + 1.05, 7.175]} material={mat.frostedGlass}>
        <boxGeometry args={[0.05, 2.1, 1.25]} />
      </mesh>
      <BoxMesh size={[0.06, 0.05, 1.28]} position={[-2.65, FY + 2.12, 7.175]} material={mat.chrome} castShadow={false} />
      <BoxMesh size={[0.08, 0.42, 0.03]} position={[-2.65, FY + 1.08, 6.66]} material={mat.chrome} castShadow={false} />
      <CylMesh args={[0.02, 0.02, 1.9, 8]} position={[-3.72, FY + 1.15, 7.62]} material={mat.chrome} castShadow={false} />
      <CylMesh args={[0.14, 0.14, 0.04, 14]} position={[-3.52, FY + 2.08, 7.62]} material={mat.chrome} castShadow={false} />
      <BoxMesh size={[0.24, 0.05, 0.06]} position={[-3.65, FY + 1.02, 7.62]} material={mat.chrome} castShadow={false} />
      <BoxMesh size={[0.42, 0.26, 0.1]} position={[-3.32, FY + 1.32, 7.75]} material={mat.charcoal} castShadow={false} />
      <CylMesh args={[0.035, 0.035, 0.14, 8]} position={[-3.38, FY + 1.26, 7.72]} material={mat.bedding} castShadow={false} />
      <BoxMesh size={[0.68, 0.04, 0.48]} position={[-3.25, FY + 0.02, 7.1]} material={mat.conwood} castShadow={false} />
      <BoxMesh size={[0.42, 0.42, 0.56]} position={[-2.05, FY + 0.21, 7.45]} material={mat.bedding} />
      <BoxMesh size={[0.4, 0.45, 0.2]} position={[-2.05, FY + 0.62, 7.65]} material={mat.bedding} />
      <BoxMesh size={[0.14, 0.025, 0.08]} position={[-2.05, FY + 0.86, 7.65]} material={mat.chrome} castShadow={false} />
      <BoxMesh size={[0.92, 0.44, 0.46]} position={[-1.12, FY + 0.58, 7.54]} material={mat.conwood} />
      <BoxMesh size={[0.94, 0.04, 0.48]} position={[-1.12, FY + 0.82, 7.54]} material={mat.stone} />
      <CylMesh args={[0.2, 0.16, 0.12, 16]} position={[-1.12, FY + 0.9, 7.54]} material={mat.bedding} castShadow={false} />
      <CylMesh args={[0.018, 0.018, 0.22, 8]} position={[-1.12, FY + 0.96, 7.72]} material={mat.chrome} castShadow={false} />
      <BoxMesh size={[0.8, 0.92, 0.04]} position={[-1.12, FY + 1.56, 7.77]} material={mat.mirror} castShadow={false} />
      <BoxMesh size={[0.82, 0.03, 0.03]} position={[-1.12, FY + 2.04, 7.76]} material={mat.ledWarm} castShadow={false} />
      <CylMesh args={[0.016, 0.016, 0.58, 8]} position={[-0.72, FY + 1.12, 6.4]} rotation={[Math.PI / 2, 0, 0]} material={mat.chrome} castShadow={false} />
      <BoxMesh size={[0.06, 0.5, 0.34]} position={[-0.74, FY + 0.9, 6.4]} material={mat.fabricLight} castShadow={false} />
      {/* High frosted transom window glass seated inside real wall cutout */}
      <BoxMesh
        size={[0.98, 0.42, 0.06]}
        position={[-2.05, 2.8, 7.9]}
        material={mat.frostedGlass}
        castShadow={false}
      />
      <Lamp position={[-2.1, 3.45, 6.8]} lampFactor={lampFactor} maxIntensity={0.75} />

      {/* === STRAIGHT STAIRCASE (17 treads, X: -3.80..-2.68, Z: +0.75..+4.43) === */}
      {stairSteps.map((i) => {
        const sy = 0.4 + i * 0.2;
        const sz = 0.75 + i * 0.23;
        return (
          <React.Fragment key={i}>
            <BoxMesh size={[1.12, 0.06, 0.24]} position={[-3.24, sy, sz]} material={mat.conwood} />
            <BoxMesh size={[0.14, 0.18, 0.2]} position={[-3.24, sy - 0.1, sz - 0.04]} material={mat.charcoal} />
          </React.Fragment>
        );
      })}
      <BoxMesh
        size={[0.06, 0.06, 4.88]}
        position={[-2.7, 2.9, 2.59]}
        rotation={[handrailAngle, 0, 0]}
        material={mat.conwood}
      />
      {[
        { z: 0.75, baseY: 0.4 },
        { z: 1.98, baseY: 1.47 },
        { z: 3.2, baseY: 2.53 },
        { z: 4.43, baseY: 3.6 },
      ].map((b) => (
        <BoxMesh
          key={b.z}
          size={[0.04, 0.9, 0.04]}
          position={[-2.7, b.baseY + 0.45, b.z]}
          material={mat.charcoal}
        />
      ))}
      <mesh position={[-2.7, 2.45, 2.59]} rotation={[handrailAngle, 0, 0]} material={mat.glass}>
        <boxGeometry args={[0.03, 0.78, 4.84]} />
      </mesh>

      {/* === MAXIMIZED BESPOKE UNDER-STAIR STORAGE — MENTOK SAMPAI TEMBOK KM LT. 1 (Z = 1.00..5.67, flush against Z = 5.68!) === */}
      {/* 0. Mini Shoe Drawer (Z = 1.00..1.44, h = 0.34) */}
      <BoxMesh size={[1.04, 0.34, 0.44]} position={[-3.26, FY + 0.17, 1.22]} material={mat.conwood} />
      <BoxMesh size={[0.025, 0.03, 0.18]} position={[-2.72, FY + 0.2, 1.22]} material={mat.chrome} castShadow={false} />

      {/* 1. Low Shoe Drawers (Z = 1.45..2.15, h = 0.62) */}
      <BoxMesh size={[1.04, 0.62, 0.7]} position={[-3.26, FY + 0.31, 1.8]} material={mat.conwood} />
      <BoxMesh size={[0.02, 0.02, 0.66]} position={[-2.73, FY + 0.31, 1.8]} material={mat.charcoal} castShadow={false} />
      <BoxMesh size={[0.025, 0.03, 0.24]} position={[-2.72, FY + 0.46, 1.8]} material={mat.chrome} castShadow={false} />
      <BoxMesh size={[0.025, 0.03, 0.24]} position={[-2.72, FY + 0.16, 1.8]} material={mat.chrome} castShadow={false} />

      {/* 2. Mid Storage Cabinet (Z = 2.16..2.92, h = 1.20) */}
      <BoxMesh size={[1.04, 1.2, 0.76]} position={[-3.26, FY + 0.6, 2.54]} material={mat.conwood} />
      <BoxMesh size={[0.02, 0.84, 0.02]} position={[-2.73, FY + 0.76, 2.54]} material={mat.charcoal} castShadow={false} />
      <BoxMesh size={[0.02, 0.02, 0.72]} position={[-2.73, FY + 0.32, 2.54]} material={mat.charcoal} castShadow={false} />
      <BoxMesh size={[0.025, 0.16, 0.02]} position={[-2.72, FY + 0.78, 2.47]} material={mat.chrome} castShadow={false} />
      <BoxMesh size={[0.025, 0.16, 0.02]} position={[-2.72, FY + 0.78, 2.61]} material={mat.chrome} castShadow={false} />
      <BoxMesh size={[0.025, 0.03, 0.24]} position={[-2.72, FY + 0.18, 2.54]} material={mat.chrome} castShadow={false} />

      {/* 3. Tall Utility Cabinet + Lit Display Niche (Z = 2.93..3.72, h = 1.86) */}
      <BoxMesh size={[1.04, 1.86, 0.79]} position={[-3.26, FY + 0.93, 3.325]} material={mat.conwood} />
      <BoxMesh size={[0.02, 1.32, 0.02]} position={[-2.73, FY + 0.68, 3.325]} material={mat.charcoal} castShadow={false} />
      <BoxMesh size={[0.025, 0.2, 0.02]} position={[-2.72, FY + 0.9, 3.25]} material={mat.chrome} castShadow={false} />
      <BoxMesh size={[0.025, 0.2, 0.02]} position={[-2.72, FY + 0.9, 3.4]} material={mat.chrome} castShadow={false} />
      <BoxMesh size={[0.26, 0.42, 0.68]} position={[-2.85, FY + 1.56, 3.325]} material={mat.wallWhite} castShadow={false} />
      <BoxMesh size={[0.03, 0.025, 0.64]} position={[-2.76, FY + 1.75, 3.325]} material={mat.ledWarm} castShadow={false} />
      <CylMesh args={[0.055, 0.045, 0.18, 10]} position={[-2.86, FY + 1.44, 3.16]} material={mat.charcoal} castShadow={false} />
      <BoxMesh size={[0.14, 0.2, 0.12]} position={[-2.86, FY + 1.45, 3.46]} material={mat.fabricAccent} castShadow={false} />

      {/* 4. Tall Closet (Z = 3.73..4.53, h = 2.55) */}
      <BoxMesh size={[1.04, 2.55, 0.8]} position={[-3.26, FY + 1.275, 4.13]} material={mat.conwood} />
      <BoxMesh size={[0.02, 2.46, 0.02]} position={[-2.73, FY + 1.275, 4.13]} material={mat.charcoal} castShadow={false} />
      <BoxMesh size={[0.025, 0.34, 0.02]} position={[-2.72, FY + 1.24, 4.05]} material={mat.chrome} castShadow={false} />
      <BoxMesh size={[0.025, 0.34, 0.02]} position={[-2.72, FY + 1.24, 4.21]} material={mat.chrome} castShadow={false} />

      {/* 5. Floor-to-Ceiling Full-Height Closet under Floor 2 Landing — MENTOK TEMBOK KM LT. 1 (Z = 4.54..5.67, h = 3.38) */}
      <BoxMesh size={[1.04, 3.38, 1.13]} position={[-3.26, FY + 1.69, 5.105]} material={mat.conwood} />
      {/* Horizontal reveal separating lower tall doors (Y:0.2..2.5) & overhead upper cabinet doors (Y:2.52..3.58) */}
      <BoxMesh size={[0.02, 0.025, 1.09]} position={[-2.73, FY + 2.32, 5.105]} material={mat.charcoal} castShadow={false} />
      {/* Vertical center seam for double doors */}
      <BoxMesh size={[0.02, 3.32, 0.02]} position={[-2.73, FY + 1.69, 5.105]} material={mat.charcoal} castShadow={false} />
      {/* Brushed chrome pulls (lower tall doors & upper cabinet doors) */}
      <BoxMesh size={[0.025, 0.4, 0.02]} position={[-2.72, FY + 1.26, 5.01]} material={mat.chrome} castShadow={false} />
      <BoxMesh size={[0.025, 0.4, 0.02]} position={[-2.72, FY + 1.26, 5.2]} material={mat.chrome} castShadow={false} />
      <BoxMesh size={[0.025, 0.18, 0.02]} position={[-2.72, FY + 2.7, 5.02]} material={mat.chrome} castShadow={false} />
      <BoxMesh size={[0.025, 0.18, 0.02]} position={[-2.72, FY + 2.7, 5.19]} material={mat.chrome} castShadow={false} />

      {/* Optional 3D Floating Room Labels */}
      {showLabels &&
        (['living_room', 'master_bedroom', 'kitchen_dining', 'bathroom_l1'] as RoomId[]).map((id) => {
          const p = ROOM_PRESETS[id];
          if (!p.labelPos) return null;
          return (
            <RoomLabel3D
              key={id}
              position={p.labelPos}
              title={p.shortLabel}
              area={p.area}
              accent={p.accent}
              onClick={() => onSelectRoom(id)}
            />
          );
        })}
    </group>
  );
};

export const Floor1 = React.memo(Floor1Base);
