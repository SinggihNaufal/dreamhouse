import React from 'react';
import {
  CheckCircle2,
  Download,
  LogOut,
  Pause,
  Play,
  RotateCcw,
  X,
} from 'lucide-react';
import { TOUR_CHAPTERS, TOUR_DURATION } from '../../data/tourScript';
import type { TourChapter } from '../../types/house';

export interface ExportStatus {
  active: boolean;
  progress: number; // 0..100
  label: string;
  doneMessage: string | null;
  errorMessage: string | null;
}

interface TourPlayerHudProps {
  currentTime: number;
  currentChapter: TourChapter;
  isPlaying: boolean;
  playbackSpeed: number;
  exportStatus: ExportStatus;
  onTogglePlay: () => void;
  onRestart: () => void;
  onSeek: (timeSec: number) => void;
  onChangeSpeed: (speed: number) => void;
  onExportMp4: () => void;
  onCancelExport: () => void;
  onDismissExportMessage: () => void;
  onExit: () => void;
}

const SPEED_OPTIONS = [0.25, 0.5, 1, 1.5, 2];

function formatTimecode(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const mm = Math.floor(s / 60);
  const ss = s % 60;
  return `${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
}

export const TourPlayerHud: React.FC<TourPlayerHudProps> = ({
  currentTime,
  currentChapter,
  isPlaying,
  playbackSpeed,
  exportStatus,
  onTogglePlay,
  onRestart,
  onSeek,
  onChangeSpeed,
  onExportMp4,
  onCancelExport,
  onDismissExportMessage,
  onExit,
}) => {
  return (
    <div className="fixed bottom-4 left-4 right-4 z-30 flex flex-col gap-3 pointer-events-none">
      {/* Cinematic Room Title Lower-Third */}
      <div className="flex items-end justify-between gap-3">
        <div className="glass-panel rounded-2xl px-4 py-3 shadow-2xl border-l-4 border-l-amber-400 max-w-lg pointer-events-auto">
          <div className="flex flex-wrap items-center gap-1.5 mb-1">
            <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300">
              {currentChapter.badge}
            </span>
            {currentChapter.area && (
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300">
                {currentChapter.area}
              </span>
            )}
          </div>
          <h2 className="text-sm sm:text-base font-bold text-white leading-tight">
            {currentChapter.title}
          </h2>
          <p className="text-[11px] sm:text-xs text-slate-300 mt-0.5 leading-snug">
            {currentChapter.subtitle}
          </p>
        </div>

        {/* Export Done / Error Toast */}
        {(exportStatus.doneMessage || exportStatus.errorMessage) && (
          <div
            className={`glass-panel rounded-xl px-3.5 py-2.5 shadow-xl flex items-center gap-2 pointer-events-auto text-xs border ${
              exportStatus.errorMessage
                ? 'border-rose-400/50 text-rose-100'
                : 'border-emerald-400/50 text-emerald-100'
            }`}
          >
            {exportStatus.doneMessage && (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            )}
            <span>{exportStatus.errorMessage || exportStatus.doneMessage}</span>
            <button
              type="button"
              onClick={onDismissExportMessage}
              className="p-0.5 rounded hover:bg-white/10"
              aria-label="Tutup notifikasi"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Cinema Playback & Export Control Bar */}
      <div className="glass-panel rounded-2xl p-3 shadow-2xl pointer-events-auto flex flex-col gap-2.5">
        {/* Timeline scrubber with chapter tick marks */}
        <div className="flex items-center gap-3">
          <span className="text-[11px] font-mono text-amber-300 w-10 text-right shrink-0">
            {formatTimecode(currentTime)}
          </span>
          <div className="relative flex-1 flex items-center h-6">
            <input
              type="range"
              min={0}
              max={TOUR_DURATION}
              step={0.05}
              value={currentTime}
              disabled={exportStatus.active}
              onChange={(e) => onSeek(parseFloat(e.target.value))}
              className="w-full studio-slider z-10 disabled:opacity-50"
            />
            {/* Chapter marker dots */}
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 pointer-events-none flex">
              {TOUR_CHAPTERS.slice(1).map((ch) => (
                <div
                  key={ch.id}
                  style={{ left: `${(ch.start / TOUR_DURATION) * 100}%` }}
                  className="absolute -translate-x-1/2 w-1 h-2.5 rounded-full bg-white/45"
                  title={ch.title}
                />
              ))}
            </div>
          </div>
          <span className="text-[11px] font-mono text-slate-400 w-10 shrink-0">
            {formatTimecode(TOUR_DURATION)}
          </span>
        </div>

        {/* Bottom row: Play/Pause, Restart, Speed, Export MP4, Exit */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={exportStatus.active}
              onClick={onTogglePlay}
              className="bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-md"
              title="Play / Pause (Spasi)"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{isPlaying ? 'Pause' : 'Play'}</span>
            </button>

            <button
              type="button"
              disabled={exportStatus.active}
              onClick={onRestart}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-50 text-white transition-all"
              title="Ulang dari Awal"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            {/* Speed Selector */}
            <div className="flex items-center bg-slate-900/75 rounded-xl p-0.5 ml-1">
              {SPEED_OPTIONS.map((spd) => {
                const active = playbackSpeed === spd;
                return (
                  <button
                    key={spd}
                    type="button"
                    disabled={exportStatus.active}
                    onClick={() => onChangeSpeed(spd)}
                    className={`px-2 py-1.5 rounded-lg text-[10px] sm:text-[11px] font-semibold transition-all disabled:opacity-50 ${
                      active
                        ? 'bg-amber-500 text-slate-950'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {spd}x
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {exportStatus.active ? (
              <div className="flex items-center gap-2 bg-sky-500/20 border border-sky-400/50 rounded-xl px-3 py-1.5">
                <div className="w-24 sm:w-32 h-2 bg-slate-900 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-sky-400 transition-all duration-150"
                    style={{ width: `${exportStatus.progress}%` }}
                  />
                </div>
                <span className="text-[11px] font-semibold text-sky-200 whitespace-nowrap">
                  {exportStatus.label} {Math.round(exportStatus.progress)}%
                </span>
                <button
                  type="button"
                  onClick={onCancelExport}
                  className="text-[11px] px-2 py-0.5 rounded bg-rose-500/80 hover:bg-rose-400 text-white font-semibold"
                >
                  Batal
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={onExportMp4}
                className="bg-sky-500 hover:bg-sky-400 text-slate-950 px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-md"
              >
                <Download className="w-4 h-4" />
                <span>Ekspor MP4</span>
              </button>
            )}

            <button
              type="button"
              onClick={onExit}
              className="bg-rose-500/90 hover:bg-rose-400 text-white px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all shadow-md"
            >
              <LogOut className="w-4 h-4" />
              <span>Keluar</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
