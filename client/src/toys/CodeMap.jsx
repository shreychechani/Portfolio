import { useCallback, useRef, useState } from 'react'
import graph from './ravel-graph.json'
import { calm } from './loop'
import Pause from './Pause'
import { useSim } from './useSim'

// Ravel: the real call graph and the real warnings from our benchmark run (two apps, 60 warnings).
// Only the position of each dot is chosen by hand.
const { nodes, edges, routes, finds } = graph
const CALL = 2
const STEPS = ['Scan', 'Map the code', 'Trace every route', 'Keep what’s reachable']
const LAST = [4.6, 4.8, 5.6]
const PER_PATH = 3.6
// The 7 real ones, a different function each time for as long as there is one
const KEPT = finds.map((f, i) => ({ i, on: f[0], kept: f[4] })).filter((f) => f.kept)
  .map((f, k, all) => ({ ...f, again: all.slice(0, k).filter((g) => g.on === f.on).length })).sort((a, b) => a.again - b.again).map((f) => f.i)
const FONT = "'Anek Latin Variable', system-ui, sans-serif"

const clamp = (v) => Math.max(0, Math.min(1, v))
const ease = (v) => { const t = clamp(v); return t * t * (3 - 2 * t) }
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t)
const ink = (c, a) => `rgba(${c.map(Math.round).join()},${a})`
const PLAIN = [112, 138, 190], BLUE = [122, 182, 255], AMBER = [255, 190, 70], RED = [255, 92, 56]

