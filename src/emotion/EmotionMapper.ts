import type { AudioData } from '../audio/types'
import type { VisualParams } from './types'

// Placeholder - Phase 3 implementation
export function mapAudioToVisuals(_audio: AudioData): VisualParams {
  return {
    color: [1, 1, 1],
    emissiveIntensity: 0,
    scale: 1,
    distortion: 0,
    distortionSpeed: 1,
    roughness: 0.2,
    noiseFrequency: 1,
  }
}
