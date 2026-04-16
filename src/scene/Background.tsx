import { useThree } from '@react-three/fiber'
import { Color } from 'three'
import { useEffect } from 'react'

interface BackgroundProps {
  dark?: boolean
}

export function Background({ dark = true }: BackgroundProps) {
  const { scene } = useThree()

  useEffect(() => {
    scene.background = new Color(dark ? '#000000' : '#ffffff')
  }, [dark, scene])

  return null
}
