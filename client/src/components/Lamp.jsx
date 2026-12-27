import { useEffect, useRef, useState } from 'react'
import on from '../assets/real/lamp-on.webp'
import off from '../assets/real/lamp-off.webp'
import bead from '../assets/real/bead.webp'

// The light and dark switch: a hanging lamp with a cord you can tap or pull.
// Lamp on is the light theme. The beam and stars it controls are in Hero.jsx.

const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const POINTS = 7
const STEP = 1 / 120

// Sizes in px: how far the lamp hangs, the shade's scale and the cord's length
const ROOMY = { drop: 8, scale: 1, cord: 40, knob: 9 }
const PHONE = { drop: 2, scale: 0.86, cord: 32, knob: 9 }

function makeLamp({ svg, swing, cord, knob }) {
  const beam = document.getElementById('lamp-beam')
  const roomy = matchMedia('(min-width: 701px)')
  let size, points, frame = 0, last = 0, spare = 0
  let angle = 0, spin = 0, dip = 0, dipSpeed = 0
  let held = null

  // Where the cord is tied, which moves as the lamp swings
  const tie = () => {
    const x = 32 * size.scale
    const y = size.drop + dip + 98 * size.scale
    return { x: x * Math.cos(angle) - y * Math.sin(angle), y: x * Math.sin(angle) + y * Math.cos(angle) }
  }

  const draw = () => {
    const deg = (angle * 180) / Math.PI
    swing.setAttribute('transform', `rotate(${deg}) translate(0 ${size.drop + dip}) scale(${size.scale})`)
    const p = points
    let d = `M${p[0].x} ${p[0].y}`
    for (let i = 1; i < POINTS - 1; i++) d += `Q${p[i].x} ${p[i].y} ${(p[i].x + p[i + 1].x) / 2} ${(p[i].y + p[i + 1].y) / 2}`
    cord.setAttribute('d', `${d}L${p[POINTS - 1].x} ${p[POINTS - 1].y}`)
    knob.setAttribute('transform', `translate(${p[POINTS - 1].x} ${p[POINTS - 1].y}) scale(${size.knob})`)
    if (beam) beam.style.transform = `rotate(${deg}deg)`
  }

  const step = () => {
    const end = points[POINTS - 1]
    const stretch = held ? Math.max(0, held.y - tie().y - size.cord) : 0
    spin += (-24 * Math.sin(angle) - 1.15 * spin + (held ? -held.x * 0.12 : 0)) * STEP
    angle += spin * STEP
    dipSpeed += (-190 * (dip - stretch * 0.22) - 11 * dipSpeed) * STEP
    dip += dipSpeed * STEP

    for (const q of points) {
      const vx = (q.x - q.px) * 0.988
      const vy = (q.y - q.py) * 0.988
      q.px = q.x; q.py = q.y
      q.x += vx; q.y += vy + 2400 * STEP * STEP
    }
    const start = tie()
    // While it is held the cord stretches a little, then springs back
    const reach = held ? Math.hypot(held.x - start.x, held.y - start.y) : 0
    const link = Math.max(size.cord, reach) / (POINTS - 1)
    for (let k = 0; k < 12; k++) {
      points[0].x = start.x; points[0].y = start.y
      if (held) { end.x = held.x; end.y = held.y }
      for (let i = 1; i < POINTS; i++) {
        const a = points[i - 1], b = points[i]
        const dx = b.x - a.x, dy = b.y - a.y
        const far = Math.hypot(dx, dy) || 1
        const fix = (far - link) / far / 2
        a.x += dx * fix; a.y += dy * fix
        b.x -= dx * fix; b.y -= dy * fix
      }
    }
    points[0].x = start.x; points[0].y = start.y
  }

  const resting = () => {
    const end = points[POINTS - 1]
    return !held && Math.abs(angle) < 0.002 && Math.abs(spin) < 0.01 && Math.abs(dip) < 0.1 && Math.abs(dipSpeed) < 0.5 &&
      Math.hypot(end.x - end.px, end.y - end.py) < 0.01
  }

  const tick = (now) => {
    spare = Math.min(spare + (now - last) / 1000, 0.05)
    last = now
    while (spare >= STEP) { step(); spare -= STEP }
    draw()
    frame = resting() ? 0 : requestAnimationFrame(tick)
  }
  const wake = () => {
    if (frame || still()) return
    last = performance.now()
    frame = requestAnimationFrame(tick)
  }

  const place = () => {
    size = roomy.matches ? ROOMY : PHONE
    angle = spin = dip = dipSpeed = 0
    const s = tie()
    points = Array.from({ length: POINTS }, (_, i) => {
      const y = s.y + (size.cord * i) / (POINTS - 1)
      return { x: s.x, y, px: s.x, py: y }
    })
    draw()
    const box = svg.getBoundingClientRect()
    beam?.parentElement.style.setProperty('--lamp-x', `${box.left + scrollX}px`)
    beam?.parentElement.style.setProperty('--lamp-y', `${size.drop + 112 * size.scale}px`)
    beam?.parentElement.style.setProperty('--lamp-w', `${36 * size.scale}px`)
  }

  let y = scrollY
  const onScroll = () => {
    const moved = scrollY - y
    y = scrollY
    if (y < 400) { spin += Math.max(-0.35, Math.min(0.35, moved * 0.012)); wake() }
  }

  place()
  addEventListener('resize', place)
  addEventListener('scroll', onScroll, { passive: true })
  // It drops in from the ceiling, so people notice it can move
  if (!still()) { dip = -110; spin = 1.1; wake() }

  return {
    knob: () => points[POINTS - 1],
    stretch: () => (held ? Math.hypot(held.x - tie().x, held.y - tie().y) - size.cord : 0),
    hold: (at) => { held = at; wake() },
    push: (by) => { spin += by; wake() },
    stop: () => {
      cancelAnimationFrame(frame)
      removeEventListener('resize', place)
      removeEventListener('scroll', onScroll)
    },
  }
}

