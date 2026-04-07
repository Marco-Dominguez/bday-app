import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useSession } from './SessionContext'
import { getSession, updateSession } from '../service/sessionService'

const DiscoveryContext = createContext()

const SECTIONS = ['gifts', 'letter', 'vinyl', 'cake', 'pijamada']

function loadVisited(sessionId) {
  try {
    return new Set(JSON.parse(localStorage.getItem(`visited_${sessionId}`) || '[]'))
  } catch {
    return new Set()
  }
}

function saveVisited(sessionId, set) {
  localStorage.setItem(`visited_${sessionId}`, JSON.stringify([...set]))
}

const ROUTE_TO_KEY = {
  '/gifts': 'gifts',
  '/letter': 'letter',
  '/vinyl': 'vinyl',
  '/cake': 'cake',
  '/portfolio': 'gifts',
  '/pijamada': 'pijamada',
}

export function DiscoveryProvider({ children }) {
  const { sessionId } = useSession()
  const [discovered, setDiscovered] = useState({ gifts: false, letter: false, vinyl: false, cake: false, pijamada: false })
  const [unwrapped, setUnwrapped] = useState(false)
  const [loading, setLoading] = useState(true)
  const [visited, setVisited] = useState(() => loadVisited(sessionId))

  useEffect(() => {
    let cancelled = false
    getSession(sessionId).then(data => {
      if (cancelled) return
      setUnwrapped(data.unwrapped)
      setDiscovered(prev => ({
        ...prev,
        ...data.discovered,
      }))
      setLoading(false)
    }).catch(err => {
      console.error('Failed to load session:', err)
      if (!cancelled) setLoading(false)
    })
    return () => { cancelled = true }
  }, [sessionId])

  const discover = useCallback((key) => {
    setDiscovered(prev => {
      const next = { ...prev, [key]: true }
      updateSession(sessionId, { discovered: next }).catch(console.error)
      return next
    })
  }, [sessionId])

  const handleUnwrap = useCallback(() => {
    setUnwrapped(true)
    updateSession(sessionId, { unwrapped: true }).catch(console.error)
  }, [sessionId])

  const visit = useCallback((key) => {
    setVisited(prev => {
      if (prev.has(key)) return prev
      const next = new Set(prev)
      next.add(key)
      saveVisited(sessionId, next)
      return next
    })
  }, [sessionId])

  const isDiscovered = (key) => discovered[key]
  const isVisited = (key) => visited.has(key)
  const discoveredCount = Object.values(discovered).filter(Boolean).length
  const allDiscovered = discoveredCount === SECTIONS.length

  return (
    <DiscoveryContext.Provider value={{ discovered, discover, isDiscovered, discoveredCount, allDiscovered, ROUTE_TO_KEY, unwrapped, handleUnwrap, loading, visit, isVisited }}>
      {children}
    </DiscoveryContext.Provider>
  )
}

export function useDiscovery() {
  return useContext(DiscoveryContext)
}

export function useRequireDiscovery() {
  const { isDiscovered, ROUTE_TO_KEY, visit } = useDiscovery()
  const { buildPath } = useSession()
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const pagePath = location.pathname || '/'
    const key = ROUTE_TO_KEY[pagePath]
    if (key && !isDiscovered(key)) {
      navigate(buildPath('/'), { replace: true })
    } else if (key) {
      visit(key)
    }
  }, [location.pathname, isDiscovered, navigate, buildPath, ROUTE_TO_KEY, visit])
}
