import { apiFetch } from './api'

export function getGifts(sessionId) {
  return apiFetch(`/api/gifts/${sessionId}`)
}

export function updateGifts(sessionId, data) {
  return apiFetch(`/api/gifts/${sessionId}`, {
    method: 'PUT',
    body: data,
  })
}
