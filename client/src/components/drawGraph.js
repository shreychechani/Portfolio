import { GRAPH } from './graphLayout'

const STEP = 0.42 // seconds a thread takes to cross one call
const CAMERA = 3.6
const clamp = (v) => Math.min(1, Math.max(0, v))

function rgb(hex) {
  const n = parseInt(hex.trim().slice(1), 16)
  return [n >> 16, (n >> 8) & 255, n & 255]
}
const mix = (a, b, t) => a.map((v, n) => Math.round(v + (b[n] - v) * t))
const css = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`

export function readColours() {
  const style = getComputedStyle(document.documentElement)
  const get = (name) => rgb(style.getPropertyValue(name))
  return {
    ground: get('--ground'), ink: get('--ink'), node: get('--node'),
    thread: get('--thread'), real: get('--real'),
  }
}

function ball(ctx, x, y, r, colour, ground, fade) {
  const base = mix(ground, colour, fade)
  const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r)
  g.addColorStop(0, css(mix(base, [255, 255, 255], 0.55 * fade)))
  g.addColorStop(0.45, css(base))
  g.addColorStop(1, css(mix(base, [0, 0, 0], 0.24)))
  ctx.fillStyle = g
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.fill()
}

// view: { w, h, turn, tilt, lit (0 to 1), since (seconds traced), clock, path, picked }
// Returns the projected warnings so the pointer can find them.
export function drawGraph(ctx, view, colour) {
  const { w, h, lit, since, clock, path, picked } = view
  const scale = Math.min(w * 0.43, h * 0.4)
  const [ct, st, cp, sp] = [Math.cos(view.turn), Math.sin(view.turn), Math.cos(view.tilt), Math.sin(view.tilt)]

  const project = ([x, y, z]) => {
    const x1 = x * ct + z * st
    const z1 = z * ct - x * st
    const y1 = y * cp - z1 * sp
    const z2 = z1 * cp + y * sp
    const k = CAMERA / (CAMERA - z2)
    return { x: w / 2 + x1 * scale * k, y: h / 2 - y1 * scale * k, k, near: clamp((z2 + 1.15) / 2.3) }
  }

  ctx.clearRect(0, 0, w, h)
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  const unit = Math.max(0.62, scale / 270)

  for (const points of GRAPH.loose) {
    const p = points.map(project)
    ctx.strokeStyle = css(colour.node, (0.16 + 0.5 * p[3].near) * (1 - 0.35 * lit))
    ctx.lineWidth = 1.3 * unit * p[3].k
    ctx.beginPath()
    p.forEach((q, n) => (n ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y)))
    ctx.stroke()
  }

  const items = []
  for (const t of GRAPH.threads) {
    const p = t.points.map(project)
    const drawn = lit ? clamp((since - t.depth * STEP) / STEP) : 0
    items.push({ z: p[7].near, thread: t, p, drawn })
  }
  const hits = []
  for (const n of GRAPH.nodes) {
    const p = project(n.at)
    items.push({ z: p.near + 0.001, node: n, p })
    if (n.kind === 'lost' || n.kind === 'real') hits.push({ id: n.id, x: p.x, y: p.y, near: p.near })
  }
  items.sort((a, b) => a.z - b.z)

  for (const item of items) {
    if (item.thread) {
      const { p, drawn, thread } = item
      const line = (upTo) => {
        ctx.beginPath()
        ctx.moveTo(p[0].x, p[0].y)
        const last = (p.length - 1) * upTo
        for (let n = 1; n <= Math.floor(last); n++) ctx.lineTo(p[n].x, p[n].y)
        const n = Math.floor(last)
        if (n < last) {
          const f = last - n
          ctx.lineTo(p[n].x + (p[n + 1].x - p[n].x) * f, p[n].y + (p[n + 1].y - p[n].y) * f)
        }
        ctx.stroke()
      }
      if (drawn < 1) {
        ctx.strokeStyle = css(colour.node, 0.16 + 0.5 * item.z)
        ctx.lineWidth = 1.3 * unit * p[7].k
        line(1)
      }
      if (drawn > 0) {
        const on = !path.length || path.includes(thread.id)
        const strength = on ? 0.5 + 0.5 * item.z : 0.2
        ctx.strokeStyle = css(mix(colour.ground, colour.thread, strength))
        ctx.lineWidth = (path.length && on ? 5 : 3.2) * unit * p[7].k
        line(drawn)
        // A pulse of input travelling outward from the route
        if (drawn === 1 && on && view.moving) {
          const at = ((clock * 0.55 - thread.depth) % 6 + 6) % 6
          if (at < 1) {
            const f = at * (p.length - 1)
            const n = Math.floor(f)
            const q = p[Math.min(n + 1, p.length - 1)]
            ctx.fillStyle = css(colour.ink)
            ctx.beginPath()
            ctx.arc(p[n].x + (q.x - p[n].x) * (f - n), p[n].y + (q.y - p[n].y) * (f - n), 4 * unit * p[7].k, 0, Math.PI * 2)
            ctx.fill()
          }
        }
      }
      continue
    }

    const { node, p } = item
    const fade = 0.4 + 0.6 * p.near
    if (node.kind === 'route') {
      const r = 8 * unit * p.k
      ctx.fillStyle = css(colour.ink)
      ctx.fillRect(p.x - r, p.y - r, r * 2, r * 2)
    } else if (node.kind === 'fn') {
      ball(ctx, p.x, p.y, 4.5 * unit * p.k, lit > 0.5 ? colour.thread : colour.node, colour.ground, fade)
    } else if (node.kind === 'real') {
      const on = lit ? clamp((since - node.depth * STEP) / 0.3) : 0
      const dim = path.length && !path.includes(node.id) ? 0.5 : 1
      ball(ctx, p.x, p.y, (9 + 7 * on) * unit * p.k, mix(colour.node, colour.real, on), colour.ground, on ? Math.max(fade, 0.92) * dim : fade)
    } else {
      const chosen = picked === node.id
      ball(ctx, p.x, p.y, (chosen ? 12 : 9 - 2.5 * lit) * unit * p.k, colour.node, colour.ground, chosen ? 1 : fade * (1 - 0.3 * lit))
    }
  }
  return hits
}
