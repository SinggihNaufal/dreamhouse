import React from 'react';
import { Film, Gamepad2, Map as MapIcon, Menu, Moon, Orbit, Sun, Sunrise, Sunset } from 'lucide-react';
import type { CameraMode } from '../../types/house';

interface TopBarProps {
  hour: number;
  cameraMode: CameraMode;
  onToggleSidebar: () => void;
  onToggleMinimap: () => void;
  onToggleCameraMode: () => void;
  onToggleTourMode: () => void;
}

function formatTime(hour: number): string {
  const h = Math.floor(hour);
  const m = Math.round((hour - h) * 60);
  const clampedH = m === 60 ? h + 1 : h;
  const clampedM = m === 60 ? 0 : m;
  return `${String(clampedH % 24).padStart(2, '0')}:${String(clampedM).padStart(2, '0')} WIB`;
}

function getLightStatus(hour: number): string {
  if (hour >= 18.25 || hour <= 5.75) return 'Malam • Lampu Interior';
  if (hour >= 16.5) return 'Senja • Lampu Menyala';
  if (hour < 8.5) return 'Cahaya Pagi Hangat';
  return 'Cahaya Siang Optimal';
}

export const TopBar: React.FC<TopBarProps> = ({
  hour,
  cameraMode,
  onToggleSidebar,
  onToggleMinimap,
  onToggleCameraMode,
  onToggleTourMode,
}) => {
  const isNight = hour >= 18.25 || hour <= 5.75;
  const isEvening = hour >= 16.5 && hour < 18.25;
  const isMorning = hour >= 6 && hour < 8.5;
  const isGame = cameraMode === 'game';
  const isTour = cameraMode === 'tour';

  return (
    <>
      <div className="fixed top-4 left-4 z-30 flex flex-wrap items-center gap-2">
        {!isTour && (
          <>
            <button
              type="button"
              onClick={onToggleSidebar}
              className="glass-panel text-white px-3.5 py-2.5 rounded-xl shadow-lg flex items-center gap-2 hover:bg-slate-800/90 transition-all text-xs sm:text-sm font-medium"
            >
              <Menu className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="hidden sm:inline">Panel Kontrol</span>
            </button>
            <button
              type="button"
              onClick={onToggleMinimap}
              className="glass-panel text-white px-3.5 py-2.5 rounded-xl shadow-lg flex items-center gap-2 hover:bg-slate-800/90 transition-all text-xs sm:text-sm font-medium"
            >
              <MapIcon className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" />
              <span className="hidden sm:inline">Denah 2D</span>
            </button>
            <button
              type="button"
              onClick={onToggleCameraMode}
              className={`px-3.5 py-2.5 rounded-xl shadow-lg flex items-center gap-2 transition-all text-xs sm:text-sm font-semibold border ${
                isGame
                  ? 'bg-emerald-500 text-slate-950 border-emerald-300 hover:bg-emerald-400'
                  : 'glass-panel text-emerald-200 border-emerald-400/40 hover:bg-emerald-500/20'
              }`}
            >
              {isGame ? (
                <>
                  <Orbit className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span>Mode Orbit</span>
                </>
              ) : (
                <>
                  <Gamepad2 className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-400" />
                  <span>Mode Game</span>
                </>
              )}
            </button>
          </>
        )}

        <button
          type="button"
          onClick={onToggleTourMode}
          className={`px-3.5 py-2.5 rounded-xl shadow-lg flex items-center gap-2 transition-all text-xs sm:text-sm font-semibold border ${
            isTour
              ? 'bg-amber-500 text-slate-950 border-amber-300 hover:bg-amber-400'
              : 'glass-panel text-amber-200 border-amber-400/40 hover:bg-amber-500/20'
          }`}
        >
          <Film className={`w-4 h-4 sm:w-5 sm:h-5 ${isTour ? 'text-slate-950' : 'text-amber-400'}`} />
          <span>{isTour ? 'Mode Orbit' : 'Video Tour'}</span>
        </button>
      </div>

      <div className="fixed top-4 right-4 z-20 glass-panel px-4 py-2 rounded-xl shadow-lg flex items-center gap-3 text-xs sm:text-sm">
        <div className="text-amber-400">
          {isNight ? (
            <Moon className="w-5 h-5 text-sky-300" />
          ) : isEvening ? (
            <Sunset className="w-5 h-5 text-orange-400" />
          ) : isMorning ? (
            <Sunrise className="w-5 h-5 text-amber-300" />
          ) : (
            <Sun className="w-5 h-5 text-amber-400" />
          )}
        </div>
        <div>
          <div className="font-semibold text-white leading-tight">{formatTime(hour)}</div>
          <div className="text-[11px] text-slate-300 leading-tight">{getLightStatus(hour)}</div>
        </div>
      </div>
    </>
  );
};
