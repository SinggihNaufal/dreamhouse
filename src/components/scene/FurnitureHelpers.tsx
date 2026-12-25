import React from 'react';
import { Html } from '@react-three/drei';
import { useMaterials } from './MaterialsContext';

interface BoxMeshProps {
  size: [number, number, number];
  position: [number, number, number];
  material: any;
  castShadow?: boolean;
  receiveShadow?: boolean;
  rotation?: [number, number, number];
}

export const BoxMesh: React.FC<BoxMeshProps> = ({
  size,
  position,
  material,
  castShadow = true,
  receiveShadow = true,
  rotation,
}) => (
  <mesh
    position={position}
    rotation={rotation}
    castShadow={castShadow}
    receiveShadow={receiveShadow}
    material={material}
  >
    <boxGeometry args={size} />
  </mesh>
);

interface CylMeshProps {
  args: [number, number, number, number?];
  position: [number, number, number];
  material: any;
  castShadow?: boolean;
  receiveShadow?: boolean;
  rotation?: [number, number, number];
}

export const CylMesh: React.FC<CylMeshProps> = ({
  args,
  position,
  material,
  castShadow = true,
  receiveShadow = true,
  rotation,
}) => (
  <mesh
    position={position}
    rotation={rotation}
    castShadow={castShadow}
    receiveShadow={receiveShadow}
    material={material}
  >
    <cylinderGeometry args={args} />
  </mesh>
);

interface LampProps {
  position: [number, number, number];
  lampFactor: number;
  maxIntensity?: number;
  isPendant?: boolean;
}

export const Lamp: React.FC<LampProps> = ({
  position,
  lampFactor,
  maxIntensity = 1.1,
  isPendant = false,
}) => {
  const mat = useMaterials();
  const [x, y, z] = position;
  const emissiveIntensity = 0.18 + lampFactor * 1.45;
  const intensity = maxIntensity * lampFactor * 3.2;

  return (
    <group position={[x, y, z]}>
      {isPendant ? (
        <>
          <mesh position={[0, 0.42, 0]} material={mat.charcoal}>
            <cylinderGeometry args={[0.012, 0.012, 0.84, 6]} />
          </mesh>
          <mesh position={[0, 0, 0]} material={mat.charcoal}>
            <coneGeometry args={[0.22, 0.17, 16]} />
          </mesh>
          <mesh position={[0, -0.06, 0]}>
            <sphereGeometry args={[0.065, 10, 10]} />
            <meshStandardMaterial
              color="#fff7ed"
              emissive="#ffb347"
              emissiveIntensity={emissiveIntensity}
            />
          </mesh>
        </>
      ) : (
        <mesh>
          <cylinderGeometry args={[0.14, 0.16, 0.05, 16]} />
          <meshStandardMaterial
            color="#fff7ed"
            emissive="#ffb347"
            emissiveIntensity={emissiveIntensity}
          />
        </mesh>
      )}
      {intensity > 0.01 && (
        <pointLight
          position={[0, -0.18, 0]}
          color="#ffb86c"
          intensity={intensity}
          distance={7.5}
          decay={1.8}
        />
      )}
    </group>
  );
};

interface SlidingDoorProps {
  position: [number, number, number];
  size: [number, number, number];
  axis: 'x' | 'z';
  slideDelta: number;
  openRatio: number;
}

export const SlidingDoor: React.FC<SlidingDoorProps> = ({
  position,
  size,
  axis,
  slideDelta,
  openRatio,
}) => {
  const mat = useMaterials();
  const [w, h, d] = size;
  const [x, y, z] = position;
  const offset = slideDelta * openRatio;
  const px = axis === 'x' ? x + offset : x;
  const pz = axis === 'z' ? z + offset : z;

  return (
    <group position={[px, y, pz]}>
      <mesh position={[0, h / 2, 0]} material={mat.glass}>
        <boxGeometry args={[w, h, d]} />
      </mesh>
      <BoxMesh size={[w + 0.015, 0.07, d + 0.015]} position={[0, h - 0.035, 0]} material={mat.charcoal} />
      <BoxMesh size={[w + 0.015, 0.07, d + 0.015]} position={[0, 0.035, 0]} material={mat.charcoal} />
      {axis === 'x' ? (
        <>
          <BoxMesh size={[0.06, h, d + 0.015]} position={[-w / 2 + 0.03, h / 2, 0]} material={mat.charcoal} />
          <BoxMesh size={[0.06, h, d + 0.015]} position={[w / 2 - 0.03, h / 2, 0]} material={mat.charcoal} />
        </>
      ) : (
        <>
          <BoxMesh size={[w + 0.015, h, 0.06]} position={[0, h / 2, -d / 2 + 0.03]} material={mat.charcoal} />
          <BoxMesh size={[w + 0.015, h, 0.06]} position={[0, h / 2, d / 2 - 0.03]} material={mat.charcoal} />
        </>
      )}
    </group>
  );
};

