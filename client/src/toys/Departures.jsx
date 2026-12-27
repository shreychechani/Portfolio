import { useCallback, useRef, useState } from 'react'
import { calm } from './loop'
import Pause from './Pause'
import { useSim } from './useSim'

// Delta Radar: new research arrives like trains on a station board. At most three rows light up for you.
const WIDE = 24
const TOPICS = [
  ['Robots', ['Faster protein maps', '*Robots that tidy a room', 'Cheaper speech models', '*Grips that feel weight', 'Rumours in the markets', 'Tiny chips for vision', '*When robots ask for help'],
    'When robots ask for help', 'It asked for help in 4 of 100 tries, and ', 'all 4 were the hard ones', '.'],
  ['Medicine', ['*X-rays with less data', 'Better batteries by AI', 'Robots that tidy a room', '*Catching wrong diagnoses', 'Smaller video models', '*Questions doctors ask', 'Maps from old photos'],
    'X-rays with less data', 'Trained on a tenth of the scans, it ', 'missed no extra cases', ' in our test.'],
  ['Languages', ['Grips that feel weight', 'Smaller video models', '*One model, 200 languages', 'X-rays with less data', '*Speech in noisy streets', 'Better batteries by AI', '*Translate from few words'],
    'Speech in noisy streets', 'With traffic in the background, ', 'errors fell by half', ' for Hindi and Tamil.'],
  ['Online safety', ['Maps from old photos', '*Bugs attackers can reach', 'Faster protein maps', 'Questions doctors ask', '*Stopping fake messages', 'Tiny chips for vision', 'Rumours in the markets'],
    'Bugs attackers can reach', 'Most warnings ', 'sat in code no request can reach', ', so they could wait.'],
]
const ROWS = TOPICS[0][1].length
const LETTERS = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789,-:'
const HOLD = 9
const line = (text) => text.replace('*', '').toUpperCase().padEnd(WIDE).slice(0, WIDE)

