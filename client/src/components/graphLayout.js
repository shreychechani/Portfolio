// Builds the hero graph in 3D: 60 warnings around a core of public routes.
// Only 7 connect back to a route. Positions are illustrative; the counts are
// Ravel's benchmark result.

// child -> parent, followed back until it reaches a route
const PARENT = {
  a: 'r1', b: 'a', c: 'b', d: 'r2', e: 'd', g: 'e', h: 'g', i: 'r3', j: 'i', k: 'j',
  w1: 'a', w2: 'b', w3: 'c', w4: 'e', w5: 'h', w6: 'i', w7: 'k',
}

const FIXED = {
  r1: [-0.1, 0.13, 0.08], r2: [0.14, -0.02, -0.1], r3: [-0.05, -0.15, 0.04],
  a: [-0.32, 0.34, 0.2], b: [-0.2, 0.62, -0.12], c: [0.16, 0.78, -0.3],
  d: [0.42, 0.08, -0.16], e: [0.62, -0.1, 0.18], g: [0.74, 0.22, 0.42], h: [0.6, 0.5, 0.6],
  i: [-0.28, -0.4, -0.06], j: [-0.12, -0.62, 0.3], k: [0.24, -0.72, 0.46],
  w1: [-0.78, 0.4, 0.42], w2: [-0.58, 0.8, -0.24], w3: [0.52, 0.86, -0.1],
  w4: [0.94, -0.3, 0.1], w5: [0.32, 0.4, 0.92], w6: [-0.8, -0.52, -0.2], w7: [0.6, -0.78, 0.22],
}

const UNREACHED_COUNT = 53

function seeded(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return s / 2147483647
  }
}

const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2])
const depthOf = (id) => (PARENT[id] ? 1 + depthOf(PARENT[id]) : 0)

// A gentle arc between two points, bowed away from the centre
function arc(p, q, bow, steps = 14) {
  const mid = p.map((v, n) => ((v + q[n]) / 2) * (1 + bow))
  return Array.from({ length: steps + 1 }, (_, n) => {
    const t = n / steps
    return p.map((v, k) => (1 - t) ** 2 * v + 2 * t * (1 - t) * mid[k] + t * t * q[k])
  })
}

function build() {
  // Spread the unreachable warnings evenly through a shell around the core
  const random = seeded(41)
  const taken = Object.values(FIXED)
  const lost = []
  while (lost.length < UNREACHED_COUNT) {
    let best = null
    let bestGap = -1
    for (let t = 0; t < 20; t++) {
      const y = random() * 2 - 1
      const turn = random() * Math.PI * 2
      const r = 0.62 + random() * 0.5
      const flat = Math.sqrt(1 - y * y)
      const p = [Math.cos(turn) * flat * r, y * r, Math.sin(turn) * flat * r]
      const gap = Math.min(...taken.map((q) => dist(p, q)))
      if (gap > bestGap) { best = p; bestGap = gap }
    }
    taken.push(best)
    lost.push(best)
  }

  // Each one ties to its nearest earlier neighbours, never to a route
  const loose = []
  lost.forEach((p, n) => {
    lost.slice(0, n)
      .map((q) => ({ q, gap: dist(p, q) }))
      .filter(({ gap }) => gap < 0.62)
      .sort((x, y) => x.gap - y.gap)
      .slice(0, 2)
      .forEach(({ q }) => loose.push(arc(q, p, 0.08, 6)))
  })

  const node = (id, kind) => ({ id, kind, at: FIXED[id], depth: depthOf(id) })
  const ids = Object.keys(FIXED)
  return {
    loose,
    threads: Object.entries(PARENT).map(([id, parent]) => ({
      id, depth: depthOf(parent), points: arc(FIXED[parent], FIXED[id], 0.14),
    })),
    nodes: [
      ...lost.map((at, n) => ({ id: `u${n}`, kind: 'lost', at, depth: 0 })),
      ...ids.filter((id) => id[0] === 'r').map((id) => node(id, 'route')),
      ...ids.filter((id) => !'rw'.includes(id[0])).map((id) => node(id, 'fn')),
      ...ids.filter((id) => id[0] === 'w').map((id) => node(id, 'real')),
    ],
  }
}

export const GRAPH = build()

// The ids along the path from a warning back to its route
export function pathTo(id) {
  const ids = [id]
  while (PARENT[ids.at(-1)]) ids.push(PARENT[ids.at(-1)])
  return ids
}
