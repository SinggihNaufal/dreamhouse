import * as THREE from 'three';
import type { DoorStates, TourChapter, ViewMode } from '../types/house';

export const TOUR_DURATION = 90;

export const CLOSED_DOORS: DoorStates = {
  main: 0,
  master: 0,
  courtyard: 0,
  km1: 0,
  office: 0,
  kt2: 0,
  km2: 0,
  laundry: 0,
};

export const TOUR_CHAPTERS: TourChapter[] = [
  {
    id: 'blueprint_intro',
    title: 'Kerangka Arsitektur CAD 8×16m',
    subtitle: 'Struktur kolom, pelat lantai, tangga 17 trap & skylight dalam garis blueprint presisi.',
    badge: 'Blueprint CAD',
    area: '±165 m²',
    start: 0.0,
    end: 5.0,
    viewMode: 'exterior',
  },
  {
    id: 'blueprint_reveal',
    title: 'Transformasi Blueprint → Rumah Solid',
    subtitle: 'Sapuan vertikal halus menampilkan material, pencahayaan, dan lingkungan sekitar rumah.',
    badge: 'Reveal 3D',
    start: 5.0,
    end: 10.0,
    viewMode: 'exterior',
  },
  {
    id: 'perimeter_360',
    title: 'Keliling Rumah, Jalan & Persawahan',
    subtitle: 'Mengelilingi seluruh sisi bangunan, tetangga, jalan lingkungan, parit & sawah hijau.',
    badge: 'Eksterior 360°',
    area: '8×16m Lot',
    start: 10.0,
    end: 20.0,
    viewMode: 'exterior',
  },
  {
    id: 'entry_foyer',
    title: 'Masuk Pintu Utama & Foyer',
    subtitle: 'Berjalan dari carport, pintu utama conwood membuka perlahan ke dalam foyer & cermin bulat.',
    badge: 'Lantai 1 • Masuk',
    area: '2.4 m²',
    start: 20.0,
    end: 25.5,
    viewMode: 'exterior',
  },
  {
    id: 'living_room',
    title: 'Ruang Tamu Formal',
    subtitle: 'Menjelajahi tiap sudut: sofa 3 dudukan, galeri dinding, meja kopi, armchair & tangga terbuka.',
    badge: 'Lantai 1 • Depan Kiri',
    area: '16.8 m²',
    start: 25.5,
    end: 32.5,
    viewMode: 'exterior',
  },
  {
    id: 'master_bedroom',
    title: 'Kamar Utama (Master Bedroom)',
    subtitle: 'Pintu kamar membuka ke dalam — lemari beralur, ranjang King LED, kisi depan & meja rias.',
    badge: 'Lantai 1 • Depan Kanan',
    area: '16.8 m²',
    start: 32.5,
    end: 40.5,
    viewMode: 'exterior',
  },
  {
    id: 'courtyard',
    title: 'Taman Tengah & Void Cahaya',
    subtitle: 'Pintu kaca geser terbuka penuh menuju taman tropis tengah, pohon peneduh & skylight.',
    badge: 'Void 2 Lantai',
    area: '11.8 m²',
    start: 40.5,
    end: 47.0,
    viewMode: 'exterior',
  },
  {
    id: 'kitchen_dining',
    title: 'Dapur Letter-L & Ruang Makan',
    subtitle: 'Masuk dari taman: meja makan lampu gantung, chimney hood chrome, wastafel & kulkas besar.',
    badge: 'Lantai 1 • Belakang Kanan',
    area: '20.25 m²',
    start: 47.0,
    end: 54.5,
    viewMode: 'exterior',
  },
  {
    id: 'wastafel_km1_storage',
    title: 'Wastafel Luar, KM Lt. 1 & Lemari Bawah Tangga',
    subtitle: 'Wastafel cermin perak LED, pintu KM Lt. 1 membuka ke shower walk-in & 6 modul lemari tangga.',
    badge: 'Lantai 1 • Belakang Kiri',
    area: '7.1 m²',
    start: 54.5,
    end: 61.5,
    viewMode: 'exterior',
  },
  {
    id: 'stairs_tv_l2',
    title: 'Naik Tangga → Ruang TV & Keluarga',
    subtitle: 'Menapaki 17 trap kayu ke Lt. 2, reading nook, jendela panorama, L-sofa & Smart TV 65".',
    badge: 'Lantai 2 • Depan Kiri',
    area: '17.2 m²',
    start: 61.5,
    end: 69.5,
    viewMode: 'exterior',
  },
  {
    id: 'office_kt2',
    title: 'Ruang Office (2 Meja) & Kamar Tidur 2',
    subtitle: 'Pintu Office membuka ke 2 workstation, keluar koridor lalu masuk pintu Kamar Tidur 2.',
    badge: 'Lantai 2 • Kanan',
    area: '14.4 + 13.3 m²',
    start: 69.5,
    end: 76.5,
    viewMode: 'exterior',
  },
  {
    id: 'km2_laundry',
    title: 'KM Lt. 2 & Ruang Cuci Jemur',
    subtitle: 'Membuka pintu KM Lt. 2 lalu pintu kaca Laundry yang menghadap persawahan belakang.',
    badge: 'Lantai 2 • Servis Belakang',
    area: '4.6 + 6.2 m²',
    start: 76.5,
    end: 81.5,
    viewMode: 'exterior',
  },
  {
    id: 'night_finale',
    title: 'Siang → Senja → Malam Berbintang',
    subtitle: 'Panorama jalan depan, lampu PJU, rumah tetangga & pendaran hangat seluruh ruangan.',
    badge: 'Night Finale',
    start: 81.5,
    end: 90.0,
    viewMode: 'exterior',
  },
];

