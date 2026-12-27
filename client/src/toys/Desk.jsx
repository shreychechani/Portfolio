import { useCallback, useRef, useState } from 'react'
import { calm } from './loop'
import Pause from './Pause'
import { seeded, useSim } from './useSim'
import back from '../assets/real/desk-back.webp'
import front from '../assets/real/desk-front.webp'
import ball from '../assets/real/ball.webp'
import job0 from '../assets/real/job0.webp'
import job1 from '../assets/real/job1.webp'
import job2 from '../assets/real/job2.webp'
import job3 from '../assets/real/job3.webp'

// Opportunity Scout: job ads fall towards a desk. Three simple rules bin the wrong ones.
const RULES = ['Right level?', 'Right place?', 'Right kind of job?']
const SHEETS = 68 // each stands for 50 of the 3,400
const picture = (src) => Object.assign(new Image(), { src })

// Everything is placed on a 1100 x 1100 picture of the desk
const TRAY = { x: 312, y: 985, reach: 180 }
const BIN = { x: 860, y: 985, rim: 700 }

function makeDesk(tell) {
  const rand = seeded(23)
  const ads = [job0, job1, job2, job3].map(picture), balled = picture(ball)
  let scale = 1, sheets = [], clock = 0, kept = 0, binned = 0, on = [true, true, true], told = '', rest = 0, round = 0, mine = 0

  const pour = () => {
    // Three sheets pass every rule. The rest break one of them.
    const pass = new Set([11, 34, 57])
    sheets = Array.from({ length: SHEETS }, (_, i) => ({
      fate: pass.has(i) ? 3 : i % 3, wait: i * 0.085, state: 'wait', ad: ads[Math.floor(rand() * 4)],
      x: 0, y: 0, vx: 0, vy: 0, turn: 0, spin: 0, sway: rand() * 6, flat: 0,
    }))
    clock = 0; kept = 0; binned = 0; told = ''; rest = 0
  }
  // Paper balls fill the basket in layers, then heap up
  const slot = (n) => {
    const row = Math.floor(n / 4), wide = Math.min(210, 150 + row * 10)
    return { x: BIN.x - wide / 2 + (n % 4) * (wide / 3) + (row % 2) * 14 - 7, y: BIN.y - 28 - row * 40 }
  }

  return {
    size(w) { scale = w / 1100; if (!sheets.length) pour() },
    start: pour,
    step(dt) {
      clock += dt
      let busy = false
      for (const s of sheets) {
        if (s.state === 'done') continue
        busy = true
        if (s.state === 'wait') {
          if (clock < s.wait) continue
          s.state = 'fall'; s.x = TRAY.x + (rand() - 0.4) * 230; s.y = -120; s.vy = 330 + rand() * 90; s.spin = (rand() - 0.5) * 1.6
        }
        if (s.state === 'fall') {
          // Paper drifts from side to side as it falls
          s.y += s.vy * dt
          s.x += Math.sin(clock * 4 + s.sway) * 95 * dt
          s.turn += s.spin * dt
          if (s.fate < 3 && on[s.fate] && s.y > 330 + s.fate * 95) {
            s.state = 'throw'; s.to = slot(Math.min(binned++, 27)); s.t = 0; s.from = { x: s.x, y: s.y }
          } else if (s.y > 800) {
            s.state = 'land'; s.t = 0; s.from = { x: s.x, y: s.y, turn: s.turn }
            s.to = { x: TRAY.x + (rand() - 0.5) * 70, y: TRAY.y - 14 - kept++ * 8, turn: (rand() - 0.5) * 0.16 }
          }
        } else if (s.state === 'throw') {
          s.t = Math.min(1, s.t + dt * 1.7)
          s.x = s.from.x + (s.to.x - s.from.x) * s.t
          s.y = s.from.y + (s.to.y - s.from.y) * s.t * s.t - 260 * s.t * (1 - s.t)
          s.turn += 7 * dt
          if (s.t === 1) s.state = 'done'
        } else {
          s.t = Math.min(1, s.t + dt * 3.6)
          s.flat = s.t
          s.x = s.from.x + (s.to.x - s.from.x) * s.t
          s.y = s.from.y + (s.to.y - s.from.y) * s.t
          s.turn = s.from.turn + (s.to.turn - s.from.turn) * s.t
          if (s.t === 1) s.state = 'done'
        }
      }
      const now = `${kept}|${busy}`
      if (now !== told) { told = now; tell(kept, !busy, on) }
      if (busy || calm()) return busy
      // A short rest, then a new morning. Every second one shows what happens without a rule.
      rest += dt
      if (rest > 4) {
        round++
        if (mine) mine--
        else on = on.every(Boolean) ? on.map((_, k) => k !== round % 3) : [true, true, true]
        pour()
      }
      return true
    },
    draw(ctx) {
      ctx.save()
      ctx.scale(scale, scale)
      ctx.globalAlpha = 1 - Math.max(0, Math.min(1, (rest - 3.4) / 0.6))
      const shade = ctx.globalAlpha
      // Lowest things first, and anything still in the air on top
      const depth = (s) => (s.state === 'done' || s.state === 'land' ? 2000 - s.to.y : 9000)
      const order = [...sheets].sort((a, b) => depth(a) - depth(b))
      for (const s of order) {
        if (s.state === 'wait') continue
        ctx.save()
        ctx.translate(s.x, s.y)
        const crumpled = s.state === 'throw' || (s.state === 'done' && !s.flat)
        if (crumpled) {
          const k = s.state === 'done' ? 1 : Math.min(1, s.t * 5)
          ctx.rotate(s.turn)
          if (k < 1) { ctx.globalAlpha = (1 - k) * shade; ctx.drawImage(s.ad, -75 * (1 - k * 0.6), -90 * (1 - k * 0.6), 150 * (1 - k * 0.6), 180 * (1 - k * 0.6)); ctx.globalAlpha = k * shade }
          ctx.drawImage(balled, -40, -40, 80, 80)
        } else {
          // In the tray a sheet lies down, so we see it from its edge
          ctx.scale(1 + s.flat * 0.55, 1 - s.flat * 0.7)
          ctx.rotate(s.turn)
          ctx.drawImage(s.ad, -85, -101, 170, 203)
        }
        ctx.restore()
      }
      ctx.restore()
    },
    rules(next) { on = next; mine = 2; pour() },
  }
}

