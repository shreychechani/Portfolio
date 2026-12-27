import { useEffect, useRef } from 'react'

export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches

export function seeded(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return s / 2147483647
  }
}

const STEP = 1 / 120

// Runs a small simulation on a canvas. It only works while it is on screen and moving,
// so a page full of them stays light. make() returns { size, step, draw, start }.
export function useSim(ref, make) {
  const api = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const sim = make()
    let frame = 0, last = 0, spare = 0, w = 0, h = 0, seen = false, started = false

    const paint = () => { ctx.clearRect(0, 0, w, h); sim.draw(ctx) }
    const tick = (now) => {
      spare = Math.min(spare + (now - last) / 1000, 0.05)
      last = now
      let busy = true
      while (spare >= STEP) { busy = sim.step(STEP); spare -= STEP }
      paint()
      frame = busy && seen ? requestAnimationFrame(tick) : 0
    }
    const wake = () => {
      if (!w) return
      if (calm()) {
        // No movement: work out where everything ends up, then show that
        for (let i = 0; i < 1800 && sim.step(STEP); i++);
        paint()
      } else if (!frame && seen) {
        last = performance.now()
        frame = requestAnimationFrame(tick)
      }
    }
    const fit = () => {
      const box = canvas.getBoundingClientRect()
      if (!box.width || (box.width === w && box.height === h)) return
      w = box.width; h = box.height
      const dpr = Math.min(devicePixelRatio, 2)
      canvas.width = w * dpr; canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const css = getComputedStyle(canvas)
      sim.size(w, h, css)
      paint()
      wake()
    }
    const recolour = () => { sim.size(w, h, getComputedStyle(canvas)); paint() }

    const sizes = new ResizeObserver(fit)
    sizes.observe(canvas)
    const theme = new MutationObserver(recolour)
    theme.observe(document.documentElement, { attributeFilter: ['data-theme'] })
    const view = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting
      if (!seen) return
      if (!started) { started = true; sim.start?.() }
      wake()
    }, { threshold: 0.25 })
    view.observe(canvas)
    document.fonts?.ready.then(() => { if (w) paint() })
    api.current = { sim, wake }
    return () => { cancelAnimationFrame(frame); sizes.disconnect(); theme.disconnect(); view.disconnect() }
  }, [ref, make])

  return api
}
