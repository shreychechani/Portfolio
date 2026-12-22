import Stage from './Stage'
import { ease, span, typed } from './time'

const COLS = 34
const ROWS = 10
// When each mark is dropped: 1 level, 2 place, 3 topic, 0 survives the rules
let seed = 19
const FATE = Array.from({ length: COLS * ROWS }, () => {
  seed = (seed * 16807) % 2147483647
  const r = seed % 101
  return r < 38 ? 1 : r < 68 ? 2 : r < 96 ? 3 : 0
})
const RULES = ['Right level?', 'Right place?', 'Right topic?']

const ROLES = [
  { role: 'AI engineer, evals', parts: [35, 27, 16, 9] },
  { role: 'LLM tooling intern', parts: [33, 24, 18, 8] },
  { role: 'Security engineer', parts: [30, 26, 14, 8] },
  { role: 'Data platform', parts: [18, 12, 12, 9] },
  { role: 'Mobile developer', parts: [9, 6, 15, 7] },
]
const PARTS = ['Skills', 'Evidence', 'Level', 'Logistics']

const DRAFT = 'You’re hiring for evals. We built Ravel: on 2 labelled repos it cut 60 raw warnings to 7, and all 7 were real bugs. Could I show you how?'
const PROOF = 'on 2 labelled repos it cut 60 raw warnings to 7'

const STEPS = [
  { at: 0, name: 'Filter', note: 'About 3,400 open roles from 81 companies. Plain rules drop most of them, with no AI cost.' },
  { at: 6.5, name: 'Score', note: 'A model scores the rest out of 100 on a strict rubric. The top three to five go on.' },
  { at: 12.5, name: 'Draft', note: 'It writes one short message. Every claim has to come from the profile.' },
  { at: 18.5, name: 'Check', note: 'A second model checks the claim, then it lands in the inbox. A human presses send.' },
]

function Draft({ t }) {
  const text = typed(DRAFT, t, 13, 34)
  const from = DRAFT.indexOf(PROOF)
  const lit = t > 19
  return (
    <div className="sc-draft">
      <div className="win">
        <p className="win-head">Draft message</p>
        <p className="sc-text">
          {text.slice(0, from)}
          <mark className={lit ? 'on' : ''}>{text.slice(from, from + PROOF.length)}</mark>
          {text.slice(from + PROOF.length)}
          {t < 17.4 && <b className="caret" />}
        </p>
      </div>
      <i className="sc-link"><i style={{ transform: `scaleY(${ease(t, 19.1, 19.8)})` }} /></i>
      <div className={`win sc-proof ${t > 19.8 ? 'on' : ''}`} style={{ opacity: 0.4 + 0.6 * span(t, 19.4, 19.8) }}>
        <p className="win-head">Profile, evidence 1: Ravel</p>
        <p>Cut 60 raw warnings to 7, all 7 real bugs</p>
      </div>
      <p className="sc-done" style={{ opacity: span(t, 20.8, 21.2) }}><i className="tag good">Claim found</i> Ready in your inbox. You press send.</p>
    </div>
  )
}

export default function ScoutScene() {
  return (
    <Stage
      label="About 3,400 job posts filtered by rules, scored on a rubric, and turned into a short message whose claim is checked against the profile."
      steps={STEPS}
      length={24}
    >
      {(t) => {
        if (t >= 12.5) return <Draft t={t} />
        if (t >= 6.5) {
          const order = ease(t, 9.8, 10.6)
          return (
            <div className="sc-score">
              <div className="sc-key">{PARTS.map((p, n) => <span key={p}><i className={`p${n}`} />{p}</span>)}</div>
              {ROLES.map((r, n) => {
                const total = r.parts.reduce((a, b) => a + b, 0)
                const grow = ease(t, 6.9 + n * 0.35, 8.3 + n * 0.35)
                const kept = n < 3
                return (
                  <div key={r.role} className={`win sc-row ${kept && order > 0.5 ? 'kept' : ''}`} style={{ opacity: kept ? 1 : 1 - 0.65 * order }}>
                    <strong>{r.role}</strong>
                    <b>{Math.round(total * grow)}</b>
                    <div className="sc-bar">
                      {r.parts.map((v, k) => <i key={k} className={`p${k}`} style={{ width: `${v * grow}%` }} />)}
                    </div>
                  </div>
                )
              })}
              <p className="sample">Sample roles and scores</p>
            </div>
          )
        }
        const rule = Math.min(2, Math.max(0, Math.floor((t - 1) / 1.6)))
        const sweep = t > 1 && t < 5.8 ? ((t - 1) % 1.6) / 1.3 : -1
        const left = FATE.filter((f, n) => !f || t < 1 + (f - 1) * 1.6 + ((n % COLS) / COLS) * 1.3).length
        return (
          <div className="sc-filter">
            <div className="sc-rules">
              {RULES.map((r, n) => <span key={r} className={t > 1 && t < 5.8 && n === rule ? 'on' : t > 2.6 + n * 1.6 ? 'done' : ''}>{r}</span>)}
            </div>
            <svg viewBox="0 0 340 100">
              {FATE.map((f, n) => {
                const x = n % COLS
                const gone = f ? span(t, 1 + (f - 1) * 1.6 + (x / COLS) * 1.3, 1.25 + (f - 1) * 1.6 + (x / COLS) * 1.3) : 0
                const keep = !f && t > 5.8
                return <rect key={n} className={keep ? 'kept' : 'mark'} x={x * 10 + 2} y={Math.floor(n / COLS) * 10 + 2 + gone * 6} width="6" height="6" opacity={keep ? 1 : 0.75 - 0.68 * gone} />
              })}
              {sweep >= 0 && sweep <= 1 && <rect className="sweep" x={sweep * 340} y="-3" width="2" height="106" />}
            </svg>
            <p><strong>{left < 340 ? `About ${(left * 10).toLocaleString('en-IN')}` : 'About 3,400'}</strong> roles left <span className="sample">Each mark is 10 roles. Drop rates are illustrative.</span></p>
          </div>
        )
      }}
    </Stage>
  )
}
