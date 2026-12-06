import { Save, X } from 'lucide-react'
import { useSavedColors } from '../context/SavedColorsContext'

export function Swatch({ color, selected, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`w-8 h-8 rounded-full transition-all ${
        selected ? 'ring-2 ring-offset-2 ring-black scale-110' : 'hover:scale-105'
      }`}
      style={{ backgroundColor: color }}
      aria-label={`Select ${color} color`}
    />
  )
}

export default function ColorControl({ color, onChange, component }) {
  const { savedColors, saveColor, deleteColor } = useSavedColors()
  const saved = savedColors[component] || []

  return (
    <div className="flex flex-col space-y-2">
      <span className="text-xs text-gray-500">Custom color:</span>
      <div className="flex items-center space-x-2">
        <input
          type="color"
          value={color}
          onChange={(event) => onChange(event.target.value)}
          className="w-8 h-8 p-0 border-0 rounded cursor-pointer"
        />
        <input
          type="text"
          value={color}
          onChange={(event) => onChange(event.target.value)}
          className="w-24 px-2 py-1 text-sm border rounded"
          placeholder="#000000"
        />
        <button
          onClick={() => saveColor(component, color)}
          className="p-1 text-gray-500 hover:text-black transition-colors"
          title="Save this color"
        >
          <Save size={16} />
        </button>
      </div>
      {saved.length > 0 && (
        <div className="grid grid-cols-5 gap-2 mt-2">
          {saved.map((savedColor) => (
            <div className="relative group" key={savedColor}>
              <button
                onClick={() => onChange(savedColor)}
                className="w-6 h-6 rounded-full border border-gray-200 hover:border-gray-400 transition-colors"
                style={{ backgroundColor: savedColor }}
                title={savedColor}
              />
              <button
                onClick={() => deleteColor(component, savedColor)}
                className="absolute -top-1 -right-1 w-4 h-4 bg-white rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-red-500 hover:border-red-500 transition-colors opacity-0 group-hover:opacity-100"
                title="Delete color"
              >
                <X size={10} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