interface Keyframe {
  t: number;
  pos: [number, number, number];
  look: [number, number, number];
  hour?: number;
}

// Dense collinear-safe vlog keyframes: every room entry/exit passes dead-center through its doorway!
const KEYFRAMES: Keyframe[] = [
  // === 0. Blueprint CAD Orbit (0.0 - 5.0s) ===
  { t: 0.0, pos: [-16.0, 9.8, -15.0], look: [0.0, 3.0, 0.2], hour: 9.8 },
  { t: 2.5, pos: [-13.5, 8.2, -16.8], look: [0.0, 3.0, 0.2], hour: 9.9 },
  { t: 5.0, pos: [-9.8, 6.8, -17.4], look: [0.0, 2.8, 0.2], hour: 10.0 },

  // === 1. Smooth Blueprint -> Solid Vertical Reveal (5.0 - 10.0s) ===
  { t: 7.5, pos: [6.8, 6.2, -17.2], look: [0.0, 2.9, 0.2], hour: 10.1 },
  { t: 10.0, pos: [14.8, 7.6, -11.5], look: [0.4, 2.9, 0.8], hour: 10.2 },

  // === 2. Full 360 Exterior Perimeter & Rice Field Showcase (10.0 - 20.0s) ===
  { t: 12.6, pos: [16.8, 8.4, 6.8], look: [0.5, 2.5, 3.2], hour: 10.3 },
  { t: 15.2, pos: [0.5, 9.2, 26.2], look: [0.0, 2.4, 5.2], hour: 10.4 }, // Clear rear facade + canal + bridge + paddies + saung
  { t: 17.6, pos: [-15.8, 7.4, 8.2], look: [0.0, 2.8, 1.0], hour: 10.5 }, // West side & road view
  { t: 19.2, pos: [-13.2, 5.2, -13.5], look: [-0.8, 2.4, -3.2], hour: 10.6 },
  { t: 20.0, pos: [-3.2, 2.1, -10.8], look: [-2.68, 1.65, -4.9], hour: 10.6 },

  // === 3. Approach Closed Main Door -> Open -> Enter Foyer (20.0 - 25.5s) ===
  { t: 21.3, pos: [-2.68, 1.78, -6.7], look: [-2.68, 1.62, -4.9], hour: 10.7 },
  { t: 22.8, pos: [-2.68, 1.78, -5.85], look: [-2.68, 1.62, -4.5], hour: 10.7 }, // Door swings wide open!
  { t: 24.0, pos: [-2.68, 1.76, -4.9], look: [-2.58, 1.56, -3.8], hour: 10.8 }, // Through threshold
  { t: 25.0, pos: [-2.68, 1.75, -4.35], look: [-1.72, 1.48, -4.35], hour: 10.8 }, // Pan to foyer mirror & credenza
  { t: 25.5, pos: [-2.78, 1.75, -4.15], look: [-2.0, 1.46, -2.5], hour: 10.8 },

  // === 4. Ruang Tamu Formal (slow corner-to-corner pan, 25.5 - 32.5s) ===
  { t: 27.2, pos: [-3.12, 1.74, -3.3], look: [-0.65, 1.42, -2.95], hour: 10.9 }, // Floor lamp, plant & front armchair
  { t: 29.0, pos: [-3.22, 1.74, -2.15], look: [-0.6, 1.46, -2.25], hour: 11.0 }, // Sofa + 3-piece gallery art + table
  { t: 30.6, pos: [-2.95, 1.74, -0.7], look: [-2.95, 1.45, 2.2], hour: 11.0 }, // Look at open staircase & hallway
  { t: 31.4, pos: [-1.45, 1.72, -0.35], look: [-0.2, 1.5, -0.35], hour: 11.1 }, // Stop in front of closed Kamar Utama door
  { t: 32.5, pos: [-0.95, 1.72, -0.35], look: [-0.2, 1.48, -0.35], hour: 11.1 }, // Door opens wide right in front!

  // === 5. Kamar Utama (enter threshold Z=-0.35, 220° corner pan, 32.5 - 40.5s) ===
  { t: 33.4, pos: [-0.2, 1.7, -0.35], look: [0.95, 1.42, -0.65], hour: 11.2 }, // Clean threshold pass
  { t: 34.4, pos: [0.85, 1.7, -0.38], look: [0.25, 1.48, -2.4], hour: 11.2 }, // Wardrobe + lit niche
  { t: 36.2, pos: [1.35, 1.68, -0.45], look: [2.2, 1.25, -2.55], hour: 11.3 }, // King bed + LED headboard + louvers
  { t: 38.0, pos: [1.35, 1.68, -0.45], look: [3.68, 1.38, -0.95], hour: 11.4 }, // Backlit vanity mirror + plant
  { t: 39.4, pos: [1.05, 1.68, -0.45], look: [1.15, 1.48, 1.2], hour: 11.5 }, // Turn to Courtyard sliding door opening!
  { t: 40.5, pos: [1.05, 1.68, 0.2], look: [1.65, 1.25, 1.85], hour: 11.6 }, // Pass through open glass track

  // === 6. Taman Tengah & Void Cahaya (40.5 - 47.0s) ===
  { t: 42.0, pos: [1.08, 1.66, 1.05], look: [2.45, 0.72, 2.05], hour: 11.7 }, // Down to grass, stones, gravel & teak bench
  { t: 44.0, pos: [1.12, 1.66, 1.78], look: [2.05, 4.9, 1.82], hour: 11.8 }, // Tilt up tree trunk to skylight!
  { t: 45.6, pos: [1.08, 1.66, 2.55], look: [1.65, 1.5, 4.65], hour: 11.9 }, // Level out toward south open glass
  { t: 47.0, pos: [1.05, 1.68, 3.45], look: [1.45, 1.35, 5.2], hour: 12.0 }, // Cross south glass threshold

  // === 7. Dapur Letter-L & Ruang Makan (47.0 - 54.5s) ===
  { t: 48.6, pos: [0.65, 1.7, 4.25], look: [1.55, 1.15, 4.95], hour: 12.1 }, // Dining table + pendant lamps
  { t: 50.6, pos: [0.45, 1.72, 4.85], look: [3.48, 1.55, 6.2], hour: 12.3 }, // Stove, chrome chimney hood & split cabinets
  { t: 52.4, pos: [0.55, 1.72, 5.15], look: [1.2, 1.25, 7.48], hour: 12.4 }, // Rear sink, coffee maker & fridge
  { t: 54.5, pos: [-0.35, 1.7, 4.65], look: [-1.1, 1.48, 5.66], hour: 12.6 }, // Glide west to external wastafel

  // === 8. Wastafel Luar, KM Lt. 1 & 6 Modul Lemari Bawah Tangga (54.5 - 61.5s) ===
  { t: 55.9, pos: [-1.1, 1.68, 4.25], look: [-1.1, 1.45, 5.68], hour: 12.7 }, // Bright silver LED mirror & sink
  { t: 57.0, pos: [-1.94, 1.68, 4.95], look: [-1.94, 1.42, 6.9], hour: 12.8 }, // KM Lt. 1 door opens!
  { t: 57.9, pos: [-1.94, 1.66, 6.08], look: [-3.35, 1.38, 7.35], hour: 12.9 }, // Walk-in rain shower
  { t: 58.7, pos: [-1.94, 1.66, 6.08], look: [-1.12, 1.38, 7.5], hour: 13.0 }, // Toilet & vanity mirror
  { t: 59.6, pos: [-1.94, 1.7, 4.75], look: [-3.05, 1.42, 4.6], hour: 13.1 }, // Exit KM door, pan along 6 under-stair closets
  { t: 60.8, pos: [-2.15, 1.72, 1.85], look: [-3.22, 1.42, 2.2], hour: 13.2 },
  { t: 61.5, pos: [-3.22, 1.78, 0.25], look: [-3.22, 2.05, 2.2], hour: 13.3 }, // Foot of staircase

  // === 9. Naik Tangga -> Ruang TV & Keluarga Lt. 2 (61.5 - 69.5s) ===
  { t: 63.3, pos: [-3.22, 3.25, 2.15], look: [-3.22, 3.7, 4.1], hour: 13.5 },
  { t: 64.9, pos: [-3.22, 5.28, 4.65], look: [-2.1, 5.05, 3.5], hour: 13.7 },
  { t: 65.8, pos: [-1.68, 5.36, 4.65], look: [-0.95, 5.1, 1.6], hour: 13.8 }, // Corridor past void & reading bench
  { t: 66.8, pos: [-1.68, 5.36, 0.65], look: [-1.55, 5.15, -2.5], hour: 14.0 }, // Entering Ruang TV
  { t: 67.8, pos: [-1.68, 5.36, -0.55], look: [-2.9, 4.95, -2.6], hour: 14.2 }, // L-sofa & panoramic front window
  { t: 68.7, pos: [-1.55, 5.36, -0.65], look: [0.04, 5.18, -2.25], hour: 14.3 }, // 65" landscape Smart TV & fluted slats
  { t: 69.5, pos: [-0.65, 5.36, -0.52], look: [0.2, 5.15, -0.52], hour: 14.4 }, // Stop at closed Ruang Office door

  // === 10. Ruang Office (2 Meja) & Kamar Tidur 2 (69.5 - 76.5s) ===
  { t: 70.3, pos: [0.2, 5.36, -0.52], look: [2.4, 4.95, -1.5], hour: 14.6 }, // Pass through open Office door
  { t: 71.2, pos: [1.35, 5.36, -0.65], look: [3.42, 4.88, -1.95], hour: 14.7 }, // Both ergonomic workstations + printer
  { t: 72.1, pos: [1.35, 5.36, -0.65], look: [0.55, 5.05, -2.65], hour: 14.8 }, // Whiteboard & bookshelf
  { t: 72.9, pos: [0.2, 5.36, -0.52], look: [-1.2, 5.1, 1.4], hour: 14.9 }, // Exit BACK OUT Office door!
  { t: 74.0, pos: [-0.75, 5.36, 4.82], look: [0.2, 5.15, 4.82], hour: 15.0 }, // Glide south to closed KT 2 door
  { t: 74.8, pos: [0.2, 5.36, 4.82], look: [2.25, 4.78, 5.65], hour: 15.1 }, // Pass through open KT 2 door
  { t: 75.6, pos: [1.35, 5.34, 4.82], look: [2.5, 4.72, 5.95], hour: 15.2 }, // Queen bed, headboard & study desk
  { t: 76.5, pos: [0.2, 5.36, 4.82], look: [-1.2, 5.1, 5.4], hour: 15.3 }, // Exit BACK OUT KT 2 door!

  // === 11. KM Lt. 2 & Ruang Cuci Jemur (76.5 - 81.5s) ===
  { t: 77.6, pos: [-2.02, 5.36, 4.95], look: [-2.02, 5.1, 7.0], hour: 15.4 }, // Stop at KM Lt. 2 door opening
  { t: 78.3, pos: [-2.02, 5.34, 5.82], look: [-2.6, 5.02, 7.35], hour: 15.5 }, // Peek inside KM Lt. 2
  { t: 79.1, pos: [-0.82, 5.36, 5.02], look: [-0.82, 5.12, 7.1], hour: 15.6 }, // Glass Laundry door opens!
  { t: 80.1, pos: [-0.82, 5.32, 6.28], look: [-0.65, 4.95, 7.65], hour: 15.7 }, // Washer, sink, shelf & skylight
  { t: 81.2, pos: [-0.82, 5.32, 6.38], look: [1.95, 5.12, 7.9], hour: 15.8 }, // Drying rack & roster view over rice fields

  // === 12. Dip-to-Black -> Street Exterior Day -> Golden Hour -> Starry Night (81.5 - 90.0s) ===
  { t: 81.9, pos: [-12.5, 6.0, -18.8], look: [0.2, 2.8, -1.6], hour: 16.0 },
  { t: 84.8, pos: [-7.2, 5.4, -20.6], look: [0.4, 2.8, -1.5], hour: 17.3 }, // Golden sunset across road
  { t: 87.6, pos: [2.8, 5.2, -20.8], look: [0.0, 2.8, -1.4], hour: 19.1 }, // Twilight + glowing PJU & windows
  { t: 90.0, pos: [-10.5, 5.6, -21.4], look: [0.2, 2.8, -1.4], hour: 20.8 }, // Starry night finale showing road & PJU lamps
];

