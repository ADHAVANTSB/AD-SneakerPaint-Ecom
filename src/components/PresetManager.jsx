import { useState } from 'react'
import { ChevronDown, ChevronUp, Save, Trash2 } from 'lucide-react'
import { useCustomization } from '../context/CustomizationContext'

function readPresets() {
  try {
    return JSON.parse(localStorage.getItem('colorPresets')) || []
  } catch {
    return []
  }
}

export default function PresetManager() {
  const [name, setName] = useState('')
  const [savedOpen, setSavedOpen] = useState(true)
  const [error, setError] = useState(false)
  const [presets, setPresets] = useState(readPresets)
  const { colors, setColor } = useCustomization()

  const persist = (next) => {
    setPresets(next)
    localStorage.setItem('colorPresets', JSON.stringify(next))
  }

  const savePreset = () => {
    if (!name.trim()) {
      setError(true)
      return
    }
    setError(false)
    const preset = {
      id: Date.now().toString(),
      name,
      colors: Object.fromEntries(
        Object.entries(colors).map(([key, value]) => [key, value || '#ffffff']),
      ),
    }
    persist([...presets, preset])
    setName('')
  }

  const loadPreset = (id) => {
    const preset = presets.find((item) => item.id === id)
    if (!preset) return
    Object.entries(preset.colors).forEach(([key, value]) => setColor(key, value || '#ffffff'))
  }

  const deletePreset = (id) => persist(presets.filter((preset) => preset.id !== id))

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <div className="flex flex-col space-y-1">
          {error && <span className="text-xs text-red-500">Please enter a name</span>}
          <div className="flex items-center space-x-2">
            <input
              type="text"
              value={name}
              onChange={(event) => {
                setName(event.target.value)
                if (error) setError(false)
              }}
              placeholder="Preset name"
              className={`flex-1 px-3 py-2 border rounded-md text-sm ${
                error ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''
              }`}
            />
            <button
              onClick={savePreset}
              className="p-2 bg-black text-white rounded-md hover:bg-gray-800 transition-colors"
              title="Save current colors as preset"
            >
              <Save size={20} />
            </button>
          </div>
        </div>
        <div className="flex items-center text-xs text-gray-500">
          <span>Select the colours you want, enter a name and hit </span>
          <Save size={14} className="mx-1" />
        </div>
      </div>

      <div className="space-y-2">
        <button
          onClick={() => setSavedOpen((open) => !open)}
          className="w-full flex items-center justify-between text-sm font-medium hover:text-gray-700 transition-colors"
        >
          <span>Saved Presets</span>
          {savedOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>
        {savedOpen && (
          <div className="space-y-2 pl-4 border-l-2 border-gray-200">
            {presets.length > 0 ? (
              presets.map((preset) => (
                <div
                  key={preset.id}
                  className="flex items-center justify-between p-2 bg-gray-50 rounded-md"
                >
                  <button
                    onClick={() => loadPreset(preset.id)}
                    className="flex-1 text-left text-sm hover:text-blue-600 transition-colors"
                  >
                    {preset.name}
                  </button>
                  <button
                    onClick={() => deletePreset(preset.id)}
                    className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                    title="Delete preset"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))
            ) : (
              <div className="text-sm text-gray-500 italic">No saved presets yet</div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
