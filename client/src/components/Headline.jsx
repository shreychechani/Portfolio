import { useEffect, useRef } from 'react'

const REST = { width: 108, weight: 760 }

// The font can change width and weight smoothly, so letters swell near the cursor or a finger,
// and a wave runs through them when the lamp is switched
export default function Headline({ id, lines }) {
  const ref = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const title = ref.current
    const letters = [...title.querySelectorAll('i')].map((el, n) => ({ el, n, wait: n * 45, width: 75, weight: 250 }))
    const began = performance.now()
    let mouse = null
    let wave = 0
    let frame = 0

    const set = (l) => { l.el.style.fontVariationSettings = `'wdth' ${l.width.toFixed(1)}, 'wght' ${l.weight.toFixed(0)}` }

    const tick = (now) => {
      // Read every position first, then write, so the browser lays out once
      const goals = letters.map((l) => {
        if (now - began < l.wait) return null
        // It starts at the right, where the lamp hangs
        const front = ((now - wave) / 900) * (letters.length + 6) - 3
        const swept = wave ? Math.exp(-((front - (letters.length - 1 - l.n)) ** 2) / 5) : 0
        if (!mouse) return { width: REST.width + 16 * swept, weight: REST.weight - 420 * swept }
        const box = l.el.getBoundingClientRect()
        const gap = Math.hypot(box.left + box.width / 2 - mouse.x, (box.top + box.height / 2 - mouse.y) * 0.8)
        const near = Math.exp(-((gap / 130) ** 2))
        return { width: 92 + 33 * near, weight: 600 + 200 * near }
      })
      if (wave && now - wave > 1100) wave = 0
      let busy = wave > 0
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
    const move = (e) => { mouse = { x: e.clientX, y: e.clientY }; wake() }
    const leave = () => { mouse = null; wake() }

    letters.forEach(set)
    wake()
    const sweep = () => { wave = performance.now(); wake() }
    const places = ['pointerdown', 'pointermove'], ends = ['pointerleave', 'pointercancel']
    places.forEach((name) => title.addEventListener(name, move))
    ends.forEach((name) => title.addEventListener(name, leave))
    addEventListener('lamp', sweep)
    return () => {
      cancelAnimationFrame(frame)
      places.forEach((name) => title.removeEventListener(name, move))
      ends.forEach((name) => title.removeEventListener(name, leave))
      removeEventListener('lamp', sweep)
      letters.forEach((l) => l.el.removeAttribute('style'))
    }
  }, [])

  return (
    <h1 id={id} ref={ref} aria-label={lines.join(' ')}>
      {lines.map((line) => (
        <span key={line} aria-hidden="true">
          {[...line].map((c, n) => (c === ' ' ? ' ' : <i key={n}>{c}</i>))}
        </span>
      ))}
    </h1>
  )
}
