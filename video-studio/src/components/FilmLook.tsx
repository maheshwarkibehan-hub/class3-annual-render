import React from 'react';
import { AbsoluteFill, staticFile, useCurrentFrame } from 'remotion';
import { MoodProfile } from '../utils/moods';
import { AtmosphericParticles } from './AtmosphericParticles';
import { KidsEffects } from './KidsEffects';

interface FilmLookProps {
  mood: MoodProfile;
  children: React.ReactNode;
}

export const FilmLook: React.FC<FilmLookProps> = ({ mood, children }) => {
  const frame = useCurrentFrame();
  const cadence = Math.floor(frame / 2);
  const grainIdx = cadence % 4;
  const grainOffsetX = (cadence * 73) % 256;
  const grainOffsetY = (cadence * 139) % 256;

  return (
    <AbsoluteFill style={{ backgroundColor: '#050608', overflow: 'hidden' }}>
      <AbsoluteFill style={{ filter: mood.gradeFilter }}>
        {children}
      </AbsoluteFill>

      <KidsEffects preset={mood.kidsEffect} bpm={mood.bpm} />

      <AtmosphericParticles preset={mood.particlePreset} density={mood.particleDensity} />

      <AbsoluteFill
        style={{
          background: mood.tintGradient,
          mixBlendMode: mood.tintBlendMode,
          opacity: mood.tintOpacity,
          pointerEvents: 'none',
        }}
      />

      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 52%, rgba(4,6,12,${mood.vignetteStrength * 0.55}) 80%, rgba(2,3,8,${mood.vignetteStrength}) 100%)`,
          pointerEvents: 'none',
        }}
      />

      <AbsoluteFill
        style={{
          opacity: 0.055,
          mixBlendMode: 'overlay',
          backgroundImage: `url("${staticFile(`grain/grain_${grainIdx}.png`)}")`,
          backgroundRepeat: 'repeat',
          backgroundPosition: `${grainOffsetX}px ${grainOffsetY}px`,
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};
