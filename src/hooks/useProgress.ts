import { useState, useCallback } from 'react'

const KEY = 'progress'

function load(): string[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '[]')
  } catch {
    return []
  }
}

export function useProgress() {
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

  return { visited, markDone, isDone }
}
