import type React from 'react';

export type ParticlePreset =
  | 'dust_warm'
  | 'rain_streak'
  | 'embers'
  | 'snow_blizzard'
  | 'bubbles';

export type KidsEffectPreset =
  | 'summer_sunburst'
  | 'spring_petals'
  | 'monsoon_rain'
  | 'twilight_fireflies'
  | 'playful_bubbles'
  | 'storm_lightning'
  | 'earth_bloom'
  | 'finale_celebration';

export interface MoodProfile {
  key: string;
  gradeFilter: string;
  tintGradient: string;
  tintBlendMode: React.CSSProperties['mixBlendMode'];
  tintOpacity: number;
  vignetteStrength: number;
  accentColor: string;
  particlePreset: ParticlePreset;
  particleDensity: number;
  kidsEffect: KidsEffectPreset;
  bpm: number;
}

export const MOOD_PROFILES: Record<string, MoodProfile> = {
  summer_sunny: {
    key: 'summer_sunny',
    gradeFilter: 'contrast(1.08) saturate(1.18) brightness(1.03)',
    tintGradient:
      'radial-gradient(circle at 75% 20%, rgba(255, 224, 102, 0.28) 0%, rgba(0, 198, 255, 0.10) 60%, transparent 100%)',
    tintBlendMode: 'soft-light',
    tintOpacity: 0.72,
    vignetteStrength: 0.28,
    accentColor: '#FFD166',
    particlePreset: 'dust_warm',
    particleDensity: 36,
    kidsEffect: 'summer_sunburst',
    bpm: 122,
  },
  spring_breeze: {
    key: 'spring_breeze',
    gradeFilter: 'contrast(1.06) saturate(1.16) brightness(1.02)',
    tintGradient:
      'linear-gradient(125deg, rgba(255, 182, 213, 0.25) 0%, rgba(168, 255, 210, 0.14) 55%, rgba(255, 226, 150, 0.18) 100%)',
    tintBlendMode: 'soft-light',
    tintOpacity: 0.68,
    vignetteStrength: 0.26,
    accentColor: '#FF9EBB',
    particlePreset: 'dust_warm',
    particleDensity: 32,
    kidsEffect: 'spring_petals',
    bpm: 120,
  },
  monsoon_magic: {
    key: 'monsoon_magic',
    gradeFilter: 'contrast(1.10) saturate(1.18) brightness(1.0)',
    tintGradient:
      'linear-gradient(160deg, rgba(72, 202, 228, 0.22) 0%, rgba(114, 239, 221, 0.16) 50%, rgba(180, 140, 255, 0.14) 100%)',
    tintBlendMode: 'soft-light',
    tintOpacity: 0.72,
    vignetteStrength: 0.30,
    accentColor: '#64DFDF',
    particlePreset: 'rain_streak',
    particleDensity: 54,
    kidsEffect: 'monsoon_rain',
    bpm: 118,
  },
  twilight_dream: {
    key: 'twilight_dream',
    gradeFilter: 'contrast(1.10) saturate(1.14) brightness(0.98)',
    tintGradient:
      'radial-gradient(circle at 50% 30%, rgba(114, 239, 221, 0.22) 0%, rgba(94, 96, 206, 0.20) 65%, transparent 100%)',
    tintBlendMode: 'soft-light',
    tintOpacity: 0.78,
    vignetteStrength: 0.34,
    accentColor: '#80FFDB',
    particlePreset: 'dust_warm',
    particleDensity: 44,
    kidsEffect: 'twilight_fireflies',
    bpm: 108,
  },
  playful_rainbow: {
    key: 'playful_rainbow',
    gradeFilter: 'contrast(1.10) saturate(1.22) brightness(1.04)',
    tintGradient:
      'linear-gradient(135deg, rgba(255, 119, 233, 0.22) 0%, rgba(76, 201, 240, 0.22) 50%, rgba(255, 209, 102, 0.20) 100%)',
    tintBlendMode: 'soft-light',
    tintOpacity: 0.74,
    vignetteStrength: 0.26,
    accentColor: '#FF70A6',
    particlePreset: 'bubbles',
    particleDensity: 34,
    kidsEffect: 'playful_bubbles',
    bpm: 128,
  },
  storm_threat: {
    key: 'storm_threat',
    gradeFilter: 'contrast(1.18) saturate(0.92) brightness(0.92)',
    tintGradient:
      'linear-gradient(180deg, rgba(35, 28, 72, 0.36) 0%, rgba(18, 24, 42, 0.30) 60%, rgba(255, 94, 58, 0.16) 100%)',
    tintBlendMode: 'soft-light',
    tintOpacity: 0.85,
    vignetteStrength: 0.42,
    accentColor: '#9D4EDD',
    particlePreset: 'rain_streak',
    particleDensity: 68,
    kidsEffect: 'storm_lightning',
    bpm: 96,
  },
  earth_bloom: {
    key: 'earth_bloom',
    gradeFilter: 'contrast(1.10) saturate(1.20) brightness(1.04)',
    tintGradient:
      'radial-gradient(circle at 50% 40%, rgba(128, 255, 219, 0.24) 0%, rgba(255, 214, 102, 0.18) 55%, transparent 100%)',
    tintBlendMode: 'soft-light',
    tintOpacity: 0.74,
    vignetteStrength: 0.26,
    accentColor: '#52B788',
    particlePreset: 'embers',
    particleDensity: 46,
    kidsEffect: 'earth_bloom',
    bpm: 112,
  },
  finale_lanterns: {
    key: 'finale_lanterns',
    gradeFilter: 'contrast(1.12) saturate(1.20) brightness(1.04)',
    tintGradient:
      'radial-gradient(circle at 50% 35%, rgba(255, 209, 102, 0.28) 0%, rgba(255, 92, 168, 0.16) 55%, rgba(45, 0, 90, 0.18) 100%)',
    tintBlendMode: 'soft-light',
    tintOpacity: 0.76,
    vignetteStrength: 0.28,
    accentColor: '#FFD166',
    particlePreset: 'embers',
    particleDensity: 54,
    kidsEffect: 'finale_celebration',
    bpm: 126,
  },
};

export function resolveMoodProfile(moodKey: string): MoodProfile {
  return MOOD_PROFILES[moodKey] ?? MOOD_PROFILES.playful_rainbow;
}
