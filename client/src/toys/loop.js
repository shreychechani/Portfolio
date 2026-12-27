import { useEffect, useRef, useState, useSyncExternalStore } from 'react'

export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches

// One pause button stops every project on the page
let paused = false
const listeners = new Set()
export const isPaused = () => paused
export const onPause = (f) => { listeners.add(f); return () => listeners.delete(f) }
export const setPaused = (next) => { paused = next; listeners.forEach((f) => f()) }
export const usePaused = () => useSyncExternalStore(onPause, isPaused)

// True while enough of the element is on screen
export function useSeen(ref, enough = 0.15) {
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const view = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: enough })
    view.observe(ref.current)
    return () => view.disconnect()
  }, [ref, enough])
  return seen
}

// Runs next() after ms, again for every new key, but only while the project is on screen
export function useAuto(ref, key, ms, next) {
  const seen = useSeen(ref), stopped = usePaused()
  const latest = useRef(next)
  useEffect(() => { latest.current = next })
  useEffect(() => {
    if (!seen || stopped || calm()) return
    const timer = setTimeout(() => latest.current(), ms)
    return () => clearTimeout(timer)
  }, [seen, stopped, key, ms])
  return seen && !stopped
}
