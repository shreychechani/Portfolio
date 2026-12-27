import { useCallback, useRef, useState } from 'react'
import { seeded, useSim } from './useSim'

// Opportunity Scout: job posts fall through three plain rules before any AI model reads them
const RULES = ['Right level?', 'Right place?', 'Right topic?']
const GATES = [0.24, 0.43, 0.62]
const DOTS = 340

function makeSieve(tell) {
  const rand = seeded(19)
  let w = 0, h = 0, r = 4, left = 0, colour = {}
  let dots = [], clock = 0, bins = [], landed = 0, told = -1
  let on = [true, true, true]
  const lift = [0, 0, 0]
  const cols = () => Math.floor((w - left) / (2 * r))

  const pour = () => {
    dots = Array.from({ length: DOTS }, (_, i) => {
      const f = rand()
      return { fate: f < 0.38 ? 0 : f < 0.68 ? 1 : f < 0.955 ? 2 : 3, wait: (i / DOTS) * 3.4, state: 'wait', x: 0, y: 0, vx: 0, vy: 0, a: 1 }
    })
    clock = 0; landed = 0; told = -1
    bins = Array(Math.max(1, cols())).fill(0)
  }
  // A dot slides to the lowest place next to it, so the pile looks like a pile
  const land = (d) => {
    let c = Math.max(0, Math.min(bins.length - 1, Math.floor((d.x - left) / (2 * r))))
    for (;;) {
      const a = bins[c - 1] ?? Infinity, b = bins[c + 1] ?? Infinity
      if (a < bins[c] - 1 && a <= b) c--
      else if (b < bins[c] - 1) c++
      else break
    }
    d.x = left + (c + 0.5) * 2 * r
    d.y = h - 6 - r - bins[c]++ * 2 * r * 0.92
    d.state = 'in'
    landed++
  }

  return {
    size(width, height, css) {
      const changed = width !== w || height !== h
      w = width; h = height
      r = w < 480 ? 3.6 : 4.6
      left = parseFloat(css.getPropertyValue('--labels'))
      const get = (n) => css.getPropertyValue(n).trim()
      colour = { ink: get('--ink'), real: get('--real'), dot: get('--dot') }
      if (changed) pour()
    },
    start: pour,
    step(dt) {
      clock += dt
      let busy = false
      for (let k = 0; k < 3; k++) {
        const goal = on[k] ? 0 : 1
        lift[k] += (goal - lift[k]) * 0.05
        if (Math.abs(goal - lift[k]) > 0.01) busy = true
      }
      const mid = left + (w - left) / 2
      for (const d of dots) {
        if (d.state === 'in' || d.state === 'gone') continue
        busy = true
        if (d.state === 'wait') {
          if (clock < d.wait) continue
          d.state = 'fall'; d.y = -r; d.x = mid + (rand() - 0.5) * (w - left) * 0.34; d.vx = (rand() - 0.5) * 60; d.vy = 60
        }
        const before = d.y
        d.vy += 620 * dt
        d.x += d.vx * dt; d.y += d.vy * dt
        if (d.state === 'fall') {
          if (d.x < left + r || d.x > w - r) { d.vx *= -0.6; d.x = Math.max(left + r, Math.min(w - r, d.x)) }
          GATES.forEach((g, k) => {
            const y = g * h
            if (before >= y || d.y < y) return
            if (on[k] && d.fate === k) {
              d.state = 'out'; d.y = y - 1
              d.vy = -150 - rand() * 110; d.vx = (d.x < mid ? -1 : 1) * (150 + rand() * 260)
            } else {
              d.vy *= 0.45; d.vx += (rand() - 0.5) * 110
            }
          })
          if (d.y > h - 6 - r) land(d)
        } else {
          d.a -= dt * 1.15
          if (d.a <= 0) d.state = 'gone'
        }
      }
      if (landed !== told) { told = landed; tell(landed, !dots.some((d) => d.state === 'fall' || d.state === 'wait' || d.state === 'out')) }
      else if (!busy) tell(landed, true)
      return busy
    },
    draw(ctx) {
      ctx.lineCap = 'round'
      GATES.forEach((g, k) => {
        ctx.save()
        ctx.translate(left, g * h); ctx.rotate(-lift[k] * 0.16)
        ctx.globalAlpha = 1 - 0.7 * lift[k]
        ctx.strokeStyle = colour.ink; ctx.lineWidth = 3; ctx.setLineDash([9, 9])
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(w - left, 0); ctx.stroke()
        ctx.restore()
      })
      ctx.strokeStyle = colour.ink; ctx.lineWidth = 4
      ctx.beginPath(); ctx.moveTo(left, h * 0.76); ctx.lineTo(left, h - 3); ctx.lineTo(w - 2, h - 3); ctx.lineTo(w - 2, h * 0.76); ctx.stroke()
      for (const d of dots) {
        if (d.state === 'wait' || d.state === 'gone') continue
        ctx.globalAlpha = Math.max(0, d.a)
        ctx.fillStyle = d.fate === 3 ? colour.real : colour.dot
        ctx.beginPath(); ctx.arc(d.x, d.y, r, 0, 7); ctx.fill()
      }
      ctx.globalAlpha = 1
    },
    rules(next) { on = next; pour() },
  }
}

const about = (dots) => `about ${(dots * 10).toLocaleString('en-IN')}`

export default function Sieve() {
  const canvas = useRef(null)
  const [on, setOn] = useState([true, true, true])
  const [count, setCount] = useState({ inbox: 0, still: false })
  const make = useCallback(() => makeSieve((inbox, still) => {
    setCount((c) => (c.inbox === inbox && c.still === still ? c : { inbox, still }))
  }), [])
  const toy = useSim(canvas, make)

  const pour = (next) => { setOn(next); toy.current.sim.rules(next); toy.current.wake() }
  const all = on.every(Boolean)
  const said = !count.still
    ? 'About 3,400 open jobs, pouring in…'
    : all ? `Only ${about(count.inbox)} are left for the AI to read. Try switching a rule off.` : `${about(count.inbox).replace('a', 'A')} got through. You’d pay an AI model to read every one.`

  return (
    <figure className="toy sieve">
      <div className="sieve-box">
        <canvas ref={canvas} role="img" aria-label="Job posts falling through three rules into an inbox" />
        {RULES.map((rule, k) => (
          <button key={rule} type="button" aria-pressed={on[k]} style={{ top: `${GATES[k] * 100}%` }} onClick={() => pour(on.map((v, n) => (n === k ? !v : v)))}>
            <i aria-hidden="true" />{rule}
          </button>
        ))}
        <p className="sieve-inbox" aria-hidden="true">Inbox</p>
      </div>
      <figcaption>
        <p className="toy-said"><span className="sr-live" aria-live="polite">{count.still ? said : ''}</span><span aria-hidden={count.still}>{said}</span></p>
        <button className="btn" type="button" onClick={() => pour(on)}>Pour again</button>
        <p className="toy-note">Each dot is about 10 jobs. How many each rule drops is made up for this demo.</p>
      </figcaption>
    </figure>
  )
}