interface RoomLabel3DProps {
  position: [number, number, number];
  title: string;
  area?: string;
  accent?: 'emerald' | 'sky' | 'amber' | 'default';
  onClick?: () => void;
}

export const RoomLabel3D: React.FC<RoomLabel3DProps> = ({
  position,
  title,
  area,
  accent = 'default',
  onClick,
}) => {
  const borderClass =
    accent === 'emerald'
      ? 'border-emerald-400/70 bg-emerald-950/85 text-emerald-100'
      : accent === 'sky'
        ? 'border-sky-400/70 bg-sky-950/85 text-sky-100'
        : accent === 'amber'
          ? 'border-amber-400/70 bg-amber-950/85 text-amber-100'
          : 'border-white/25 bg-slate-900/85 text-slate-100';

  return (
    <Html position={position} center distanceFactor={16} zIndexRange={[10, 0]}>
      <button
        type="button"
        onClick={onClick}
        className={`px-2 py-0.5 rounded-full border backdrop-blur-md text-[10px] font-semibold whitespace-nowrap shadow-lg transition-transform hover:scale-105 ${borderClass}`}
      >
        <span>{title}</span>
        {area && <span className="ml-1 opacity-75 font-normal">{area}</span>}
      </button>
    </Html>
  );
};

/* =========================================================================
 * DETAILED REUSABLE FURNITURE COMPONENTS
 * ========================================================================= */

interface PottedPlantProps {
  position: [number, number, number];
  scale?: number;
}

export const PottedPlant: React.FC<PottedPlantProps> = ({ position, scale = 1 }) => {
  const mat = useMaterials();
  return (
    <group position={position} scale={scale}>
      {/* Ceramic planter pot */}
      <CylMesh args={[0.18, 0.14, 0.34, 12]} position={[0, 0.17, 0]} material={mat.wallWhite} />
      {/* Soil disc */}
      <CylMesh args={[0.16, 0.16, 0.03, 10]} position={[0, 0.34, 0]} material={mat.trunk} />
      {/* Main stems */}
      <CylMesh args={[0.015, 0.02, 0.55, 6]} position={[-0.03, 0.6, 0]} rotation={[0.08, 0, 0.12]} material={mat.trunk} />
      <CylMesh args={[0.015, 0.02, 0.68, 6]} position={[0.03, 0.66, 0.02]} rotation={[-0.06, 0, -0.1]} material={mat.trunk} />
      {/* Leaf clusters */}
      <mesh position={[-0.1, 0.86, 0.02]} castShadow material={mat.foliage}>
        <dodecahedronGeometry args={[0.17, 0]} />
      </mesh>
      <mesh position={[0.09, 1.0, 0.05]} castShadow material={mat.foliageLight}>
        <dodecahedronGeometry args={[0.19, 0]} />
      </mesh>
      <mesh position={[0, 1.12, -0.05]} castShadow material={mat.foliage}>
        <dodecahedronGeometry args={[0.15, 0]} />
      </mesh>
    </group>
  );
};

interface FloorLampProps {
  position: [number, number, number];
  lampFactor: number;
}

export const FloorLamp: React.FC<FloorLampProps> = ({ position, lampFactor }) => {
  const mat = useMaterials();
  return (
    <group position={position}>
      <CylMesh args={[0.16, 0.18, 0.04, 14]} position={[0, 0.02, 0]} material={mat.charcoal} />
      <CylMesh args={[0.016, 0.018, 1.48, 8]} position={[0, 0.76, 0]} material={mat.charcoal} />
      <mesh position={[0, 1.48, 0]}>
        <cylinderGeometry args={[0.13, 0.19, 0.24, 16, 1, true]} />
        <meshStandardMaterial
          color="#fff7ed"
          emissive="#fbbf24"
          emissiveIntensity={0.28 + lampFactor * 1.1}
          side={2}
        />
      </mesh>
    </group>
  );
};

interface DiningChairProps {
  position: [number, number, number];
  rotationY?: number;
}

