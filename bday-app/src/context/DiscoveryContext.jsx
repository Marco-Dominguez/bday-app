import { createContext, useContext, useState } from 'react'

const DiscoveryContext = createContext()

const SECTIONS = ['gifts', 'letter', 'vinyl', 'cake']

export function DiscoveryProvider({ children }) {
  const [discovered, setDiscovered] = useState({
    gifts: false,
    letter: false,
    vinyl: false,
    cake: false,
  })

  const discover = (key) => {
    setDiscovered(prev => ({ ...prev, [key]: true }))
  }

  const isDiscovered = (key) => discovered[key]
  const discoveredCount = Object.values(discovered).filter(Boolean).length
  const allDiscovered = discoveredCount === SECTIONS.length

  return (
    <DiscoveryContext.Provider value={{ discovered, discover, isDiscovered, discoveredCount, allDiscovered }}>
      {children}
    </DiscoveryContext.Provider>
  )
}

export function useDiscovery() {
  return useContext(DiscoveryContext)
}
