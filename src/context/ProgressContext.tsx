import { createContext, useCallback, useContext, useState } from 'react'

const KEY = 'progress'

function load(): string[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '[]')
  } catch {
    return []
  }
}

interface ProgressContextValue {
  visited: string[]
  markDone: (path: string) => void
  isDone: (path: string) => boolean
}

const ProgressContext = createContext<ProgressContextValue | null>(null)

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [visited, setVisited] = useState<string[]>(load)

  const markDone = useCallback((path: string) => {
    setVisited(prev => {
      if (prev.includes(path)) return prev
      const next = [...prev, path]
      localStorage.setItem(KEY, JSON.stringify(next))
      return next
    })
  }, [])

  const isDone = useCallback((path: string) => visited.includes(path), [visited])

  return (
    <ProgressContext.Provider value={{ visited, markDone, isDone }}>
      {children}
    </ProgressContext.Provider>
  )
}

export function useProgress() {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider')
  return ctx
}
