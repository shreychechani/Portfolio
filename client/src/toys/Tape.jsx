import { useEffect, useRef, useState } from 'react'
import tape from '../assets/real/tape.webp'
import reel from '../assets/real/reel.webp'
import { calm, usePaused, useSeen } from './loop'
import Pause from './Pause'

// MeetCut: the recording plays, and the notes write themselves
const MEETINGS = [
  ['Monday meeting', [[8, 'Summary: The demo ships on Friday'], [38, 'To do: Test the upload'], [68, 'Decided: Review moves to Monday']]],
  ['Client call', [[8, 'Summary: They like the new logo'], [38, 'To do: Send the price list'], [68, 'Decided: Start in January']]],
]
const LONG = 14 // seconds for one meeting

export default function Tape() {
  const ref = useRef(null), hold = useRef(0)
  const [{ at, side }, setNow] = useState(() => ({ at: calm() ? 100 : 0, side: 0 }))
  const seen = useSeen(ref), paused = usePaused()

  useEffect(() => {
    if (!seen || paused || calm()) return
    let frame, last = performance.now()
    const tick = (time) => {
      const dt = Math.min(0.05, (time - last) / 1000)
      last = time
      if (hold.current > 0) hold.current -= dt
      else setNow((s) => (s.at >= 118 ? { at: 0, side: (s.side + 1) % MEETINGS.length } : { ...s, at: s.at + (dt / LONG) * 100 }))
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [seen, paused])

  const [name, notes] = MEETINGS[side]
  return (
    <figure className="toy tape" ref={ref}>
      <div className="cassette">
        <img src={tape} alt="" width="800" height="512" loading="lazy" />
        <b>{name}</b>
        {[0, 1].map((k) => <img key={k} className="reel" src={reel} alt="" style={{ left: k ? '66.6%' : '33.4%', transform: `translate(-50%, -50%) rotate(${at * 14}deg)` }} />)}
      </div>
      <label>
        <span>Drag to any part of the meeting</span>
        <input type="range" min="0" max="100" value={Math.min(100, at)} onChange={(e) => { hold.current = 1.5; setNow((s) => ({ ...s, at: Number(e.target.value) })) }} />
      </label>
      <ul className="pad" aria-label="Notes">
        {notes.map(([from, text]) => <li key={text}>{text.slice(0, Math.round(text.length * Math.max(0, Math.min(1, (at - from) / 24))))}</li>)}
      </ul>
      <Pause />
    </figure>
  )
}
