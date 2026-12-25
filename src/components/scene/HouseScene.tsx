import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import type { HouseState, RoomId } from '../../types/house';
import { ROOM_PRESETS } from '../../data/rooms';
import type { SampledTourFrame } from '../../data/tourScript';
import { MaterialsProvider } from './MaterialsContext';
import { Neighborhood } from './Neighborhood';
import { SiteAndCarport } from './SiteAndCarport';
import { Floor1 } from './Floor1';
import { Courtyard } from './Courtyard';
import { Floor2 } from './Floor2';
import { RoofAndShell } from './RoofAndShell';
import { BlueprintSkeleton } from './BlueprintSkeleton';
import { RoomLabel3D } from './FurnitureHelpers';
import {
  GameCameraController,
  type GameSpawnGoal,
  type VirtualMoveInput,
} from './GameCameraController';
import { TourCameraController } from './TourCameraController';

export interface CameraGoal {
  pos: [number, number, number];
  target: [number, number, number];
  nonce: number;
}

interface HouseSceneProps {
  state: HouseState;
  cameraGoal: CameraGoal;
  spawnGoal: GameSpawnGoal;
  virtualMoveRef: React.MutableRefObject<VirtualMoveInput>;
  tourTimeRef: React.MutableRefObject<number>;
  solidRevealRef: React.MutableRefObject<number>;
  tourPlaying: boolean;
  tourSpeed: number;
  isExporting: boolean;
  onSelectRoom: (id: RoomId) => void;
  onAdvanceHour: (deltaHours: number) => void;
  onGameFloorChange: (floor: 1 | 2) => void;
  onTourTimeSync: (frame: SampledTourFrame) => void;
  onTourEnded: () => void;
  onCanvasReady?: (canvas: HTMLCanvasElement) => void;
}

const BLUEPRINT_SKY = new THREE.Color('#07101f');
const BLUEPRINT_SUN = new THREE.Color('#38bdf8');
const TMP_SKY = new THREE.Color();
const TMP_SUN = new THREE.Color();

