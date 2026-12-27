import { useRef, useState } from 'react'
import stamp from '../assets/real/stamp.webp'
import { calm, useAuto } from './loop'
import Pause from './Pause'

// Ravel Security Room: the AI has done the repair, but only one stamp lets it go live
const STAMPS = ['Looks good', 'Maybe', 'Approved']
const NOTES = {
  '': 'I’ve fixed it and tested it. Can I put it live?',
  'Looks good': 'Sorry, “looks good” isn’t a yes. I’ll wait.',
  Maybe: 'Maybe isn’t a yes either. Still waiting.',
  Approved: 'Thank you! It’s live, and your name is in the log.',
}

export default function Stamp() {
  const ref = useRef(null)
  const [now, setNow] = useState({ ink: [], wait: 2600, n: 0 })
  const { ink } = now
  const last = ink.at(-1) ?? ''
  const done = last === 'Approved'

  const press = (word, wait) => setNow((s) => ({ ink: s.ink.at(-1) === 'Approved' ? [word] : [...s.ink.slice(-3), word], wait, n: s.n + 1 }))
  const next = done ? '' : ink.includes('Maybe') ? 'Approved' : ink.length ? 'Maybe' : 'Looks good'
  // Left alone, it tries each stamp in turn, then starts again
  useAuto(ref, now.n, now.wait, () => (done ? setNow((s) => ({ ink: [], wait: 2600, n: s.n + 1 })) : press(next, next === 'Approved' ? 5000 : 3400)))

  return (
    <figure className="toy stampdesk" ref={ref}>
      <div key={done ? 'sent' : 'open'} className={`form ${done ? 'sent' : ''} ${!ink.length && now.n ? 'fresh' : ''}`}>
        <h4>Repair note</h4>
        <dl>
          <div><dt>Warnings checked</dt><dd>3</dd></div>
          <div><dt>Harmless</dt><dd>2</dd></div>
          <div><dt>Real</dt><dd>1. A stranger could read customer details through the search box.</dd></div>
          <div><dt>Repair</dt><dd>Done and tested</dd></div>
        </dl>
        <p className="form-sign">Owner’s decision</p>
        <div className="form-ink">
          {ink.map((word, n) => <span key={n} className={word === 'Approved' ? 'yes' : ''} style={{ '--n': n }}>{word}</span>)}
          {ink.length > 0 && <img key={now.n} className="press" src={stamp} alt="" />}
        </div>
      </div>
      <p className="reply" key={now.n}><span>{NOTES[last]}</span></p>
      <div className="stamps" role="group" aria-label="Pick a stamp">
        {STAMPS.map((word) => (
          <button key={word} className={word === last ? 'used' : ''} type="button" onClick={() => press(word, 6000)}>
            <img src={stamp} alt="" width="360" height="383" loading="lazy" /><span>{word}</span>
          </button>
        ))}
      </div>
      <figcaption>
        <p className="toy-said">{done ? 'That’s the whole idea. The AI does the work, and a person decides.' : 'You’re the owner. Pick a stamp.'}</p>
        {!calm() && <Pause />}
      </figcaption>
    </figure>
  )
}
