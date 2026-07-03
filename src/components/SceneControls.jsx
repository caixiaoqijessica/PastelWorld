import { useEffect, useLayoutEffect, useRef } from 'react'
import { useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

const CAMERA_OFFSET = new THREE.Vector3(0, 0.5, 5)

/**
 * Orbits around the computed GLB content center instead of a fixed point.
 */
export default function SceneControls({ pivot }) {
  const controlsRef = useRef()
  const { camera } = useThree()

  useEffect(() => {
    if (!pivot || !controlsRef.current) return

    controlsRef.current.target.copy(pivot)
    camera.position.set(
      pivot.x + CAMERA_OFFSET.x,
      pivot.y + CAMERA_OFFSET.y,
      pivot.z + CAMERA_OFFSET.z,
    )
    controlsRef.current.update()
  }, [pivot, camera])

  return (
    <OrbitControls
      ref={controlsRef}
      enableZoom={false}
      enablePan={false}
      minPolarAngle={Math.PI / 3}
      maxPolarAngle={(Math.PI * 2) / 3}
      minAzimuthAngle={-Math.PI / 3}
      maxAzimuthAngle={Math.PI / 3}
    />
  )
}