function computeSunRig(hour: number, blueprintOpacity: number) {
  const t = Math.max(0, Math.min(1, (hour - 6) / 12));
  const angle = t * Math.PI;
  const radius = 26;
  const sx = Math.cos(angle) * radius;
  const sy = Math.max(3.5, Math.sin(angle) * radius);
  const sz = -6 + Math.sin(angle) * 9;

  // Smooth continuous sky/sun curve across morning -> noon -> sunset -> night
  let daySunColor = new THREE.Color('#fffaf0');
  let daySunIntensity = 1.75;
  let daySky = new THREE.Color('#e0f2fe');
  let dayHemi = 0.72;
  let dayAmbient = 0.35;
  let dayStars = 0;

  if (hour >= 18.5 || hour <= 5.5) {
    daySunColor = new THREE.Color('#64748b');
    daySunIntensity = 0.28;
    daySky = new THREE.Color('#0f172a');
    dayHemi = 0.22;
    dayAmbient = 0.16;
    dayStars = 0.85;
  } else if (hour > 16.5 && hour < 18.5) {
    const u = (hour - 16.5) / 2.0; // 0..1 sunset -> night
    daySunColor = new THREE.Color('#ff9b54').lerp(new THREE.Color('#64748b'), u);
    daySunIntensity = THREE.MathUtils.lerp(1.15, 0.28, u);
    daySky = new THREE.Color('#64748b').lerp(new THREE.Color('#0f172a'), u);
    dayHemi = THREE.MathUtils.lerp(0.48, 0.22, u);
    dayAmbient = THREE.MathUtils.lerp(0.28, 0.16, u);
    dayStars = THREE.MathUtils.smoothstep(u, 0.45, 1.0) * 0.85;
  } else if (hour >= 15.2 && hour <= 16.5) {
    const u = (hour - 15.2) / 1.3; // 0..1 day -> golden hour
    daySunColor = new THREE.Color('#fffaf0').lerp(new THREE.Color('#ff9b54'), u);
    daySunIntensity = THREE.MathUtils.lerp(1.75, 1.15, u);
    daySky = new THREE.Color('#e0f2fe').lerp(new THREE.Color('#64748b'), u);
    dayHemi = THREE.MathUtils.lerp(0.72, 0.48, u);
    dayAmbient = THREE.MathUtils.lerp(0.35, 0.28, u);
  } else if (hour >= 6 && hour < 8.5) {
    const u = (hour - 6) / 2.5;
    daySunColor = new THREE.Color('#ffd6a5').lerp(new THREE.Color('#fffaf0'), u);
    daySunIntensity = THREE.MathUtils.lerp(1.35, 1.75, u);
    daySky = new THREE.Color('#dbeafe').lerp(new THREE.Color('#e0f2fe'), u);
  }

  let dayLamp = 0;
  if (hour >= 16.8) dayLamp = Math.min(1, (hour - 16.8) / 1.2);
  else if (hour <= 6.75) dayLamp = Math.min(1, (6.75 - hour) / 0.75);

  const daySunPos: [number, number, number] =
    hour >= 18.25 || hour <= 5.75 ? [-12, 20, -12] : [sx, sy, sz];

  // Silky smooth continuous lerp toward CAD blueprint environment (ZERO hard cut at 0.5!)
  const bp = THREE.MathUtils.clamp(blueprintOpacity, 0, 1);
  TMP_SKY.copy(daySky).lerp(BLUEPRINT_SKY, bp);
  TMP_SUN.copy(daySunColor).lerp(BLUEPRINT_SUN, bp);

  const sunPos: [number, number, number] = [
    THREE.MathUtils.lerp(daySunPos[0], -12, bp),
    THREE.MathUtils.lerp(daySunPos[1], 22, bp),
    THREE.MathUtils.lerp(daySunPos[2], -12, bp),
  ];

  return {
    sunPos,
    sunColor: `#${TMP_SUN.getHexString()}`,
    sunIntensity: THREE.MathUtils.lerp(daySunIntensity, 1.05, bp),
    skyHex: `#${TMP_SKY.getHexString()}`,
    hemiIntensity: THREE.MathUtils.lerp(dayHemi, 0.45, bp),
    ambientIntensity: THREE.MathUtils.lerp(dayAmbient, 0.35, bp),
    starOpacity: THREE.MathUtils.lerp(dayStars, 0.72, bp),
    lampFactor: THREE.MathUtils.lerp(dayLamp, 0, bp),
  };
}

const StarField: React.FC<{ opacity: number }> = ({ opacity }) => {
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const verts: number[] = [];
    for (let i = 0; i < 420; i++) {
      verts.push((Math.random() - 0.5) * 140, 18 + Math.random() * 54, (Math.random() - 0.5) * 140);
    }
    g.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    return g;
  }, []);

  useEffect(() => {
    return () => geo.dispose();
  }, [geo]);

  if (opacity <= 0.01) return null;
  return (
    <points geometry={geo}>
      <pointsMaterial color="#ffffff" size={0.28} transparent opacity={opacity} />
    </points>
  );
};

interface SceneContentProps {
  state: HouseState;
  cameraGoal: CameraGoal;
  spawnGoal: GameSpawnGoal;
  virtualMoveRef: React.MutableRefObject<VirtualMoveInput>;
  tourTimeRef: React.MutableRefObject<number>;
  solidRevealRef: React.MutableRefObject<number>;
  tourPlaying: boolean;
  tourSpeed: number;
  isExporting: boolean;
  onSelectRoom: (id: RoomId) => void;
  onAdvanceHour: (deltaHours: number) => void;
  onGameFloorChange: (floor: 1 | 2) => void;
  onTourTimeSync: (frame: SampledTourFrame) => void;
  onTourEnded: () => void;
}

