import { useState } from 'react'

// Image captioning: change the picture and the sentence follows. A drawing, not the live model.
export default function Caption() {
  const [night, setNight] = useState(false)
  const [whale, setWhale] = useState(false)
  const words = `a ${whale ? 'whale swims' : 'boat sails'} ${whale ? 'in' : 'on'} the ${night ? 'dark sea under the moon' : 'water at sunset'}`.split(' ')
  return (
    <figure className="toy caption">
      <svg viewBox="0 0 320 200" className={night ? 'night' : ''} role="img" aria-label={words.join(' ')}>
        <path className="c-sky" d="M0 0h320v130H0z" /><path className="c-glow" d="M0 76h320v74H0z" />
        <circle className="c-sun" cx="256" cy="84" r="28" /><circle className="c-moon" cx="256" cy="50" r="22" />
        <g className="c-ride">
          {whale
            ? <g><path fill="#33507e" d="M92 142c2-40 40-52 74-46 30 5 46 24 62 26 4-12 2-24-8-32 18-2 26 6 30 14 8-6 20-8 32 0-12 6-22 12-24 28-6 16-30 24-60 24h-70c-20 0-36-4-36-14z" /><circle cx="118" cy="126" r="4" fill="#fff" /><path className="c-spout" d="M140 86c0-18-12-22-18-20M140 86c0-18 12-22 18-20" /></g>
            : <g><path fill="#fff" d="M156 34v88h-52z" /><path fill="#dfe8f2" d="M164 48v74h44z" /><path fill="#4a2b20" d="M158 30h4v98h-4z" /><path fill="#7a3b26" d="M96 128h128l-20 26h-88z" /></g>}
        </g>
        <path className="c-sea" d="M0 140q20 -9 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0V200H0z" />
      </svg>
      <p className="caption-text" key={words.join()}>{words.map((w, n) => <i key={n} style={{ animationDelay: `${n * 110}ms` }}>{w} </i>)}</p>
      <figcaption>
        <div className="actions">
          <button className="btn" type="button" onClick={() => setNight(!night)}>{night ? 'Bring back the sun' : 'Make it night'}</button>
          <button className="btn" type="button" onClick={() => setWhale(!whale)}>{whale ? 'Bring back the boat' : 'Swap in a whale'}</button>
        </div>
        <p className="toy-note">A drawing of the idea, not the live model.</p>
      </figcaption>
    </figure>
  )
}
