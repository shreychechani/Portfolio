// A small street map and a real Dijkstra search over it
const COLS = 8
const ROWS = 5

function seeded(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return s / 2147483647
  }
}
const random = seeded(29)

export const NODES = Array.from({ length: COLS * ROWS }, (_, n) => ({
  x: Math.round(26 + (n % COLS) * 49 + (random() - 0.5) * 20),
  y: Math.round(26 + Math.floor(n / COLS) * 55 + (random() - 0.5) * 20),
}))

export const key = (a, b) => `${a}-${b}`

// jam: 0 is a clear road, 1 is heavy traffic
export const EDGES = NODES.flatMap((p, a) => {
  const near = []
  if (a % COLS < COLS - 1) near.push(a + 1)
  if (a + COLS < NODES.length) near.push(a + COLS)
  return near.filter(() => random() > 0.08).map((b) => {
    const jam = random() ** 2
    const minutes = (Math.hypot(p.x - NODES[b].x, p.y - NODES[b].y) / 50) * (1 + jam * 4)
    return { a, b, jam, minutes }
  })
})

export const START = COLS * 3 + 0
export const HOSPITAL = COLS * 1 + 6

function dijkstra() {
  const time = NODES.map(() => Infinity)
  const from = {}
  const order = []
  const open = new Set(NODES.keys())
  time[START] = 0
  while (open.size) {
    const here = [...open].reduce((a, b) => (time[b] < time[a] ? b : a))
    if (time[here] === Infinity) break
    open.delete(here)
    order.push(here)
    if (here === HOSPITAL) break
    for (const e of EDGES) {
      if (e.a !== here && e.b !== here) continue
      const next = e.a === here ? e.b : e.a
      if (time[here] + e.minutes < time[next]) {
        time[next] = time[here] + e.minutes
        from[next] = here
      }
    }
  }
  const route = [HOSPITAL]
  while (route[0] !== START) route.unshift(from[route[0]])
  return { time, order, route }
}

const result = dijkstra()
export const AT = result.time
export const ORDER = result.order
export const ROUTE = result.route
