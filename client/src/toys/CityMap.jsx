import { useMemo, useRef, useState } from 'react'
import { EDGES, HOSPITAL, NODES, START, search } from './roads'
import ambulance from '../assets/real/amb.webp'
import cone from '../assets/real/cone.webp'
import { calm, useAuto } from './loop'
import Pause from './Pause'

const line = (list) => list.map((n, i) => `${i ? 'L' : 'M'}${NODES[n].x} ${NODES[n].y}`).join('')
const middle = (e) => [(NODES[e.a].x + NODES[e.b].x) / 2, (NODES[e.a].y + NODES[e.b].y) / 2]
const CALLS = [START, 32, 0, 39, 16]
const HOP = 760 // ms to drive one road

// Ordinary traffic, going round the blocks
const TRAFFIC = [[1, 2, 10, 9, 1], [12, 13, 21, 20, 12], [17, 18, 26, 25, 17], [28, 29, 37, 36, 28], [22, 23, 31, 30, 22], [3, 4, 12, 11, 3], [33, 34, 26, 25, 33]]
const CARS = ['#c33a2c', '#2b4f8f', '#f4f4f0', '#3a3f45', '#d9a441', '#5c7f5e', '#9aa3ad']

export default function CityMap() {
  const ref = useRef(null)
  const [now, setNow] = useState({ at: START, call: 0, step: 0, shut: new Set(), wait: 1500, turn: 0 })
  const { at, shut } = now
  const found = useMemo(() => search(at, shut), [at, shut])
  const there = at === HOSPITAL

  const change = (next) => setNow((s) => ({ ...s, turn: s.turn + 1, ...next(s) }))
  const newCall = () => change((s) => ({ call: (s.call + 1) % CALLS.length, at: CALLS[(s.call + 1) % CALLS.length], step: 0, shut: new Set(), wait: 1500 }))
  const flip = (id) => change((s) => {
    const next = new Set(s.shut)
    if (!next.delete(id)) next.add(id)
    return { shut: next, wait: 1100 }
  })
  // The road two turns ahead closes, as long as there's still another way
  const ahead = () => found.roads.slice(1).find((id) => search(at, new Set([...shut, id])).minutes !== null)

  const running = useAuto(ref, now.turn, there ? 3000 : now.wait, () => {
    if (there) return newCall()
    if (!found.route.length) return change(() => ({ shut: new Set(), wait: 1100 }))
    const id = (now.step === 1 || now.step === 3) && shut.size < 3 && ahead()
    if (id) return change((s) => ({ shut: new Set([...s.shut, id]), step: s.step + 1, wait: 1300 }))
    change((s) => ({ at: found.route[1], step: s.step + 1, wait: HOP }))
  })
  const drive = found.route.length > 1 ? line(found.route) : ''
  const end = NODES[HOSPITAL]

  return (
    <figure className={`toy map ${running ? '' : 'still'}`} ref={ref}>
      <svg viewBox="0 0 400 268" role="img" aria-label="A street map. An ambulance drives to the hospital and changes its way when a road closes.">
        <path className="park" d="M130 92h84v44h-84zM262 178h78v50h-78z" />
        <path className="river" d="M-10 190C60 170 96 236 176 214S300 250 420 236" />
        {EDGES.map((e) => <path key={e.id} className="kerb" strokeWidth={9 + e.jam * 3} d={line([e.a, e.b])} />)}
        {EDGES.map((e) => <path key={e.id} className={e.jam > 0.4 ? 'road busy' : 'road'} strokeWidth={6 + e.jam * 3} d={line([e.a, e.b])} />)}
        {drive && <path key={`${now.call}|${[...shut].join()}`} className="best" pathLength="1" d={drive} />}
        {!calm() && TRAFFIC.map((loop, k) => (
          <g key={k} className="car" style={{ offsetPath: `path("${line(loop)}")`, animationDuration: `${15 + k * 2.3}s`, animationDelay: `${-k * 3.1}s` }}>
            <rect x="-5" y="-2.7" width="10" height="5.4" rx="1.8" fill={CARS[k]} /><rect x="-1" y="-2" width="3.6" height="4" rx="0.8" fill="#1c2430" opacity="0.7" />
          </g>
        ))}
        {EDGES.map((e) => <path key={e.id} className="tap" d={line([e.a, e.b])} onClick={() => flip(e.id)} />)}
        <g transform={`translate(${end.x - 13} ${end.y - 13})`}><rect className="hospital" width="26" height="26" rx="3" /><text x="13" y="20" textAnchor="middle">H</text></g>
        {[...shut].map((id) => {
          const [x, y] = middle(EDGES.find((e) => e.id === id))
          return <image key={id} className="cone" href={cone} x={x - 11} y={y - 24} width="22" height="30" />
        })}
        <g className="van" key={now.call} style={{ transform: `translate(${NODES[at].x}px, ${NODES[at].y}px)`, transitionDuration: `${HOP}ms` }}>
          <image href={ambulance} x="-21" y="-15" width="42" height="23" />
        </g>
      </svg>
      <figcaption>
        <p className="toy-said">
          {there ? 'It’s there. Here comes the next call.'
            : found.minutes === null ? 'Every road is blocked. Open one again.'
              : `${Math.max(1, Math.round(found.minutes))} minutes to go.${shut.size ? ' A road closed, so it found another way.' : ' Tap a road to block it.'}`}
        </p>
        <div className="actions">
          <button className="btn" type="button" disabled={!found.roads.length} onClick={() => flip(ahead() ?? found.roads[0])}>Block its way</button>
          <button className="btn" type="button" onClick={newCall}>New emergency</button>
          <Pause />
        </div>
      </figcaption>
    </figure>
  )
}
