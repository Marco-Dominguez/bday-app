import { createContext, useContext, useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

const DiscoveryContext = createContext()

const SECTIONS = ['gifts', 'letter', 'vinyl', 'cake', 'pijamada']

const ROUTE_TO_KEY = {
  '/gifts': 'gifts',
  '/letter': 'letter',
  '/vinyl': 'vinyl',
  '/cake': 'cake',
  '/portfolio': 'gifts',
  '/gift-reveal': 'gifts',
  '/pijamada': 'pijamada',
}

export function DiscoveryProvider({ children }) {
  const [discovered, setDiscovered] = useState(() => {
    try {
      const saved = localStorage.getItem('curator-discovered')
      if (saved) return JSON.parse(saved)
    } catch {}
    return { gifts: false, letter: false, vinyl: false, cake: false, pijamada: false }
  })

  useEffect(() => {
    localStorage.setItem('curator-discovered', JSON.stringify(discovered))
  }, [discovered])

  const discover = (key) => {
    setDiscovered(prev => ({ ...prev, [key]: true }))
  }

  const isDiscovered = (key) => discovered[key]
  const discoveredCount = Object.values(discovered).filter(Boolean).length
  const allDiscovered = discoveredCount === SECTIONS.length

  return (
    <DiscoveryContext.Provider value={{ discovered, discover, isDiscovered, discoveredCount, allDiscovered, ROUTE_TO_KEY }}>
      {children}
    </DiscoveryContext.Provider>
  )
}

export function useDiscovery() {
  return useContext(DiscoveryContext)
}

export function useRequireDiscovery() {
  const { isDiscovered, ROUTE_TO_KEY } = useDiscovery()
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const key = ROUTE_TO_KEY[location.pathname]
    if (key && !isDiscovered(key)) {
      navigate('/', { replace: true })
    }
  }, [location.pathname, isDiscovered, navigate, ROUTE_TO_KEY])
}
