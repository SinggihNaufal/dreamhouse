import React, { createContext, useContext, useEffect, useMemo } from 'react';
import * as THREE from 'three';
import {
  createFabricTexture,
  createMirrorTexture,
  createPlasterTexture,
  createRosterTexture,
  createTerrazzoTexture,
  createTileTexture,
  createWoodTexture,
} from '../../utils/textures';

export interface HouseMaterials {
  wall: THREE.MeshStandardMaterial;
  wallWhite: THREE.MeshStandardMaterial;
  conwood: THREE.MeshStandardMaterial;
  charcoal: THREE.MeshStandardMaterial;
  chrome: THREE.MeshStandardMaterial;
  floorTile: THREE.MeshStandardMaterial;
  floorWood: THREE.MeshStandardMaterial;
  terrazzo: THREE.MeshStandardMaterial;
  carportTile: THREE.MeshStandardMaterial;
  groundSlate: THREE.MeshStandardMaterial;
  roster: THREE.MeshStandardMaterial;
  glass: THREE.MeshStandardMaterial;
  frostedGlass: THREE.MeshStandardMaterial;
  skylight: THREE.MeshStandardMaterial;
  reflectiveGlass: THREE.MeshStandardMaterial;
  water: THREE.MeshStandardMaterial;
  grass: THREE.MeshStandardMaterial;
  foliage: THREE.MeshStandardMaterial;
  foliageLight: THREE.MeshStandardMaterial;
  trunk: THREE.MeshStandardMaterial;
  bamboo: THREE.MeshStandardMaterial;
  fabricLight: THREE.MeshStandardMaterial;
  fabricGrey: THREE.MeshStandardMaterial;
  fabricAccent: THREE.MeshStandardMaterial;
  bedding: THREE.MeshStandardMaterial;
  stone: THREE.MeshStandardMaterial;
  gravel: THREE.MeshStandardMaterial;
  carBody: THREE.MeshStandardMaterial;
  ledWarm: THREE.MeshStandardMaterial;
  ledGreen: THREE.MeshStandardMaterial;
  mirror: THREE.MeshStandardMaterial;
}

const MaterialsContext = createContext<HouseMaterials | null>(null);

interface MaterialsProviderProps {
  wallColor: string;
  woodColor: string;
  children: React.ReactNode;
}