// Door animation windows: each door starts closed (0), smoothly swings open before crossing, and closes gracefully after.
function doorPulse(
  time: number,
  openStart: number,
  openEnd: number,
  closeStart?: number,
  closeEnd?: number
): number {
  if (time <= openStart) return 0;
  let open = THREE.MathUtils.smoothstep(time, openStart, openEnd);
  if (closeStart !== undefined && closeEnd !== undefined && time > closeStart) {
    open *= 1 - THREE.MathUtils.smoothstep(time, closeStart, closeEnd);
  }
  return THREE.MathUtils.clamp(open, 0, 0.96);
}

function sampleDoors(time: number): DoorStates {
  return {
    main: doorPulse(time, 21.1, 22.8, 25.4, 27.6),
    master: doorPulse(time, 31.1, 32.5, 39.2, 41.0),
    courtyard: doorPulse(time, 38.6, 40.4, 47.6, 49.4),
    km1: doorPulse(time, 55.8, 57.1, 59.5, 61.0),
    office: doorPulse(time, 68.3, 69.6, 73.1, 74.3),
    kt2: doorPulse(time, 73.0, 74.2, 76.6, 77.8),
    km2: doorPulse(time, 76.6, 77.7, 78.7, 79.8),
    laundry: doorPulse(time, 78.3, 79.5, 81.4, 82.0),
  };
}

