import React, { useState } from 'react';
import { ChevronLeft, Pause, Play, Sparkles, Tag } from 'lucide-react';
import { ROOM_ORDER, ROOM_PRESETS, WALL_THEMES, WOOD_THEMES } from '../../data/rooms';
import type { CourtyardStyle, HouseState, RoomId, SkylightMode, ViewMode } from '../../types/house';

interface SidebarProps {
  open: boolean;
  state: HouseState;
  onClose: () => void;
  onSetViewMode: (mode: ViewMode) => void;
  onFocusRoom: (id: RoomId) => void;
  onUpdateState: (patch: Partial<HouseState>) => void;
}

type TabKey = 'explore' | 'customize' | 'lighting';

const VIEW_OPTIONS: { id: ViewMode; label: string }[] = [
  { id: 'cutaway', label: 'Potongan 3D' },
  { id: 'exterior', label: 'Fasad Utuh' },
  { id: 'floor1', label: 'Hanya Lantai 1' },
  { id: 'floor2', label: 'Hanya Lantai 2' },
];

const TIME_PRESETS = [
  { label: 'Pagi (07:15)', hour: 7.25 },
  { label: 'Siang (12:00)', hour: 12.0 },
  { label: 'Sore (16:45)', hour: 16.75 },
  { label: 'Malam (20:00)', hour: 20.0 },
];

function formatShortTime(hour: number): string {
  const h = Math.floor(hour);
  const m = Math.round((hour - h) * 60);
  const clampedH = m === 60 ? h + 1 : h;
  const clampedM = m === 60 ? 0 : m;
  return `${String(clampedH % 24).padStart(2, '0')}:${String(clampedM).padStart(2, '0')}`;
}

