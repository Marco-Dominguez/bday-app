import { apiFetch } from './api'

export function getPijamada(sessionId) {
  return apiFetch(`/api/pijamada/${sessionId}`)
}

export function updatePijamada(sessionId, data) {
  return apiFetch(`/api/pijamada/${sessionId}`, {
    method: 'PUT',
    body: data,
  })
}