function easeInOutQuad(u: number): number {
  return u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
}

// Interpolate keyframe positions & targets smoothly without corner overshoot through doorways
function sampleTrack(time: number) {
  let idx = 0;
  for (let i = 0; i < KEYFRAMES.length - 1; i++) {
    if (time >= KEYFRAMES[i].t && time <= KEYFRAMES[i + 1].t) {
      idx = i;
      break;
    }
    if (time > KEYFRAMES[i + 1].t) idx = i + 1;
  }

  const a = KEYFRAMES[Math.min(idx, KEYFRAMES.length - 1)];
  const b = KEYFRAMES[Math.min(idx + 1, KEYFRAMES.length - 1)];
  const span = Math.max(0.0001, b.t - a.t);
  const rawU = THREE.MathUtils.clamp((time - a.t) / span, 0, 1);

  // Use smooth blend at indoor-outdoor cut (81.2 -> 81.9s) so dip-to-black jumps cleanly
  const isCut = a.t >= 81.1 && b.t <= 82.0;
  const u = isCut ? (rawU < 0.5 ? 0 : 1) : easeInOutQuad(rawU);

  const pos = new THREE.Vector3(
    THREE.MathUtils.lerp(a.pos[0], b.pos[0], u),
    THREE.MathUtils.lerp(a.pos[1], b.pos[1], u),
    THREE.MathUtils.lerp(a.pos[2], b.pos[2], u)
  );
  const lookAt = new THREE.Vector3(
    THREE.MathUtils.lerp(a.look[0], b.look[0], u),
    THREE.MathUtils.lerp(a.look[1], b.look[1], u),
    THREE.MathUtils.lerp(a.look[2], b.look[2], u)
  );
  const hour = THREE.MathUtils.lerp(a.hour ?? 10.5, b.hour ?? 10.5, rawU);

  return { pos, lookAt, hour };
}

