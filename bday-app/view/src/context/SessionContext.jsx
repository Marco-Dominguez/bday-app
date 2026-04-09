import { createContext, useContext, useRef } from 'react'
import { useSearchParams, useLocation, Navigate } from 'react-router-dom'

const SessionContext = createContext()

const GUID_RE = /^[0-9a-zA-Z]{8}-[0-9a-zA-Z]{4}-[0-9a-zA-Z]{4}-[0-9a-zA-Z]{4}-[0-9a-zA-Z]{12}$/

export function SessionGuard({ children }) {
  const [searchParams] = useSearchParams()
  const location = useLocation()
  const generatedId = useRef(null)
  const id = searchParams.get('id')

  if (!id || !GUID_RE.test(id)) {
    if (!generatedId.current) generatedId.current = crypto.randomUUID()
    return <Navigate to={`${location.pathname}?id=${generatedId.current}`} replace />
  }

  return <SessionProvider sessionId={id}>{children}</SessionProvider>
}

export function SessionProvider({ sessionId, children }) {
  const buildPath = (path) => {
    const base = path === '/' ? '/' : path
    return `${base}${base.includes('?') ? '&' : '?'}id=${sessionId}`
  }

  return (
    <SessionContext.Provider value={{ sessionId, buildPath }}>
      {children}
    </SessionContext.Provider>
  )
}

export function useSession() {
  return useContext(SessionContext)
}
