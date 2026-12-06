import { createContext, useContext, useState } from 'react'

const SavedColorsContext = createContext(null)

function readSavedColors() {
  try {
    return JSON.parse(localStorage.getItem('savedColors')) || {}
  } catch {
    return {}
  }
}

export function SavedColorsProvider({ children }) {
  const [savedColors, setSavedColors] = useState(readSavedColors)

  const saveColor = (component, color) => {
    setSavedColors((current) => {
      const list = current[component] || []
      if (list.includes(color)) return current
      const next = { ...current, [component]: [...list, color] }
      localStorage.setItem('savedColors', JSON.stringify(next))
      return next
    })
  }

  const deleteColor = (component, color) => {
    setSavedColors((current) => {
      const list = current[component] || []
      const next = { ...current, [component]: list.filter((item) => item !== color) }
      localStorage.setItem('savedColors', JSON.stringify(next))
      return next
    })
  }

  return (
    <SavedColorsContext.Provider value={{ savedColors, saveColor, deleteColor }}>
      {children}
    </SavedColorsContext.Provider>
  )
}

export function useSavedColors() {
  const context = useContext(SavedColorsContext)
  if (!context) throw new Error('useSavedColors must be used inside SavedColorsProvider')
  return context
}
