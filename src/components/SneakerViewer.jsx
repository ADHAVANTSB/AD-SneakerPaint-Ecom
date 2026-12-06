import { Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, OrbitControls, PerspectiveCamera } from '@react-three/drei'
import ShoeModel from './ShoeModel'
import ViewerControls from './ViewerControls'

export default function SneakerViewer({ onTheatreModeChange }) {
  const [loading, setLoading] = useState(false)
  const [theatre, setTheatre] = useState(false)
  const controlsRef = useRef()

  const handleLoading = useCallback((value) => setLoading(value), [])

  useEffect(
    () => () => {
      document.body.classList.remove('theatre-mode')
    },
    [],
  )

  const toggleTheatre = () => {
    const next = !theatre
    setTheatre(next)
    onTheatreModeChange(next)
    document.body.classList.toggle('theatre-mode', next)
  }

  return (
    <div className="w-full h-full relative">
      {loading && (
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-full p-4">
            <div className="w-8 h-8 border-4 border-gray-200 border-t-blue-500 rounded-full animate-spin" />
          </div>
        </div>
      )}

      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={45} />
        <ambientLight intensity={0.5} />
        <spotLight
          position={[10, 10, 10]}
          angle={0.15}
          penumbra={1}
          intensity={1}
          castShadow
        />
        <Suspense fallback={null}>
          <ShoeModel onLoadingChange={handleLoading} />
          <Environment files={`${import.meta.env.BASE_URL}env/potsdamer_platz_1k.hdr`} />
        </Suspense>
        <OrbitControls
          ref={controlsRef}
          enableDamping
          dampingFactor={0.05}
          enablePan={false}
          minDistance={3}
          maxDistance={10}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={(Math.PI * 3) / 4}
        />
      </Canvas>

      <ViewerControls theatre={theatre} onToggleTheatre={toggleTheatre} />
    </div>
  )
}
