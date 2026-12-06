import { useState } from 'react'
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Info,
  Paintbrush,
  RotateCcw,
  Settings,
} from 'lucide-react'
import { useCustomization } from '../context/CustomizationContext'
import { COLOR_SECTIONS, SWATCHES } from '../data/parts'
import ColorControl, { Swatch } from './ColorControl'
import PresetManager from './PresetManager'

export default function CustomizationPanel({ isOpen, onToggle, onModelSelect }) {
  const { colors, setColor, resetCustomization } = useCustomization()
  const [infoOpen, setInfoOpen] = useState(false)
  const [openSections, setOpenSections] = useState({ Saved: true })

  const toggleSection = (title) =>
    setOpenSections((current) => ({ ...current, [title]: !current[title] }))

  return (
    <div
      className={`customization-panel fixed top-0 right-0 h-full bg-white shadow-lg transition-all duration-300 flex ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      } ${isOpen ? 'w-80' : 'w-12'} z-10`}
    >
      <button
        onClick={onToggle}
        className="panel-toggle absolute -left-10 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded-l-md shadow-md"
        aria-label={isOpen ? 'Close customization panel' : 'Open customization panel'}
      >
        {isOpen ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
      </button>

      {isOpen && (
        <div className="p-6 w-full overflow-y-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold">Customize</h2>
            <button
              onClick={resetCustomization}
              className="text-gray-500 hover:text-black flex items-center space-x-1 text-sm"
            >
              <RotateCcw size={16} />
              <span>Reset</span>
            </button>
          </div>

          <div className="space-y-6">
            <section>
              <div className="flex items-center space-x-2 mb-3">
                <h3 className="text-base font-semibold">Color Presets</h3>
                <div className="relative">
                  <button
                    onClick={() => setInfoOpen((open) => !open)}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                    title="Info about presets"
                  >
                    <Info size={16} />
                  </button>
                  {infoOpen && (
                    <div className="absolute left-1/2 -translate-x-1/2 mt-2 w-56 p-2 bg-white border rounded-md shadow-lg text-xs text-gray-600 z-50">
                      Custom presets will persist even when you refresh.
                      <br />
                      <br />
                      However, if you close the session and reopen the page, you MAY lose them.
                      <br />
                      <br />
                      Take a screenshot of your favourite colorways incase you lose them!
                    </div>
                  )}
                </div>
              </div>
              <PresetManager />
            </section>

            {COLOR_SECTIONS.map((section) => {
              const open = Boolean(openSections[section.title])
              return (
                <section key={section.title}>
                  <button
                    onClick={() => toggleSection(section.title)}
                    className="w-full flex items-center justify-between text-base font-semibold mb-3 hover:text-gray-700 transition-colors"
                  >
                    <span>{section.title}</span>
                    {open ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </button>
                  {open && (
                    <div className="space-y-6 pl-4 border-l-2 border-gray-200">
                      {section.parts.map((part) => (
                        <div key={part.key}>
                          <h4 className="text-sm font-medium mb-3">{part.label}</h4>
                          <div className="space-y-3">
                            <div className="grid grid-cols-5 gap-2">
                              {SWATCHES.map((swatch) => (
                                <Swatch
                                  key={part.key + swatch}
                                  color={swatch}
                                  selected={colors[part.key] === swatch}
                                  onClick={() => setColor(part.key, swatch)}
                                />
                              ))}
                            </div>
                            <ColorControl
                              color={colors[part.key]}
                              onChange={(value) => setColor(part.key, value)}
                              component={part.key}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              )
            })}

            <div className="pt-4 border-t border-gray-200">
              <button
                onClick={onModelSelect}
                className="w-full mb-4 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md text-sm font-medium transition-colors flex items-center justify-center space-x-2"
              >
                <Settings size={16} />
                <span>Change Shoe Model</span>
              </button>
              <div className="flex items-center justify-center">
                <Paintbrush size={16} className="text-gray-400 mr-2" />
                <p className="text-sm text-gray-500">Changes apply instantly to your design</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
