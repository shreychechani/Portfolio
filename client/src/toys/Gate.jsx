import { useEffect, useRef, useState } from 'react'

// Ravel Security Room: the visitor plays the security owner. Only one word merges the fix.
const BEFORE = [
  ['sec-scanner', <>3 warnings: SQL injection, eval, unsafe YAML</>],
  ['ravel', <><i className="tag real">Reachable</i> SQL injection, through GET /api/search. The other two: <b>no route leads there</b>.</>],
  ['sec-fixer', <>Fixed on a branch and the tests pass. Merge it?</>],
]
const NO = [
  'Not merged. “Looks good” is not a yes.',
  'Still not merged. Nice try.',
  'Not merged. I need one exact word.',
  'I can do this all day. The word is “approved”.',
]
const isYes = (text) => /^(@sec-fixer\s+)?approved[.!]?$/i.test(text.trim())

export default function Gate() {
  const [talk, setTalk] = useState([])
  const [text, setText] = useState('')
  const log = useRef(null)
  const merged = talk.some((m) => m.done)
  const wrong = talk.filter((m) => m.who === 'You').length

  useEffect(() => { log.current.scrollTop = log.current.scrollHeight }, [talk])

  const send = (words) => {
    if (!words.trim() || merged) return
    const reply = isYes(words)
      ? [{ who: 'sec-fixer', text: 'Merged.', done: true }, { who: 'ravel', text: 'Scanned again: 0 reachable warnings. Written in the ledger, with your name.' }]
      : [{ who: 'sec-fixer', text: NO[Math.min(wrong, NO.length - 1)] }]
    setTalk([...talk, { who: 'You', text: words.trim() }, ...reply])
    setText('')
  }

  return (
    <figure className="toy gate">
      <svg className={`branch ${merged ? 'merged' : ''} ${wrong && !merged ? 'no' : ''}`} key={merged ? 'yes' : `no${wrong}`} viewBox="0 0 560 92" role="img" aria-label={merged ? 'The fix is merged into main' : 'The fix is waiting on its own branch'}>
        <path d="M8 24H552" />
        <path className="branch-fix" d="M90 24C130 24 126 70 168 70H392" />
        <path className="branch-in" pathLength="1" d="M392 70C440 70 436 24 480 24" />
        <circle cx="50" cy="24" r="9" /><circle className="fix" cx="220" cy="70" r="9" /><circle className="fix" cx="300" cy="70" r="9" />
        <g className="branch-tip"><circle className="fix" cx="392" cy="70" r="12" /></g>
        <circle className="branch-end" cx="480" cy="24" r="12" />
        <text x="8" y="58">main</text><text x="168" y="50">the fix</text>
      </svg>
      <div className="chatbox">
        <p className="chatbox-name">#fix-sqli-search</p>
        <div className="chatbox-log" ref={log} tabIndex="0" role="log" aria-label="Team chat">
          {BEFORE.map(([who, words]) => <div key={who} className="say"><strong>{who}</strong><p>{words}</p></div>)}
          {talk.map((m, n) => <div key={n} className={`say new ${m.who === 'You' ? 'you' : ''} ${m.done ? 'done' : ''}`}><strong>{m.who}</strong><p>{m.text}</p></div>)}
        </div>
        {merged
          ? <div className="chatbox-row"><button className="btn" type="button" onClick={() => setTalk([])}>Play it again</button></div>
          : (
            <form onSubmit={(e) => { e.preventDefault(); send(text) }}>
              <div className="chips">
                {['looks good', 'ship it!!', 'approved'].map((c) => <button key={c} type="button" onClick={() => send(c)}>{c}</button>)}
              </div>
              <div className="chatbox-row">
                <input aria-label="Your message as the security owner" value={text} onChange={(e) => setText(e.target.value)} placeholder="Type a message" maxLength="80" />
                <button className="btn btn-solid" type="submit">Send</button>
              </div>
            </form>
          )}
      </div>
      <p className="toy-note">You’re the security owner. The real agents follow the same rule in a team chat, where only “@sec-fixer approved” from the owner’s own account counts. This copy is scripted.</p>
    </figure>
  )
}
