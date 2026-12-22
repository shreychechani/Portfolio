// Lays out the hero graph: 60 warnings, of which 7 connect back to a public
// route. Positions are illustrative; the counts are Ravel's benchmark result.

const ROUTES = { r1: [0, 0.2], r2: [0, 0.5], r3: [0, 0.8] }

const FUNCTIONS = {
  a: [0.14, 0.13], b: [0.31, 0.25], c: [0.49, 0.33],
  d: [0.18, 0.47], e: [0.38, 0.53], g: [0.56, 0.64], h: [0.75, 0.55],
  i: [0.16, 0.8], j: [0.4, 0.76], k: [0.64, 0.86],
}

const REACHED = {
  w1: [0.31, 0.06], w2: [0.52, 0.12], w3: [0.71, 0.25], w4: [0.61, 0.46],
  w5: [0.94, 0.44], w6: [0.34, 0.93], w7: [0.86, 0.8],
}

// child -> parent, followed back until it reaches a route
const PARENT = {
  a: 'r1', b: 'a', c: 'b', d: 'r2', e: 'd', g: 'e', h: 'g', i: 'r3', j: 'i', k: 'j',
  w1: 'a', w2: 'b', w3: 'c', w4: 'e', w5: 'h', w6: 'i', w7: 'k',
}

const UNREACHED_COUNT = 53

function seeded(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return s / 2147483647
  }
}

const dist = (p, q) => Math.hypot(p.x - q.x, p.y - q.y)

function curve(p, q, tall) {
  if (tall) {
    const m = (p.y + q.y) / 2
    return `M${p.x} ${p.y}C${p.x} ${m} ${q.x} ${m} ${q.x} ${q.y}`
  }
  const m = (p.x + q.x) / 2
  return `M${p.x} ${p.y}C${m} ${p.y} ${m} ${q.y} ${q.x} ${q.y}`
}

const depthOf = (id) => (PARENT[id] ? 1 + depthOf(PARENT[id]) : 0)

export function buildGraph(tall) {
  const width = tall ? 400 : 1200
  const height = tall ? 560 : 440
  const pad = 14
  // On phones the threads run top to bottom instead of left to right
  const place = ([u, v]) => {
    const [x, y] = tall ? [v, u] : [u, v]
    return {
      x: Math.round(pad + x * (width - 2 * pad)),
      y: Math.round(pad + y * (height - 2 * pad)),
    }
  }

  const at = {}
  for (const [id, uv] of Object.entries({ ...ROUTES, ...FUNCTIONS, ...REACHED })) at[id] = place(uv)

  const threads = Object.entries(PARENT).map(([id, parent]) => ({
    id, d: curve(at[parent], at[id], tall), depth: depthOf(parent),
  }))

  // Scatter the rest by best-candidate sampling so they spread evenly
  const random = seeded(77)
  const taken = Object.values(at)
  const lost = []
  while (lost.length < UNREACHED_COUNT) {
    let best = null
    let bestGap = -1
    for (let t = 0; t < 24; t++) {
      const p = place([0.1 + random() * 0.9, random()])
      const gap = Math.min(...taken.map((q) => dist(p, q)))
      if (gap > bestGap) { best = p; bestGap = gap }
    }
    taken.push(best)
    lost.push({ id: `u${lost.length}`, ...best })
  }

  // Tie each one to its nearest earlier neighbour: they connect to each other,
  // never to a route
  const reach = tall ? 90 : 135
  const loose = []
  lost.forEach((p, n) => {
    const near = lost.slice(0, n)
      .map((q) => ({ q, gap: dist(p, q) }))
      .filter(({ gap }) => gap < reach)
      .sort((x, y) => x.gap - y.gap)[0]
    if (near) loose.push({ id: p.id, d: curve(near.q, p, tall) })
  })

  const pick = (ids) => Object.keys(ids).map((id) => ({ id, ...at[id], depth: depthOf(id) }))
  return {
    width, height, threads, loose, lost,
    routes: pick(ROUTES), functions: pick(FUNCTIONS), reached: pick(REACHED),
  }
}

// The ids along the path from a warning back to its route
export function pathTo(id) {
  const ids = [id]
  while (PARENT[ids.at(-1)]) ids.push(PARENT[ids.at(-1)])
  return ids
}
