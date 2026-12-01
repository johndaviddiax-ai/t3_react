const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:4000').replace(/\/$/, '')

export const api = async (path, body) => {
  try {
    const res = await fetch(`${API_URL}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    const data = await res.json().catch(() => ({}))
    return { ok: res.ok, data }
  } catch {
    return {
      ok: false,
      data: { error: 'No se pudo conectar con el servidor. Si es la primera vez, espera un minuto e inténtalo de nuevo.' },
    }
  }
}