export const MaterialsProvider: React.FC<MaterialsProviderProps> = ({
  wallColor,
  woodColor,
  children,
}) => {
  const materials = useMemo<HouseMaterials>(() => {
    return {
      wall: new THREE.MeshStandardMaterial({
        color: '#d8dade',
        map: createPlasterTexture('#ffffff', 4),
        roughness: 0.88,
        metalness: 0.02,
      }),
      wallWhite: new THREE.MeshStandardMaterial({
        color: '#f7f6f2',
        map: createPlasterTexture('#ffffff', 4),
        roughness: 0.82,
        metalness: 0.02,
      }),
      conwood: new THREE.MeshStandardMaterial({
        color: '#a97042',
        map: createWoodTexture('#ffffff', '#6b4423', 2),
        roughness: 0.62,
        metalness: 0.05,
      }),
      charcoal: new THREE.MeshStandardMaterial({
        color: '#1e2229',
        roughness: 0.4,
        metalness: 0.58,
      }),
      chrome: new THREE.MeshStandardMaterial({
        color: '#e2e8f0',
        roughness: 0.18,
        metalness: 0.9,
      }),
      floorTile: new THREE.MeshStandardMaterial({
        map: createTileTexture('#f0efe9', '#d1d5db', 4, 3),
        roughness: 0.24,
        metalness: 0.08,
      }),
      floorWood: new THREE.MeshStandardMaterial({
        map: createWoodTexture('#d6b28b', '#9c734b', 3),
        roughness: 0.54,
        metalness: 0.05,
      }),
      terrazzo: new THREE.MeshStandardMaterial({
        map: createTerrazzoTexture(2),
        roughness: 0.44,
        metalness: 0.05,
      }),
      carportTile: new THREE.MeshStandardMaterial({
        map: createTileTexture('#9ca3af', '#6b7280', 6, 3),
        roughness: 0.88,
      }),
      groundSlate: new THREE.MeshStandardMaterial({
        color: '#334155',
        roughness: 0.95,
      }),
      roster: new THREE.MeshStandardMaterial({
        map: createRosterTexture(7, 4),
        transparent: true,
        alphaTest: 0.4,
        side: THREE.DoubleSide,
        roughness: 0.9,
      }),
      // Lightweight MeshStandardMaterial instead of MeshPhysicalMaterial for smooth 60 FPS
      glass: new THREE.MeshStandardMaterial({
        color: '#dbeafe',
        transparent: true,
        opacity: 0.24,
        roughness: 0.08,
        metalness: 0.15,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
      frostedGlass: new THREE.MeshStandardMaterial({
        color: '#e2e8f0',
        transparent: true,
        opacity: 0.5,
        roughness: 0.45,
        metalness: 0.05,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
      skylight: new THREE.MeshStandardMaterial({
        color: '#e0f2fe',
        transparent: true,
        opacity: 0.28,
        roughness: 0.12,
        metalness: 0.1,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
      reflectiveGlass: new THREE.MeshStandardMaterial({
        color: '#0f172a',
        transparent: true,
        opacity: 0.84,
        roughness: 0.08,
        metalness: 0.78,
      }),
      water: new THREE.MeshStandardMaterial({
        color: '#38bdf8',
        transparent: true,
        opacity: 0.68,
        roughness: 0.06,
        metalness: 0.2,
      }),
      grass: new THREE.MeshStandardMaterial({
        color: '#4d7c3f',
        map: createPlasterTexture('#ffffff', 3),
        roughness: 0.95,
      }),
      foliage: new THREE.MeshStandardMaterial({
        color: '#3d6b32',
        roughness: 0.85,
      }),
      foliageLight: new THREE.MeshStandardMaterial({
        color: '#5d944a',
        roughness: 0.85,
      }),
      trunk: new THREE.MeshStandardMaterial({
        color: '#5c4033',
        roughness: 0.95,
      }),
      bamboo: new THREE.MeshStandardMaterial({
        color: '#65a30d',
        roughness: 0.58,
      }),
      fabricLight: new THREE.MeshStandardMaterial({
        map: createFabricTexture('#ece8df', 4),
        roughness: 0.92,
      }),
      fabricGrey: new THREE.MeshStandardMaterial({
        map: createFabricTexture('#64748b', 4),
        roughness: 0.9,
      }),
      fabricAccent: new THREE.MeshStandardMaterial({
        color: '#d97706',
        roughness: 0.88,
      }),
      bedding: new THREE.MeshStandardMaterial({
        map: createFabricTexture('#f8fafc', 4),
        roughness: 0.85,
      }),
      stone: new THREE.MeshStandardMaterial({
        color: '#94a3b8',
        roughness: 0.9,
      }),
      gravel: new THREE.MeshStandardMaterial({
        color: '#e2e8f0',
        map: createPlasterTexture('#ffffff', 5),
        roughness: 0.98,
      }),
      carBody: new THREE.MeshStandardMaterial({
        color: '#cbd5e1',
        transparent: true,
        opacity: 0.62,
        roughness: 0.22,
        metalness: 0.35,
      }),
      ledWarm: new THREE.MeshStandardMaterial({
        color: '#ffedd5',
        emissive: '#f59e0b',
        emissiveIntensity: 0.9,
      }),
      ledGreen: new THREE.MeshStandardMaterial({
        color: '#10b981',
        emissive: '#10b981',
        emissiveIntensity: 0.85,
      }),
      mirror: new THREE.MeshStandardMaterial({
        map: createMirrorTexture(),
        color: '#eef6ff',
        emissive: '#64748b',
        emissiveIntensity: 0.18,
        roughness: 0.12,
        metalness: 0.25,
      }),
    };
  }, []);

  useEffect(() => {
    materials.wall.color.set(wallColor);
    materials.wallWhite.color.set('#f7f6f2');
    materials.conwood.color.set(woodColor);
  }, [materials, wallColor, woodColor]);

  useEffect(() => {
    return () => {
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [materials]);

  return (
    <MaterialsContext.Provider value={materials}>
      {children}
    </MaterialsContext.Provider>
  );
};

export function useMaterials(): HouseMaterials {
  const ctx = useContext(MaterialsContext);
  if (!ctx) {
    throw new Error('useMaterials must be used within MaterialsProvider');
  }
  return ctx;
}
