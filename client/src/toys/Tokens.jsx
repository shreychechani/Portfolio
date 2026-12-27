import { useRef, useState } from 'react'
import { calm, useAuto } from './loop'
import Pause from './Pause'

// A small GPT-2. The token numbers are GPT-2's own, and the pattern comes from window_mask() in our code,
// drawn with blocks of 4 tokens (the model uses 64). Which experts get picked is made up.
const TOKENS = [['I', 40], ['left', 1364], ['my', 616], ['umbrella', 25510], ['on', 319], ['the', 262], ['bus', 1323], [',', 11], ['so', 523], ['I', 314], ['got', 1392], ['completely', 3190], ['soaked', 33657], ['on', 319], ['the', 262], ['way', 835]]
const SIZE = TOKENS.length
const BLOCK = 4
const looks = (i, j, near) => j <= i && (!near || Math.floor(j / BLOCK) >= Math.floor(i / BLOCK) - 1)
const count = (rows, near) => { let n = 0; for (let i = 0; i < rows; i++) for (let j = 0; j <= i; j++) n += looks(i, j, near); return n }
const experts = (t, layer) => { const a = (t * 5 + layer * 3) % 4; return [a, (a + 1 + ((t + layer) % 3)) % 4] }
const strip = (t) => Array.from({ length: 28 }, (_, k) => 0.2 + 0.8 * Math.abs(Math.sin(TOKENS[t][1] * 0.37 + k * (1.3 + t * 0.11))))

export default function Tokens() {
  const ref = useRef(null)
  const [now, setNow] = useState(() => ({ t: calm() ? SIZE - 1 : 0, near: calm(), wait: 1500, n: 0 }))
  const { t, near } = now
  const end = t === SIZE - 1

  const running = useAuto(ref, now.n, end ? 3200 : now.wait, () => setNow((s) => (
    s.t === SIZE - 1 ? { t: 0, near: !s.near, wait: 1500, n: s.n + 1 } : { ...s, t: s.t + 1, wait: 1500, n: s.n + 1 }
  )))
  const set = (next) => setNow((s) => ({ ...s, wait: 4000, n: s.n + 1, ...next }))
  const [word, id] = TOKENS[t]
  const back = count(t + 1, near) - count(t, near)

  return (
    <figure className={`toy tokens ${running ? '' : 'still'}`} ref={ref}>
      <div className="tokens-grid">
        <div className="mask">
          <div className="mask-rows">
            {TOKENS.map(([name], i) => (
              <div key={i} className={`mask-row ${i === t ? 'me' : i < t ? 'past' : ''}`}>
                <button type="button" aria-pressed={i === t} onClick={() => set({ t: i })}>{name}</button>
                {TOKENS.map((_, j) => <i key={j} className={j > i ? '' : looks(i, j, near) ? 'on' : 'skip'} style={{ '--j': j }} />)}
              </div>
            ))}
          </div>
          <p className="toy-note">Each row is one token. A filled square is an earlier token it compares itself with.</p>
        </div>

        <div className="stack" key={now.n}>
          <div className="stage"><b className="chip">{word}</b><span>is token number {id.toLocaleString('en-US')}</span></div>
          <div className="stage"><span className="strip" aria-hidden="true">{strip(t).map((v, k) => <i key={k} style={{ '--v': v }} />)}</span><span>turned into 384 numbers</span></div>
          <ol>
            {Array.from({ length: 6 }, (_, layer) => (
              <li key={layer} style={{ '--l': layer }}>
                <b>Block {layer + 1}</b>
                <span>Attention</span>
                {layer % 2
                  ? <span className="experts" role="img" aria-label="Two of four experts">{[0, 1, 2, 3].map((e) => <i key={e} className={experts(t, layer).includes(e) ? 'on' : ''} />)}</span>
                  : <span>MLP</span>}
              </li>
            ))}
          </ol>
          <div className="stage last"><span><b>50,257 scores</b>, one for every token that could come next</span></div>
        </div>
      </div>
      <figcaption>
        <div className="switch" role="group" aria-label="Attention type">
          <button type="button" aria-pressed={!near} onClick={() => set({ near: false, t: 0, wait: 1500 })}>Full attention</button>
          <button type="button" aria-pressed={near} onClick={() => set({ near: true, t: 0, wait: 1500 })}>Sliding window</button>
        </div>
        <p className="toy-said">
          {end
            ? near ? `Done with ${count(SIZE, true)} comparisons instead of ${count(SIZE, false)}. On 2,048 tokens, it skips 91% of them.` : `Done, after ${count(SIZE, false)} comparisons. On 2,048 tokens it would be about 2.1 million.`
            : t === 0 ? `“${word}” is the first token, so it can only look at itself.`
              : `“${word}” compares itself with ${back} tokens, itself included. ${count(t + 1, near)} comparisons so far.`}
        </p>
        <Pause />
        <p className="toy-note">In blocks 2, 4 and 6, a router sends each token to 2 of 4 expert networks. The window here is drawn small, and the experts it picks are made up.</p>
      </figcaption>
    </figure>
  )
}