export default function Desk() {
  const canvas = useRef(null)
  const [on, setOn] = useState([true, true, true])
  const [tray, setTray] = useState({ kept: 0, still: false })
  const make = useCallback(() => makeDesk((kept, still, rules) => { setTray({ kept, still }); setOn(rules) }), [])
  const toy = useSim(canvas, make)

  const pour = (next) => { setOn(next); toy.current.sim.rules(next); toy.current.wake() }
  const jobs = `about ${(tray.kept * 50).toLocaleString('en-IN')}`
  const off = RULES.find((_, k) => !on[k])
  const said = !tray.still ? (off ? `The same 3,400 job ads, without the “${off}” rule…` : '3,400 job ads land on the desk this morning…')
    : on.every(Boolean) ? `The wrong ones are in the bin. Only ${jobs} are left to read. Take a note off the wall and see what happens.`
      : `Now ${jobs} ads are waiting in the tray. Good luck reading those.`

  return (
    <figure className="toy desk">
      <div className="desk-scene">
        <img src={back} alt="" width="1100" height="1100" loading="lazy" />
        <canvas ref={canvas} role="img" aria-label="Job ads falling onto a desk. The wrong ones are crumpled up and thrown in the bin." />
        <img src={front} alt="" width="1100" height="1100" loading="lazy" />
        <div className="notes" role="group" aria-label="Rules">
          {RULES.map((rule, k) => <button key={rule} type="button" aria-pressed={on[k]} onClick={() => pour(on.map((v, n) => (n === k ? !v : v)))}><span>{rule}</span></button>)}
        </div>
      </div>
      <figcaption>
        <p className="toy-said">{said}</p>
        <div className="actions">
          <button className="btn" type="button" onClick={() => pour([true, true, true])}>Use all three rules</button>
          <Pause />
        </div>
        <p className="toy-note">Each sheet stands for 50 ads. How many each rule throws out is made up.</p>
      </figcaption>
    </figure>
  )
}