export const DiningChair: React.FC<DiningChairProps> = ({ position, rotationY = 0 }) => {
  const mat = useMaterials();
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* 4 slim legs */}
      {[
        [-0.17, 0.22, -0.17],
        [0.17, 0.22, -0.17],
        [-0.17, 0.22, 0.17],
        [0.17, 0.22, 0.17],
      ].map(([lx, ly, lz]) => (
        <CylMesh key={`${lx}-${lz}`} args={[0.016, 0.013, 0.44, 6]} position={[lx, ly, lz]} material={mat.charcoal} />
      ))}
      {/* Padded seat */}
      <BoxMesh size={[0.42, 0.06, 0.42]} position={[0, 0.45, 0]} material={mat.fabricGrey} />
      {/* Curved-feel backrest & wood frame */}
      <BoxMesh size={[0.42, 0.34, 0.05]} position={[0, 0.7, -0.19]} material={mat.fabricGrey} />
      <BoxMesh size={[0.44, 0.05, 0.06]} position={[0, 0.86, -0.19]} material={mat.conwood} />
      <BoxMesh size={[0.03, 0.36, 0.03]} position={[-0.18, 0.64, -0.19]} material={mat.charcoal} />
      <BoxMesh size={[0.03, 0.36, 0.03]} position={[0.18, 0.64, -0.19]} material={mat.charcoal} />
    </group>
  );
};

interface AccentArmchairProps {
  position: [number, number, number];
  rotationY?: number;
}

export const AccentArmchair: React.FC<AccentArmchairProps> = ({ position, rotationY = 0 }) => {
  const mat = useMaterials();
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* 4 angled wood legs */}
      {[
        [-0.28, 0.14, -0.26],
        [0.28, 0.14, -0.26],
        [-0.28, 0.14, 0.26],
        [0.28, 0.14, 0.26],
      ].map(([lx, ly, lz]) => (
        <CylMesh key={`${lx}-${lz}`} args={[0.022, 0.016, 0.28, 6]} position={[lx, ly, lz]} material={mat.conwood} />
      ))}
      {/* Deep seat cushion */}
      <BoxMesh size={[0.68, 0.16, 0.66]} position={[0, 0.34, 0]} material={mat.fabricGrey} />
      {/* Backrest */}
      <BoxMesh size={[0.68, 0.42, 0.14]} position={[0, 0.6, -0.26]} material={mat.fabricGrey} />
      {/* Wood armrests */}
      <BoxMesh size={[0.07, 0.26, 0.6]} position={[-0.36, 0.46, 0]} material={mat.conwood} />
      <BoxMesh size={[0.07, 0.26, 0.6]} position={[0.36, 0.46, 0]} material={mat.conwood} />
      {/* Small accent cushion */}
      <BoxMesh size={[0.32, 0.24, 0.1]} position={[0, 0.54, -0.14]} rotation={[-0.18, 0, 0]} material={mat.fabricAccent} castShadow={false} />
    </group>
  );
};

interface OfficeChairProps {
  position: [number, number, number];
  rotationY?: number;
}

export const OfficeChair: React.FC<OfficeChairProps> = ({ position, rotationY = 0 }) => {
  const mat = useMaterials();
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* 5-star chrome caster base */}
      {[0, 1, 2, 3, 4].map((i) => {
        const ang = (i * Math.PI * 2) / 5;
        return (
          <group key={i} rotation={[0, ang, 0]}>
            <BoxMesh size={[0.035, 0.03, 0.29]} position={[0, 0.06, 0.14]} material={mat.chrome} />
            <CylMesh args={[0.025, 0.025, 0.03, 8]} position={[0, 0.025, 0.27]} rotation={[0, 0, Math.PI / 2]} material={mat.charcoal} />
          </group>
        );
      })}
      {/* Pneumatic lift stem */}
      <CylMesh args={[0.028, 0.032, 0.38, 10]} position={[0, 0.26, 0]} material={mat.charcoal} />
      {/* Ergonomic seat */}
      <BoxMesh size={[0.5, 0.08, 0.48]} position={[0, 0.48, 0]} material={mat.charcoal} />
      {/* Armrests */}
      {[-0.27, 0.27].map((ax) => (
        <React.Fragment key={ax}>
          <BoxMesh size={[0.04, 0.2, 0.04]} position={[ax, 0.58, -0.02]} material={mat.chrome} />
          <BoxMesh size={[0.06, 0.03, 0.26]} position={[ax, 0.68, 0.01]} material={mat.charcoal} />
        </React.Fragment>
      ))}
      {/* Contoured mesh backrest & lumbar support */}
      <BoxMesh size={[0.46, 0.54, 0.06]} position={[0, 0.78, -0.22]} rotation={[-0.08, 0, 0]} material={mat.fabricGrey} />
      <BoxMesh size={[0.48, 0.08, 0.05]} position={[0, 1.05, -0.24]} material={mat.charcoal} />
    </group>
  );
};

