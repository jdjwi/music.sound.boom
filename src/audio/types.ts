export interface AudioData {
  frequencyData: Uint8Array
  timeDomainData: Uint8Array
  amplitude: number
  bass: number
  mid: number
  treble: number
  spectralCentroid: number
}
