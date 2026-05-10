import { useEffect, useRef } from 'react'
import { useThree, useFrame } from '@react-three/fiber'
import { PointerLockControls } from '@react-three/drei'
import * as THREE from 'three'

const EYE_HEIGHT = 1.65

export default function WalkControls() {
  const { camera } = useThree()
  const keys = useRef({ forward: false, back: false, left: false, right: false, sprint: false })
  const dir = useRef(new THREE.Vector3())
  const rightVec = useRef(new THREE.Vector3())
  const up = useRef(new THREE.Vector3(0, 1, 0))

  useEffect(() => {
    const onDown = (e) => {
      switch (e.code) {
        case 'KeyW': case 'ArrowUp':    keys.current.forward = true; break
        case 'KeyS': case 'ArrowDown':  keys.current.back = true; break
        case 'KeyA': case 'ArrowLeft':  keys.current.left = true; break
        case 'KeyD': case 'ArrowRight': keys.current.right = true; break
        case 'ShiftLeft': case 'ShiftRight': keys.current.sprint = true; break
      }
    }
    const onUp = (e) => {
      switch (e.code) {
        case 'KeyW': case 'ArrowUp':    keys.current.forward = false; break
        case 'KeyS': case 'ArrowDown':  keys.current.back = false; break
        case 'KeyA': case 'ArrowLeft':  keys.current.left = false; break
        case 'KeyD': case 'ArrowRight': keys.current.right = false; break
        case 'ShiftLeft': case 'ShiftRight': keys.current.sprint = false; break
      }
    }
    window.addEventListener('keydown', onDown)
    window.addEventListener('keyup', onUp)
    return () => {
      window.removeEventListener('keydown', onDown)
      window.removeEventListener('keyup', onUp)
    }
  }, [])

  useFrame((_, dt) => {
    const k = keys.current
    const speed = (k.sprint ? 5.5 : 2.6) * dt

    camera.getWorldDirection(dir.current)
    dir.current.y = 0
    if (dir.current.lengthSq() < 1e-6) {
      camera.position.y = EYE_HEIGHT
      return
    }
    dir.current.normalize()
    rightVec.current.crossVectors(dir.current, up.current).normalize()

    if (k.forward) camera.position.addScaledVector(dir.current, speed)
    if (k.back)    camera.position.addScaledVector(dir.current, -speed)
    if (k.left)    camera.position.addScaledVector(rightVec.current, -speed)
    if (k.right)   camera.position.addScaledVector(rightVec.current, speed)

    camera.position.y = EYE_HEIGHT
  })

  return <PointerLockControls />
}