interface WorkstationDeskProps {
  position: [number, number, number];
  rotationY?: number;
  dualMonitor?: boolean;
  lampFactor: number;
}

export const WorkstationDesk: React.FC<WorkstationDeskProps> = ({
  position,
  rotationY = 0,
  dualMonitor = false,
  lampFactor,
}) => {
  const mat = useMaterials();
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Desktop slab (1.50m wide × 0.72m deep, height 0.75m) */}
      <BoxMesh size={[1.5, 0.05, 0.72]} position={[0, 0.74, 0]} material={mat.conwood} />
      {/* Left steel frame leg */}
      <BoxMesh size={[0.05, 0.72, 0.64]} position={[-0.7, 0.36, 0]} material={mat.charcoal} />
      {/* Right drawer pedestal */}
      <BoxMesh size={[0.38, 0.68, 0.62]} position={[0.53, 0.34, 0]} material={mat.wallWhite} />
      <BoxMesh size={[0.34, 0.015, 0.02]} position={[0.53, 0.54, 0.32]} material={mat.charcoal} castShadow={false} />
      <BoxMesh size={[0.34, 0.015, 0.02]} position={[0.53, 0.34, 0.32]} material={mat.charcoal} castShadow={false} />
      <BoxMesh size={[0.34, 0.015, 0.02]} position={[0.53, 0.14, 0.32]} material={mat.charcoal} castShadow={false} />
      {/* Desk mat */}
      <BoxMesh size={[0.84, 0.01, 0.36]} position={[-0.08, 0.77, 0.12]} material={mat.charcoal} castShadow={false} />
      {/* Keyboard & Mouse */}
      <BoxMesh size={[0.38, 0.018, 0.13]} position={[-0.14, 0.785, 0.15]} material={mat.wallWhite} castShadow={false} />
      <BoxMesh size={[0.06, 0.02, 0.1]} position={[0.16, 0.785, 0.15]} material={mat.wallWhite} castShadow={false} />

      {/* Monitors */}
      {dualMonitor ? (
        <>
          {/* Monitor 1 (Left) */}
          <BoxMesh size={[0.06, 0.24, 0.04]} position={[-0.3, 0.88, -0.2]} material={mat.charcoal} />
          <BoxMesh size={[0.54, 0.33, 0.028]} position={[-0.3, 1.04, -0.18]} rotation={[0, 0.18, 0]} material={mat.charcoal} />
          <mesh position={[-0.3, 1.04, -0.163]} rotation={[0, 0.18, 0]}>
            <planeGeometry args={[0.5, 0.29]} />
            <meshStandardMaterial color="#1e293b" emissive="#38bdf8" emissiveIntensity={0.22} />
          </mesh>
          {/* Monitor 2 (Right) */}
          <BoxMesh size={[0.06, 0.24, 0.04]} position={[0.24, 0.88, -0.2]} material={mat.charcoal} />
          <BoxMesh size={[0.54, 0.33, 0.028]} position={[0.24, 1.04, -0.18]} rotation={[0, -0.18, 0]} material={mat.charcoal} />
          <mesh position={[0.24, 1.04, -0.163]} rotation={[0, -0.18, 0]}>
            <planeGeometry args={[0.5, 0.29]} />
            <meshStandardMaterial color="#1e293b" emissive="#34d399" emissiveIntensity={0.2} />
          </mesh>
        </>
      ) : (
        <>
          {/* Ultrawide Monitor + Laptop on stand */}
          <BoxMesh size={[0.2, 0.02, 0.16]} position={[-0.14, 0.775, -0.2]} material={mat.chrome} />
          <BoxMesh size={[0.05, 0.25, 0.04]} position={[-0.14, 0.89, -0.22]} material={mat.chrome} />
          <BoxMesh size={[0.74, 0.34, 0.03]} position={[-0.14, 1.05, -0.19]} material={mat.charcoal} />
          <mesh position={[-0.14, 1.05, -0.172]}>
            <planeGeometry args={[0.7, 0.3]} />
            <meshStandardMaterial color="#0f172a" emissive="#38bdf8" emissiveIntensity={0.24} />
          </mesh>
          {/* Side laptop */}
          <BoxMesh size={[0.3, 0.016, 0.22]} position={[0.42, 0.84, -0.05]} rotation={[0, -0.32, 0]} material={mat.chrome} />
          <BoxMesh size={[0.3, 0.2, 0.012]} position={[0.45, 0.94, -0.13]} rotation={[-0.25, -0.32, 0]} material={mat.chrome} />
        </>
      )}

      {/* Articulated Architect Desk Lamp */}
      <CylMesh args={[0.075, 0.08, 0.025, 12]} position={[-0.6, 0.78, -0.2]} material={mat.charcoal} />
      <CylMesh args={[0.012, 0.012, 0.34, 6]} position={[-0.6, 0.95, -0.22]} rotation={[0.18, 0, -0.15]} material={mat.charcoal} />
      <mesh position={[-0.52, 1.12, -0.14]}>
        <coneGeometry args={[0.07, 0.1, 12]} />
        <meshStandardMaterial color="#1e2229" emissive="#fbbf24" emissiveIntensity={0.2 + lampFactor * 0.9} />
      </mesh>
      {/* Coffee Mug */}
      <CylMesh args={[0.035, 0.032, 0.09, 10]} position={[0.56, 0.81, 0.2]} material={mat.bedding} castShadow={false} />
    </group>
  );
};

