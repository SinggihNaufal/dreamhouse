import React from 'react';
import { ROOM_PRESETS } from '../../data/rooms';
import type { DoorStates, RoomId, ViewMode } from '../../types/house';
import { useMaterials } from './MaterialsContext';
import {
  BoxMesh,
  CylMesh,
  DetailedBed,
  FloorLamp,
  Lamp,
  OfficeChair,
  PottedPlant,
  RoomLabel3D,
  WorkstationDesk,
} from './FurnitureHelpers';

interface Floor2Props {
  viewMode: ViewMode;
  doors: DoorStates;
  lampFactor: number;
  showLabels: boolean;
  onSelectRoom: (id: RoomId) => void;
}

const Floor2Base: React.FC<Floor2Props> = ({
  viewMode,
  doors,
  lampFactor,
  showLabels,
  onSelectRoom,
}) => {
  const mat = useMaterials();
  const showCeilingFixtures = viewMode !== 'floor2';
  const Y0 = 3.6; // Slab bottom
  const FY = 3.8; // Floor 2 top surface
  const H = 3.4; // Clear height (Y: 3.80..7.20)
  const CY = FY + H / 2; // Wall vertical center = 5.50

  return (
    <group name="floor-2">
      {/* === FLOOR 2 SLABS — STRICTLY INSIDE EXTERIOR WALLS (X: -3.85..+3.80, Z: -3.80..+7.80) === */}
      {/* Ruang TV & Keluarga Front-Left Slab: X: -3.85..+0.20, Z: -3.80..+0.55 */}
      <BoxMesh size={[4.05, 0.2, 4.35]} position={[-1.825, Y0 + 0.1, -1.625]} material={mat.floorWood} />
      {/* Ruang Office 2 Orang Front-Right Slab: X: +0.20..+3.80, Z: -3.80..+0.20 */}
      <BoxMesh size={[3.6, 0.2, 4.0]} position={[2.0, Y0 + 0.1, -1.8]} material={mat.floorWood} />
      {/* Corridor beside stairwell & courtyard: X: -2.65..+0.20, Z: +0.55..+4.55 */}
      <BoxMesh size={[2.85, 0.2, 4.0]} position={[-1.225, Y0 + 0.1, 2.55]} material={mat.floorWood} />
      {/* Top stair landing: X: -3.85..+0.20, Z: +4.55..+5.75 */}
      <BoxMesh size={[4.05, 0.2, 1.2]} position={[-1.825, Y0 + 0.1, 5.15]} material={mat.floorWood} />
      {/* Bedroom 2 (Sedang) Back-Right Slab: X: +0.20..+3.80, Z: +3.40..+7.00 */}
      <BoxMesh size={[3.6, 0.2, 3.6]} position={[2.0, Y0 + 0.1, 5.2]} material={mat.floorWood} />
      {/* Bathroom L2 terrazzo slab (Plumbing-aligned above KM Lt. 1): X: -3.85..-1.60, Z: +5.75..+7.80 */}
      <BoxMesh size={[2.25, 0.2, 2.05]} position={[-2.725, Y0 + 0.1, 6.775]} material={mat.terrazzo} />
      {/* Laundry & Drying semi-outdoor terrazzo slabs */}
      <BoxMesh size={[1.8, 0.2, 2.05]} position={[-0.7, Y0 + 0.1, 6.775]} material={mat.terrazzo} />
      <BoxMesh size={[3.6, 0.2, 0.8]} position={[2.0, Y0 + 0.1, 7.4]} material={mat.terrazzo} />

      {/* === EXTERIOR WALLS FLOOR 2 (SEALED TIGHT, ZERO CORNER Z-FIGHTING!) === */}
      {/* Right party wall: strictly between Z = -3.80 & Z = +7.80 */}
      <BoxMesh size={[0.2, 3.6, 11.6]} position={[3.9, 5.4, 2.0]} material={mat.wall} />
      {/* Rear wall behind Bathroom L2 split cleanly around high frosted window (X: -3.22..-2.38, Y: 6.15..6.65) */}
      <BoxMesh size={[0.78, 3.6, 0.2]} position={[-3.61, 5.4, 7.9]} material={mat.wall} />
      <BoxMesh size={[0.78, 3.6, 0.2]} position={[-1.99, 5.4, 7.9]} material={mat.wall} />
      <BoxMesh size={[0.84, 2.55, 0.2]} position={[-2.8, 4.875, 7.9]} material={mat.wall} />
      <BoxMesh size={[0.84, 0.55, 0.2]} position={[-2.8, 6.925, 7.9]} material={mat.wall} />
      <BoxMesh size={[0.83, 0.04, 0.21]} position={[-2.8, 6.17, 7.9]} material={mat.charcoal} castShadow={false} />
      <BoxMesh size={[0.83, 0.04, 0.21]} position={[-2.8, 6.63, 7.9]} material={mat.charcoal} castShadow={false} />
      {/* Rear roster breeze-block wall for Laundry & service terrace (X: -1.60..+4.00, Z = +7.9) */}
      <BoxMesh size={[5.6, 3.6, 0.16]} position={[1.2, 5.4, 7.9]} material={mat.roster} />
      {/* Rear wall separating Bedroom 2 & rear service terrace (Z = +7.0, sealed tightly to X = +3.80) */}
      <BoxMesh size={[2.75, H, 0.14]} position={[2.425, CY, 7.0]} material={mat.wallWhite} />
      <BoxMesh size={[0.85, 1.1, 0.14]} position={[0.625, FY + 2.85, 7.0]} material={mat.wallWhite} />
      <mesh position={[0.625, FY + 1.15, 7.0]} material={mat.glass}>
        <boxGeometry args={[0.85, 2.3, 0.06]} />
      </mesh>
      <BoxMesh size={[0.88, 0.04, 0.15]} position={[0.625, FY + 2.3, 7.0]} material={mat.charcoal} castShadow={false} />

      {/* Front Cantilevered Box (Ruang Office) split cleanly around vertical accent window (X: 0.92..1.48, Y: 4.65..6.65) */}
      <BoxMesh size={[0.72, 3.6, 0.2]} position={[0.56, 5.4, -3.9]} material={mat.wall} />
      <BoxMesh size={[2.52, 3.6, 0.2]} position={[2.74, 5.4, -3.9]} material={mat.wall} />
      <BoxMesh size={[0.56, 1.05, 0.2]} position={[1.2, 4.125, -3.9]} material={mat.wall} />
      <BoxMesh size={[0.56, 0.55, 0.2]} position={[1.2, 6.925, -3.9]} material={mat.wall} />
      {Array.from({ length: 14 }, (_, i) => 0.42 + i * 0.24).map((sx) => (
        <BoxMesh key={sx} size={[0.12, H - 0.25, 0.08]} position={[sx, CY, -4.04]} material={mat.conwood} />
      ))}
      <BoxMesh size={[0.55, 0.05, 0.21]} position={[1.2, 4.675, -3.9]} material={mat.charcoal} castShadow={false} />
      <BoxMesh size={[0.55, 0.05, 0.21]} position={[1.2, 6.625, -3.9]} material={mat.charcoal} castShadow={false} />
      <BoxMesh
        size={[0.54, 1.9, 0.06]}
        position={[1.2, 5.65, -3.9]}
        material={mat.reflectiveGlass}
        castShadow={false}
      />

      {/* Ruang TV Closed Front Facade cleanly aligned at Z = -3.9 (NO Balcony, ZERO slab edge gap!) */}
      {/* Lower solid knee wall sealing Y = 3.60..4.65 */}
      <BoxMesh size={[4.2, 1.05, 0.2]} position={[-1.9, 4.125, -3.9]} material={mat.wall} />
      {/* Upper header wall Y = 6.80..7.20 */}
      <BoxMesh size={[4.2, 0.4, 0.2]} position={[-1.9, 7.0, -3.9]} material={mat.wall} />
      {/* Side jambs sealed flush to X = -4.00 and X = +0.20 */}
      <BoxMesh size={[0.44, 2.15, 0.2]} position={[-3.78, FY + 1.925, -3.9]} material={mat.wall} />
      <BoxMesh size={[0.44, 2.15, 0.2]} position={[-0.02, FY + 1.925, -3.9]} material={mat.wall} />
      {/* Panoramic glass & charcoal mullions strictly fitted inside opening */}
      <mesh position={[-1.9, FY + 1.925, -3.9]} material={mat.glass}>
        <boxGeometry args={[3.31, 2.04, 0.06]} />
      </mesh>
      <BoxMesh size={[3.31, 0.06, 0.16]} position={[-1.9, FY + 0.88, -3.9]} material={mat.charcoal} />
      <BoxMesh size={[3.31, 0.06, 0.16]} position={[-1.9, FY + 2.97, -3.9]} material={mat.charcoal} />
      <BoxMesh size={[0.05, 2.04, 0.1]} position={[-2.75, FY + 1.925, -3.9]} material={mat.charcoal} />
      <BoxMesh size={[0.05, 2.04, 0.1]} position={[-1.05, FY + 1.925, -3.9]} material={mat.charcoal} />

      {/* === INTERIOR PARTITIONS === */}
      {/* East Partition separating Ruang TV & Ruang Office (X = +0.2, Z: -3.80..+0.20) with animated doorway at Z: -1.0..-0.16 */}
      <BoxMesh size={[0.14, H, 2.8]} position={[0.2, CY, -2.4]} material={mat.wallWhite} />
      <BoxMesh size={[0.14, 1.05, 0.85]} position={[0.2, FY + 2.875, -0.58]} material={mat.wallWhite} />
      <BoxMesh size={[0.14, H, 0.36]} position={[0.2, CY, 0.02]} material={mat.wallWhite} />
      <BoxMesh size={[0.15, 2.35, 0.03]} position={[0.2, FY + 1.175, -0.99]} material={mat.charcoal} castShadow={false} />
      <BoxMesh size={[0.15, 2.35, 0.03]} position={[0.2, FY + 1.175, -0.17]} material={mat.charcoal} castShadow={false} />
      <BoxMesh size={[0.15, 0.03, 0.85]} position={[0.2, FY + 2.34, -0.58]} material={mat.charcoal} castShadow={false} />
      {/* Hinged Ruang Office door (swings inward +X into office!) */}
      <group position={[0.24, FY, -0.98]} rotation={[0, doors.office * 1.55, 0]}>
        <BoxMesh size={[0.05, 2.28, 0.8]} position={[0, 1.14, 0.4]} material={mat.conwood} />
        <BoxMesh size={[0.035, 0.2, 0.04]} position={[-0.04, 1.05, 0.7]} material={mat.chrome} castShadow={false} />
        <BoxMesh size={[0.035, 0.2, 0.04]} position={[0.04, 1.05, 0.7]} material={mat.chrome} castShadow={false} />
      </group>

      {/* East Partition separating Corridor & Bedroom 2 (X = +0.2, Z: +3.40..+7.00) with animated doorway at Z: +4.4..+5.2 */}
      <BoxMesh size={[0.14, H, 1.0]} position={[0.2, CY, 3.9]} material={mat.wallWhite} />
      <BoxMesh size={[0.14, 1.05, 0.85]} position={[0.2, FY + 2.875, 4.8]} material={mat.wallWhite} />
      <BoxMesh size={[0.14, H, 1.8]} position={[0.2, CY, 6.1]} material={mat.wallWhite} />
      <BoxMesh size={[0.15, 2.35, 0.03]} position={[0.2, FY + 1.175, 4.41]} material={mat.charcoal} castShadow={false} />
      <BoxMesh size={[0.15, 2.35, 0.03]} position={[0.2, FY + 1.175, 5.19]} material={mat.charcoal} castShadow={false} />
      <BoxMesh size={[0.15, 0.03, 0.81]} position={[0.2, FY + 2.34, 4.8]} material={mat.charcoal} castShadow={false} />
      {/* Hinged Kamar Tidur 2 door (swings inward +X into bedroom 2!) */}
      <group position={[0.24, FY, 4.42]} rotation={[0, doors.kt2 * 1.55, 0]}>
        <BoxMesh size={[0.05, 2.28, 0.78]} position={[0, 1.14, 0.39]} material={mat.conwood} />
        <BoxMesh size={[0.035, 0.2, 0.04]} position={[-0.04, 1.05, 0.68]} material={mat.chrome} castShadow={false} />
        <BoxMesh size={[0.035, 0.2, 0.04]} position={[0.04, 1.05, 0.68]} material={mat.chrome} castShadow={false} />
      </group>

      {/* Bathroom L2 & Laundry front partition (Z = +5.75 — plumbing aligned, both doors animated!) */}
      <BoxMesh size={[1.35, H, 0.14]} position={[-3.175, CY, 5.75]} material={mat.wallWhite} />
      <BoxMesh size={[0.85, 1.05, 0.14]} position={[-2.08, FY + 2.875, 5.75]} material={mat.wallWhite} />
      <BoxMesh size={[0.35, H, 0.14]} position={[-1.48, CY, 5.75]} material={mat.wallWhite} />
      <BoxMesh size={[0.03, 2.35, 0.15]} position={[-2.49, FY + 1.175, 5.75]} material={mat.charcoal} castShadow={false} />
      <BoxMesh size={[0.03, 2.35, 0.15]} position={[-1.66, FY + 1.175, 5.75]} material={mat.charcoal} castShadow={false} />
      <BoxMesh size={[0.86, 0.03, 0.15]} position={[-2.075, FY + 2.34, 5.75]} material={mat.charcoal} castShadow={false} />
      {/* Hinged KM Lt. 2 door (swings inward +Z into bathroom 2!) */}
      <group position={[-2.48, FY, 5.8]} rotation={[0, -doors.km2 * 1.55, 0]}>
        <BoxMesh size={[0.82, 2.28, 0.05]} position={[0.41, 1.14, 0]} material={mat.conwood} />
        <BoxMesh size={[0.04, 0.2, 0.035]} position={[0.72, 1.05, -0.04]} material={mat.chrome} castShadow={false} />
        <BoxMesh size={[0.04, 0.2, 0.035]} position={[0.72, 1.05, 0.04]} material={mat.chrome} castShadow={false} />
      </group>
      {/* Sealed wall header above Laundry framed glass door */}
      <BoxMesh size={[0.92, 1.1, 0.14]} position={[-0.85, FY + 2.85, 5.75]} material={mat.wallWhite} />
      <BoxMesh size={[0.92, 0.04, 0.15]} position={[-0.85, FY + 2.3, 5.75]} material={mat.charcoal} castShadow={false} />
      {/* Hinged Charcoal-Framed Glass Laundry Door (swings inward +Z into laundry!) */}
      <group position={[-1.28, FY, 5.8]} rotation={[0, -doors.laundry * 1.55, 0]}>
        <BoxMesh size={[0.05, 2.26, 0.05]} position={[0.025, 1.13, 0]} material={mat.charcoal} />
        <BoxMesh size={[0.05, 2.26, 0.05]} position={[0.835, 1.13, 0]} material={mat.charcoal} />
        <BoxMesh size={[0.86, 0.05, 0.05]} position={[0.43, 2.235, 0]} material={mat.charcoal} />
        <BoxMesh size={[0.86, 0.05, 0.05]} position={[0.43, 0.025, 0]} material={mat.charcoal} />
        <mesh position={[0.43, 1.13, 0]} material={mat.glass}>
          <boxGeometry args={[0.76, 2.16, 0.03]} />
        </mesh>
        <BoxMesh size={[0.04, 0.24, 0.04]} position={[0.75, 1.08, -0.04]} material={mat.chrome} castShadow={false} />
        <BoxMesh size={[0.04, 0.24, 0.04]} position={[0.75, 1.08, 0.04]} material={mat.chrome} castShadow={false} />
      </group>
      <BoxMesh size={[0.6, H, 0.14]} position={[-0.1, CY, 5.75]} material={mat.wallWhite} />
      {/* Wall between Bathroom L2 and Laundry (X = -1.6) */}
      <BoxMesh size={[0.14, H, 2.05]} position={[-1.6, CY, 6.775]} material={mat.wallWhite} />

      {/* Stairwell Safety Glass Balustrade (X: -3.85..-2.65, Z: +0.55..+4.55) */}
      <mesh position={[-2.65, FY + 0.52, 2.55]} material={mat.glass}>
        <boxGeometry args={[0.05, 1.0, 4.0]} />
      </mesh>
      <BoxMesh size={[0.08, 0.05, 4.04]} position={[-2.65, FY + 1.04, 2.55]} material={mat.conwood} />
      <mesh position={[-3.25, FY + 0.52, 0.55]} material={mat.glass}>
        <boxGeometry args={[1.2, 1.0, 0.05]} />
      </mesh>
      <BoxMesh size={[1.24, 0.05, 0.08]} position={[-3.25, FY + 1.04, 0.55]} material={mat.conwood} />

      {/* === FLOOR 2 FULL-HEIGHT GLASS WALLS AROUND COURTYARD VOID (SEALED WITH TRACKS & MULLIONS) === */}
      <BoxMesh size={[0.09, H, 0.09]} position={[0.2, CY, 0.2]} material={mat.charcoal} />
      <BoxMesh size={[0.09, H, 0.09]} position={[0.2, CY, 3.4]} material={mat.charcoal} />
      <BoxMesh size={[0.1, 0.06, 3.1]} position={[0.2, FY + 0.03, 1.8]} material={mat.charcoal} />
      <BoxMesh size={[0.1, 0.06, 3.1]} position={[0.2, FY + H - 0.03, 1.8]} material={mat.charcoal} />
      <BoxMesh size={[3.54, 0.06, 0.1]} position={[2.02, FY + 0.03, 0.2]} material={mat.charcoal} />
      <BoxMesh size={[3.54, 0.06, 0.1]} position={[2.02, FY + H - 0.03, 0.2]} material={mat.charcoal} />
      <BoxMesh size={[3.54, 0.06, 0.1]} position={[2.02, FY + 0.03, 3.4]} material={mat.charcoal} />
      <BoxMesh size={[3.54, 0.06, 0.1]} position={[2.02, FY + H - 0.03, 3.4]} material={mat.charcoal} />

      <mesh position={[0.2, CY, 1.8]} material={mat.glass}>
        <boxGeometry args={[0.06, H - 0.12, 3.1]} />
      </mesh>
      <mesh position={[2.02, CY, 0.2]} material={mat.glass}>
        <boxGeometry args={[3.54, H - 0.12, 0.06]} />
      </mesh>
      <mesh position={[2.02, CY, 3.4]} material={mat.glass}>
        <boxGeometry args={[3.54, H - 0.12, 0.06]} />
      </mesh>

      {/* === RUANG TV & KELUARGA (LT. 2 DEPAN KIRI) === */}
      <BoxMesh
        size={[2.8, 0.02, 2.9]}
        position={[-1.85, FY + 0.015, -2.15]}
        material={mat.fabricGrey}
        castShadow={false}
        receiveShadow
      />
      <group position={[0.08, FY, -2.25]}>
        {Array.from({ length: 11 }, (_, i) => -0.95 + i * 0.19).map((sz) => (
          <BoxMesh key={sz} size={[0.04, 2.45, 0.08]} position={[0.03, 1.42, sz]} material={mat.conwood} />
        ))}
        <BoxMesh size={[0.03, 1.04, 1.78]} position={[0.0, 1.42, 0]} material={mat.wallWhite} castShadow={false} />
        <BoxMesh size={[0.02, 0.025, 1.66]} position={[-0.012, 1.94, 0]} material={mat.ledWarm} castShadow={false} />
        <BoxMesh size={[0.02, 0.025, 1.66]} position={[-0.012, 0.9, 0]} material={mat.ledWarm} castShadow={false} />
        <BoxMesh size={[0.04, 0.9, 1.6]} position={[-0.035, 1.42, 0]} material={mat.charcoal} />
        <mesh position={[-0.057, 1.42, 0]} rotation={[0, -Math.PI / 2, 0]}>
          <planeGeometry args={[1.54, 0.84]} />
          <meshStandardMaterial
            color="#0f172a"
            emissive="#1e3a5f"
            emissiveIntensity={0.42}
            roughness={0.12}
            metalness={0.45}
          />
        </mesh>
        <BoxMesh size={[0.38, 0.3, 2.15]} position={[-0.19, 0.42, 0]} material={mat.conwood} />
        <BoxMesh size={[0.09, 0.065, 1.05]} position={[-0.24, 0.6, 0]} material={mat.charcoal} castShadow={false} />
        <BoxMesh size={[0.18, 0.04, 0.24]} position={[-0.22, 0.59, -0.78]} material={mat.wallWhite} castShadow={false} />
        <CylMesh args={[0.05, 0.065, 0.16, 10]} position={[-0.22, 0.65, 0.78]} material={mat.bedding} castShadow={false} />
      </group>

      <group position={[-2.75, FY, -2.25]}>
        <BoxMesh size={[0.9, 0.38, 2.3]} position={[0, 0.19, 0]} material={mat.fabricLight} />
        <BoxMesh size={[0.2, 0.44, 2.3]} position={[-0.35, 0.56, 0]} material={mat.fabricLight} />
        {/* Chaise lounge starts flush at main sofa front edge (+0.45) — ZERO cushion Z-fighting! */}
        <BoxMesh size={[0.82, 0.38, 0.84]} position={[0.86, 0.19, -0.73]} material={mat.fabricLight} />
        <BoxMesh size={[0.9, 0.32, 0.16]} position={[0, 0.48, -1.08]} material={mat.fabricLight} />
        <BoxMesh size={[0.9, 0.32, 0.16]} position={[0, 0.48, 1.08]} material={mat.fabricLight} />
        <BoxMesh size={[0.52, 0.05, 0.55]} position={[0.86, 0.4, -0.74]} material={mat.fabricAccent} castShadow={false} />
        <BoxMesh size={[0.14, 0.3, 0.32]} position={[-0.18, 0.54, -0.68]} material={mat.fabricAccent} castShadow={false} />
        <BoxMesh size={[0.14, 0.28, 0.3]} position={[-0.18, 0.53, 0.05]} material={mat.fabricGrey} castShadow={false} />
        <BoxMesh size={[0.14, 0.3, 0.32]} position={[-0.18, 0.54, 0.72]} material={mat.fabricAccent} castShadow={false} />
      </group>
      <BoxMesh size={[0.62, 0.28, 1.05]} position={[-1.42, FY + 0.14, -1.78]} material={mat.conwood} />
      <BoxMesh size={[0.2, 0.035, 0.26]} position={[-1.42, FY + 0.3, -1.7]} material={mat.wallWhite} castShadow={false} />
      <FloorLamp position={[-3.38, FY, -0.75]} lampFactor={lampFactor} />
      <PottedPlant position={[-3.45, FY, -3.38]} scale={0.85} />
      {showCeilingFixtures && <Lamp position={[-1.8, 7.02, -2.1]} lampFactor={lampFactor} maxIntensity={1.0} />}

      {/* === KORIDOR BACA / READING NOOK (flush beside courtyard glass track) === */}
      <BoxMesh size={[0.58, 0.42, 2.2]} position={[-0.15, FY + 0.21, 1.9]} material={mat.conwood} />
      <BoxMesh size={[0.56, 0.08, 2.12]} position={[-0.15, FY + 0.46, 1.9]} material={mat.fabricLight} />
      <BoxMesh size={[0.16, 0.28, 0.28]} position={[-0.21, FY + 0.62, 1.1]} material={mat.fabricAccent} castShadow={false} />
      <BoxMesh size={[0.16, 0.28, 0.28]} position={[-0.21, FY + 0.62, 2.7]} material={mat.fabricGrey} castShadow={false} />
      <BoxMesh size={[0.42, 1.35, 0.56]} position={[-0.1, FY + 0.675, 3.35]} material={mat.conwood} />
      <BoxMesh size={[0.3, 0.24, 0.08]} position={[-0.1, FY + 1.12, 3.22]} material={mat.fabricAccent} castShadow={false} />
      <BoxMesh size={[0.3, 0.22, 0.08]} position={[-0.1, FY + 1.11, 3.34]} material={mat.bedding} castShadow={false} />

      {/* === RUANG OFFICE — 2 ORANG / 2 MEJA KERJA === */}
      <BoxMesh
        size={[2.6, 0.02, 2.9]}
        position={[2.0, FY + 0.015, -1.85]}
        material={mat.fabricGrey}
        castShadow={false}
        receiveShadow
      />
      <WorkstationDesk position={[3.42, FY, -2.85]} rotationY={-Math.PI / 2} dualMonitor lampFactor={lampFactor} />
      <OfficeChair position={[2.52, FY, -2.85]} rotationY={Math.PI / 2 - 0.14} />
      <WorkstationDesk position={[3.42, FY, -0.92]} rotationY={-Math.PI / 2} dualMonitor={false} lampFactor={lampFactor} />
      <OfficeChair position={[2.52, FY, -0.92]} rotationY={Math.PI / 2 + 0.12} />

      <BoxMesh size={[0.48, 0.72, 0.36]} position={[3.54, FY + 0.36, -1.88]} material={mat.wallWhite} />
      <BoxMesh size={[0.34, 0.18, 0.28]} position={[3.54, FY + 0.81, -1.88]} material={mat.charcoal} castShadow={false} />
      <BoxMesh size={[0.2, 0.04, 0.18]} position={[3.37, FY + 0.76, -1.88]} material={mat.bedding} castShadow={false} />

      <group position={[0.46, FY, -2.42]}>
        <BoxMesh size={[0.36, 2.35, 1.95]} position={[0, 1.175, 0]} material={mat.conwood} />
        {[0.45, 0.92, 1.38, 1.85].map((sy) => (
          <BoxMesh key={sy} size={[0.32, 0.36, 1.78]} position={[0.04, sy, 0]} material={mat.wallWhite} castShadow={false} />
        ))}
        {[
          { y: 0.92, z: -0.58, h: 0.28, col: '#0284c7' },
          { y: 0.92, z: -0.44, h: 0.26, col: '#f59e0b' },
          { y: 0.92, z: -0.32, h: 0.3, col: '#334155' },
          { y: 1.38, z: 0.32, h: 0.27, col: '#10b981' },
          { y: 1.38, z: 0.46, h: 0.25, col: '#e2e8f0' },
          { y: 1.85, z: -0.25, h: 0.24, col: '#f97316' },
          { y: 1.85, z: 0.18, h: 0.26, col: '#475569' },
        ].map((bk, i) => (
          <mesh key={i} position={[0.08, bk.y - 0.16 + bk.h / 2, bk.z]}>
            <boxGeometry args={[0.22, bk.h, 0.1]} />
            <meshStandardMaterial color={bk.col} roughness={0.75} />
          </mesh>
        ))}
        <BoxMesh size={[0.24, 0.24, 0.38]} position={[0.08, 0.39, -0.45]} material={mat.charcoal} castShadow={false} />
        <BoxMesh size={[0.24, 0.24, 0.38]} position={[0.08, 0.39, 0.45]} material={mat.charcoal} castShadow={false} />
      </group>

      <BoxMesh size={[1.35, 0.92, 0.04]} position={[2.38, FY + 1.56, -3.75]} material={mat.bedding} castShadow={false} />
      <BoxMesh size={[1.39, 0.04, 0.06]} position={[2.38, FY + 2.02, -3.74]} material={mat.charcoal} castShadow={false} />
      <BoxMesh size={[1.39, 0.04, 0.1]} position={[2.38, FY + 1.09, -3.72]} material={mat.charcoal} castShadow={false} />

      <PottedPlant position={[0.98, FY, -0.28]} scale={0.85} />
      {showCeilingFixtures && (
        <>
          <BoxMesh size={[0.1, 0.06, 2.2]} position={[2.8, 6.72, -1.88]} material={mat.charcoal} castShadow={false} />
          <BoxMesh size={[0.08, 0.02, 2.1]} position={[2.8, 6.68, -1.88]} material={mat.ledWarm} castShadow={false} />
          <Lamp position={[2.1, 7.02, -1.85]} lampFactor={lampFactor} maxIntensity={1.0} />
        </>
      )}

      {/* === KAMAR TIDUR 2 — SEDANG === */}
      <BoxMesh
        size={[2.6, 0.02, 2.5]}
        position={[2.25, FY + 0.015, 5.55]}
        material={mat.fabricGrey}
        castShadow={false}
        receiveShadow
      />
      <DetailedBed
        position={[2.25, FY, 5.88]}
        width={1.6}
        length={1.9}
        headboardWidth={2.2}
        accentColor="grey"
        lampFactor={lampFactor}
        rotationY={Math.PI}
      />
      <BoxMesh size={[0.92, 0.62, 0.04]} position={[2.25, FY + 1.82, 6.9]} material={mat.charcoal} castShadow={false} />
      <BoxMesh size={[0.8, 0.5, 0.05]} position={[2.25, FY + 1.82, 6.88]} material={mat.fabricAccent} castShadow={false} />
      <BoxMesh size={[0.55, 2.35, 1.38]} position={[0.56, FY + 1.175, 6.1]} material={mat.wallWhite} />
      <BoxMesh size={[0.02, 2.25, 0.02]} position={[0.84, FY + 1.175, 6.1]} material={mat.charcoal} castShadow={false} />
      <BoxMesh size={[0.52, 0.06, 1.1]} position={[3.53, FY + 0.74, 4.35]} material={mat.conwood} />
      <BoxMesh size={[0.48, 0.72, 0.05]} position={[3.53, FY + 0.36, 3.85]} material={mat.charcoal} />
      <BoxMesh size={[0.48, 0.72, 0.05]} position={[3.53, FY + 0.36, 4.85]} material={mat.charcoal} />
      <BoxMesh size={[0.26, 0.02, 0.34]} position={[3.53, FY + 0.78, 4.35]} material={mat.chrome} castShadow={false} />
      <OfficeChair position={[2.84, FY, 4.35]} rotationY={Math.PI / 2} />
      <PottedPlant position={[0.98, FY, 3.92]} scale={0.72} />
      {showCeilingFixtures && <Lamp position={[2.1, 7.02, 5.2]} lampFactor={lampFactor} maxIntensity={0.9} />}

      {/* === KAMAR MANDI LANTAI 2 (walk-in shower opening + real rear window cutout!) === */}
      <mesh position={[-2.95, FY + 1.05, 7.2]} material={mat.frostedGlass}>
        <boxGeometry args={[0.05, 2.1, 1.2]} />
      </mesh>
      <BoxMesh size={[0.06, 0.05, 1.24]} position={[-2.95, FY + 2.12, 7.2]} material={mat.chrome} castShadow={false} />
      <CylMesh args={[0.02, 0.02, 1.8, 8]} position={[-3.72, FY + 1.1, 7.58]} material={mat.chrome} castShadow={false} />
      <CylMesh args={[0.13, 0.13, 0.04, 14]} position={[-3.52, FY + 2.02, 7.58]} material={mat.chrome} castShadow={false} />
      <BoxMesh size={[0.56, 0.04, 0.44]} position={[-3.38, FY + 0.02, 7.12]} material={mat.conwood} castShadow={false} />
      <BoxMesh size={[0.42, 0.42, 0.54]} position={[-2.42, FY + 0.21, 7.45]} material={mat.bedding} />
      <BoxMesh size={[0.4, 0.42, 0.18]} position={[-2.42, FY + 0.6, 7.64]} material={mat.bedding} />
      <BoxMesh size={[0.56, 0.42, 0.44]} position={[-1.92, FY + 0.56, 7.52]} material={mat.conwood} />
      <BoxMesh size={[0.58, 0.04, 0.46]} position={[-1.92, FY + 0.79, 7.52]} material={mat.stone} />
      <CylMesh args={[0.16, 0.13, 0.1, 14]} position={[-1.92, FY + 0.86, 7.52]} material={mat.bedding} castShadow={false} />
      <BoxMesh size={[0.5, 0.86, 0.04]} position={[-1.92, FY + 1.5, 7.75]} material={mat.mirror} castShadow={false} />
      <BoxMesh size={[0.52, 0.03, 0.03]} position={[-1.92, FY + 1.95, 7.74]} material={mat.ledWarm} castShadow={false} />
      <BoxMesh
        size={[0.82, 0.42, 0.06]}
        position={[-2.8, 6.4, 7.9]}
        material={mat.frostedGlass}
        castShadow={false}
      />
      {showCeilingFixtures && <Lamp position={[-2.75, 7.02, 6.8]} lampFactor={lampFactor} maxIntensity={0.75} />}

      {/* === RUANG CUCI & JEMUR SEMI-OUTDOOR === */}
      <mesh position={[-0.7, Y0 + 3.62, 6.8]} material={mat.skylight}>
        <boxGeometry args={[1.8, 0.05, 2.15]} />
      </mesh>
      {[-1.5, -0.7, 0.1].map((mx) => (
        <BoxMesh key={mx} size={[0.06, 0.1, 2.15]} position={[mx, Y0 + 3.55, 6.8]} material={mat.charcoal} />
      ))}
      <mesh position={[2.0, Y0 + 3.62, 7.45]} material={mat.skylight}>
        <boxGeometry args={[3.6, 0.05, 0.9]} />
      </mesh>

      <BoxMesh size={[0.65, 0.85, 0.62]} position={[-0.35, FY + 0.425, 7.42]} material={mat.wallWhite} />
      <CylMesh
        args={[0.22, 0.22, 0.06, 18]}
        position={[-0.35, FY + 0.42, 7.1]}
        rotation={[Math.PI / 2, 0, 0]}
        material={mat.reflectiveGlass}
        castShadow={false}
      />
      <mesh position={[-0.35, FY + 0.42, 7.09]} material={mat.chrome}>
        <torusGeometry args={[0.22, 0.025, 10, 20]} />
      </mesh>
      <BoxMesh size={[0.6, 0.12, 0.04]} position={[-0.35, FY + 0.76, 7.11]} material={mat.charcoal} castShadow={false} />

      <BoxMesh size={[0.85, 0.85, 0.62]} position={[-1.12, FY + 0.425, 7.42]} material={mat.wallWhite} />
      <BoxMesh size={[0.88, 0.05, 0.64]} position={[-1.12, FY + 0.86, 7.42]} material={mat.stone} />
      <BoxMesh size={[0.48, 0.06, 0.38]} position={[-1.12, FY + 0.87, 7.42]} material={mat.chrome} castShadow={false} />
      <CylMesh args={[0.02, 0.02, 0.28, 8]} position={[-1.12, FY + 1.02, 7.64]} material={mat.chrome} castShadow={false} />
      <BoxMesh size={[0.03, 0.03, 0.14]} position={[-1.12, FY + 1.16, 7.57]} material={mat.chrome} castShadow={false} />

      <BoxMesh size={[1.45, 0.05, 0.28]} position={[-0.75, FY + 1.68, 7.65]} material={mat.conwood} castShadow={false} />
      <mesh position={[-1.25, FY + 1.83, 7.65]}>
        <cylinderGeometry args={[0.06, 0.06, 0.26, 10]} />
        <meshStandardMaterial color="#0284c7" />
      </mesh>
      <mesh position={[-1.05, FY + 1.81, 7.65]}>
        <cylinderGeometry args={[0.05, 0.05, 0.22, 10]} />
        <meshStandardMaterial color="#f59e0b" />
      </mesh>
      <BoxMesh size={[0.35, 0.08, 0.24]} position={[-0.35, FY + 1.75, 7.65]} material={mat.bedding} castShadow={false} />
      <BoxMesh size={[0.35, 0.08, 0.24]} position={[-0.35, FY + 1.84, 7.65]} material={mat.fabricGrey} castShadow={false} />

      {/* Laundry basket shifted right to clear swinging laundry glass door! */}
      <CylMesh args={[0.22, 0.17, 0.48, 12]} position={[-0.38, FY + 0.24, 6.52]} material={mat.conwood} />

      <group position={[1.95, FY, 7.42]}>
        <CylMesh args={[0.018, 0.018, 1.48, 8]} position={[-0.85, 0.74, 0]} material={mat.chrome} castShadow={false} />
        <CylMesh args={[0.018, 0.018, 1.48, 8]} position={[0.85, 0.74, 0]} material={mat.chrome} castShadow={false} />
        <BoxMesh size={[0.04, 0.04, 0.52]} position={[-0.85, 0.02, 0]} material={mat.chrome} castShadow={false} />
        <BoxMesh size={[0.04, 0.04, 0.52]} position={[0.85, 0.02, 0]} material={mat.chrome} castShadow={false} />
        <CylMesh
          args={[0.018, 0.018, 1.72, 8]}
          position={[0, 1.44, 0]}
          rotation={[0, 0, Math.PI / 2]}
          material={mat.chrome}
          castShadow={false}
        />
        {['#38bdf8', '#f8fafc', '#f59e0b', '#94a3b8', '#10b981', '#fb7185'].map((col, i) => (
          <mesh key={col} position={[-0.65 + i * 0.26, 1.04, 0]}>
            <boxGeometry args={[0.04, 0.62 + (i % 2) * 0.12, 0.4]} />
            <meshStandardMaterial color={col} roughness={0.9} />
          </mesh>
        ))}
      </group>
      {showCeilingFixtures && <Lamp position={[-0.7, 7.05, 6.8]} lampFactor={lampFactor} maxIntensity={0.85} />}

      {showLabels &&
        (['corridor_l2', 'office_l2', 'bedroom3', 'bathroom_l2', 'laundry'] as RoomId[]).map((id) => {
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

export const Floor2 = React.memo(Floor2Base);
