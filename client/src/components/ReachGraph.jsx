import { useEffect, useRef, useState } from 'react'
import { drawGraph, readColours } from './drawGraph'
import { pathTo } from './graphLayout'

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function ReachGraph() {
  const canvasRef = useRef(null)
  const live = useRef({ traced: false, picked: null, redraw: () => {} })
  const [traced, setTraced] = useState(calm)
  const [picked, setPicked] = useState(null)

  useEffect(() => {
    if (calm()) return
    const t = setTimeout(() => setTraced(true), 1500)
    return () => clearTimeout(t)
  }, [])

  // The animation loop reads the latest state from here
  useEffect(() => {
    live.current.traced = traced
    live.current.picked = picked
    live.current.redraw()
  }, [traced, picked])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const state = live.current
    const still = calm()
    let colour = readColours()
    let size = { w: 0, h: 0 }
    let turn = 0.45
    let tilt = 0.16
    let spin = 0
    let lit = still ? 1 : 0
    let since = still ? 99 : 0
    let hits = []
    let drag = null
    let frame = 0
    let last = 0

    const paint = (clock) => {
      if (!size.w) return
      hits = drawGraph(ctx, {
        ...size, turn, tilt, lit, since, clock, moving: !still, picked: state.picked,
        path: state.picked && state.picked[0] === 'w' ? pathTo(state.picked) : [],
      }, colour)
    }

    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (!drag) {
        spin *= 0.94
        turn += (state.picked ? 0 : 0.13 * dt) + spin
      }
      lit += ((state.traced ? 1 : 0) - lit) * Math.min(1, dt * 5)
      since = state.traced ? since + dt : 0
      paint(now / 1000)
      frame = requestAnimationFrame(tick)
    }
    const start = () => {
      if (still || frame) return
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }
    const stop = () => { cancelAnimationFrame(frame); frame = 0 }

    state.redraw = () => {
      if (!still) return
      lit = state.traced ? 1 : 0
      since = state.traced ? 99 : 0
      paint(0)
    }

    const resize = new ResizeObserver(([entry]) => {
      const { width: w, height: h } = entry.contentRect
      const ratio = Math.min(2, window.devicePixelRatio || 1)
      canvas.width = Math.round(w * ratio)
      canvas.height = Math.round(h * ratio)
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      size = { w, h }
      paint(0)
    })
    resize.observe(canvas)
    const seen = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()))
    seen.observe(canvas)
    const theme = new MutationObserver(() => { colour = readColours(); paint(0) })
    theme.observe(document.documentElement, { attributes: true })

    const nearest = (e) => {
      const box = canvas.getBoundingClientRect()
      const x = e.clientX - box.left
      const y = e.clientY - box.top
      let best = null
      for (const hit of hits) {
        const gap = Math.hypot(hit.x - x, hit.y - y) - hit.near * 6
        if (gap < 20 && (!best || gap < best.gap)) best = { id: hit.id, gap }
      }
      return best && best.id
    }
    const down = (e) => {
      drag = { x: e.clientX, y: e.clientY, moved: 0 }
      canvas.setPointerCapture(e.pointerId)
    }
    const move = (e) => {
      if (drag) {
        const dx = e.clientX - drag.x
        const dy = e.clientY - drag.y
        drag = { x: e.clientX, y: e.clientY, moved: drag.moved + Math.abs(dx) + Math.abs(dy) }
        spin = dx * 0.006
        turn += spin
        tilt = Math.max(-0.9, Math.min(0.9, tilt + dy * 0.004))
        if (still) paint(0)
      } else if (e.pointerType === 'mouse') setPicked(nearest(e))
    }
    const up = (e) => {
      if (drag && drag.moved < 6) setPicked(nearest(e))
      drag = null
    }
    const leave = () => { if (!drag) setPicked(null) }
    const cancel = () => { drag = null }
    const events = { pointerdown: down, pointermove: move, pointerup: up, pointerleave: leave, pointercancel: cancel }
    for (const [name, fn] of Object.entries(events)) canvas.addEventListener(name, fn)

    return () => {
      stop()
      resize.disconnect()
      seen.disconnect()
      theme.disconnect()
      state.redraw = () => {}
      for (const [name, fn] of Object.entries(events)) canvas.removeEventListener(name, fn)
    }
  }, [])

  const show = (value) => { setTraced(value); setPicked(null) }

  let caption = traced
    ? 'Ravel, my main project, traces every warning back to a public route. Only 7 connect, and those are the 7 real bugs.'
    : 'A security scanner reports 60 warnings and treats them all alike.'
  if (picked) {
    caption = picked[0] === 'w'
      ? `Real: outside input gets here in ${pathTo(picked).length - 1} calls from a public route.`
      : 'Noise: no public route leads to this one.'
  }

  return (
    <figure className="graph">
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="A rotating 3D call graph with 60 security warnings. Threads from three public routes reach only 7 of them."
      />
      <figcaption>
        <div className="switch" role="group" aria-label="Graph view">
          <button type="button" aria-pressed={!traced} onClick={() => show(false)}>All 60 warnings</button>
          <button type="button" aria-pressed={traced} onClick={() => show(true)}>The 7 that matter</button>
        </div>
        <p aria-live="polite">{caption}</p>
      </figcaption>
    </figure>
  )
}