const SceneContent: React.FC<SceneContentProps> = ({
  state,
  cameraGoal,
  spawnGoal,
  virtualMoveRef,
  tourTimeRef,
  solidRevealRef,
  tourPlaying,
  tourSpeed,
  isExporting,
  onSelectRoom,
  onAdvanceHour,
  onGameFloorChange,
  onTourTimeSync,
  onTourEnded,
}) => {
  const { camera } = useThree();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const solidGroupRef = useRef<THREE.Group | null>(null);
  const transitioningRef = useRef(false);
  const targetPosRef = useRef(new THREE.Vector3(...cameraGoal.pos));
  const targetLookRef = useRef(new THREE.Vector3(...cameraGoal.target));

  // Shared GPU vertical clipping plane for silky-smooth Blueprint -> Solid reveal wipe
  const clipPlane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, -1, 0), 50), []);

  // Attach clipping plane to every mesh material inside solidGroupRef
  useEffect(() => {
    const group = solidGroupRef.current;
    if (!group) return;
    group.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        mats.forEach((m) => {
          if (m && 'clippingPlanes' in m) {
            m.clippingPlanes = [clipPlane];
            m.clipShadows = true;
          }
        });
      }
    });
  }, [clipPlane, state.viewMode, state.courtyardStyle, state.skylightMode, state.cameraMode]);

  useEffect(() => {
    const rev = state.cameraMode === 'tour' ? solidRevealRef.current : state.solidReveal;
    clipPlane.constant = rev >= 0.999 ? 50 : THREE.MathUtils.lerp(-0.35, 9.2, rev);
    if (solidGroupRef.current) {
      solidGroupRef.current.visible = rev > 0.004;
    }
  }, [clipPlane, state.solidReveal, state.cameraMode, solidRevealRef]);

  useEffect(() => {
    if (state.cameraMode !== 'orbit') return;
    targetPosRef.current.set(...cameraGoal.pos);
    targetLookRef.current.set(...cameraGoal.target);
    transitioningRef.current = true;
  }, [cameraGoal, state.cameraMode]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.1);

    // Drive GPU clipping plane at full 60 FPS during Blueprint -> Solid reveal (hide hills when pure blueprint)
    const rev = state.cameraMode === 'tour' ? solidRevealRef.current : state.solidReveal;
    clipPlane.constant = rev >= 0.999 ? 50 : THREE.MathUtils.lerp(-0.35, 9.2, rev);
    if (solidGroupRef.current) {
      solidGroupRef.current.visible = rev > 0.004;
    }

    if (state.cameraMode === 'orbit' && transitioningRef.current && controlsRef.current) {
      const lerpAlpha = 1 - Math.exp(-4.8 * dt);
      camera.position.lerp(targetPosRef.current, lerpAlpha);
      controlsRef.current.target.lerp(targetLookRef.current, lerpAlpha);
      controlsRef.current.update();

      if (
        camera.position.distanceTo(targetPosRef.current) < 0.08 &&
        controlsRef.current.target.distanceTo(targetLookRef.current) < 0.08
      ) {
        transitioningRef.current = false;
      }
    }

    if (state.isTimelapse && state.cameraMode !== 'tour') {
      onAdvanceHour(dt * 1.15);
    }
  });

  const rig = computeSunRig(state.hour, state.blueprintOpacity);
  const showFloor2 = state.viewMode !== 'floor1';

  return (
    <>
      <color attach="background" args={[rig.skyHex]} />
      <fog attach="fog" args={[rig.skyHex, 42, 128]} />

      <ambientLight color="#ffffff" intensity={rig.ambientIntensity} />
      <hemisphereLight args={['#e0f2fe', '#475569', rig.hemiIntensity]} />
      <directionalLight
        position={rig.sunPos}
        color={rig.sunColor}
        intensity={rig.sunIntensity}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={2}
        shadow-camera-far={72}
        shadow-camera-left={-22}
        shadow-camera-right={22}
        shadow-camera-top={22}
        shadow-camera-bottom={-22}
        shadow-bias={-0.0006}
        shadow-normalBias={0.035}
      />

      <StarField opacity={rig.starOpacity} />

      {state.cameraMode === 'orbit' && (
        <OrbitControls
          ref={controlsRef}
          makeDefault
          enableDamping
          dampingFactor={0.06}
          maxPolarAngle={Math.PI / 2 - 0.02}
          minDistance={3.5}
          maxDistance={52}
          target={cameraGoal.target}
          onStart={() => {
            transitioningRef.current = false;
          }}
        />
      )}

      {state.cameraMode === 'game' && (
        <GameCameraController
          spawnGoal={spawnGoal}
          virtualMoveRef={virtualMoveRef}
          onFloorChange={onGameFloorChange}
        />
      )}

      {state.cameraMode === 'tour' && (
        <TourCameraController
          tourTimeRef={tourTimeRef}
          solidRevealRef={solidRevealRef}
          isPlaying={tourPlaying}
          playbackSpeed={tourSpeed}
          isExporting={isExporting}
          onTimeSync={onTourTimeSync}
          onTourEnded={onTourEnded}
        />
      )}

      {/* CAD Blueprint Skeleton & glowing horizontal scan ring (NEVER clipped) */}
      <BlueprintSkeleton opacity={state.blueprintOpacity} solidReveal={state.solidReveal} />

      {/* Always-mounted solid house + neighborhood clipped smoothly upward during reveal */}
      <group ref={solidGroupRef} name="solid-world">
        <MaterialsProvider wallColor={state.wallColor} woodColor={state.woodColor}>
          <Neighborhood viewMode={state.viewMode} lampFactor={rig.lampFactor} />
          <SiteAndCarport lampFactor={rig.lampFactor} />
          <Floor1
            doors={state.doors}
            lampFactor={rig.lampFactor}
            showLabels={state.showLabels && state.cameraMode === 'orbit'}
            onSelectRoom={onSelectRoom}
          />
          <Courtyard style={state.courtyardStyle} hour={state.hour} sunPosition={rig.sunPos} />
          {showFloor2 && (
            <Floor2
              viewMode={state.viewMode}
              doors={state.doors}
              lampFactor={rig.lampFactor}
              showLabels={state.showLabels && state.cameraMode === 'orbit'}
              onSelectRoom={onSelectRoom}
            />
          )}
          <RoofAndShell viewMode={state.viewMode} skylightMode={state.skylightMode} />
          {state.showLabels && state.cameraMode === 'orbit' && ROOM_PRESETS.courtyard.labelPos && (
            <RoomLabel3D
              position={ROOM_PRESETS.courtyard.labelPos}
              title={ROOM_PRESETS.courtyard.shortLabel}
              area={ROOM_PRESETS.courtyard.area}
              accent="emerald"
              onClick={() => onSelectRoom('courtyard')}
            />
          )}
        </MaterialsProvider>
      </group>
    </>
  );
};

