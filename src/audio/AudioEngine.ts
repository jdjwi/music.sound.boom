import type { AudioData } from './types'

export class AudioEngine {
  // Placeholder - Phase 1 implementation
  static createEmpty(): AudioData {
    return {
      frequencyData: new Uint8Array(0),
      timeDomainData: new Uint8Array(0),
      amplitude: 0,
      bass: 0,
      mid: 0,
      treble: 0,
      spectralCentroid: 0,
    }
  }
}
