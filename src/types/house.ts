export type ViewMode = 'cutaway' | 'exterior' | 'floor1' | 'floor2';

export type CameraMode = 'orbit' | 'game' | 'tour';

export type RoomId =
  | 'overview'
  | 'facade'
  | 'living_room'
  | 'master_bedroom'
  | 'courtyard'
  | 'kitchen_dining'
  | 'bathroom_l1'
  | 'corridor_l2'
  | 'office_l2'
  | 'bedroom3'
  | 'bathroom_l2'
  | 'laundry';

export type CourtyardStyle = 'tropical' | 'pond' | 'zen';

export type SkylightMode = 'glass_louver' | 'open';

export interface DoorStates {
  main: number;
  master: number;
  courtyard: number;
  km1: number;
  office: number;
  kt2: number;
  km2: number;
  laundry: number;
}

export interface HouseState {
  viewMode: ViewMode;
  cameraMode: CameraMode;
  blueprintOpacity: number;
  solidReveal: number;
  activeRoom: RoomId | null;
  courtyardStyle: CourtyardStyle;
  skylightMode: SkylightMode;
  doorOpenRatio: number;
  doors: DoorStates;
  wallColor: string;
  woodColor: string;
  hour: number;
  isTimelapse: boolean;
  showLabels: boolean;
}

export interface RoomPreset {
  id: RoomId;
  title: string;
  shortLabel: string;
  badge: string;
  area: string;
  desc: string;
  pos: [number, number, number];
  target: [number, number, number];
  view: ViewMode;
  floor: 1 | 2 | 'all';
  labelPos?: [number, number, number];
  accent?: 'emerald' | 'sky' | 'amber' | 'default';
}

export interface GameSpawnPoint {
  id: string;
  label: string;
  floor: 1 | 2;
  pos: [number, number, number];
  yaw: number;
  pitch?: number;
}

export interface TourChapter {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  area?: string;
  start: number;
  end: number;
  viewMode: ViewMode;
}
