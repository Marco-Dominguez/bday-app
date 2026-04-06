import { apiFetch } from './api'

export function getSession(sessionId) {
  return apiFetch(`/api/session/${sessionId}`)
}

export function updateSession(sessionId, data) {
  return apiFetch(`/api/session/${sessionId}`, {
    method: 'PUT',
    body: data,
  })
}
