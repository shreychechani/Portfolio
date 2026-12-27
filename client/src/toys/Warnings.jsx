import { useCallback, useRef, useState } from 'react'
import { seeded, useSim } from './useSim'

// Ravel: 60 warnings on the floor, 7 of them real. The counts are from our benchmark.
const ROUTES = ['/search', '/login', '/ping', '/cart', '/export', '/profile', '/upload']
const DUDS = ['Only a test calls this code.', 'An offline script. No visitor gets here.', 'Dead code. Nothing calls it.']

function makeWarnings(tell) {
  const rand = seeded(11)
  const real = new Set([4, 13, 21, 30, 38, 47, 55])
  let w = 0, h = 0, top = 0, r = 20, floor = 0, open = 0, opening = false, colour = {}, font = 'sans-serif'
  let discs = [], held = null

  const fill = () => {
    let n = 0
    discs = Array.from({ length: 60 }, (_, i) => {
      const x = r + rand() * (w - 2 * r)
      const y = -r - rand() * (h - top) * 1.8
      return { x, y, px: x - (rand() - 0.5) * 2, py: y, real: real.has(i), slot: real.has(i) ? n++ : -1, found: false, out: false, turn: rand() * 6 }
    })
    open = 0; opening = false
  }
  // The floor is two sliding doors that open from the middle. This is how far each still reaches.
  const edge = () => (w / 2) * (1 - Math.max(0, open * 1.35 - 0.35))
  const slotX = (d) => (w * (d.slot + 0.5)) / 7
  const slotY = (d) => top + 74 + r + (d.slot % 2) * (r * 1.5 + 8)
  const at = (x, y) => discs.findLast((d) => !d.out && !d.found && Math.hypot(d.x - x, d.y - y) < Math.max(r, 20))

  return {
    size(width, height, css) {
      const first = !w, sx = w ? width / w : 1, dy = height - (h || height)
      w = width; h = height
      // The canvas reaches up behind the text, so warnings rain down from the top of the room
      top = Math.max(0, -parseFloat(css.marginTop))
      r = Math.max(16, Math.min(32, Math.sqrt((w * (h - top) * 0.24) / 60 / Math.PI)))
      floor = h - 34
      for (const d of discs) { d.x = Math.max(r, Math.min(w - r, d.x * sx)); d.px = d.x; d.y += dy; d.py = d.y }
      const get = (name) => css.getPropertyValue(name).trim()
      colour = { ink: get('--ink'), disc: get('--disc'), mark: get('--disc-ink'), real: get('--real'), rule: get('--rule') }
      font = css.fontFamily
      if (first) fill()
    },
    step(dt) {
      if (opening) open = Math.min(1, open + dt * 0.8)
      let speed = 0
      for (const d of discs) {
        if (d.out) continue
        if (d.found) {
          // Real bugs hang from the route that leads to them
          const vx = (d.x - d.px) * 0.965, vy = (d.y - d.py) * 0.965
          d.px = d.x; d.py = d.y
          d.x += vx + (slotX(d) - d.x) * 60 * dt * dt
          d.y += vy + (slotY(d) - d.y) * 60 * dt * dt
        } else {
          const vx = (d.x - d.px) * 0.996, vy = (d.y - d.py) * 0.996
          d.px = d.x; d.py = d.y
          d.x += vx; d.y += vy + 1900 * dt * dt
        }
        if (d === held?.disc) { d.x = held.x; d.y = held.y }
        speed = Math.max(speed, Math.abs(d.x - d.px) + Math.abs(d.y - d.py))
        if (d.y > h + r * 2) d.out = true
      }
      for (let k = 0; k < 4; k++) {
        for (let i = 0; i < discs.length; i++) {
          const a = discs[i]
          if (a.out || a.found) continue
          for (let j = i + 1; j < discs.length; j++) {
            const b = discs[j]
            if (b.out || b.found) continue
            const dx = b.x - a.x, dy = b.y - a.y, gap = dx * dx + dy * dy
            if (gap >= 4 * r * r || !gap) continue
            const far = Math.sqrt(gap), push = (2 * r - far) / far / 2
            if (a !== held?.disc) { a.x -= dx * push; a.y -= dy * push }
            if (b !== held?.disc) { b.x += dx * push; b.y += dy * push }
          }
          // Walls push back a little, so nothing balances in a tower against them
          if (a.x < r) { a.x = r; a.px = r - 0.35 }
          else if (a.x > w - r) { a.x = w - r; a.px = w - r + 0.35 }
          if (a.y > floor - r && a.y < floor + r && !a.dud && Math.min(a.x, w - a.x) <= edge()) {
            a.y = floor - r
            a.px += (a.x - a.px) * 0.12
          }
        }
      }
      return Boolean(held) || opening && open < 1 || speed > 0.035
    },
    draw(ctx) {
      ctx.lineCap = 'round'
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
      ctx.strokeStyle = colour.ink; ctx.lineWidth = 4
      if (edge() > 1) {
        ctx.beginPath(); ctx.moveTo(0, floor + 2); ctx.lineTo(edge(), floor + 2)
        ctx.moveTo(w, floor + 2); ctx.lineTo(w - edge(), floor + 2); ctx.stroke()
      }
      for (const d of discs) {
        if (d.out) continue
        if (d.found) {
          ctx.strokeStyle = colour.real; ctx.lineWidth = 2.5
          ctx.beginPath(); ctx.moveTo(slotX(d), top + 40); ctx.lineTo(d.x, d.y - r); ctx.stroke()
          ctx.fillStyle = colour.ink; ctx.font = `600 ${w < 500 ? 12 : 17}px ${font}`
          ctx.fillText(ROUTES[d.slot], slotX(d), top + 24)
        }
        ctx.beginPath(); ctx.arc(d.x, d.y, r - 1, 0, 7)
        if (d.dud) { ctx.strokeStyle = colour.disc; ctx.lineWidth = 2.5; ctx.stroke(); ctx.fillStyle = colour.disc }
        else { ctx.fillStyle = d.found ? colour.real : colour.disc; ctx.fill(); ctx.fillStyle = d.found ? '#0b1f3f' : colour.mark }
        ctx.save()
        ctx.translate(d.x, d.y); ctx.rotate(d.found ? 0 : d.x / r + d.turn)
        ctx.font = `750 ${r * 1.25}px ${font}`
        ctx.fillText('!', 0, r * 0.08)
        ctx.restore()
      }
    },
    check(d) {
      if (d.real) d.found = true
      else { d.dud = true; d.py = d.y + 5 }
      tell({ real: d.real, route: ROUTES[d.slot], why: DUDS[Math.floor(rand() * DUDS.length)] })
    },
    random() { const left = discs.filter((d) => !d.found && !d.dud && !d.out); if (left.length) this.check(left[Math.floor(rand() * left.length)]) },
    sort() { for (const d of discs) if (d.real) d.found = true; opening = true },
    again: fill,
    at,
    grab(x, y) { const disc = at(x, y); if (disc && !disc.dud) held = { disc, x, y, sx: x, sy: y, moved: false }; return held },
    drag(x, y) {
      if (!held) return
      held.x = Math.max(r, Math.min(w - r, x)); held.y = Math.min(floor - r, y)
      if (Math.hypot(x - held.sx, y - held.sy) > 7) held.moved = true
    },
    drop() { const h = held; held = null; if (h && !h.moved) this.check(h.disc) },
  }
}

