import React, { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

export interface GameSpawnGoal {
  pos: [number, number, number];
  yaw: number;
  pitch?: number;
  nonce: number;
}

export interface VirtualMoveInput {
  forward: number; // -1..+1
  right: number;   // -1..+1
  turn: number;    // -1..+1
}

interface GameCameraControllerProps {
  spawnGoal: GameSpawnGoal;
  virtualMoveRef: React.MutableRefObject<VirtualMoveInput>;
  onFloorChange?: (floor: 1 | 2) => void;
}

const EYE_HEIGHT = 1.62;
const FLOOR1_Y = 0.2;
const FLOOR2_Y = 3.8;

export const GameCameraController: React.FC<GameCameraControllerProps> = ({
  spawnGoal,
  virtualMoveRef,
  onFloorChange,
}) => {
  const { camera, gl } = useThree();
  const keysRef = useRef<Set<string>>(new Set());
  const yawRef = useRef(spawnGoal.yaw);
  const pitchRef = useRef(spawnGoal.pitch ?? -0.06);
  const floorYRef = useRef(spawnGoal.pos[1] > 3.2 ? FLOOR2_Y : FLOOR1_Y);
  const lastFloorRef = useRef<1 | 2>(spawnGoal.pos[1] > 3.2 ? 2 : 1);
  const draggingRef = useRef(false);
  const lastMouseRef = useRef({ x: 0, y: 0 });
  const forwardVec = useRef(new THREE.Vector3());
  const rightVec = useRef(new THREE.Vector3());

  // Apply spawn teleport whenever nonce changes
  useEffect(() => {
    camera.rotation.order = 'YXZ';
    camera.position.set(spawnGoal.pos[0], spawnGoal.pos[1], spawnGoal.pos[2]);
    yawRef.current = spawnGoal.yaw;
    pitchRef.current = spawnGoal.pitch ?? -0.06;
    const isL2 = spawnGoal.pos[1] > 3.2;
    floorYRef.current = isL2 ? FLOOR2_Y : FLOOR1_Y;
    const nextFloor: 1 | 2 = isL2 ? 2 : 1;
    if (lastFloorRef.current !== nextFloor) {
      lastFloorRef.current = nextFloor;
      onFloorChange?.(nextFloor);
    }
    camera.rotation.set(pitchRef.current, yawRef.current, 0, 'YXZ');
  }, [camera, spawnGoal, onFloorChange]);

  // Keyboard & mouse-drag 360° look listeners
  useEffect(() => {
    const dom = gl.domElement;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) return;
      keysRef.current.add(e.code);
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keysRef.current.delete(e.code);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      draggingRef.current = true;
      lastMouseRef.current = { x: e.clientX, y: e.clientY };
      dom.style.cursor = 'grabbing';
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!draggingRef.current) return;
      const dx = e.clientX - lastMouseRef.current.x;
      const dy = e.clientY - lastMouseRef.current.y;
      lastMouseRef.current = { x: e.clientX, y: e.clientY };
      const sensitivity = 0.0045;
      yawRef.current -= dx * sensitivity;
      pitchRef.current = THREE.MathUtils.clamp(
        pitchRef.current - dy * sensitivity,
        -1.25,
        1.25
      );
    };
    const onPointerUp = () => {
      draggingRef.current = false;
      dom.style.cursor = 'grab';
    };

    dom.style.cursor = 'grab';
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointerleave', onPointerUp);

    return () => {
      dom.style.cursor = '';
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointerleave', onPointerUp);
      keysRef.current.clear();
    };
  }, [gl]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const keys = keysRef.current;
    const virt = virtualMoveRef.current;

    const isSprint = keys.has('ShiftLeft') || keys.has('ShiftRight');
    const moveSpeed = isSprint ? 6.2 : 3.8;
    const turnSpeed = 1.9;

    // Yaw turning (Q/E or on-screen turn buttons)
    let turnInput = virt.turn;
    if (keys.has('KeyQ')) turnInput += 1;
    if (keys.has('KeyE')) turnInput -= 1;
    if (turnInput !== 0) {
      yawRef.current += turnInput * turnSpeed * dt;
    }

    // Planar movement (WASD / Arrow keys / virtual D-pad)
    let fwd = virt.forward;
    let right = virt.right;
    if (keys.has('KeyW') || keys.has('ArrowUp')) fwd += 1;
    if (keys.has('KeyS') || keys.has('ArrowDown')) fwd -= 1;
    if (keys.has('KeyD') || keys.has('ArrowRight')) right += 1;
    if (keys.has('KeyA') || keys.has('ArrowLeft')) right -= 1;

    if (fwd !== 0 || right !== 0) {
      const len = Math.hypot(fwd, right);
      if (len > 1) {
        fwd /= len;
        right /= len;
      }
      forwardVec.current.set(-Math.sin(yawRef.current), 0, -Math.cos(yawRef.current));
      rightVec.current.set(Math.cos(yawRef.current), 0, -Math.sin(yawRef.current));

      let nx =
        camera.position.x +
        (forwardVec.current.x * fwd + rightVec.current.x * right) * moveSpeed * dt;
      let nz =
        camera.position.z +
        (forwardVec.current.z * fwd + rightVec.current.z * right) * moveSpeed * dt;

      // Soft lot/building boundary clamp
      nz = THREE.MathUtils.clamp(nz, -12.5, 7.62);
      if (nz >= -4.85) {
        nx = THREE.MathUtils.clamp(nx, -3.62, 3.62);
      } else {
        nx = THREE.MathUtils.clamp(nx, -9.0, 9.0);
      }

      camera.position.x = nx;
      camera.position.z = nz;
    }

    // Automatic staircase elevation when walking inside X:-3.9..-2.55, Z:+0.55..+4.65
    const x = camera.position.x;
    const z = camera.position.z;
    if (x >= -3.9 && x <= -2.55 && z >= 0.55 && z <= 4.65) {
      const t = THREE.MathUtils.clamp((z - 0.75) / (4.43 - 0.75), 0, 1);
      const stairFloorY = FLOOR1_Y + t * (FLOOR2_Y - FLOOR1_Y);
      floorYRef.current = THREE.MathUtils.lerp(floorYRef.current, stairFloorY, 1 - Math.exp(-12 * dt));
    } else if (z > 4.65 && Math.abs(floorYRef.current - FLOOR2_Y) < 1.2) {
      floorYRef.current = THREE.MathUtils.lerp(floorYRef.current, FLOOR2_Y, 1 - Math.exp(-10 * dt));
    } else if (z < 0.55 && Math.abs(floorYRef.current - FLOOR1_Y) < 1.2) {
      floorYRef.current = THREE.MathUtils.lerp(floorYRef.current, FLOOR1_Y, 1 - Math.exp(-10 * dt));
    }

    const targetCamY = floorYRef.current + EYE_HEIGHT;
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, 1 - Math.exp(-12 * dt));
    camera.rotation.set(pitchRef.current, yawRef.current, 0, 'YXZ');

    const curFloor: 1 | 2 = floorYRef.current > 2.0 ? 2 : 1;
    if (curFloor !== lastFloorRef.current) {
      lastFloorRef.current = curFloor;
      onFloorChange?.(curFloor);
    }
  });

  return null;
};
