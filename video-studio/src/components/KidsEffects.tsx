import React, { useMemo } from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { KidsEffectPreset } from '../utils/moods';

function seeded(seed: number): number {
  const x = Math.sin(seed * 19.37 + 41.13) * 43758.5453;
  return x - Math.floor(x);
}

const wrap = (val: number, max: number) => ((val % max) + max) % max;

interface KidsEffectsProps {
  preset: KidsEffectPreset;
  bpm: number;
}

const CONFETTI_PALETTE = ['#FF6B9D', '#FFD166', '#4CC9F0', '#80ED99', '#C77DFF', '#FF9F1C'];

export const KidsEffects: React.FC<KidsEffectsProps> = ({ preset, bpm }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Gentle beat-synced stage light pulse (subtle breathing glow, never harsh)
  const beatsPerSec = bpm / 60;
  const beatWave = Math.pow(0.5 + 0.5 * Math.sin(t * beatsPerSec * Math.PI * 2), 3);

  const items = useMemo(() => {
    return Array.from({ length: 26 }, (_, i) => ({
      id: i,
      x0: seeded(i * 3 + 1) * 1920,
      y0: seeded(i * 5 + 2) * 1080,
      scale: 0.6 + seeded(i * 7 + 3) * 1.1,
      speedX: (seeded(i * 11 + 4) - 0.3) * 2.4,
      speedY: 1.0 + seeded(i * 13 + 5) * 2.2,
      phase: seeded(i * 17 + 6) * 6.28,
      color: CONFETTI_PALETTE[i % CONFETTI_PALETTE.length],
    }));
  }, []);

  if (preset === 'summer_sunburst') {
    const rot = t * 6;
    return (
      <AbsoluteFill style={{ pointerEvents: 'none', overflow: 'hidden' }}>
        <div
          style={{
            position: 'absolute',
            top: -360,
            right: -280,
            width: 1200,
            height: 1200,
            borderRadius: '50%',
            background:
              'repeating-conic-gradient(from 0deg, rgba(255,235,140,0.12) 0deg 10deg, transparent 10deg 22deg)',
            transform: `rotate(${rot}deg) scale(${1 + beatWave * 0.05})`,
            mixBlendMode: 'screen',
          }}
        />
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at 82% 16%, rgba(255,244,180,${0.14 + beatWave * 0.08}) 0%, transparent 48%)`,
            mixBlendMode: 'screen',
          }}
        />
      </AbsoluteFill>
    );
  }

  if (preset === 'spring_petals') {
    return (
      <AbsoluteFill style={{ pointerEvents: 'none', overflow: 'hidden' }}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {items.map((p) => {
            const x = wrap(p.x0 + frame * (1.8 + p.speedX) + Math.sin(t * 1.8 + p.phase) * 35, 1980) - 30;
            const y = wrap(p.y0 + frame * (1.2 + p.speedY * 0.5), 1140) - 30;
            const rot = (frame * 1.8 + p.phase * 57) % 360;
            return (
              <ellipse
                key={p.id}
                cx={x}
                cy={y}
                rx={10 * p.scale}
                ry={5.5 * p.scale}
                fill={p.id % 3 === 0 ? '#FFD6E7' : '#FF9EBB'}
                opacity={0.72}
                transform={`rotate(${rot} ${x} ${y})`}
              />
            );
          })}
        </svg>
      </AbsoluteFill>
    );
  }

  if (preset === 'monsoon_rain') {
    const shimmer = 0.10 + beatWave * 0.07;
    return (
      <AbsoluteFill style={{ pointerEvents: 'none', overflow: 'hidden' }}>
        <AbsoluteFill
          style={{
            background: `radial-gradient(ellipse at 50% 10%, rgba(120, 220, 255, ${shimmer}) 0%, rgba(255, 130, 220, ${shimmer * 0.45}) 40%, transparent 72%)`,
            mixBlendMode: 'screen',
          }}
        />
      </AbsoluteFill>
    );
  }

  if (preset === 'twilight_fireflies') {
    const auroraShift = Math.sin(t * 0.55) * 90;
    return (
      <AbsoluteFill style={{ pointerEvents: 'none', overflow: 'hidden' }}>
        <div
          style={{
            position: 'absolute',
            inset: -120,
            background:
              'radial-gradient(ellipse at 35% 22%, rgba(100, 255, 218, 0.14) 0%, transparent 55%), radial-gradient(ellipse at 70% 28%, rgba(170, 120, 255, 0.14) 0%, transparent 55%)',
            transform: `translate3d(${auroraShift}px, ${Math.cos(t * 0.4) * 20}px, 0)`,
            mixBlendMode: 'screen',
          }}
        />
      </AbsoluteFill>
    );
  }

  if (preset === 'playful_bubbles') {
    return (
      <AbsoluteFill style={{ pointerEvents: 'none', overflow: 'hidden' }}>
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at ${50 + Math.sin(t * 0.9) * 25}% 20%, rgba(255,112,166,${0.12 + beatWave * 0.10}) 0%, transparent 52%), radial-gradient(circle at ${50 - Math.sin(t * 0.9) * 25}% 80%, rgba(76,201,240,${0.12 + beatWave * 0.10}) 0%, transparent 52%)`,
            mixBlendMode: 'screen',
          }}
        />
      </AbsoluteFill>
    );
  }

  if (preset === 'storm_lightning') {
    // Periodic dramatic lightning pulses on thunder / monster threat beats
    const cycle = frame % 95;
    const flash =
      cycle < 4
        ? interpolate(cycle, [0, 2, 4], [0, 0.36, 0])
        : cycle >= 9 && cycle < 13
          ? interpolate(cycle, [9, 11, 13], [0, 0.24, 0])
          : 0;
    return (
      <AbsoluteFill style={{ pointerEvents: 'none', overflow: 'hidden' }}>
        {flash > 0 && (
          <AbsoluteFill
            style={{
              backgroundColor: `rgba(210, 225, 255, ${flash})`,
              mixBlendMode: 'screen',
            }}
          />
        )}
      </AbsoluteFill>
    );
  }

  if (preset === 'earth_bloom') {
    return (
      <AbsoluteFill style={{ pointerEvents: 'none', overflow: 'hidden' }}>
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at 50% 45%, rgba(130, 255, 190, ${0.12 + beatWave * 0.09}) 0%, rgba(255, 225, 120, 0.08) 45%, transparent 75%)`,
            mixBlendMode: 'screen',
          }}
        />
      </AbsoluteFill>
    );
  }

  // finale_celebration: rising warm stage confetti + celebratory light beams
  return (
    <AbsoluteFill style={{ pointerEvents: 'none', overflow: 'hidden' }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 20% 25%, rgba(255, 209, 102, ${0.12 + beatWave * 0.10}) 0%, transparent 45%), radial-gradient(circle at 80% 25%, rgba(255, 107, 157, ${0.12 + beatWave * 0.10}) 0%, transparent 45%)`,
          mixBlendMode: 'screen',
        }}
      />
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        {items.map((p) => {
          const x = wrap(p.x0 + Math.sin(t * 2 + p.phase) * 28, 1940);
          const y = wrap(p.y0 - frame * (1.5 + p.speedY * 0.6), 1120) - 20;
          const rot = (frame * 3 + p.phase * 40) % 360;
          return (
            <rect
              key={p.id}
              x={x}
              y={y}
              width={10 * p.scale}
              height={6 * p.scale}
              rx={2}
              fill={p.color}
              opacity={0.78}
              transform={`rotate(${rot} ${x} ${y})`}
            />
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
