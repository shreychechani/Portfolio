import { useEffect, useMemo, useState, useSyncExternalStore } from 'react'
import { buildGraph, pathTo } from './graphLayout'

const phone = window.matchMedia('(max-width: 700px)')
const subscribe = (cb) => {
  phone.addEventListener('change', cb)
  return () => phone.removeEventListener('change', cb)
}
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function ReachGraph() {
  const tall = useSyncExternalStore(subscribe, () => phone.matches)
  const graph = useMemo(() => buildGraph(tall), [tall])
  const [traced, setTraced] = useState(calm)
  const [picked, setPicked] = useState(null)

  // Show the pile first, then trace it once
  useEffect(() => {
    if (calm()) return
    const t = setTimeout(() => setTraced(true), 1600)
    return () => clearTimeout(t)
  }, [])

  const show = (value) => { setTraced(value); setPicked(null) }

  const path = picked && !picked.startsWith('u') ? pathTo(picked) : []
  let caption = traced
    ? 'Ravel follows the calls back from every warning. Only 7 connect to a public route, and those are the 7 real bugs.'
    : 'A security scanner reports 60 warnings and treats them all alike.'
  if (picked) {
    caption = path.length
      ? `Real: outside input gets here in ${path.length - 1} calls from a public route.`
      : 'Noise: no public route leads to this one.'
  }

  const knot = (id) => ({
    onPointerEnter: (e) => { if (e.pointerType === 'mouse') setPicked(id) },
    onPointerLeave: (e) => { if (e.pointerType === 'mouse') setPicked(null) },
    onClick: () => setPicked(id),
  })

  return (
    <figure className={`graph ${traced ? 'is-traced' : ''} ${path.length ? 'has-path' : ''}`}>
      <figcaption>
        <div className="switch" role="group" aria-label="Graph view">
          <button type="button" aria-pressed={!traced} onClick={() => show(false)}>All 60 warnings</button>
          <button type="button" aria-pressed={traced} onClick={() => show(true)}>The 7 that matter</button>
        </div>
        <p aria-live="polite">{caption}</p>
      </figcaption>
      <svg
        viewBox={`0 0 ${graph.width} ${graph.height}`}
        role="img"
        aria-label="A call graph with 60 security warnings. Threads from three public routes reach only 7 of them."
      >
        {graph.loose.map((e) => <path key={e.id} className="loose" d={e.d} />)}
        {graph.threads.map((e) => (
          <g key={e.id}>
            <path className="loose under" d={e.d} />
            <path
              className={`thread ${path.includes(e.id) ? 'on-path' : ''}`}
              d={e.d}
              pathLength="1"
              style={{ '--step': e.depth }}
            />
          </g>
        ))}
        {graph.functions.map((n) => <circle key={n.id} className="fn" cx={n.x} cy={n.y} r="4" />)}
        {graph.routes.map((n) => (
          <rect key={n.id} className="route" x={n.x - 9} y={n.y - 9} width="18" height="18" />
        ))}
        {graph.lost.map((n) => (
          <g key={n.id} {...knot(n.id)}>
            <circle className="hit" cx={n.x} cy={n.y} r="17" />
            <circle className={`knot lost ${picked === n.id ? 'is-picked' : ''}`} cx={n.x} cy={n.y} r="7" />
          </g>
        ))}
        {graph.reached.map((n) => (
          <g key={n.id} {...knot(n.id)}>
            <circle className="hit" cx={n.x} cy={n.y} r="20" />
            <circle className="knot real" cx={n.x} cy={n.y} r="7" style={{ '--step': n.depth }} />
          </g>
        ))}
      </svg>
    </figure>
  )
}
