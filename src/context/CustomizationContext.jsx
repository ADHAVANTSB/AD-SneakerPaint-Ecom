import { createContext, useCallback, useContext, useMemo, useState } from 'react'

export const DEFAULT_COLORS = {
  body: '#ffffff',
  logo: '#ffffff',
  laces: '#ffffff',
  midsole: '#ffffff',
  outsole: '#ffffff',
  heelTab: '#ffffff',
  tongue: '#ffffff',
  heel: '#ffffff',
  front: '#ffffff',
  mid: '#ffffff',
  eyestay: '#ffffff',
  tongueTab: '#ffffff',
  insole: '#ffffff',
  heelStrip: '#ffffff',
}

const CustomizationContext = createContext(null)

export function CustomizationProvider({ children }) {
  const [colors, setColors] = useState(DEFAULT_COLORS)
  const [autoRotate, setAutoRotate] = useState(false)

  const setColor = useCallback(
    (part, value) => setColors((current) => ({ ...current, [part]: value })),
    [],
  )

  const resetCustomization = useCallback(() => setColors(DEFAULT_COLORS), [])
  const toggleAutoRotate = useCallback(() => setAutoRotate((value) => !value), [])

  const value = useMemo(
    () => ({ colors, setColor, resetCustomization, autoRotate, toggleAutoRotate }),
    [colors, setColor, resetCustomization, autoRotate, toggleAutoRotate],
  )

  return <CustomizationContext.Provider value={value}>{children}</CustomizationContext.Provider>
}

export function useCustomization() {
  const context = useContext(CustomizationContext)
  if (!context) throw new Error('useCustomization must be used inside CustomizationProvider')
  return context
}