// The same spread of light for browsers without view transitions, such as older iPhones
function wash(x, y, far, next, swap) {
  const light = document.body.appendChild(document.createElement('div'))
  light.className = 'wash'
  light.style.background = next === 'dark' ? '#0b1730' : '#f5f8fc'
  light.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${far}px at ${x}px ${y}px)`] }, { duration: 480, easing: 'cubic-bezier(0.3, 0, 0.2, 1)', fill: 'both' })
    .finished.then(() => { swap(); return light.animate({ opacity: [1, 0] }, { duration: 320, fill: 'both' }).finished })
    .finally(() => light.remove())
}

// Light spreads out from the bulb when it turns on, and shrinks back into it when it turns off
function spread(bulb, next, swap) {
  const box = bulb.getBoundingClientRect()
  const x = box.left + box.width / 2
  const y = box.top + box.height / 2
  const far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
  if (!document.startViewTransition) return wash(x, y, far, next, swap)
  const root = document.documentElement
  const small = `circle(0 at ${x}px ${y}px)`
  const full = `circle(${far}px at ${x}px ${y}px)`
  const off = next === 'dark'
  root.dataset.lights = next
  const turn = document.startViewTransition(swap)
  turn.ready.then(() => {
    root.animate(
      { clipPath: off ? [full, small] : [small, full] },
      { duration: 750, easing: off ? 'cubic-bezier(0.5, 0, 0.3, 1)' : 'cubic-bezier(0.3, 0, 0.2, 1)', fill: 'both', pseudoElement: `::view-transition-${off ? 'old' : 'new'}(root)` },
    )
  }).catch(() => { /* skipped, for example when the tab is hidden */ })
  turn.finished.finally(() => { delete root.dataset.lights })
}

export default function Lamp() {
  // index.html sets data-theme before first paint, so read it from there
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme)
  const next = theme === 'dark' ? 'light' : 'dark'
  const svg = useRef(null), swing = useRef(null), cord = useRef(null), knob = useRef(null), bulb = useRef(null)
  const lamp = useRef(null)
  const drag = useRef(null)
  const pulling = useRef(false)

  useEffect(() => {
    lamp.current = makeLamp({ svg: svg.current, swing: swing.current, cord: cord.current, knob: knob.current })
    return () => lamp.current.stop()
  }, [])

  const swap = () => {
    document.documentElement.dataset.theme = next
    try { localStorage.setItem('portfolio-theme', next) } catch { /* private mode */ }
    setTheme(next)
    dispatchEvent(new Event('lamp')) // Headline.jsx answers with a wave through its letters
  }

  const change = () => (still() ? swap() : spread(bulb.current, next, swap))

  const release = () => {
    lamp.current.hold(null)
    lamp.current.push(next === 'dark' ? 1.5 : -1.5)
    change()
  }

  // A tap or the keyboard: the cord is pulled for them
  const tug = () => {
    if (still()) return change()
    if (pulling.current) return
    pulling.current = true
    const { x, y } = lamp.current.knob()
    const began = performance.now()
    const down = (now) => {
      const t = Math.min((now - began) / 170, 1)
      lamp.current.hold({ x: x - 3 * t, y: y + 24 * t * (2 - t) })
      if (t < 1) return requestAnimationFrame(down)
      pulling.current = false
      release()
    }
    requestAnimationFrame(down)
  }

  const point = (e) => {
    const box = svg.current.getBoundingClientRect()
    return { x: e.clientX - box.left, y: e.clientY - box.top }
  }
  const onPointerDown = (e) => {
    if (still() || pulling.current || e.button) return
    e.currentTarget.setPointerCapture(e.pointerId)
    const at = point(e), end = lamp.current.knob()
    drag.current = { from: at, dx: end.x - at.x, dy: end.y - at.y, moved: false }
  }
  const onPointerMove = (e) => {
    const d = drag.current
    if (!d) return
    const at = point(e)
    if (!d.moved && Math.hypot(at.x - d.from.x, at.y - d.from.y) < 6) return
    d.moved = true
    // Pull as far as you like: the cord gives less and less
    const pull = Math.max(0, at.y - d.from.y)
    lamp.current.hold({ x: d.from.x + d.dx + (at.x - d.from.x) * 0.7, y: d.from.y + d.dy + Math.min(at.y - d.from.y, 0) + 90 * (1 - Math.exp(-pull / 90)) })
  }
  const letGo = (e) => {
    const d = drag.current
    if (!d?.moved) return
    const pulled = e.type === 'pointerup' && lamp.current.stretch() > 10
    if (pulled) release()
    else lamp.current.hold(null)
  }
  const onClick = () => {
    const dragged = drag.current?.moved
    drag.current = null
    if (!dragged) tug()
  }
  const onPointerEnter = (e) => {
    if (e.pointerType === 'mouse' && !drag.current) lamp.current.push(Math.max(-0.7, Math.min(0.7, -e.movementX * 0.08)))
  }

  return (
    <div className="lamp">
      <button
        type="button" aria-label={`Switch to ${next} theme`} title={next === 'dark' ? 'Pull for dark mode' : 'Pull for light mode'}
        onClick={onClick} onPointerDown={onPointerDown} onPointerMove={onPointerMove}
        onPointerUp={letGo} onPointerCancel={letGo} onPointerEnter={onPointerEnter}
      >
        <svg ref={svg} width="1" height="1" aria-hidden="true">
          <g ref={swing}>
            <path className="lamp-wire" d="M0 -360V-98" />
            <image href={off} x="-67" y="-98" width="134" height="215" />
            <image className="lamp-on" href={on} x="-67" y="-98" width="134" height="215" />
            <circle ref={bulb} cx="0" cy="104" r="8" fill="none" />
          </g>
          <path ref={cord} className="lamp-cord" />
          <g ref={knob}><image href={bead} x="-1" y="-1" width="2" height="2" /></g>
        </svg>
      </button>
    </div>
  )
}
