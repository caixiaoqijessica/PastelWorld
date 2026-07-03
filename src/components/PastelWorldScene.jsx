import { Suspense, useRef, useState, useCallback, useLayoutEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import Model from './Model'
import ModelErrorBoundary from './ModelErrorBoundary'
import SceneControls from './SceneControls'

/** Cute pastel placeholder shown when the GLB file is missing */
function PlaceholderMesh({ onPivotReady }) {
  const meshRef = useRef()

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.08
    }
  })

  useLayoutEffect(() => {
    if (meshRef.current && onPivotReady) {
      onPivotReady(new THREE.Vector3(0, 0, 0))
    }
  }, [onPivotReady])

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[0.6, 1]} />
      <meshStandardMaterial color="#f0c4e8" roughness={0.4} metalness={0.1} />
    </mesh>
  )
}

export default function PastelWorldScene({ onLoad, onError }) {
  const [pivot, setPivot] = useState(null)

  const handlePivotReady = useCallback((center) => {
    setPivot(center.clone())
  }, [])

  return (
    <Canvas
      className="scene-canvas"
      camera={{ position: [0, 0.5, 5], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.6} color="#fff5f8" />
      <directionalLight
        position={[5, 8, 5]}
        intensity={0.8}
        color="#ffe4f0"
      />

      <ModelErrorBoundary
        onError={onError}
        fallback={<PlaceholderMesh onPivotReady={handlePivotReady} />}
      >
        <Suspense fallback={null}>
          <Model onLoad={onLoad} onPivotReady={handlePivotReady} />
        </Suspense>
      </ModelErrorBoundary>

      {pivot && <SceneControls pivot={pivot} />}
    </Canvas>
  )
}
