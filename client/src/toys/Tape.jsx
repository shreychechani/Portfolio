import { useState } from 'react'
import tape from '../assets/real/tape.webp'
import reel from '../assets/real/reel.webp'

// MeetCut: play the recording, and the notes write themselves
const NOTES = [
  [8, 'Summary', 'The demo ships on Friday'],
  [38, 'To do', 'Test the upload'],
  [68, 'Decided', 'Review moves to Monday'],
]

export default function Tape() {
  const [at, setAt] = useState(34)
  return (
    <figure className="toy tape">
      <div className="cassette">
        <img src={tape} alt="" width="800" height="512" loading="lazy" />
        <b>Monday meeting</b>
        {[0, 1].map((k) => <img key={k} className="reel" src={reel} alt="" style={{ left: k ? '66.6%' : '33.4%', transform: `translate(-50%, -50%) rotate(${at * 14}deg)` }} />)}
      </div>
      <label>
        <span>Drag to play the meeting</span>
        <input type="range" min="0" max="100" value={at} onChange={(e) => setAt(Number(e.target.value))} />
      </label>
      <ul className="pad" aria-label="Notes">
        {NOTES.map(([from, kind, note]) => {
          const text = `${kind}: ${note}`
          return <li key={kind}>{text.slice(0, Math.round(text.length * Math.max(0, Math.min(1, (at - from) / 24))))}</li>
        })}
      </ul>
    </figure>
  )
}
