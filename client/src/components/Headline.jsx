import { useEffect, useRef } from 'react'
import { HEADLINE } from '../data'

const REST = { width: 108, weight: 760 }

// The font can change width and weight smoothly, so letters swell near the cursor
export default function Headline({ id }) {
  const ref = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const title = ref.current
    const letters = [...title.querySelectorAll('i')].map((el, n) => ({ el, wait: n * 45, width: 75, weight: 250 }))
    const began = performance.now()
    let mouse = null
    let frame = 0

    const set = (l) => { l.el.style.fontVariationSettings = `'wdth' ${l.width.toFixed(1)}, 'wght' ${l.weight.toFixed(0)}` }

    const tick = (now) => {
      // Read every position first, then write, so the browser lays out once
      const goals = letters.map((l) => {
        if (now - began < l.wait) return null
        if (!mouse) return REST
        const box = l.el.getBoundingClientRect()
        const gap = Math.hypot(box.left + box.width / 2 - mouse.x, (box.top + box.height / 2 - mouse.y) * 0.8)
        const near = Math.exp(-((gap / 130) ** 2))
        return { width: 92 + 33 * near, weight: 600 + 200 * near }
      })
      let busy = false
      letters.forEach((l, n) => {
        const goal = goals[n]
        if (!goal) { busy = true; return }
        const change = goal.width - l.width
        if (Math.abs(change) < 0.15 && Math.abs(goal.weight - l.weight) < 1.5) return
        busy = true
        l.width += change * 0.13
        l.weight += (goal.weight - l.weight) * 0.13
        set(l)
      })
      frame = busy ? requestAnimationFrame(tick) : 0
    }
    const wake = () => { if (!frame) frame = requestAnimationFrame(tick) }
    const move = (e) => { if (e.pointerType === 'mouse') { mouse = { x: e.clientX, y: e.clientY }; wake() } }
    const leave = () => { mouse = null; wake() }

    letters.forEach(set)
    wake()
    title.addEventListener('pointermove', move)
    title.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(frame)
      title.removeEventListener('pointermove', move)
      title.removeEventListener('pointerleave', leave)
      letters.forEach((l) => l.el.removeAttribute('style'))
    }
  }, [])

  return (
    <h1 id={id} ref={ref} aria-label={HEADLINE.join(' ')}>
      {HEADLINE.map((line) => (
        <span key={line} aria-hidden="true">
          {[...line].map((c, n) => (c === ' ' ? ' ' : <i key={n}>{c}</i>))}
        </span>
      ))}
    </h1>
  )
}
