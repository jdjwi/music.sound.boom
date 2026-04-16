import { createContext, type ReactNode } from 'react'
import type { AudioData } from './types'
import { AudioEngine } from './AudioEngine'

export const AudioContext = createContext<AudioData>(AudioEngine.createEmpty())

interface AudioProviderProps {
  children: ReactNode
}

// Placeholder - Phase 1 implementation
export function AudioProvider({ children }: AudioProviderProps) {
  return (
    <AudioContext.Provider value={AudioEngine.createEmpty()}>
      {children}
    </AudioContext.Provider>
  )
}