function makeMap(tell, bar) {
  let w = 0, h = 0, tall = false, clock = 0, phase = 0, at = 0, shown = 0, mine = -1, turn = 0, pull = 0, told = ''
  const spots = nodes.map(() => ({ x: 0, y: 0, k: 1 })), dots = finds.map(() => ({ x: 0, y: 0 }))
  const mates = {}
  finds.forEach((f, i) => { (mates[f[0]] ??= []).push(i) })

  const long = () => (phase < 3 ? LAST[phase] : mine >= 0 ? 7 : KEPT.length * PER_PATH)
  const report = () => {
    const pick = phase < 3 ? -1 : mine >= 0 ? mine : KEPT[Math.min(KEPT.length - 1, Math.floor(at / PER_PATH))]
    shown = pick
    const now = `${phase}|${pick}`
    if (now !== told) { told = now; tell(phase, pick) }
  }
  const place = (x, y, z) => {
    // A slow swing, so you can see the graph has depth
    const a = turn + Math.sin(clock * 0.32) * 0.22
    if (tall) {
      // On a phone, the part no route reaches moves below the rest
      const under = x > 0.15
      const u = under ? y * 0.92 : x + 0.98, v = under ? (x - 0.6) / 0.43 : y
      const k = 2.9 / (2.9 + z * Math.cos(a) + (under ? u * Math.sin(a) : 0))
      const side = z * Math.sin(a) * -40
      return under
        ? { x: w / 2 + side + u * Math.cos(a) * k * w * 0.46, y: h * 0.855 + v * k * h * 0.115, k }
        : { x: Math.min(w - 12, 142 + side + u * k * (w - 172) * 1.18), y: h * 0.37 + v * h * 0.32, k }
    }
    const X = x * Math.cos(a) - z * Math.sin(a) * 0.9, Z = x * Math.sin(a) + z * Math.cos(a), v = y
    const k = 2.9 / (2.9 + Z)
    return { x: w * 0.535 + X * k * w * 0.395, y: h * 0.535 + v * k * h * 0.43, k }
  }

  return {
    size(a, b) { w = a; h = b; tall = a < 700; if (calm()) { phase = 3; at = 0.5; report() } },
    step(dt) {
      if (calm()) return false
      clock += dt; at += dt
      turn += (pull - turn) * Math.min(1, dt * 6)
      if (at > long()) { at = 0; mine = -1; phase = (phase + 1) % 4 }
      bar(phase, at / long())
      report()
      return true
    },
    draw(ctx) {
      const size = tall ? 0.85 : clamp(w / 1500) * 0.55 + 0.85
      nodes.forEach((n, i) => { spots[i] = place(n[4], n[5], n[6]) })
      finds.forEach((f, i) => {
        const p = spots[f[0]], all = mates[f[0]], a = all.indexOf(i) / all.length * 6.283 + clock * 0.25 + f[0]
        const r = (all.length > 1 ? 11 + all.length * 1.1 : 9) * p.k * size
        dots[i] = { x: p.x + Math.cos(a) * r, y: p.y + Math.sin(a) * r }
      })
      const path = shown >= 0 ? finds[shown][5] : []
      const onPath = (a, b) => path.some((n, k) => n === a && path[k + 1] === b)

      // Who calls, imports and contains what
      for (const [a, b, kind] of edges) {
        const p = spots[a], q = spots[b]
        const grown = phase === 0 ? 0 : phase === 1 ? ease(at * 0.62 - (nodes[a][4] + 1) * 0.7) : 1
        const left = phase === 0 ? 1 - ease(at / 0.8) : 0
        const live = kind === CALL && nodes[a][3] >= 0
        const lit = live && phase >= 2 ? (phase === 2 ? ease(at / 1.4) : 1) : 0
        const base = [0.2, 0.17, 0.5][kind] * (phase === 3 ? 0.55 : 1)
        if (!grown && !left) continue
        ctx.strokeStyle = ink(mix(PLAIN, BLUE, lit), (grown || left) * (base + lit * 0.12))
        ctx.lineWidth = kind === CALL ? 1.5 : 1
        ctx.beginPath(); ctx.moveTo(p.x, p.y)
        ctx.lineTo(p.x + (q.x - p.x) * (grown || 1), p.y + (q.y - p.y) * (grown || 1)); ctx.stroke()
        if (lit) {
          // A request on its way through the code
          const t = (clock * 0.55 + a * 0.37) % 1
          ctx.fillStyle = ink([214, 233, 255], lit * 0.95 * Math.sin(t * Math.PI))
          ctx.beginPath(); ctx.arc(p.x + (q.x - p.x) * t, p.y + (q.y - p.y) * t, 2.6, 0, 7); ctx.fill()
        }
      }
      if (path.length) {
        ctx.lineCap = 'round'
        edges.filter(([a, b, kind]) => kind === CALL && onPath(a, b)).forEach(([a, b]) => {
          const p = spots[a], q = spots[b]
          ctx.strokeStyle = ink(RED, 0.3); ctx.lineWidth = 11; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke()
          ctx.strokeStyle = ink(RED, 1); ctx.lineWidth = 3.5; ctx.stroke()
          const t = (clock * 0.9) % 1
          ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(p.x + (q.x - p.x) * t, p.y + (q.y - p.y) * t, 5, 0, 7); ctx.fill()
        })
      }

      nodes.forEach((n, i) => {
        const p = spots[i], open = n[3] >= 0, way = n[3] === 0
        const lit = open && phase >= 2 ? (phase === 2 ? ease(at * 1.1 - n[3] * 0.9) : 1) : 0
        const r = (n[2] === 0 ? 5.5 : way ? 5.5 : 4) * p.k * size
        const c = mix(PLAIN, BLUE, lit), a = clamp(0.35 + (p.k - 0.7) * 0.9) * (phase === 3 && !open ? 0.5 : 1)
        ctx.fillStyle = ink(c, a); ctx.strokeStyle = ink(c, a); ctx.lineWidth = 1.6
        ctx.beginPath()
        if (n[2] === 0) { ctx.rect(p.x - r, p.y - r, r * 2, r * 2); ctx.stroke() } else { ctx.arc(p.x, p.y, r, 0, 7); ctx.fill() }
      })

      finds.forEach((f, i) => {
        const p = dots[i], came = phase === 0 ? ease(at * 1.6 - (i % 20) * 0.1 - 0.5) : 1
        const gone = phase === 3 ? ease(at * 1.5 - (i % 12) * 0.08) : 0
        const kept = f[4], beat = kept && phase === 3 ? 1 + Math.sin(clock * 4 + i) * 0.14 : 1
        const c = mix(AMBER, kept ? RED : PLAIN, gone), a = came * (kept ? 1 : 1 - gone * 0.72)
        const r = (kept ? 4 + gone * 2.4 : 4 - gone) * size * beat * (0.4 + came * 0.6)
        if (kept && gone) { ctx.fillStyle = ink(RED, 0.22 * gone); ctx.beginPath(); ctx.arc(p.x, p.y, r * 2.6, 0, 7); ctx.fill() }
        ctx.fillStyle = ink(c, a); ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 7); ctx.fill()
        if (i === shown) { ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(p.x, p.y, r + 6, 0, 7); ctx.stroke() }
      })

      // Names
      ctx.textBaseline = 'middle'
      const heads = tall ? [['Web routes', 84, 14], ['Functions', w - 70, 14], ['No route leads here', w / 2, h * 0.71]] : [['Web routes', -1.02], ['Functions they call', -0.31], ['No route leads here', 0.64]].map(([text, x]) => [text, w * 0.535 + x * w * 0.4 * 0.97, 20])
      ctx.font = `600 15px ${FONT}`; ctx.fillStyle = ink([195, 207, 230], 0.95); ctx.textAlign = 'center'
      heads.forEach(([text, x, y]) => ctx.fillText(text, x, y))
      ctx.textAlign = 'right'
      for (const [n, name] of Object.entries(routes)) {
        const p = spots[n], me = path[0] === Number(n)
        ctx.font = `${me ? 700 : 500} ${me ? (tall ? 14 : 16) : 13}px ${FONT}`
        ctx.fillStyle = me ? '#ffffff' : ink([170, 188, 220], phase === 3 ? 0.55 : phase === 2 ? 0.95 : 0.6)
        ctx.fillText(name, p.x - 12, p.y + 1, tall ? p.x - 16 : 260)
      }
      const tag = (n, text) => {
        const p = spots[n]
        ctx.font = `700 ${tall ? 14 : 16}px ${FONT}`
        const wide = ctx.measureText(text).width + 16
        // Beside the dot, or under it when there's no room
        const fits = p.x + 16 + wide < w - 4
        const x = Math.max(4, Math.min(w - wide - 4, p.x + 16)), y = fits ? p.y - 13 : p.y + 16
        ctx.fillStyle = 'rgba(8,14,30,0.88)'; ctx.fillRect(x, y, wide, 26)
        ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.fillText(text, x + 8, y + 14)
      }
      if (shown >= 0) {
        tag(finds[shown][0], nodes[finds[shown][0]][2] ? `${nodes[finds[shown][0]][0]}()` : nodes[finds[shown][0]][0])
      }
    },
    go(next) { phase = next; at = 0; mine = -1; report() },
    pull(d) { pull = Math.max(-0.9, Math.min(0.9, pull + d)) },
    pickAt(x, y) {
      let best = -1, near = 26
      dots.forEach((p, i) => { const d = Math.hypot(p.x - x, p.y - y); if (d < near) { near = d; best = i } })
      if (best < 0) return
      phase = 3; at = 1.2; mine = best; report()
    },
  }
}