function makeBoard(tell) {
  const rand = Math.random
  let w = 0, cell = 0, high = 0, gap = 0, lamp = 0, top = 0, dpr = 1, art = {}, topic = 0, at = 0, told = false
  const flaps = Array.from({ length: ROWS * WIDE }, () => ({ now: ' ', next: ' ', left: 0, t: 0, wait: 0 }))
  const clock = Array.from({ length: 8 }, () => ({ now: ' ', next: ' ', left: 0, t: 0, wait: 0 }))

  const send = (f, letter, flips, wait) => { f.goal = letter; f.left = flips; f.wait = wait; if (f.now === letter) f.left = 0 }
  const deal = () => {
    TOPICS[topic][1].forEach((text, r) => [...line(text)].forEach((c, k) => {
      const f = flaps[r * WIDE + k]
      if (f.now === ' ' && c === ' ') return
      send(f, c, 4 + Math.floor(rand() * 6), r * 0.13 + k * 0.022)
      if (calm()) { f.now = c; f.left = 0 }
    }))
    at = 0; told = false
  }
  // Every letter is drawn once, then only its halves are moved about
  const print = (color) => {
    const c = document.createElement('canvas')
    c.width = Math.ceil(cell * dpr) * LETTERS.length; c.height = Math.ceil(high * dpr)
    const x = c.getContext('2d'), cw = Math.ceil(cell * dpr), ch = c.height
    x.font = `650 ${ch * 0.8}px 'Anek Latin Variable', system-ui, sans-serif`
    x.textAlign = 'center'; x.textBaseline = 'middle'
    ;[...LETTERS].forEach((letter, n) => {
      const g = x.createLinearGradient(0, 0, 0, ch)
      g.addColorStop(0, '#34373b'); g.addColorStop(0.49, '#23262a'); g.addColorStop(0.5, '#2f3236'); g.addColorStop(1, '#1b1d20')
      x.fillStyle = g; x.beginPath(); x.roundRect(n * cw + cw * 0.04, 0, cw * 0.92, ch, cw * 0.1); x.fill()
      x.fillStyle = color
      const wide = x.measureText(letter).width, fit = Math.min(1, (cw * 0.8) / (wide || 1))
      x.save(); x.translate(n * cw + cw / 2, ch * 0.57); x.scale(fit, 1); x.fillText(letter, 0, 0); x.restore()
      x.fillStyle = 'rgba(0,0,0,0.65)'; x.fillRect(n * cw, ch / 2 - Math.max(1, ch * 0.02), cw, Math.max(1, ch * 0.035))
    })
    return c
  }
  const flip = (f, dt) => {
    if (!f.left) return
    if ((f.wait -= dt) > 0) return
    if (f.next === f.now) f.next = f.left === 1 ? f.goal : LETTERS[1 + Math.floor(rand() * 36)]
    f.t += dt / 0.07
    if (f.t >= 1) { f.now = f.next; f.t = 0; f.left--; if (f.left === 1 && f.now === f.goal) f.left = 0 }
  }
  const put = (ctx, f, x, y, set) => {
    const cw = Math.ceil(cell * dpr), ch = set.height, half = ch / 2, H = high / 2
    const part = (letter, bottom, k = 1) => {
      const n = Math.max(0, LETTERS.indexOf(letter))
      ctx.drawImage(set, n * cw, bottom ? half : 0, cw, half, x, bottom ? y + H : y + H * (1 - k), cell, H * k)
    }
    if (!f.t) { part(f.now, false); part(f.now, true); return }
    part(f.next, false); part(f.now, true)
    if (f.t < 0.5) part(f.now, false, 1 - f.t * 2); else part(f.next, true, f.t * 2 - 1)
  }

  return {
    size(a) {
      w = a; dpr = Math.min(devicePixelRatio, 2)
      lamp = w * 0.045; cell = (w - lamp) / WIDE; high = cell * 1.62; gap = cell * 0.36; top = high * 1.25 + gap
      art = { white: print('#f3f1ea'), amber: print('#ffc53d') }
      document.fonts?.ready.then(() => { art = { white: print('#f3f1ea'), amber: print('#ffc53d') } })
      if (calm()) { deal(); at = 5; told = true; tell(topic, true) }
    },
    start: deal,
    step(dt) {
      if (calm()) return false
      at += dt
      flaps.forEach((f) => flip(f, dt)); clock.forEach((f) => flip(f, dt))
      const time = new Date().toTimeString().slice(0, 8)
      clock.forEach((f, k) => { if (!f.left && f.now !== time[k]) send(f, time[k], 1, 0) })
      if (at > 2.6 && !told) { told = true; tell(topic, true) }
      if (at > 2.6 + HOLD) { topic = (topic + 1) % TOPICS.length; deal(); tell(topic, false) }
      return true
    },
    draw(ctx) {
      clock.forEach((f, k) => put(ctx, f, w - cell * (8 - k), 0, art.white))
      ctx.fillStyle = '#c9ccd1'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'
      ctx.font = `600 ${Math.max(15, high * 0.62)}px 'Anek Latin Variable', system-ui, sans-serif`
      ctx.fillText('New research', lamp, high * 0.56)
      let lit = 0
      TOPICS[topic][1].forEach((text, r) => {
        const y = top + r * (high + gap), mine = text[0] === '*'
        const on = mine && at > 2.3 + lit++ * 0.35
        flaps.slice(r * WIDE, (r + 1) * WIDE).forEach((f, k) => put(ctx, f, lamp + k * cell, y, on ? art.amber : art.white))
        const x = lamp * 0.42, m = y + high / 2, s = cell * 0.27
        if (on) {
          const glow = 0.35 + 0.2 * Math.sin(at * 5), g = ctx.createRadialGradient(x, m, 0, x, m, s * 4)
          g.addColorStop(0, `rgba(255,190,50,${glow + 0.3})`); g.addColorStop(1, 'rgba(255,190,50,0)')
          ctx.fillStyle = g; ctx.fillRect(x - s * 4, m - s * 4, s * 8, s * 8)
        }
        ctx.fillStyle = on ? '#ffd35c' : '#3b3e43'; ctx.beginPath(); ctx.arc(x, m, s, 0, 7); ctx.fill()
      })
    },
    pick(n) { topic = n; deal(); if (calm()) { at = 5; told = true } tell(n, calm()) },
  }
}

export default function Departures() {
  const canvas = useRef(null)
  const [now, setNow] = useState({ topic: 0, ready: false })
  const make = useCallback(() => makeBoard((topic, ready) => setNow({ topic, ready })), [])
  const toy = useSim(canvas, make)
  const [, , title, before, key, after] = TOPICS[now.topic]
  const pick = (n) => { toy.current.sim.pick(n); toy.current.wake() }

  return (
    <figure className="toy departures">
      <div className="board">
        <canvas ref={canvas} role="img" aria-label="A station departures board listing new research. The rows that match your work light up." />
      </div>
      <figcaption>
        <p className="toy-said" id="board-ask">What are you working on?</p>
        <div className="chips" role="group" aria-labelledby="board-ask">
          {TOPICS.map(([name], n) => <button key={name} type="button" aria-pressed={n === now.topic} onClick={() => pick(n)}>{name}</button>)}
        </div>
        <div className="slip-slot">
          {now.ready && (
            <div className="slip" key={now.topic}>
              <strong>{title}</strong>
              <p>{before}<mark>{key}</mark>{after}</p>
            </div>
          )}
        </div>
        <Pause />
        <p className="toy-note">Three at most, and fewer on a quiet day. These papers are made up.</p>
      </figcaption>
    </figure>
  )
}
