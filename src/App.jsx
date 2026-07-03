import { useState, useEffect, useCallback } from 'react'
import PastelWorldScene from './components/PastelWorldScene'
import { MODEL_PATH } from './components/Model'

export default function App() {
  const [isExploring, setIsExploring] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [modelError, setModelError] = useState(false)

  // Quick HEAD check so we can show a friendly message before Suspense tries to load
  useEffect(() => {
    fetch(MODEL_PATH, { method: 'HEAD' })
      .then((res) => {
        if (!res.ok) setModelError(true)
      })
      .catch(() => setModelError(true))
  }, [])

  const handleLoad = useCallback(() => {
    setIsLoading(false)
    setModelError(false)
  }, [])

  const handleError = useCallback(() => {
    setIsLoading(false)
    setModelError(true)
  }, [])

  return (
    <div className="app">
      {/* Dreamy gradient behind the 3D canvas */}
      <div className="bg-gradient" />

      {/* Full-screen 3D scene */}
      <PastelWorldScene onLoad={handleLoad} onError={handleError} />

      {/* Loading overlay */}
      {isLoading && (
        <div className="loading-overlay">
          <div className="loading-spinner" />
          <p className="loading-text">Loading your world…</p>
        </div>
      )}

      {/* Hero UI card */}
      <div className={`hero-overlay ${isExploring ? 'hero-overlay--hidden' : ''}`}>
        <div className="glass-card">
          <h1 className="title">PastelWorld</h1>
          <p className="subtitle">A soft little world you can explore</p>

          {modelError && (
            <p className="model-hint">
              Place your model at <code>public/models/pastelworld.glb</code> — a
              placeholder is showing for now.
            </p>
          )}

          <button
            className="enter-btn"
            onClick={() => setIsExploring(true)}
          >
            Enter World
          </button>
        </div>
      </div>

      {/* Drag instruction — visible after entering */}
      {isExploring && (
        <p className="drag-hint">Drag to look around</p>
      )}
    </div>
  )
}