export const Sidebar: React.FC<SidebarProps> = ({
  open,
  state,
  onClose,
  onSetViewMode,
  onFocusRoom,
  onUpdateState,
}) => {
  const [tab, setTab] = useState<TabKey>('explore');

  const doorLabel =
    state.doorOpenRatio === 0
      ? 'Tertutup'
      : state.doorOpenRatio >= 0.95
        ? 'Terbuka Penuh'
        : `${Math.round(state.doorOpenRatio * 100)}% Terbuka`;

  return (
    <aside
      className={`fixed top-16 left-4 bottom-4 w-[calc(100vw-2rem)] sm:w-80 z-20 glass-panel rounded-2xl shadow-2xl flex flex-col transition-transform duration-300 ease-out overflow-hidden ${
        open ? 'translate-x-0' : '-translate-x-[calc(100%+24px)]'
      }`}
    >
      {/* Header */}
      <div className="p-4 border-b border-white/10 flex items-center justify-between">
        <div>
          <h1 className="text-sm font-bold text-white tracking-tight">Rumah Tropis 8×16m (R3F)</h1>
          <p className="text-[11px] text-slate-400">2 Lt • Courtyard • 2 KT + Office • 2 KM</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-1.5 rounded-lg hover:bg-white/10 text-slate-300"
          title="Sembunyikan Panel"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-3 gap-1 p-2 bg-slate-900/50 border-b border-white/10 text-xs font-medium">
        {(
          [
            { id: 'explore', label: 'Eksplorasi' },
            { id: 'customize', label: 'Kustomisasi' },
            { id: 'lighting', label: 'Cahaya' },
          ] as { id: TabKey; label: string }[]
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`py-2 rounded-lg transition-all ${
              tab === t.id
                ? 'bg-amber-500 text-slate-950 font-semibold'
                : 'text-slate-300 hover:bg-white/10'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto custom-scroll p-4 space-y-5">
        {tab === 'explore' && (
          <>
            <div>
              <h2 className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Mode Tampilan
              </h2>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {VIEW_OPTIONS.map((v) => {
                  const active = state.viewMode === v.id;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => onSetViewMode(v.id)}
                      className={`py-2.5 px-3 rounded-xl text-left transition-all border ${
                        active
                          ? 'bg-amber-500/20 border-amber-400/60 text-amber-200 font-medium'
                          : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                      }`}
                    >
                      {v.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h2 className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Navigasi Ruangan
              </h2>
              <div className="grid grid-cols-1 gap-1.5 text-xs">
                {ROOM_ORDER.map((id) => {
                  const r = ROOM_PRESETS[id];
                  const active = state.activeRoom === id;
                  const baseColor =
                    r.accent === 'emerald'
                      ? active
                        ? 'bg-emerald-500/30 border-emerald-300 text-white font-semibold'
                        : 'bg-emerald-500/10 border-emerald-400/35 text-emerald-100 hover:bg-emerald-500/20'
                      : r.accent === 'sky'
                        ? active
                          ? 'bg-sky-500/35 border-sky-300 text-white font-semibold'
                          : 'bg-sky-500/15 border-sky-400/40 text-sky-100 hover:bg-sky-500/25'
                        : r.accent === 'amber'
                          ? active
                            ? 'bg-amber-500/30 border-amber-300 text-white font-semibold'
                            : 'bg-amber-500/10 border-amber-400/35 text-amber-100 hover:bg-amber-500/20'
                          : active
                            ? 'bg-white/15 border-white/25 text-white font-medium'
                            : 'bg-white/5 border-white/10 text-slate-200 hover:bg-white/10';

                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onFocusRoom(id)}
                      className={`flex items-center justify-between py-2.5 px-3 rounded-xl border transition-all text-left ${baseColor}`}
                    >
                      <span className="flex items-center gap-1.5 truncate pr-2">
                        {r.accent === 'sky' && <Sparkles className="w-3.5 h-3.5 text-sky-300 shrink-0" />}
                        <span className="truncate">{r.shortLabel}</span>
                      </span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-black/25 text-slate-200 shrink-0">
                        {r.area}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-400/25 text-[11px] text-emerald-100/90 space-y-1 leading-relaxed">
              <div className="font-semibold text-emerald-200">Ringkasan Layout Realistis</div>
              <p>• <strong>Foyer Maju &amp; Ruang Tamu (Lt. 1):</strong> Pintu utama menonjol ke depan, ruang tamu formal tanpa TV.</p>
              <p>• <strong>Kamar Utama (Lt. 1 Depan Kanan):</strong> 16.8 m², menghadap langsung Taman Tengah lewat kaca geser.</p>
              <p>• <strong>Dapur L &amp; Makan (Lt. 1 Belakang Kanan):</strong> 20.25 m², menyatu dengan area basah KM Lt. 1.</p>
              <p>• <strong>Bawah Tangga:</strong> Kabinet penyimpanan kayu rapi + wastafel cuci tangan depan KM Lt. 1.</p>
              <p>• <strong>Lt. 2 Tanpa Balkon:</strong> Ruang TV 16:9 landscape, Office 2 meja (14.4 m²), KT 2 (13.3 m²), KM &amp; Laundry.</p>
              <p>• <strong>Mode Game 360°:</strong> Klik <em>Mode Game</em> di atas untuk jalan kaki masuk &amp; naik tangga!</p>
            </div>
          </>
        )}

        {tab === 'customize' && (
          <>
            {/* Sliding Glass Doors */}
            <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-white">Pintu Kaca Geser Taman</span>
                <span className="text-[11px] font-semibold text-emerald-400">{doorLabel}</span>
              </div>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={state.doorOpenRatio}
                onChange={(e) => onUpdateState({ doorOpenRatio: parseFloat(e.target.value) })}
                className="w-full studio-slider"
              />
            </div>

            {/* Courtyard Skylight Mode */}
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Atap Kaca Taman Tengah
              </label>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {(
                  [
                    { id: 'glass_louver', label: 'Skylight Kaca' },
                    { id: 'open', label: 'Void Terbuka' },
                  ] as { id: SkylightMode; label: string }[]
                ).map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => onUpdateState({ skylightMode: s.id })}
                    className={`py-2 px-3 rounded-xl border transition-all ${
                      state.skylightMode === s.id
                        ? 'bg-sky-500/20 border-sky-400/60 text-sky-100 font-medium'
                        : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Courtyard Style */}
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Gaya Taman Tengah (Courtyard)
              </label>
              <select
                value={state.courtyardStyle}
                onChange={(e) => onUpdateState({ courtyardStyle: e.target.value as CourtyardStyle })}
                className="w-full bg-slate-800/90 border border-white/15 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
              >
                <option value="tropical">Taman Tropis & Bangku Dek</option>
                <option value="pond">Kolam Ikan Koi (Animasi)</option>
                <option value="zen">Zen Garden (Kerikil & Bambu)</option>
              </select>
            </div>

            {/* Toggle 3D Room Labels */}
            <button
              type="button"
              onClick={() => onUpdateState({ showLabels: !state.showLabels })}
              className={`w-full py-2.5 px-3 rounded-xl border text-xs font-medium flex items-center justify-between transition-all ${
                state.showLabels
                  ? 'bg-amber-500/20 border-amber-400/60 text-amber-200'
                  : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
              }`}
            >
              <span className="flex items-center gap-2">
                <Tag className="w-4 h-4" />
                Tampilkan Label 3D Ruangan
              </span>
              <span className="text-[10px] font-semibold">{state.showLabels ? 'ON' : 'OFF'}</span>
            </button>

            {/* Wall Color Swatches */}
            <div>
              <h2 className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Tema Warna Dinding
              </h2>
              <div className="grid grid-cols-3 gap-2 text-[11px]">
                {WALL_THEMES.map((w) => {
                  const active = state.wallColor === w.hex;
                  return (
                    <button
                      key={w.hex}
                      type="button"
                      onClick={() => onUpdateState({ wallColor: w.hex })}
                      className={`p-2 rounded-xl border flex flex-col items-center gap-1.5 transition-all ${
                        active
                          ? 'bg-white/15 border-amber-400'
                          : 'bg-white/5 border-white/10 hover:bg-white/10'
                      }`}
                    >
                      <span
                        className="w-6 h-6 rounded-full border border-white/30"
                        style={{ backgroundColor: w.hex }}
                      />
                      <span className="text-center leading-tight">{w.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Wood Color Swatches */}
            <div>
              <h2 className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Warna Kayu Conwood
              </h2>
              <div className="grid grid-cols-3 gap-2 text-[11px]">
                {WOOD_THEMES.map((w) => {
                  const active = state.woodColor === w.hex;
                  return (
                    <button
                      key={w.hex}
                      type="button"
                      onClick={() => onUpdateState({ woodColor: w.hex })}
                      className={`p-2 rounded-xl border flex flex-col items-center gap-1.5 transition-all ${
                        active
                          ? 'bg-white/15 border-amber-400'
                          : 'bg-white/5 border-white/10 hover:bg-white/10'
                      }`}
                    >
                      <span
                        className="w-6 h-6 rounded-full border border-white/30"
                        style={{ backgroundColor: w.hex }}
                      />
                      <span className="text-center leading-tight">{w.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </>
        )}

        {tab === 'lighting' && (
          <>
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-white">Simulasi Matahari</span>
                <span className="text-xs font-bold text-amber-400">{formatShortTime(state.hour)}</span>
              </div>
              <input
                type="range"
                min={6}
                max={21}
                step={0.1}
                value={state.hour}
                onChange={(e) =>
                  onUpdateState({ isTimelapse: false, hour: parseFloat(e.target.value) })
                }
                className="w-full studio-slider"
              />
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>06:00</span>
                <span>12:00</span>
                <span>17:30</span>
                <span>21:00</span>
              </div>
              <button
                type="button"
                onClick={() => onUpdateState({ isTimelapse: !state.isTimelapse })}
                className="w-full py-2.5 px-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-xs flex items-center justify-center gap-2 transition-all shadow-md"
              >
                {state.isTimelapse ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>{state.isTimelapse ? 'Jeda Timelapse' : 'Putar Otomatis (Timelapse)'}</span>
              </button>
            </div>

            <div>
              <h2 className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Preset Waktu
              </h2>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {TIME_PRESETS.map((p) => (
                  <button
                    key={p.hour}
                    type="button"
                    onClick={() => onUpdateState({ isTimelapse: false, hour: p.hour })}
                    className="py-2 px-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-left transition-all"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-400/25 text-[11px] text-amber-100/90 leading-relaxed">
              <strong>Pencahayaan Alami Taman Tengah:</strong> Berkas cahaya matahari masuk lewat atap kaca skylight berventilasi kisi di tengah rumah, menyinari dinding kaca penuh ke Dapur, Ruang Tamu, Kamar Utama (Lt. 1), serta 2 Kamar Tidur sedang dan koridor (Lt. 2).
            </div>
          </>
        )}
      </div>

      <div className="p-2.5 border-t border-white/10 bg-slate-900/60 text-[10px] text-slate-400 text-center">
        Geser putar • Scroll/Cubit zoom • Klik kanan geser
      </div>
    </aside>
  );
};