export interface SampledTourFrame {
  time: number;
  chapter: TourChapter;
  chapterIndex: number;
  chapterProgress: number;
  viewMode: ViewMode;
  blueprintOpacity: number;
  solidReveal: number;
  fadeBlack: number;
  hour: number;
  doors: DoorStates;
  position: THREE.Vector3;
  lookAt: THREE.Vector3;
}

export function sampleTourFrame(rawTime: number): SampledTourFrame {
  const time = THREE.MathUtils.clamp(rawTime, 0, TOUR_DURATION);

  let chapterIndex = TOUR_CHAPTERS.findIndex((c) => time >= c.start && time < c.end);
  if (chapterIndex === -1) chapterIndex = TOUR_CHAPTERS.length - 1;

  const chapter = TOUR_CHAPTERS[chapterIndex];
  const span = Math.max(0.001, chapter.end - chapter.start);
  const chapterProgress = THREE.MathUtils.clamp((time - chapter.start) / span, 0, 1);

  const { pos, lookAt, hour } = sampleTrack(time);

  // Silky-smooth Blueprint -> Solid vertical sweep across 5.0s -> 10.0s (ZERO pop!)
  let solidReveal = 1;
  let blueprintOpacity = 0;
  if (time < 5.0) {
    solidReveal = 0;
    blueprintOpacity = 1;
  } else if (time < 10.0) {
    const revU = (time - 5.0) / 5.0;
    solidReveal = easeInOutQuad(revU);
    blueprintOpacity = 1 - THREE.MathUtils.smoothstep(revU, 0.12, 0.96);
  }

  // Single crisp dip-to-black transitioning from Laundry back out to the front road (81.15 - 82.05s)
  let fadeBlack = 0;
  if (time >= 81.15 && time <= 81.55) {
    fadeBlack = THREE.MathUtils.smoothstep(time, 81.15, 81.55);
  } else if (time > 81.55 && time <= 81.65) {
    fadeBlack = 1;
  } else if (time > 81.65 && time <= 82.05) {
    fadeBlack = 1 - THREE.MathUtils.smoothstep(time, 81.65, 82.05);
  }

  return {
    time,
    chapter,
    chapterIndex,
    chapterProgress,
    viewMode: chapter.viewMode,
    blueprintOpacity,
    solidReveal,
    fadeBlack,
    hour,
    doors: sampleDoors(time),
    position: pos,
    lookAt,
  };
}
