import { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react'

const AuthContext = createContext(null)

const USERS_KEY = 'registeredUsers'
const SESSION_KEY = 'loggedInUser'

function loadRegisteredUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function saveRegisteredUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

function loadSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [hydrated, setHydrated] = useState(false)

  // Restore session on first load
  useEffect(() => {
    setUser(loadSession())
    setHydrated(true)
  }, [])

  const signup = useCallback((name, email, password) => {
    const users = loadRegisteredUsers()
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      return { ok: false, message: 'An account with this email already exists.' }
    }
    users.push({ name, email, password })
    saveRegisteredUsers(users)
    return { ok: true }
  }, [])

  const login = useCallback((email, password) => {
    const users = loadRegisteredUsers()
    const found = users.find(
      (u) =>
        u.email.toLowerCase() === email.toLowerCase() && u.password === password
    )
    if (!found) {
      return { ok: false, message: 'Invalid email or password.' }
    }
    const session = { name: found.name, email: found.email }
    localStorage.setItem(SESSION_KEY, JSON.stringify(session))
    setUser(session)
    return { ok: true }
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem(SESSION_KEY)
    setUser(null)
  }, [])

  const value = useMemo(
    () => ({
      user,
      hydrated,
      isAuthenticated: Boolean(user),
      signup,
      login,
      logout,
    }),
    [user, hydrated, signup, login, logout]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return ctx
}
