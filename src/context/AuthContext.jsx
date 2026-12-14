import { createContext, useContext, useState } from 'react'

const AUTH_STORAGE_KEY = 'hdt_auth_session'
const AuthContext = createContext(null)

function readStoredSession() {
  try {
    const raw = sessionStorage.getItem(AUTH_STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredSession)

  const login = ({ email, name } = {}) => {
    const cleanEmail = String(email || 'admin@hdt.local').trim()
    const displayName =
      String(name || '').trim() || cleanEmail.split('@')[0] || 'Admin'
    const sessionUser = {
      email: cleanEmail,
      name: displayName,
      role: 'admin',
      loggedInAt: new Date().toISOString(),
    }

    sessionStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(sessionUser))
    setUser(sessionUser)
    return sessionUser
  }

  const logout = () => {
    sessionStorage.removeItem(AUTH_STORAGE_KEY)
    setUser(null)
  }

  const value = {
    user,
    isAuthenticated: Boolean(user),
    login,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
