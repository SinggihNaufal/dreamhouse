import React from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  LogOut,
  RotateCcw,
  RotateCw,
} from 'lucide-react';
import { GAME_SPAWN_POINTS } from '../../data/rooms';
import type { GameSpawnPoint } from '../../types/house';
import type { VirtualMoveInput } from '../scene/GameCameraController';

interface GameModeHudProps {
  currentFloor: 1 | 2;
  activeSpawnId: string;
  virtualMoveRef: React.MutableRefObject<VirtualMoveInput>;
  onSelectSpawn: (spawn: GameSpawnPoint) => void;
  onExit: () => void;
}

export const GameModeHud: React.FC<GameModeHudProps> = ({
  currentFloor,
  activeSpawnId,
  virtualMoveRef,
  onSelectSpawn,
  onExit,
}) => {
  const setInput = (patch: Partial<VirtualMoveInput>) => {
    virtualMoveRef.current = { ...virtualMoveRef.current, ...patch };
  };

  const holdProps = (downPatch: Partial<VirtualMoveInput>, upPatch: Partial<VirtualMoveInput>) => ({
    onPointerDown: () => setInput(downPatch),
    onPointerUp: () => setInput(upPatch),
    onPointerLeave: () => setInput(upPatch),
    onPointerCancel: () => setInput(upPatch),
  });

  const switchToFloor = (floor: 1 | 2) => {
    const first = GAME_SPAWN_POINTS.find((s) => s.floor === floor);
    if (first) onSelectSpawn(first);
  };

  return (
    <>
      {/* Subtle center crosshair dot for orientation */}
      <div className="fixed inset-0 pointer-events-none z-10 flex items-center justify-center">
        <div className="w-1.5 h-1.5 rounded-full bg-white/65 ring-2 ring-slate-950/50" />
      </div>

      {/* Bottom Game Controls Overlay */}
      <div className="fixed bottom-4 left-4 right-4 sm:right-72 z-30 flex flex-col gap-2 pointer-events-none">
        {/* Quick Spawn Teleport Pills */}
        <div className="glass-panel rounded-2xl p-2 pointer-events-auto shadow-2xl flex items-center gap-1.5 overflow-x-auto custom-scroll">
          <div className="flex bg-slate-900/80 rounded-lg p-0.5 text-[10px] shrink-0 mr-1">
            <button
              type="button"
              onClick={() => switchToFloor(1)}
              className={`px-2 py-1 rounded-md font-semibold transition-all ${
                currentFloor === 1
                  ? 'bg-emerald-500 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Lt. 1
            </button>
            <button
              type="button"
              onClick={() => switchToFloor(2)}
              className={`px-2 py-1 rounded-md font-semibold transition-all ${
                currentFloor === 2
                  ? 'bg-emerald-500 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Lt. 2
            </button>
          </div>

          {GAME_SPAWN_POINTS.map((sp) => {
            const active = activeSpawnId === sp.id;
            return (
              <button
                key={sp.id}
                type="button"
                onClick={() => onSelectSpawn(sp)}
                className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium whitespace-nowrap shrink-0 border transition-all ${
                  active
                    ? 'bg-amber-500/25 border-amber-400 text-amber-100'
                    : 'bg-white/5 border-white/10 text-slate-200 hover:bg-white/15'
                }`}
              >
                {sp.label}
              </button>
            );
          })}
        </div>

        {/* Bottom bar: On-screen D-Pad + Legend + Exit */}
        <div className="flex flex-wrap items-end justify-between gap-2">
          {/* Compact Virtual D-Pad + Turn Controls */}
          <div className="glass-panel rounded-2xl p-2 pointer-events-auto shadow-xl flex items-center gap-1.5">
            <button
              type="button"
              {...holdProps({ turn: 1 }, { turn: 0 })}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white active:bg-emerald-500 active:text-slate-950"
              title="Putar Kiri (Q)"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              type="button"
              {...holdProps({ right: -1 }, { right: 0 })}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white active:bg-emerald-500 active:text-slate-950"
              title="Geser Kiri (A)"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div className="flex flex-col gap-1">
              <button
                type="button"
                {...holdProps({ forward: 1 }, { forward: 0 })}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white active:bg-emerald-500 active:text-slate-950"
                title="Maju (W)"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
              <button
                type="button"
                {...holdProps({ forward: -1 }, { forward: 0 })}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white active:bg-emerald-500 active:text-slate-950"
                title="Mundur (S)"
              >
                <ArrowDown className="w-4 h-4" />
              </button>
            </div>
            <button
              type="button"
              {...holdProps({ right: 1 }, { right: 0 })}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white active:bg-emerald-500 active:text-slate-950"
              title="Geser Kanan (D)"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              {...holdProps({ turn: -1 }, { turn: 0 })}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white active:bg-emerald-500 active:text-slate-950"
              title="Putar Kanan (E)"
            >
              <RotateCw className="w-4 h-4" />
            </button>
          </div>

          {/* Control legend + Exit button */}
          <div className="flex items-center gap-2 pointer-events-auto">
            <div className="hidden md:block glass-panel rounded-xl px-3 py-2 text-[11px] text-slate-200 shadow-lg">
              <strong>WASD / Panah</strong> Jalan • <strong>Drag Mouse</strong> Putar 360° • <strong>Q/E</strong> Putar • <strong>Shift</strong> Lari • <strong>Esc</strong> Keluar
            </div>
            <button
              type="button"
              onClick={onExit}
              className="bg-rose-500/90 hover:bg-rose-400 text-white px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-lg transition-all"
            >
              <LogOut className="w-4 h-4" />
              <span>Keluar Mode Game</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