const START = { tried: 0, found: 0, said: '60 warnings from security scanners. 7 are real bugs. Tap one to check it.', done: false }

export default function Warnings() {
  const canvas = useRef(null)
  const [game, setGame] = useState(START)
  const make = useCallback(() => makeWarnings((result) => {
    setGame((g) => ({
      ...g,
      tried: g.tried + 1,
      found: g.found + (result.real ? 1 : 0),
      done: g.found + (result.real ? 1 : 0) === 7,
      said: result.real ? `Real. A visitor can reach it through ${result.route}.` : `False alarm. ${result.why}`,
    }))
  }), [])
  const toy = useSim(canvas, make)

  const run = (act) => { act(toy.current.sim); toy.current.wake() }
  const point = (e) => { const b = canvas.current.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top] }
  const down = (e) => run((s) => { if (s.grab(...point(e))) e.currentTarget.setPointerCapture(e.pointerId) })
  const move = (e) => {
    const p = point(e)
    if (e.pointerType === 'mouse') canvas.current.style.cursor = toy.current.sim.at(...p) ? 'pointer' : ''
    if (e.buttons) run((s) => s.drag(...p))
  }
  const sort = () => {
    run((s) => s.sort())
    setGame((g) => ({ ...g, done: true, found: 7, said: `Ravel followed all 60 back through the code. 53 lead nowhere. 7 can be reached, and all 7 were real bugs.${g.tried ? ` You had checked ${g.tried} by hand.` : ''}` }))
  }
  const again = () => { run((s) => s.again()); setGame(START) }

  return (
    <figure className="toy warnings">
      <canvas
        ref={canvas} role="img" aria-label="Sixty warnings piled on the floor. Tapping one shows if it is a real bug or a false alarm."
        onPointerDown={down} onPointerMove={move} onPointerUp={() => run((s) => s.drop())} onPointerCancel={() => run((s) => s.drop())}
      />
      <figcaption className="wrap">
        <p className="toy-said" aria-live="polite">{game.said}</p>
        <div className="actions">
          {game.done
            ? <button className="btn" type="button" onClick={again}>Pour them back in</button>
            : <>
                <button className="btn btn-solid" type="button" onClick={sort}>Let Ravel sort them</button>
                <button className="btn" type="button" onClick={() => run((s) => s.random())}>Check one for me</button>
              </>}
        </div>
        <p className="toy-note">60 and 7 are from our benchmark. The routes and reasons are examples.</p>
      </figcaption>
    </figure>
  )
}
