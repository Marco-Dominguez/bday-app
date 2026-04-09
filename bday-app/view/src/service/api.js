const API_BASE = import.meta.env.PROD ? 'https://bday-api.onrender.com' : ''

export async function apiFetch(path, { body, ...options } = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
    ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
  })
  if (!res.ok) throw new Error(`API error: ${res.status}`)
  return res.json()
}
