import { useMemo, useState } from 'react'
import { EDGES, HOSPITAL, NODES, START, search } from './roads'

const line = (list) => list.map((n, i) => `${i ? 'L' : 'M'}${NODES[n].x} ${NODES[n].y}`).join('')

export default function Route() {
  const [start, setStart] = useState(START)
  const [blocked, setBlocked] = useState(() => new Set())
  const found = useMemo(() => search(start, blocked), [start, blocked])

  const toggle = (id) => setBlocked((old) => {
    const next = new Set(old)
    if (!next.delete(id)) next.add(id)
    return next
  })
  const drive = found.route.length ? line(found.route) : ''
  const run = `${start}|${[...blocked].join()}`
  const end = NODES[HOSPITAL]

  return (
    <figure className="toy route">
      <svg viewBox="0 0 400 268" role="img" aria-label="A street map with the quickest route to a hospital">
        {EDGES.map((e) => <path key={e.id} className={`road ${blocked.has(e.id) ? 'shut' : ''}`} strokeWidth={2 + e.jam * 5} d={line([e.a, e.b])} />)}
        <g key={run}>
          {found.order.map((n, i) => <circle key={n} className="ripple" cx={NODES[n].x} cy={NODES[n].y} r="7" style={{ animationDelay: `${i * 22}ms` }} />)}
          {drive && <path className="best" pathLength="1" d={drive} style={{ animationDelay: `${found.order.length * 22}ms` }} />}
        </g>
        {EDGES.map((e) => <path key={e.id} className="tap" d={line([e.a, e.b])} onClick={() => toggle(e.id)} />)}
        {[...blocked].map((id) => {
          const e = EDGES.find((r) => r.id === id)
          return <path key={id} className="cone" d="M-7 -7L7 7M7 -7L-7 7" transform={`translate(${(NODES[e.a].x + NODES[e.b].x) / 2} ${(NODES[e.a].y + NODES[e.b].y) / 2})`} />
        })}
        {NODES.map((n, i) => i !== HOSPITAL && <g key={i} className="junction" onClick={() => setStart(i)}><circle className="tap-dot" cx={n.x} cy={n.y} r="13" /><circle cx={n.x} cy={n.y} r="4" /></g>)}
        <g transform={`translate(${end.x - 15} ${end.y - 15})`}><rect className="hospital" width="30" height="30" /><path className="cross" d="M15 7v16M7 15h16" /></g>
        {drive
          ? <g className="van" key={`v${run}`} style={{ offsetPath: `path("${drive}")`, animationDelay: `${found.order.length * 22 + 500}ms` }}><rect x="-14" y="-9" width="28" height="18" /><path d="M0 -5V5M-5 0H5" /></g>
          : <g transform={`translate(${NODES[start].x} ${NODES[start].y})`} className="van-stuck"><rect x="-14" y="-9" width="28" height="18" /></g>}
      </svg>
      <figcaption>
        <p className="toy-said" aria-live="polite">{found.minutes === null ? 'No way through. Open a road again.' : `${Math.round(found.minutes)} minutes to the hospital.`} Tap a road to block it, or a junction to start there.</p>
        <div className="actions">
          <button className="btn" type="button" disabled={!found.roads.length} onClick={() => toggle(found.roads[Math.floor(found.roads.length / 2)])}>Block its way</button>
          <button className="btn" type="button" onClick={() => { setBlocked(new Set()); setStart(START) }}>Reset</button>
        </div>
      </figcaption>
    </figure>
  )
}
