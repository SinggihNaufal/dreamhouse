import React, { useEffect, useState } from 'react';
import { ROOM_PRESETS } from '../../data/rooms';
import type { CameraMode, RoomId } from '../../types/house';

interface FloorplanMinimapProps {
  visible: boolean;
  activeRoom: RoomId | null;
  cameraMode: CameraMode;
  gameFloor: 1 | 2;
  onSelectRoom: (id: RoomId) => void;
}

/**
 * Interactive 2D SVG Floorplan matching the exact 8m × 16m 3D grid.
 * Scale: 20px = 1m -> viewBox="0 0 160 320"
 * X: (-4.0 -> 0px) ... (+4.0 -> 160px)  => px = (x + 4) * 20
 * Z: (-8.0 -> 0px) ... (+8.0 -> 320px)  => py = (z + 8) * 20
 */
export const FloorplanMinimap: React.FC<FloorplanMinimapProps> = ({
  visible,
  activeRoom,
  cameraMode,
  gameFloor,
  onSelectRoom,
}) => {
  const [floor, setFloor] = useState<1 | 2>(1);

  useEffect(() => {
    if (cameraMode === 'game') {
      setFloor(gameFloor);
    }
  }, [cameraMode, gameFloor]);

  useEffect(() => {
    if (cameraMode === 'game' || !activeRoom) return;
    const roomFloor = ROOM_PRESETS[activeRoom].floor;
    if (roomFloor === 1) setFloor(1);
    else if (roomFloor === 2) setFloor(2);
  }, [activeRoom, cameraMode]);

  return (
    <div
      className={`fixed bottom-4 right-4 z-20 glass-panel rounded-2xl p-3.5 shadow-2xl w-64 transition-all duration-300 ${
        visible
          ? 'translate-y-0 opacity-100 pointer-events-auto'
          : 'translate-y-[calc(100%+24px)] opacity-0 pointer-events-none'
      }`}
    >
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs font-bold text-white">Denah 2D (8×16m)</span>
        <div className="flex bg-slate-900/70 rounded-lg p-0.5 text-[10px]">
          <button
            type="button"
            onClick={() => setFloor(1)}
            className={`px-2 py-1 rounded-md transition-all ${
              floor === 1 ? 'bg-amber-500 text-slate-950 font-semibold' : 'text-slate-300 hover:text-white'
            }`}
          >
            Lt. 1
          </button>
          <button
            type="button"
            onClick={() => setFloor(2)}
            className={`px-2 py-1 rounded-md transition-all ${
              floor === 2 ? 'bg-amber-500 text-slate-950 font-semibold' : 'text-slate-300 hover:text-white'
            }`}
          >
            Lt. 2
          </button>
        </div>
      </div>
      <p className="text-[10px] text-slate-400 mb-2">Klik ruangan untuk terbang ke lokasi</p>

      {floor === 1 ? (
        <svg viewBox="0 0 160 320" className="w-full h-56 rounded-xl bg-slate-900/80 border border-white/10">
          {/* Carport: Z -8..-3.8 (0..84) */}
          <rect
            x="2"
            y="2"
            width="156"
            height="80"
            rx="4"
            fill="#334155"
            stroke="#64748b"
            strokeWidth="1"
            onClick={() => onSelectRoom('facade')}
            className={`map-room ${activeRoom === 'facade' ? 'active' : ''}`}
          />
          <text x="102" y="45" fill="#cbd5e1" fontSize="8.5" textAnchor="middle" pointerEvents="none">
            CARPORT
          </text>

          {/* Forward-Projected Foyer / Pintu Utama: X -4..-1.6 (2..48), Z -4.9..-3.8 (62..84) */}
          <rect
            x="2"
            y="62"
            width="46"
            height="22"
            rx="2"
            fill="#1e293b"
            stroke="#f59e0b"
            strokeWidth="1.2"
            onClick={() => onSelectRoom('facade')}
            className={`map-room ${activeRoom === 'facade' ? 'active' : ''}`}
          />
          <text x="25" y="76" fill="#fde68a" fontSize="6.4" fontWeight="bold" textAnchor="middle" pointerEvents="none">
            FOYER / PINTU
          </text>

          {/* Ruang Tamu (NO TV): X -4..-0.2 (2..76), Z -3.8..+0.2 (84..164) */}
          <rect
            x="2"
            y="84"
            width="74"
            height="80"
            rx="3"
            fill="#3b4d63"
            stroke="#94a3b8"
            strokeWidth="1"
            onClick={() => onSelectRoom('living_room')}
            className={`map-room ${activeRoom === 'living_room' ? 'active' : ''}`}
          />
          <text x="39" y="120" fill="#f1f5f9" fontSize="7.6" fontWeight="bold" textAnchor="middle" pointerEvents="none">
            RUANG TAMU
          </text>
          <text x="39" y="131" fill="#cbd5e1" fontSize="6.2" textAnchor="middle" pointerEvents="none">
            (TANPA TV)
          </text>

          {/* SWAPPED -> Kamar Utama at Front Right: X -0.2..+3.9 (76..158), Z -3.9..+0.2 (82..164) */}
          <rect
            x="76"
            y="82"
            width="82"
            height="82"
            rx="3"
            fill="#92400e"
            stroke="#fbbf24"
            strokeWidth="1.4"
            onClick={() => onSelectRoom('master_bedroom')}
            className={`map-room ${activeRoom === 'master_bedroom' ? 'active' : ''}`}
          />
          <text x="117" y="119" fill="#fef3c7" fontSize="7.8" fontWeight="bold" textAnchor="middle" pointerEvents="none">
            KAMAR UTAMA
          </text>
          <text x="117" y="131" fill="#fde68a" fontSize="6.8" textAnchor="middle" pointerEvents="none">
            16.8 m²
          </text>

          {/* Staircase Transition: Z +0.2..+0.75 (164..175) */}
          <rect x="2" y="164" width="25" height="11" fill="#1e293b" pointerEvents="none" />

          {/* Staircase & Full-Length Built-In Under-Stair Storage (flush to KM Lt. 1 wall Z = 5.75 / Y = 275!) */}
          <rect
            x="2"
            y="175"
            width="25"
            height="100"
            rx="2"
            fill="#475569"
            stroke="#cbd5e1"
            strokeWidth="1"
            onClick={() => onSelectRoom('overview')}
            className="map-room"
          />
          <text x="14" y="227" fill="#f1f5f9" fontSize="5.4" textAnchor="middle" pointerEvents="none" transform="rotate(-90 14 227)">
            TANGGA &amp; LEMARI
          </text>

          {/* External Handwashing Wastafel flush on Bathroom L1 front wall (X: -1.53..-0.67, Z: 5.45) */}
          <rect
            x="48"
            y="263"
            width="20"
            height="12"
            rx="1.5"
            fill="#0369a1"
            stroke="#38bdf8"
            strokeWidth="1.1"
            onClick={() => onSelectRoom('bathroom_l1')}
            className={`map-room ${activeRoom === 'bathroom_l1' ? 'active' : ''}`}
          />
          <text x="58" y="271" fill="#e0f2fe" fontSize="4.6" fontWeight="bold" textAnchor="middle" pointerEvents="none">
            WSTF
          </text>

          {/* Hallway beside Courtyard */}
          <rect
            x="27"
            y="164"
            width="57"
            height="64"
            rx="2"
            fill="#334155"
            stroke="#64748b"
            strokeWidth="1"
            onClick={() => onSelectRoom('overview')}
            className="map-room"
          />
          <text x="55" y="198" fill="#cbd5e1" fontSize="7.2" textAnchor="middle" pointerEvents="none">
            KORIDOR
          </text>

          {/* Hall in front of Bathroom L1 */}
          <rect
            x="27"
            y="228"
            width="41"
            height="35"
            rx="2"
            fill="#334155"
            stroke="#64748b"
            strokeWidth="1"
            onClick={() => onSelectRoom('bathroom_l1')}
            className="map-room"
          />
          <text x="47" y="248" fill="#cbd5e1" fontSize="6.4" textAnchor="middle" pointerEvents="none">
            HALL
          </text>

          {/* Courtyard Void: X +0.2..+3.9 (84..158), Z +0.2..+3.4 (164..228) */}
          <rect
            x="84"
            y="164"
            width="74"
            height="64"
            rx="3"
            fill="#166534"
            stroke="#4ade80"
            strokeWidth="1.4"
            onClick={() => onSelectRoom('courtyard')}
            className={`map-room ${activeRoom === 'courtyard' ? 'active' : ''}`}
          />
          <text x="121" y="194" fill="#dcfce7" fontSize="8.5" fontWeight="bold" textAnchor="middle" pointerEvents="none">
            TAMAN
          </text>
          <text x="121" y="206" fill="#bbf7d0" fontSize="7" textAnchor="middle" pointerEvents="none">
            (KACA/VOID)
          </text>

          {/* SWAPPED -> Dapur Letter-L & Makan at Back Right: X -0.6..+3.9 (68..158), Z +3.4..+7.9 (228..318) */}
          <rect
            x="68"
            y="228"
            width="90"
            height="90"
            rx="3"
            fill="#475569"
            stroke="#cbd5e1"
            strokeWidth="1.3"
            onClick={() => onSelectRoom('kitchen_dining')}
            className={`map-room ${activeRoom === 'kitchen_dining' ? 'active' : ''}`}
          />
          <text x="113" y="269" fill="#f8fafc" fontSize="8.2" fontWeight="bold" textAnchor="middle" pointerEvents="none">
            DAPUR &amp; MAKAN
          </text>
          <text x="113" y="281" fill="#e2e8f0" fontSize="7.2" textAnchor="middle" pointerEvents="none">
            20.25 m²
          </text>

          {/* Bathroom L1: X -3.9..-0.6 (2..68), Z +5.75..+7.9 (275..318) */}
          <rect
            x="2"
            y="275"
            width="66"
            height="43"
            rx="3"
            fill="#1e3a5f"
            stroke="#60a5fa"
            strokeWidth="1"
            onClick={() => onSelectRoom('bathroom_l1')}
            className={`map-room ${activeRoom === 'bathroom_l1' ? 'active' : ''}`}
          />
          <text x="35" y="296" fill="#dbeafe" fontSize="8" textAnchor="middle" pointerEvents="none">
            KM LT. 1
          </text>
          <text x="35" y="307" fill="#93c5fd" fontSize="6.6" textAnchor="middle" pointerEvents="none">
            7.1 m²
          </text>
        </svg>
      ) : (
        <svg viewBox="0 0 160 320" className="w-full h-56 rounded-xl bg-slate-900/80 border border-white/10">
          {/* Ruang TV & Keluarga Lt. 2 (NO Balcony!): X -4..+0.2 (2..84), Z -3.8..+0.55 (84..171) */}
          <rect
            x="2"
            y="84"
            width="82"
            height="87"
            rx="3"
            fill="#78350f"
            stroke="#fbbf24"
            strokeWidth="1.2"
            onClick={() => onSelectRoom('corridor_l2')}
            className={`map-room ${activeRoom === 'corridor_l2' ? 'active' : ''}`}
          />
          <text x="43" y="122" fill="#fef3c7" fontSize="7.8" fontWeight="bold" textAnchor="middle" pointerEvents="none">
            RUANG TV
          </text>
          <text x="43" y="133" fill="#fde68a" fontSize="6.8" textAnchor="middle" pointerEvents="none">
            &amp; KELUARGA
          </text>
          <text x="43" y="144" fill="#fde68a" fontSize="6.4" textAnchor="middle" pointerEvents="none">
            17.2 m²
          </text>

          {/* Stairwell Void */}
          <rect
            x="2"
            y="171"
            width="25"
            height="80"
            rx="2"
            fill="#0f172a"
            stroke="#475569"
            strokeWidth="1"
            strokeDasharray="3 2"
            pointerEvents="none"
          />
          <text x="14" y="213" fill="#64748b" fontSize="6" textAnchor="middle" pointerEvents="none" transform="rotate(-90 14 213)">
            VOID TANGGA
          </text>

          {/* Reading Corridor beside Void */}
          <rect
            x="27"
            y="171"
            width="57"
            height="80"
            rx="2"
            fill="#334155"
            stroke="#94a3b8"
            strokeWidth="1"
            onClick={() => onSelectRoom('corridor_l2')}
            className={`map-room ${activeRoom === 'corridor_l2' ? 'active' : ''}`}
          />
          <text x="55" y="210" fill="#cbd5e1" fontSize="7" textAnchor="middle" pointerEvents="none">
            READING
          </text>

          {/* Top Landing */}
          <rect
            x="2"
            y="251"
            width="82"
            height="24"
            rx="2"
            fill="#334155"
            stroke="#64748b"
            strokeWidth="1"
            onClick={() => onSelectRoom('corridor_l2')}
            className="map-room"
          />
          <text x="43" y="266" fill="#94a3b8" fontSize="6.4" textAnchor="middle" pointerEvents="none">
            BORDES ATAS
          </text>

          {/* Ruang Office (2 Orang / 2 Meja) */}
          <rect
            x="84"
            y="82"
            width="74"
            height="82"
            rx="3"
            fill="#0c4a6e"
            stroke="#38bdf8"
            strokeWidth="1.3"
            onClick={() => onSelectRoom('office_l2')}
            className={`map-room ${activeRoom === 'office_l2' ? 'active' : ''}`}
          />
          <text x="121" y="116" fill="#e0f2fe" fontSize="7.6" fontWeight="bold" textAnchor="middle" pointerEvents="none">
            RUANG OFFICE
          </text>
          <text x="121" y="128" fill="#bae6fd" fontSize="6.6" textAnchor="middle" pointerEvents="none">
            (2 MEJA)
          </text>
          <text x="121" y="139" fill="#7dd3fc" fontSize="6.4" textAnchor="middle" pointerEvents="none">
            14.4 m²
          </text>

          {/* Courtyard Void */}
          <rect
            x="84"
            y="164"
            width="74"
            height="64"
            rx="3"
            fill="#064e3b"
            stroke="#4ade80"
            strokeWidth="1.3"
            strokeDasharray="4 2"
            onClick={() => onSelectRoom('courtyard')}
            className={`map-room ${activeRoom === 'courtyard' ? 'active' : ''}`}
          />
          <text x="121" y="198" fill="#6ee7b7" fontSize="8" textAnchor="middle" pointerEvents="none">
            VOID TAMAN
          </text>

          {/* Kamar Tidur 2 (Sedang) */}
          <rect
            x="84"
            y="228"
            width="74"
            height="72"
            rx="3"
            fill="#78350f"
            stroke="#f59e0b"
            strokeWidth="1.2"
            onClick={() => onSelectRoom('bedroom3')}
            className={`map-room ${activeRoom === 'bedroom3' ? 'active' : ''}`}
          />
          <text x="121" y="262" fill="#fef3c7" fontSize="8" fontWeight="bold" textAnchor="middle" pointerEvents="none">
            KAMAR 2
          </text>
          <text x="121" y="274" fill="#fde68a" fontSize="7" textAnchor="middle" pointerEvents="none">
            13.3 m²
          </text>

          {/* Bathroom L2 */}
          <rect
            x="2"
            y="275"
            width="46"
            height="43"
            rx="3"
            fill="#1e3a5f"
            stroke="#60a5fa"
            strokeWidth="1"
            onClick={() => onSelectRoom('bathroom_l2')}
            className={`map-room ${activeRoom === 'bathroom_l2' ? 'active' : ''}`}
          />
          <text x="25" y="296" fill="#dbeafe" fontSize="7.4" textAnchor="middle" pointerEvents="none">
            KM LT. 2
          </text>
          <text x="25" y="307" fill="#93c5fd" fontSize="6.4" textAnchor="middle" pointerEvents="none">
            4.9 m²
          </text>

          {/* Laundry & Rear Service Terrace */}
          <rect
            x="48"
            y="275"
            width="36"
            height="43"
            rx="3"
            fill="#0369a1"
            stroke="#38bdf8"
            strokeWidth="1.3"
            onClick={() => onSelectRoom('laundry')}
            className={`map-room ${activeRoom === 'laundry' ? 'active' : ''}`}
          />
          <rect
            x="84"
            y="300"
            width="74"
            height="18"
            rx="2"
            fill="#0369a1"
            stroke="#38bdf8"
            strokeWidth="1.1"
            onClick={() => onSelectRoom('laundry')}
            className={`map-room ${activeRoom === 'laundry' ? 'active' : ''}`}
          />
          <text x="66" y="299" fill="#e0f2fe" fontSize="6.6" fontWeight="bold" textAnchor="middle" pointerEvents="none">
            CUCI
          </text>
          <text x="121" y="312" fill="#e0f2fe" fontSize="6.5" textAnchor="middle" pointerEvents="none">
            AREA JEMUR
          </text>
        </svg>
      )}
    </div>
  );
};
