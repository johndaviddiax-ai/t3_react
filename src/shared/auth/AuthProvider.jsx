import { useState } from 'react'
import { AuthContext } from './AuthContext.jsx'
import { api } from '../services/api.js'

const SESSION_KEY = 'da_session'

const read = (storage, key, fallback) => {
  try {
    const value = storage.getItem(key)
    return value ? JSON.parse(value) : fallback
  } catch {
    return fallback
  }
}

const safe = (action) => {
  try {
    action()
  } catch {
    // almacenamiento no disponible
  }
}

export const AuthProvider = ({ children }) => {
  // "Recordarme" guarda la sesión en localStorage; si no, solo dura la pestaña.
  const [user, setUser] = useState(() => read(localStorage, SESSION_KEY, null) ?? read(sessionStorage, SESSION_KEY, null))

  const login = async ({ email, password, role, remember }) => {
    const res = await api('/api/login', { email, password })
    if (!res.ok) return { ok: false, code: res.data.code, error: res.data.error }

    const found = res.data.user
    if (found.role !== role) {
      const label = found.role === 'admin' ? 'Administrador' : 'Cliente'
      return { ok: false, code: 'wrong_role', error: `Esta cuenta es de tipo ${label}. Cambia el rol e inténtalo de nuevo` }
    }

    safe(() => (remember ? localStorage : sessionStorage).setItem(SESSION_KEY, JSON.stringify(found)))
    setUser(found)
    return { ok: true, user: found }
  }

  // Registrar NO inicia sesión: la persona debe iniciar sesión después.
  const register = async ({ name, email, password, confirm }) => {
    const res = await api('/api/register', { name, email, password, confirm })
    if (!res.ok) return { ok: false, error: res.data.error }
    return { ok: true }
  }

  const logout = () => {
    safe(() => localStorage.removeItem(SESSION_KEY))
    safe(() => sessionStorage.removeItem(SESSION_KEY))
    setUser(null)
  }

  return <AuthContext.Provider value={{ user, login, register, logout }}>{children}</AuthContext.Provider>
}