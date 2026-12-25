import { useCallback, useEffect, useRef, useState } from 'react';
import { GAME_SPAWN_POINTS, ROOM_PRESETS } from './data/rooms';
import { sampleTourFrame, TOUR_CHAPTERS, type SampledTourFrame } from './data/tourScript';
import type { DoorStates, GameSpawnPoint, HouseState, RoomId, ViewMode } from './types/house';
import { exportTourToMp4 } from './utils/mp4Exporter';
import { HouseScene, type CameraGoal } from './components/scene/HouseScene';
import type { GameSpawnGoal, VirtualMoveInput } from './components/scene/GameCameraController';
import { TopBar } from './components/ui/TopBar';
import { Sidebar } from './components/ui/Sidebar';
import { FloorplanMinimap } from './components/ui/FloorplanMinimap';
import { RoomInfoToast } from './components/ui/RoomInfoToast';
import { GameModeHud } from './components/ui/GameModeHud';
import { TourPlayerHud, type ExportStatus } from './components/ui/TourPlayerHud';

const DEFAULT_ORBIT_DOORS: DoorStates = {
  main: 0,
  master: 0.45,
  courtyard: 0.25,
  km1: 0.5,
  office: 0.45,
  kt2: 0.45,
  km2: 0.45,
  laundry: 0.35,
};

const GAME_OPEN_DOORS: DoorStates = {
  main: 0.9,
  master: 0.9,
  courtyard: 0.9,
  km1: 0.9,
  office: 0.9,
  kt2: 0.9,
  km2: 0.9,
  laundry: 0.9,
};

const INITIAL_STATE: HouseState = {
  viewMode: 'cutaway',
  cameraMode: 'orbit',
  blueprintOpacity: 0,
  solidReveal: 1,
  activeRoom: 'overview',
  courtyardStyle: 'tropical',
  skylightMode: 'glass_louver',
  doorOpenRatio: 0.25,
  doors: DEFAULT_ORBIT_DOORS,
  wallColor: '#d8dade',
  woodColor: '#a97042',
  hour: 10.5,
  isTimelapse: false,
  showLabels: false,
};

const DEFAULT_SPAWN = GAME_SPAWN_POINTS[1]; // Ruang Tamu

const INITIAL_EXPORT_STATUS: ExportStatus = {
  active: false,
  progress: 0,
  label: '',
  doneMessage: null,
  errorMessage: null,
};

