import { createContext, useContext } from 'react'
import { useParams } from 'react-router-dom'

const SessionContext = createContext()

export function SessionProvider({ children }) {
  const { sessionId } = useParams()

  const buildPath = (path) => `/${sessionId}${path === '/' ? '' : path}`

  return (
    <SessionContext.Provider value={{ sessionId, buildPath }}>
      {children}
    </SessionContext.Provider>
  )
}

export function useSession() {
  return useContext(SessionContext)
}
