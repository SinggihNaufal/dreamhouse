import React, { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { sampleTourFrame, TOUR_DURATION, type SampledTourFrame } from '../../data/tourScript';

interface TourCameraControllerProps {
  tourTimeRef: React.MutableRefObject<number>;
  solidRevealRef: React.MutableRefObject<number>;
  isPlaying: boolean;
  playbackSpeed: number;
  isExporting: boolean;
  onTimeSync: (frame: SampledTourFrame) => void;
  onTourEnded: () => void;
}

export const TourCameraController: React.FC<TourCameraControllerProps> = ({
  tourTimeRef,
  solidRevealRef,
  isPlaying,
  playbackSpeed,
  isExporting,
  onTimeSync,
  onTourEnded,
}) => {
  const { camera } = useThree();
  const lastSyncRef = useRef(-1);
  const lastChapterRef = useRef(-1);
  const lastBlueprintRef = useRef<number>(-1);
  const lastFadeRef = useRef<number>(-1);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);

    if (isPlaying && !isExporting) {
      let nextTime = tourTimeRef.current + dt * playbackSpeed;
      if (nextTime >= TOUR_DURATION) {
        nextTime = TOUR_DURATION;
        tourTimeRef.current = nextTime;
        const endFrame = sampleTourFrame(nextTime);
        solidRevealRef.current = endFrame.solidReveal;
        camera.position.copy(endFrame.position);
        camera.lookAt(endFrame.lookAt);
        onTimeSync(endFrame);
        onTourEnded();
        return;
      }
      tourTimeRef.current = nextTime;
    }

    const frame = sampleTourFrame(tourTimeRef.current);
    // Keep GPU vertical clipping plane 100% locked at 60 FPS!
    solidRevealRef.current = frame.solidReveal;
    camera.position.copy(frame.position);
    camera.lookAt(frame.lookAt);

    // Push smooth React updates immediately on chapter, blueprint sweep, fade, or ~22fps
    const chapterChanged = frame.chapterIndex !== lastChapterRef.current;
    const blueprintChanged = Math.abs(frame.blueprintOpacity - lastBlueprintRef.current) >= 0.025;
    const fadeChanged = Math.abs(frame.fadeBlack - lastFadeRef.current) >= 0.04;
    const timeDelta = Math.abs(frame.time - lastSyncRef.current);

    if (isExporting || chapterChanged || blueprintChanged || fadeChanged || timeDelta >= 0.045) {
      lastSyncRef.current = frame.time;
      lastChapterRef.current = frame.chapterIndex;
      lastBlueprintRef.current = frame.blueprintOpacity;
      lastFadeRef.current = frame.fadeBlack;
      onTimeSync(frame);
    }
  });

  return null;
};
