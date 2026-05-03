import { useState, useEffect } from 'react'

/**
 * Read and parse JSON from localStorage, or return initialValue if missing/invalid.
 */
function readStorage(key, initialValue) {
  if (typeof window === 'undefined') return initialValue
  try {
    const raw = window.localStorage.getItem(key)
    if (raw === null) return initialValue
    return JSON.parse(raw)
  } catch {
    return initialValue
  }
}

/**
 * Keeps React state in sync with localStorage (JSON serialized).
 */
export function useLocalStorage(key, initialValue) {
  const [state, setState] = useState(() => readStorage(key, initialValue))

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(state))
    } catch (e) {
      console.error('useLocalStorage: failed to write', key, e)
    }
  }, [key, state])

  return [state, setState]
}
