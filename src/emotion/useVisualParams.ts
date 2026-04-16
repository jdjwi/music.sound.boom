import { useAudio } from '../audio/useAudio'
import { mapAudioToVisuals } from './EmotionMapper'
import type { VisualParams } from './types'

// Placeholder - Phase 3 implementation (smoothing/lerping)
export function useVisualParams(): VisualParams {
  const audio = useAudio()
  return mapAudioToVisuals(audio)
}
