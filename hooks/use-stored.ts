import { useCallback, useSyncExternalStore } from "react"

// Holds values for the current page view when localStorage is blocked.
const memory = new Map<string, string>()
const listeners = new Set<() => void>()

function read(key: string) {
  try {
    return localStorage.getItem(key) ?? memory.get(key) ?? null
  } catch {
    return memory.get(key) ?? null
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  window.addEventListener("storage", listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener("storage", listener)
  }
}

/**
 * A localStorage value that stays in sync across components and tabs.
 * It is `undefined` during server rendering and hydration, `null` when unset.
 */
export function useStored(key: string) {
  const value = useSyncExternalStore<string | null | undefined>(
    subscribe,
    () => read(key),
    () => undefined
  )

  const setValue = useCallback(
    (next: string) => {
      memory.set(key, next)
      try {
        localStorage.setItem(key, next)
      } catch {
        // Storage is blocked; `memory` keeps the value.
      }
      listeners.forEach((listener) => listener())
    },
    [key]
  )

  return [value, setValue] as const
}