export const HouseScene: React.FC<HouseSceneProps> = ({
  state,
  cameraGoal,
  spawnGoal,
  virtualMoveRef,
  tourTimeRef,
  solidRevealRef,
  tourPlaying,
  tourSpeed,
  isExporting,
  onSelectRoom,
  onAdvanceHour,
  onGameFloorChange,
  onTourTimeSync,
  onTourEnded,
  onCanvasReady,
}) => {
  return (
    <div className="fixed inset-0 z-0 w-screen h-screen">
      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{ position: [-16.2, 11.4, 5.2], fov: 50, near: 0.22, far: 185 }}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          preserveDrawingBuffer: true,
          localClippingEnabled: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
        }}
        onCreated={({ gl }) => {
          onCanvasReady?.(gl.domElement);
        }}
      >
        <SceneContent
          state={state}
          cameraGoal={cameraGoal}
          spawnGoal={spawnGoal}
          virtualMoveRef={virtualMoveRef}
          tourTimeRef={tourTimeRef}
          solidRevealRef={solidRevealRef}
          tourPlaying={tourPlaying}
          tourSpeed={tourSpeed}
          isExporting={isExporting}
          onSelectRoom={onSelectRoom}
          onAdvanceHour={onAdvanceHour}
          onGameFloorChange={onGameFloorChange}
          onTourTimeSync={onTourTimeSync}
          onTourEnded={onTourEnded}
        />
      </Canvas>
    </div>
  );
};