interface DetailedBedProps {
  position: [number, number, number];
  width: number;
  length: number;
  headboardWidth: number;
  accentColor: 'accent' | 'grey';
  lampFactor: number;
  rotationY?: number;
}

export const DetailedBed: React.FC<DetailedBedProps> = ({
  position,
  width,
  length,
  headboardWidth,
  accentColor,
  lampFactor,
  rotationY = 0,
}) => {
  const mat = useMaterials();
  const throwMat = accentColor === 'accent' ? mat.fabricAccent : mat.fabricGrey;

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Wooden bed platform frame */}
      <BoxMesh size={[width + 0.12, 0.3, length + 0.12]} position={[0, 0.15, 0]} material={mat.conwood} />
      {/* Thick white mattress */}
      <BoxMesh size={[width, 0.24, length]} position={[0, 0.42, 0]} material={mat.bedding} />
      {/* Folded duvet & throw runner */}
      <BoxMesh size={[width + 0.04, 0.06, length * 0.52]} position={[0, 0.56, length * 0.2]} material={mat.fabricLight} />
      <BoxMesh size={[width + 0.06, 0.045, length * 0.26]} position={[0, 0.59, length * 0.31]} material={throwMat} />
      {/* 4 layered pillows (back & front rows) */}
      <BoxMesh size={[width * 0.36, 0.12, 0.36]} position={[-width * 0.23, 0.6, -length * 0.34]} material={mat.fabricLight} castShadow={false} />
      <BoxMesh size={[width * 0.36, 0.12, 0.36]} position={[width * 0.23, 0.6, -length * 0.34]} material={mat.fabricLight} castShadow={false} />
      <BoxMesh size={[width * 0.26, 0.1, 0.28]} position={[-width * 0.23, 0.66, -length * 0.24]} rotation={[0.22, 0, 0]} material={throwMat} castShadow={false} />
      <BoxMesh size={[width * 0.26, 0.1, 0.28]} position={[width * 0.23, 0.66, -length * 0.24]} rotation={[0.22, 0, 0]} material={throwMat} castShadow={false} />
      {/* Slatted headboard with indirect warm LED strip */}
      <BoxMesh size={[headboardWidth, 1.18, 0.12]} position={[0, 0.59, -length / 2 - 0.08]} material={mat.conwood} />
      <BoxMesh size={[headboardWidth - 0.16, 0.03, 0.04]} position={[0, 1.19, -length / 2 - 0.08]} material={mat.ledWarm} castShadow={false} />
      {/* 2 floating nightstands with warm bedside globe lamps */}
      {[-width / 2 - 0.34, width / 2 + 0.34].map((nx) => (
        <React.Fragment key={nx}>
          <BoxMesh size={[0.44, 0.34, 0.4]} position={[nx, 0.32, -length / 2 + 0.14]} material={mat.conwood} />
          <CylMesh args={[0.045, 0.06, 0.06, 10]} position={[nx, 0.52, -length / 2 + 0.14]} material={mat.charcoal} />
          <mesh position={[nx, 0.62, -length / 2 + 0.14]}>
            <sphereGeometry args={[0.085, 12, 12]} />
            <meshStandardMaterial
              color="#fff7ed"
              emissive="#f59e0b"
              emissiveIntensity={0.35 + lampFactor * 1.15}
            />
          </mesh>
        </React.Fragment>
      ))}
    </group>
  );
};
