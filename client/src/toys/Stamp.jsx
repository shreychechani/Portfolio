import { useState } from 'react'
import stamp from '../assets/real/stamp.webp'

// Ravel Security Room: the AI has done the repair, but only one stamp lets it go live
const STAMPS = ['Looks good', 'Maybe', 'Approved']
const NOTES = {
  '': 'I’ve fixed it and tested it. Can I put it live?',
  'Looks good': 'Sorry, “looks good” isn’t a yes. I’ll wait.',
  Maybe: 'Maybe isn’t a yes either. Still waiting.',
  Approved: 'Thank you! It’s live, and your name is in the log.',
}

export default function Stamp() {
  const [ink, setInk] = useState([])
  const last = ink.at(-1) ?? ''
  const done = last === 'Approved'

  return (
    <figure className="toy stampdesk">
      <div className={`form ${done ? 'sent' : ''}`}>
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
          {ink.length > 0 && <img key={ink.length} className="press" src={stamp} alt="" />}
        </div>
      </div>
      <p className="reply" key={ink.length} aria-live="polite"><span>{NOTES[last]}</span></p>
      <div className="stamps" role="group" aria-label="Pick a stamp">
        {STAMPS.map((word) => (
          <button key={word} type="button" disabled={done} onClick={() => setInk([...ink.slice(-3), word])}>
            <img src={stamp} alt="" width="360" height="383" loading="lazy" /><span>{word}</span>
          </button>
        ))}
      </div>
      <figcaption>
        <p className="toy-said">{done ? 'That’s the whole idea. The AI does the work, and a person decides.' : 'You’re the owner. Pick a stamp.'}</p>
        {done && <button className="btn" type="button" onClick={() => setInk([])}>Start again</button>}
      </figcaption>
    </figure>
  )
}