export function App() {
  const [state, setState] = useState<HouseState>(INITIAL_STATE);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 640 : true
  );
  const [minimapOpen, setMinimapOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 640 : true
  );
  const [toastOpen, setToastOpen] = useState<boolean>(false);
  const [cameraGoal, setCameraGoal] = useState<CameraGoal>({
    pos: ROOM_PRESETS.overview.pos,
    target: ROOM_PRESETS.overview.target,
    nonce: 0,
  });
  const [spawnGoal, setSpawnGoal] = useState<GameSpawnGoal>({
    pos: DEFAULT_SPAWN.pos,
    yaw: DEFAULT_SPAWN.yaw,
    pitch: DEFAULT_SPAWN.pitch,
    nonce: 0,
  });
  const [activeSpawnId, setActiveSpawnId] = useState<string>(DEFAULT_SPAWN.id);
  const [gameFloor, setGameFloor] = useState<1 | 2>(1);

  // Video Tour state
  const [tourTime, setTourTime] = useState<number>(0);
  const [tourChapterIndex, setTourChapterIndex] = useState<number>(0);
  const [tourPlaying, setTourPlaying] = useState<boolean>(false);
  const [tourSpeed, setTourSpeed] = useState<number>(1);
  const [tourFadeBlack, setTourFadeBlack] = useState<number>(0);
  const [exportStatus, setExportStatus] = useState<ExportStatus>(INITIAL_EXPORT_STATUS);

  const tourTimeRef = useRef<number>(0);
  const solidRevealRef = useRef<number>(1);
  const webglCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const exportAbortRef = useRef<AbortController | null>(null);
  const prevStateRef = useRef<{
    viewMode: ViewMode;
    hour: number;
    doorOpenRatio: number;
    doors: DoorStates;
  }>({
    viewMode: 'cutaway',
    hour: 10.5,
    doorOpenRatio: 0.25,
    doors: DEFAULT_ORBIT_DOORS,
  });
  const virtualMoveRef = useRef<VirtualMoveInput>({ forward: 0, right: 0, turn: 0 });

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth < 640) {
        setSidebarOpen(false);
        setMinimapOpen(false);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const applyTourFrameToState = useCallback((frame: SampledTourFrame) => {
    solidRevealRef.current = frame.solidReveal;
    setTourTime(frame.time);
    setTourChapterIndex(frame.chapterIndex);
    setTourFadeBlack(frame.fadeBlack);
    setState((prev) => ({
      ...prev,
      viewMode: frame.viewMode,
      blueprintOpacity: frame.blueprintOpacity,
      solidReveal: frame.solidReveal,
      hour: frame.hour,
      doorOpenRatio: frame.doors.courtyard,
      doors: frame.doors,
    }));
  }, []);

  const handleTourTimeSync = useCallback(
    (frame: SampledTourFrame) => {
      applyTourFrameToState(frame);
    },
    [applyTourFrameToState]
  );

  const handleTourEnded = useCallback(() => {
    setTourPlaying(false);
  }, []);

  const enterGameMode = useCallback(() => {
    solidRevealRef.current = 1;
    setState((prev) => {
      if (prev.cameraMode === 'game') return prev;
      prevStateRef.current = {
        viewMode: prev.viewMode,
        hour: prev.hour,
        doorOpenRatio: prev.doorOpenRatio,
        doors: prev.doors,
      };
      return {
        ...prev,
        cameraMode: 'game',
        blueprintOpacity: 0,
        solidReveal: 1,
        doors: GAME_OPEN_DOORS,
        viewMode: 'exterior',
      };
    });
    setTourPlaying(false);
    setSidebarOpen(false);
    setToastOpen(false);
    virtualMoveRef.current = { forward: 0, right: 0, turn: 0 };
    setActiveSpawnId(DEFAULT_SPAWN.id);
    setGameFloor(DEFAULT_SPAWN.floor);
    setSpawnGoal((prev) => ({
      pos: DEFAULT_SPAWN.pos,
      yaw: DEFAULT_SPAWN.yaw,
      pitch: DEFAULT_SPAWN.pitch,
      nonce: prev.nonce + 1,
    }));
  }, []);

  const exitGameMode = useCallback(() => {
    virtualMoveRef.current = { forward: 0, right: 0, turn: 0 };
    solidRevealRef.current = 1;
    setState((prev) => {
      if (prev.cameraMode !== 'game') return prev;
      return {
        ...prev,
        cameraMode: 'orbit',
        blueprintOpacity: 0,
        solidReveal: 1,
        doors: prevStateRef.current.doors,
        viewMode: prevStateRef.current.viewMode,
      };
    });
    setCameraGoal((prev) => ({ ...prev, nonce: prev.nonce + 1 }));
    if (window.innerWidth >= 640) {
      setSidebarOpen(true);
    }
  }, []);

  const enterTourMode = useCallback(() => {
    const startFrame = sampleTourFrame(0);
    solidRevealRef.current = startFrame.solidReveal;
    setState((prev) => {
      prevStateRef.current = {
        viewMode: prev.viewMode,
        hour: prev.hour,
        doorOpenRatio: prev.doorOpenRatio,
        doors: prev.doors,
      };
      return {
        ...prev,
        cameraMode: 'tour',
        isTimelapse: false,
        viewMode: startFrame.viewMode,
        blueprintOpacity: startFrame.blueprintOpacity,
        solidReveal: startFrame.solidReveal,
        hour: startFrame.hour,
        doorOpenRatio: startFrame.doors.courtyard,
        doors: startFrame.doors,
      };
    });
    tourTimeRef.current = 0;
    setTourTime(0);
    setTourChapterIndex(0);
    setTourFadeBlack(0);
    setTourPlaying(true);
    setExportStatus(INITIAL_EXPORT_STATUS);
    setSidebarOpen(false);
    setMinimapOpen(false);
    setToastOpen(false);
  }, []);

  const exitTourMode = useCallback(() => {
    if (exportAbortRef.current) {
      exportAbortRef.current.abort();
      exportAbortRef.current = null;
    }
    solidRevealRef.current = 1;
    setTourPlaying(false);
    setTourFadeBlack(0);
    setExportStatus(INITIAL_EXPORT_STATUS);
    setState((prev) => {
      if (prev.cameraMode !== 'tour') return prev;
      return {
        ...prev,
        cameraMode: 'orbit',
        blueprintOpacity: 0,
        solidReveal: 1,
        viewMode: prevStateRef.current.viewMode,
        hour: prevStateRef.current.hour,
        doorOpenRatio: prevStateRef.current.doorOpenRatio,
        doors: prevStateRef.current.doors,
      };
    });
    setCameraGoal({
      pos: ROOM_PRESETS.overview.pos,
      target: ROOM_PRESETS.overview.target,
      nonce: Date.now(),
    });
    if (window.innerWidth >= 640) {
      setSidebarOpen(true);
      setMinimapOpen(true);
    }
  }, []);

  const handleToggleCameraMode = useCallback(() => {
    if (state.cameraMode === 'game') exitGameMode();
    else enterGameMode();
  }, [state.cameraMode, enterGameMode, exitGameMode]);

  const handleToggleTourMode = useCallback(() => {
    if (state.cameraMode === 'tour') exitTourMode();
    else enterTourMode();
  }, [state.cameraMode, enterTourMode, exitTourMode]);

  const handleSeekTour = useCallback(
    (timeSec: number) => {
      tourTimeRef.current = timeSec;
      const frame = sampleTourFrame(timeSec);
      applyTourFrameToState(frame);
    },
    [applyTourFrameToState]
  );

  const handleRestartTour = useCallback(() => {
    handleSeekTour(0);
    setTourPlaying(true);
  }, [handleSeekTour]);

  const handleExportMp4 = useCallback(async () => {
    const canvas = webglCanvasRef.current;
    if (!canvas) {
      setExportStatus({
        active: false,
        progress: 0,
        label: '',
        doneMessage: null,
        errorMessage: 'Canvas 3D belum siap untuk diekspor.',
      });
      return;
    }

    const controller = new AbortController();
    exportAbortRef.current = controller;
    setTourPlaying(false);
    setExportStatus({
      active: true,
      progress: 0,
      label: 'Menyiapkan...',
      doneMessage: null,
      errorMessage: null,
    });

    try {
      const result = await exportTourToMp4({
        webglCanvas: canvas,
        speed: tourSpeed,
        signal: controller.signal,
        applyFrame: (frame) => {
          tourTimeRef.current = frame.time;
          applyTourFrameToState(frame);
        },
        onProgress: (percent, label) => {
          setExportStatus((prev) => ({
            ...prev,
            active: true,
            progress: percent,
            label,
          }));
        },
      });
      setExportStatus({
        active: false,
        progress: 100,
        label: '',
        doneMessage: `Berhasil diunduh: ${result.filename}`,
        errorMessage: null,
      });
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        setExportStatus(INITIAL_EXPORT_STATUS);
      } else {
        setExportStatus({
          active: false,
          progress: 0,
          label: '',
          doneMessage: null,
          errorMessage: err instanceof Error ? err.message : 'Gagal mengekspor video.',
        });
      }
    } finally {
      exportAbortRef.current = null;
    }
  }, [tourSpeed, applyTourFrameToState]);

  const handleCancelExport = useCallback(() => {
    exportAbortRef.current?.abort();
  }, []);

  // Keyboard shortcuts: Esc exits Game/Tour mode; Space toggles Play/Pause in Tour mode
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) return;
      if (e.code === 'Escape') {
        if (state.cameraMode === 'game') exitGameMode();
        else if (state.cameraMode === 'tour') exitTourMode();
      } else if (e.code === 'Space' && state.cameraMode === 'tour' && !exportStatus.active) {
        e.preventDefault();
        setTourPlaying((p) => !p);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [state.cameraMode, exportStatus.active, exitGameMode, exitTourMode]);

  const handleSelectSpawn = useCallback((spawn: GameSpawnPoint) => {
    setActiveSpawnId(spawn.id);
    setGameFloor(spawn.floor);
    setSpawnGoal((prev) => ({
      pos: spawn.pos,
      yaw: spawn.yaw,
      pitch: spawn.pitch,
      nonce: prev.nonce + 1,
    }));
  }, []);

  const updateState = useCallback((patch: Partial<HouseState>) => {
    setState((prev) => {
      const next = { ...prev, ...patch };
      if (patch.doorOpenRatio !== undefined) {
        next.doors = { ...prev.doors, courtyard: patch.doorOpenRatio };
      }
      return next;
    });
  }, []);

  const handleSetViewMode = useCallback((viewMode: ViewMode) => {
    setState((prev) => ({ ...prev, viewMode }));
  }, []);

  const handleFocusRoom = useCallback(
    (id: RoomId) => {
      const preset = ROOM_PRESETS[id];
      setState((prev) => {
        if (prev.cameraMode === 'game') {
          return { ...prev, activeRoom: id };
        }
        return {
          ...prev,
          activeRoom: id,
          viewMode: preset.view,
        };
      });

      if (state.cameraMode === 'game') {
        const mapped = GAME_SPAWN_POINTS.find(
          (s) =>
            (id === 'facade' && s.id === 'front_door') ||
            (id === 'living_room' && s.id === 'living') ||
            (id === 'master_bedroom' && s.id === 'master') ||
            (id === 'courtyard' && s.id === 'courtyard') ||
            (id === 'kitchen_dining' && s.id === 'kitchen') ||
            (id === 'bathroom_l1' && s.id === 'wastafel') ||
            (id === 'corridor_l2' && s.id === 'tv_l2') ||
            (id === 'office_l2' && s.id === 'office_l2') ||
            (id === 'bedroom3' && s.id === 'bedroom2')
        );
        if (mapped) handleSelectSpawn(mapped);
        return;
      }

      setCameraGoal((prev) => ({
        pos: preset.pos,
        target: preset.target,
        nonce: prev.nonce + 1,
      }));
      setToastOpen(true);
      if (window.innerWidth < 640) {
        setSidebarOpen(false);
      }
    },
    [state.cameraMode, handleSelectSpawn]
  );

  const handleAdvanceHour = useCallback((deltaHours: number) => {
    setState((prev) => {
      let next = prev.hour + deltaHours;
      if (next > 21) next = 6;
      return { ...prev, hour: next };
    });
  }, []);

  const activeRoomPreset =
    toastOpen && state.cameraMode === 'orbit' && state.activeRoom
      ? ROOM_PRESETS[state.activeRoom]
      : null;

  const currentChapter = TOUR_CHAPTERS[tourChapterIndex] ?? TOUR_CHAPTERS[0];

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-slate-950 text-slate-100">
      <HouseScene
        state={state}
        cameraGoal={cameraGoal}
        spawnGoal={spawnGoal}
        virtualMoveRef={virtualMoveRef}
        tourTimeRef={tourTimeRef}
        solidRevealRef={solidRevealRef}
        tourPlaying={tourPlaying}
        tourSpeed={tourSpeed}
        isExporting={exportStatus.active}
        onSelectRoom={handleFocusRoom}
        onAdvanceHour={handleAdvanceHour}
        onGameFloorChange={setGameFloor}
        onTourTimeSync={handleTourTimeSync}
        onTourEnded={handleTourEnded}
        onCanvasReady={(canvas) => {
          webglCanvasRef.current = canvas;
        }}
      />

      {/* Cinematic dip-to-black overlay during indoor -> road night transition */}
      {state.cameraMode === 'tour' && tourFadeBlack > 0.005 && (
        <div
          className="fixed inset-0 z-10 pointer-events-none bg-black"
          style={{ opacity: tourFadeBlack }}
        />
      )}

      <TopBar
        hour={state.hour}
        cameraMode={state.cameraMode}
        onToggleSidebar={() => setSidebarOpen((o) => !o)}
        onToggleMinimap={() => setMinimapOpen((o) => !o)}
        onToggleCameraMode={handleToggleCameraMode}
        onToggleTourMode={handleToggleTourMode}
      />

      {state.cameraMode !== 'tour' && (
        <>
          <Sidebar
            open={sidebarOpen}
            state={state}
            onClose={() => setSidebarOpen(false)}
            onSetViewMode={handleSetViewMode}
            onFocusRoom={handleFocusRoom}
            onUpdateState={updateState}
          />

          <FloorplanMinimap
            visible={minimapOpen}
            activeRoom={state.activeRoom}
            cameraMode={state.cameraMode}
            gameFloor={gameFloor}
            onSelectRoom={handleFocusRoom}
          />
        </>
      )}

      {state.cameraMode === 'game' && (
        <GameModeHud
          currentFloor={gameFloor}
          activeSpawnId={activeSpawnId}
          virtualMoveRef={virtualMoveRef}
          onSelectSpawn={handleSelectSpawn}
          onExit={exitGameMode}
        />
      )}

      {state.cameraMode === 'tour' && (
        <TourPlayerHud
          currentTime={tourTime}
          currentChapter={currentChapter}
          isPlaying={tourPlaying}
          playbackSpeed={tourSpeed}
          exportStatus={exportStatus}
          onTogglePlay={() => setTourPlaying((p) => !p)}
          onRestart={handleRestartTour}
          onSeek={handleSeekTour}
          onChangeSpeed={setTourSpeed}
          onExportMp4={handleExportMp4}
          onCancelExport={handleCancelExport}
          onDismissExportMessage={() =>
            setExportStatus((prev) => ({ ...prev, doneMessage: null, errorMessage: null }))
          }
          onExit={exitTourMode}
        />
      )}

      {state.cameraMode === 'orbit' && (
        <RoomInfoToast room={activeRoomPreset} onClose={() => setToastOpen(false)} />
      )}
    </div>
  );
}

export default App;
