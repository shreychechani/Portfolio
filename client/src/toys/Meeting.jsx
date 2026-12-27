import { useState } from 'react'

// MeetCut: drag through a recording and the notes write themselves
const NOTES = [
  [22, 'We ship the demo on Friday.', 'Summary', 'Demo ships Friday'],
  [52, 'Priya will test the upload.', 'To do', 'Priya tests the upload'],
  [82, 'Let’s move the review to Monday.', 'Decision', 'Review moves to Monday'],
]
const BARS = Array.from({ length: 60 }, (_, n) => Math.max(10, Math.abs(Math.sin(n * 0.9) * Math.sin(n * 0.23 + 1)) * 100))

export default function Meeting() {
  const [at, setAt] = useState(30)
  return (
    <figure className="toy meeting">
      <div className="wave">
        {BARS.map((h, n) => <i key={n} className={(n / 60) * 100 < at ? 'on' : ''} style={{ height: `${h}%` }} />)}
        <input type="range" min="0" max="100" value={at} onChange={(e) => setAt(Number(e.target.value))} aria-label="Move through the recording" />
      </div>
      <ul>
        {NOTES.map(([when, said, kind, note]) => {
          const heard = Math.max(0, Math.min(1, (at - when + 18) / 14))
          const done = at >= when + 4
          return (
            <li key={kind} className={done ? 'done' : ''}>
              <span>{done ? kind : 'Listening'}</span>
              {done ? note : `${said.slice(0, Math.round(said.length * heard))}${heard > 0 && heard < 1 ? '…' : ''}` || ' '}
            </li>
          )
        })}
      </ul>
      <figcaption><p className="toy-said">Drag through the call and watch it turn into notes.</p></figcaption>
    </figure>
  )
}
