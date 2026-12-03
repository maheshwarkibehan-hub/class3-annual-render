import React from 'react';
import { Composition } from 'remotion';
import { Class3Composition } from './components/Class3Composition';
import { TimelineCues } from './types/timeline';
import rawCues from './generated/cues.json';
import rawManifest from './generated/asset_manifest.json';

const cues = rawCues as TimelineCues;
const assetManifest = rawManifest as Record<string, { path: string; durationFrames?: number }>;

export const RemotionRoot: React.FC = () => {
  const fps = cues.fps || 30;
  const totalFrames = cues.totalFrames || Math.round((cues.durationSec || 479.42) * fps);

  return (
    <Composition
      id="Class3Backdrop"
      component={Class3Composition as unknown as React.FC<Record<string, unknown>>}
      durationInFrames={totalFrames}
      fps={fps}
      width={1920}
      height={1080}
      defaultProps={{
        cues,
        assetManifest,
      }}
    />
  );
};