const SAID = [
  'Security scanners raise 60 warnings in two apps. Which ones matter?',
  'Ravel reads the code and maps every function, and which one calls which.',
  'Then it follows every request a stranger could send, through all 23 web routes.',
]
const STATS = [
  [['Warnings', '60'], ['Real problems', 'unknown']],
  [['Pieces of code', nodes.length], ['Links between them', edges.length]],
  [['Ways in', Object.keys(routes).length], ['Functions reached', nodes.filter((n) => n[3] >= 0).length]],
]

export default function CodeMap() {
  const canvas = useRef(null), bars = useRef([]), drag = useRef(null)
  const [now, setNow] = useState({ phase: 0, pick: -1 })
  const make = useCallback(() => makeMap(
    (phase, pick) => setNow({ phase, pick }),
    (phase, done) => bars.current.forEach((b, i) => { if (b) b.style.transform = `scaleX(${i < phase ? 1 : i === phase ? done : 0})` }),
  ), [])
  const toy = useSim(canvas, make)
  const f = finds[now.pick]
  const spot = (e) => { const b = canvas.current.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top] }

  const down = (e) => { drag.current = { x: e.clientX, far: 0 } }
  const move = (e) => {
    if (!drag.current) return
    const d = e.clientX - drag.current.x
    drag.current.x = e.clientX; drag.current.far += Math.abs(d)
    toy.current.sim.pull(d * 0.006); toy.current.wake()
  }
  const up = (e) => {
    const tap = drag.current && drag.current.far < 8
    drag.current = null
    if (tap) { toy.current.sim.pickAt(...spot(e)); toy.current.wake() }
  }

  const said = now.phase < 3 ? SAID[now.phase]
    : f && !f[4] ? 'No web route leads to this one, so Ravel drops it.'
      : '53 can’t be reached from outside. These 7 can, so you fix them first.'
  const lines = !f ? STATS[now.phase] ?? STATS[2]
    : f[4] ? [['Request', routes[f[5][0]]], ...f[5].map((n, k) => [k ? 'Calls' : 'Runs', `${nodes[n][0]}()`, nodes[n][1]]), ['Problem', f[2], `line ${f[3]}, rule ${f[1]}`]]
      : [['Found in', nodes[f[0]][0], nodes[f[0]][1]], ['Warning', f[2], `line ${f[3]}, rule ${f[1]}`], ['Request', 'none']]

  return (
    <figure className="toy codemap">
      <canvas ref={canvas} role="img" aria-label="A map of real code. 60 warnings are scattered over it. Lines run from the web routes to the 7 that can be reached."
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={() => { drag.current = null }} onPointerLeave={() => { drag.current = null }} />
      <figcaption className="wrap">
        <div className="steps" role="group" aria-label="How Ravel works, step by step">
          {STEPS.map((name, n) => (
            <button key={name} type="button" aria-pressed={now.phase === n} onClick={() => { toy.current.sim.go(n); toy.current.wake() }}>
              <i ref={(el) => { bars.current[n] = el }} />{name}
            </button>
          ))}
        </div>
        <div className="codemap-said">
          <p className="toy-said">{said}</p>
          <p className="toy-note">Drag to turn it. Tap any dot to see what Ravel decided.</p>
          <Pause />
        </div>
        <dl className="trace">
          {lines.map(([k, v, more], n) => <div key={n}><dt>{k}</dt><dd>{v}{more && <small>{more}</small>}</dd></div>)}
        </dl>
      </figcaption>
    </figure>
  )
}
