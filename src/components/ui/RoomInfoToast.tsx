import React from 'react';
import { X } from 'lucide-react';
import type { RoomPreset } from '../../types/house';

interface RoomInfoToastProps {
  room: RoomPreset | null;
  onClose: () => void;
}

export const RoomInfoToast: React.FC<RoomInfoToastProps> = ({ room, onClose }) => {
  return (
    <div
      className={`fixed bottom-4 left-1/2 -translate-x-1/2 z-20 glass-panel rounded-2xl px-4 py-3 shadow-2xl max-w-sm w-[calc(100vw-2rem)] transition-all duration-300 ${
        room
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      {room && (
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-1.5">
              <h3 className="text-xs sm:text-sm font-bold text-white">{room.title}</h3>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-medium">
                {room.badge}
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-medium">
                {room.area}
              </span>
            </div>
            <p className="text-[11px] text-slate-300 mt-1 leading-relaxed">{room.desc}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white shrink-0"
            aria-label="Tutup info ruangan"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
