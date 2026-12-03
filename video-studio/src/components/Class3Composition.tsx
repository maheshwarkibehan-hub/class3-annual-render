import React from 'react';
import { AbsoluteFill, Easing, Sequence, interpolate, useCurrentFrame } from 'remotion';
import { TimelineCues } from '../types/timeline';
import { resolveMoodProfile } from '../utils/moods';
import { FilmLook } from './FilmLook';
import { SceneMotion } from './SceneMotion';

export interface AssetManifestEntry {
  path: string;
  durationFrames?: number;
}

export interface Class3CompositionProps {
  cues: TimelineCues;
  assetManifest: Record<string, AssetManifestEntry>;
}

const secToFrame = (sec: number, fps: number) => Math.round(sec * fps);

export const Class3Composition: React.FC<Class3CompositionProps> = ({
  cues,
  assetManifest,
}) => {
  const frame = useCurrentFrame();
  const fps = cues.fps || 30;
  const totalFrames = cues.totalFrames || Math.round(cues.durationSec * fps);

  // Direct visual start (no opening black delay or intro text) and gentle end fade
  const masterFadeIn = interpolate(frame, [0, 6], [0.85, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const masterFadeOut = interpolate(
    frame,
    [Math.max(0, totalFrames - 30), totalFrames],
    [1, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.in(Easing.cubic),
    },
  );
  const masterOpacity = Math.min(masterFadeIn, masterFadeOut);

  return (
    <AbsoluteFill style={{ backgroundColor: '#050608' }}>
      <AbsoluteFill style={{ opacity: masterOpacity }}>
        {cues.scenes.map((scene) => {
          const sceneFrom = secToFrame(scene.startSec, fps);
          const sceneTo = Math.max(sceneFrom + 1, secToFrame(scene.endSec, fps));
          const sceneDuration = sceneTo - sceneFrom;
          const mood = resolveMoodProfile(scene.mood);

          return (
            <Sequence
              key={scene.id}
              from={sceneFrom}
              durationInFrames={sceneDuration}
              name={scene.id}
            >
              <FilmLook mood={mood}>
                {scene.shots.map((shot, sIdx) => {
                  const shotStartAbs = secToFrame(shot.startSec, fps);
                  const shotEndAbs = Math.max(shotStartAbs + 1, secToFrame(shot.endSec, fps));
                  const overlap = sIdx > 0 ? 6 : 0;
                  const relFrom = Math.max(0, shotStartAbs - sceneFrom - overlap);
                  const relEnd = Math.min(
                    sceneDuration,
                    shotEndAbs - sceneFrom + (sIdx < scene.shots.length - 1 ? 6 : 0),
                  );
                  const shotDuration = Math.max(2, relEnd - relFrom);

                  return (
                    <Sequence
                      key={`${scene.id}-shot-${sIdx}-${shot.assetKey}`}
                      from={relFrom}
                      durationInFrames={shotDuration}
                      name={`${shot.assetType}:${shot.assetKey}`}
                    >
                      <SceneMotion
                        shot={shot}
                        durationFrames={shotDuration}
                        mood={mood}
                        assetManifest={assetManifest}
                        isFirstInScene={sIdx === 0}
                        isLastInScene={sIdx === scene.shots.length - 1}
                      />
                    </Sequence>
                  );
                })}
              </FilmLook>
            </Sequence>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
