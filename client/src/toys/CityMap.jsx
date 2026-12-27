import { useMemo, useState } from 'react'
import { EDGES, HOSPITAL, NODES, START, search } from './roads'
import ambulance from '../assets/real/amb.webp'
import cone from '../assets/real/cone.webp'

const line = (list) => list.map((n, i) => `${i ? 'L' : 'M'}${NODES[n].x} ${NODES[n].y}`).join('')
const middle = (e) => [(NODES[e.a].x + NODES[e.b].x) / 2, (NODES[e.a].y + NODES[e.b].y) / 2]

export default function CityMap() {
  const [start, setStart] = useState(START)
  const [shut, setShut] = useState(() => new Set())
  const found = useMemo(() => search(start, shut), [start, shut])

  const toggle = (id) => setShut((old) => {
    const next = new Set(old)
    if (!next.delete(id)) next.add(id)
    return next
  })
  const drive = found.route.length ? line(found.route) : ''
  const run = `${start}|${[...shut].join()}`
  const end = NODES[HOSPITAL], from = NODES[start]

  return (
    <figure className="toy map">
      <svg viewBox="0 0 400 268" role="img" aria-label="A street map with the quickest road to a hospital">
        <path className="park" d="M130 92h84v44h-84zM262 178h78v50h-78z" />
        <path className="river" d="M-10 190C60 170 96 236 176 214S300 250 420 236" />
        {EDGES.map((e) => <path key={e.id} className="kerb" strokeWidth={9 + e.jam * 3} d={line([e.a, e.b])} />)}
        {EDGES.map((e) => <path key={e.id} className={e.jam > 0.4 ? 'road busy' : 'road'} strokeWidth={6 + e.jam * 3} d={line([e.a, e.b])} />)}
        {drive && <path key={`r${run}`} className="best" pathLength="1" d={drive} />}
        {EDGES.map((e) => <path key={e.id} className="tap" d={line([e.a, e.b])} onClick={() => toggle(e.id)} />)}
        <g transform={`translate(${end.x - 13} ${end.y - 13})`}><rect className="hospital" width="26" height="26" rx="3" /><text x="13" y="20" textAnchor="middle">H</text></g>
        {[...shut].map((id) => {
          const [x, y] = middle(EDGES.find((e) => e.id === id))
          return <image key={id} className="cone" href={cone} x={x - 11} y={y - 24} width="22" height="30" />
        })}
        <g className={drive ? 'van' : ''} key={`v${run}`} style={drive ? { offsetPath: `path("${drive}")` } : { transform: `translate(${from.x}px, ${from.y}px)` }}>
          <image href={ambulance} x="-21" y="-15" width="42" height="23" />
        </g>
      </svg>
      <figcaption>
        <p className="toy-said" aria-live="polite">{found.minutes === null ? 'Every road is blocked. Open one again.' : `${Math.round(found.minutes)} minutes to the hospital. Tap a road to block it.`}</p>
        <div className="actions">
          <button className="btn" type="button" disabled={!found.roads.length} onClick={() => toggle(found.roads[Math.floor(found.roads.length / 2)])}>Block its way</button>
          <button className="btn" type="button" onClick={() => { setShut(new Set()); setStart(start === START ? 32 : START) }}>New emergency</button>
        </div>
      </figcaption>
    </figure>
  )
}
