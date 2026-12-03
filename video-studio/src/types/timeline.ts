export type CameraMotion =
  | 'push_in'
  | 'pull_out'
  | 'pan_left'
  | 'pan_right'
  | 'drift_up'
  | 'drift_down'
  | 'dramatic_zoom'
  | 'ken_burns'
  | 'steady';

export type ShotTransition = 'crossfade' | 'dip_black' | 'whip' | 'cut' | 'zoom_fade';

export interface ShotCue {
  startSec: number;
  endSec: number;
  assetType: 'ai_scene' | 'yt_clip';
  assetKey: string;
  clipStartSec?: number;
  cameraMotion?: CameraMotion;
  transitionIn?: ShotTransition;
  playbackRate?: number;
}

export interface SceneCue {
  id: string;
  startSec: number;
  endSec: number;
  mood: string;
  bpm?: number;
  shots: ShotCue[];
}

export interface TimelineCues {
  fps: number;
  durationSec: number;
  totalFrames: number;
  scenes: SceneCue[];
}
