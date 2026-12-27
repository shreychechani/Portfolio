import { useRef, useState } from 'react'
import { seeded } from './useSim'

// Delta Radar: move your work around, and only the three nearest papers matter
const TOPICS = [
  ['Agents', ['When agents should ask for help', 'Agents that check their own work', 'Long tasks, short memories']],
  ['Security', ['Finding bugs that can be reached', 'Safer code from AI helpers', 'Reading warnings at scale']],
  ['Attention', ['Looking at fewer words', 'Longer text, less memory', 'What sparse models skip']],
  ['Vision', ['Seeing in poor light', 'Captions that stay true', 'Heat and colour together']],
  ['Search', ['Answers with a source', 'Better ranking, fewer calls', 'Finding the exact sentence']],
  ['Testing', ['Can a model grade a model?', 'Small tests, honest scores', 'When benchmarks mislead']],
]
const rand = seeded(7)
const PAPERS = TOPICS.flatMap(([topic, titles], k) => titles.map((title, n) => {
  const turn = ((k + 0.5) / 6 + (rand() - 0.5) * 0.12) * Math.PI * 2
  const far = 46 + n * 42 + rand() * 14
  return { topic, title, x: Math.cos(turn) * far, y: Math.sin(turn) * far }
}))
const REACH = 82

export default function Radar() {
  const svg = useRef(null)
  const [me, setMe] = useState({ x: 34, y: 62 })
  const [drag, setDrag] = useState(false)
  const near = PAPERS.map((p) => ({ ...p, gap: Math.hypot(p.x - me.x, p.y - me.y) })).filter((p) => p.gap < REACH).sort((a, b) => a.gap - b.gap).slice(0, 3)

  const place = (x, y) => {
    const far = Math.hypot(x, y), fit = far > 172 ? 172 / far : 1
    setMe({ x: x * fit, y: y * fit })
  }
  const follow = (e) => {
    const box = svg.current.getBoundingClientRect()
    place(((e.clientX - box.left) / box.width) * 400 - 200, ((e.clientY - box.top) / box.height) * 400 - 200)
  }
  const keys = (e) => {
    const by = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] }[e.key]
    if (by) { e.preventDefault(); place(me.x + by[0], me.y + by[1]) }
  }

  return (
    <figure className="toy radar">
      <svg ref={svg} viewBox="-200 -200 400 400"
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); setDrag(true); follow(e) }}
        onPointerMove={(e) => drag && follow(e)} onPointerUp={() => setDrag(false)} onPointerCancel={() => setDrag(false)}
      >
        <circle className="radar-dish" r="196" />
        {[65, 130].map((r) => <circle key={r} className="radar-ring" r={r} />)}
        <g className="radar-sweep"><path d="M0 0L196 0A196 196 0 0 0 138.6 -138.6Z" /><path className="edge" d="M0 0H196" /></g>
        {TOPICS.map(([t], k) => {
          const turn = ((k + 0.5) / 6) * Math.PI * 2
          return <text key={t} className="radar-topic" x={Math.cos(turn) * 158} y={Math.sin(turn) * 174 + 5} textAnchor="middle">{t}</text>
        })}
        {near.map((p) => <path key={p.title} className="radar-line" d={`M${me.x} ${me.y}L${p.x} ${p.y}`} />)}
        {PAPERS.map((p) => {
          const on = near.some((n) => n.title === p.title)
          return <rect key={p.title} className={on ? 'paper on' : 'paper'} x={p.x - (on ? 7 : 4)} y={p.y - (on ? 9 : 5)} width={on ? 14 : 8} height={on ? 18 : 10} />
        })}
        <g className="radar-me" transform={`translate(${me.x} ${me.y})`} tabIndex="0" role="button" aria-label="Your work. Use the arrow keys to move it." onKeyDown={keys}>
          <circle className="halo" r="24" /><circle r="13" /><text y="-20" textAnchor="middle">your work</text>
        </g>
      </svg>
      <figcaption>
        <p className="toy-said">Drag your work around. You get at most three papers, and often fewer.</p>
        <ul aria-live="polite">
          {near.map((p) => <li key={p.title}><strong>{p.title}</strong> {p.topic}</li>)}
          {!near.length && <li>Nothing close enough today, so it stays quiet.</li>}
        </ul>
        <p className="toy-note">A sketch of the idea, with made-up papers.</p>
      </figcaption>
    </figure>
  )
}
