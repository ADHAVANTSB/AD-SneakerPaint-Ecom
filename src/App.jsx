import { useEffect, useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import InfoPanel from './components/InfoPanel'
import CustomizationPanel from './components/CustomizationPanel'
import SneakerViewer from './components/SneakerViewer'
import ModelSelector from './components/ModelSelector'
import { CustomizationProvider } from './context/CustomizationContext'
import { SavedColorsProvider } from './context/SavedColorsContext'

function Studio() {
  const [isPanelOpen, setIsPanelOpen] = useState(true)
  const [isInfoOpen, setIsInfoOpen] = useState(true)
  const [modelSelectorOpen, setModelSelectorOpen] = useState(false)

  useEffect(() => {
    const handleResize = () => {
      const userAgent = navigator.userAgent.toLowerCase()
      const isMobileUserAgent = /iphone|ipad|ipod|android|webos|blackberry|windows phone/i.test(
        userAgent,
      )
      const isSmallViewport = window.innerWidth < 768
      const isMobile = isMobileUserAgent || isSmallViewport
      setIsPanelOpen(!isMobile)
      setIsInfoOpen(!isMobile)
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const handleTheatreModeChange = (enabled) => {
    if (enabled) {
      localStorage.setItem('prevPanelState', JSON.stringify({ isPanelOpen, isInfoOpen }))
      setIsPanelOpen(false)
      setIsInfoOpen(false)
      return
    }
    const stored = localStorage.getItem('prevPanelState')
    if (stored) {
      const { isPanelOpen: panel, isInfoOpen: info } = JSON.parse(stored)
      setIsPanelOpen(panel)
      setIsInfoOpen(info)
      localStorage.removeItem('prevPanelState')
    }
  }

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-white to-gray-50">
      <Header />
      <main className="flex-1 flex flex-col items-center justify-center p-4">
        <div className="relative w-full h-[600px] max-w-4xl">
          <SneakerViewer onTheatreModeChange={handleTheatreModeChange} />
          <CustomizationPanel
            isOpen={isPanelOpen}
            onToggle={() => setIsPanelOpen((open) => !open)}
            onModelSelect={() => setModelSelectorOpen(true)}
          />
          <InfoPanel isOpen={isInfoOpen} onToggle={() => setIsInfoOpen((open) => !open)} />
        </div>
      </main>
      <Footer />
      {modelSelectorOpen && <ModelSelector onClose={() => setModelSelectorOpen(false)} />}
    </div>
  )
}

export default function App() {
  return (
    <CustomizationProvider>
      <SavedColorsProvider>
        <Studio />
      </SavedColorsProvider>
    </CustomizationProvider>
  )
}
