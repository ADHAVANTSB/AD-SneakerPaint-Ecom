import { Camera, Rotate3d, X } from 'lucide-react'
import { useCustomization } from '../context/CustomizationContext'

export default function ViewerControls({ theatre, onToggleTheatre }) {
  const { autoRotate, toggleAutoRotate } = useCustomization()

  return (
    <>
      <div
        className={`viewer-controls absolute bottom-6 left-1/2 transform -translate-x-1/2 flex flex-col items-center space-y-2 transition-opacity duration-300 ${
          theatre ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <div className="bg-white rounded-full shadow-lg p-1 flex items-center space-x-1">
          <div className="relative group">
            <button
              onClick={toggleAutoRotate}
              className={`p-2 rounded-full ${
                autoRotate ? 'bg-black text-white' : 'hover:bg-gray-100'
              }`}
              aria-label={autoRotate ? 'Stop rotation' : 'Auto rotate'}
            >
              <Rotate3d size={20} />
            </button>
            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              Auto rotate
            </div>
          </div>
          <div className="relative group">
            <button
              onClick={onToggleTheatre}
              className="p-2 rounded-full hover:bg-gray-100"
              aria-label="Enter theatre mode"
            >
              <Camera size={20} />
            </button>
            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              Theatre mode
            </div>
          </div>
        </div>
        <p className="text-sm text-gray-400">
          Click and drag to rotate view. Pinch / Scroll to zoom.
        </p>
      </div>

      <button
        onClick={onToggleTheatre}
        className={`fixed bottom-6 right-6 bg-white rounded-full shadow-lg p-2 transition-opacity duration-300 z-20 ${
          theatre ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        aria-label="Exit theatre mode"
      >
        <X size={20} />
      </button>
    </>
  )
}
