import Stage from './Stage'
import { ease, span } from './time'

const WORDS = ['the', 'cat', 'sat', 'on', 'the', 'mat', 'and', 'it', 'was', 'warm']
const N = WORDS.length
// Which earlier words each pattern lets a word look at. The learned picks are
// illustrative; in the model a small network chooses them.
const LOOKS = {
  dense: (r, c) => c <= r,
  window: (r, c) => c <= r && r - c < 3,
  learned: (r, c) => c <= r && (r - c < 1 || [[1, 0], [2, 1], [3, 2], [4, 3], [5, 2], [5, 3], [6, 2], [7, 1], [7, 5], [8, 7], [8, 1], [9, 5], [9, 7]].some(([a, b]) => a === r && b === c)),
}
const ROUTES = [[0, 2], [1, 3], [0, 1], [2, 3], [0, 2], [1, 3], [1, 2], [0, 3], [0, 1], [2, 3]]

const STEPS = [
  { at: 0, name: 'Dense', note: 'Run A, the baseline: every word looks back at every earlier word.' },
  { at: 6, name: 'Window', note: 'Run B: each word looks only at its recent neighbours, so there is far less to compute.' },
  { at: 12, name: 'Experts', note: 'Run C adds a mixture of experts: each word goes to 2 of 4 small networks.' },
  { at: 18, name: 'Learned', note: 'Run D: the model learns which earlier words are worth a look, near or far.' },
]

const X = (n) => 28 + n * 51.5
const mid = (n) => X(n) + 0

function Words({ row }) {
  return WORDS.map((w, n) => (
    <g key={n} className={n === row ? 'word now' : 'word'}>
      <rect x={X(n) - 24} y="366" width="48" height="30" />
      <text x={mid(n)} y="387" textAnchor="middle">{w}</text>
    </g>
  ))
}

function Attention({ kind, t }) {
  const looks = LOOKS[kind]
  const at = Math.min(N - 0.01, Math.max(0, (t - 0.3) / 0.45))
  const row = Math.floor(at)
  const part = at - row
  let used = 0
  let all = 0
  for (let r = 0; r <= row; r++) for (let c = 0; c <= r; c++) { all++; if (looks(r, c)) used++ }
  return (
    <>
      {Array.from({ length: N * N }, (_, n) => {
        const r = Math.floor(n / N)
        const c = n % N
        if (c > r) return null
        const on = looks(r, c) && (r < row || (r === row && part > (c / N) * 0.6))
        return <rect key={n} className={`cell ${on ? 'on' : ''} ${r === row ? 'now' : ''}`} x={20 + c * 20} y={14 + r * 20} width="18" height="18" />
      })}
      <text x="268" y="52" className="big">{used} of {all}</text>
      <text x="268" y="78">word pairs compared</text>
      <rect className="meter" x="268" y="96" width="232" height="14" />
      <rect className="meter on" x="268" y="96" width={232 * (used / all)} height="14" />
      {Array.from({ length: row }, (_, c) => looks(row, c) && (
        <path
          key={c}
          className="look"
          pathLength="1"
          strokeDasharray="1"
          strokeDashoffset={1 - ease(part, 0, 0.7)}
          d={`M${mid(row)} 364C${mid(row)} ${364 - (row - c) * 13 - 22} ${mid(c)} ${364 - (row - c) * 13 - 22} ${mid(c)} 364`}
        />
      ))}
      <Words row={row} />
    </>
  )
}

function Experts({ t }) {
  const at = Math.min(N - 0.01, Math.max(0, (t - 0.3) / 0.52))
  const word = Math.floor(at)
  const part = at - word
  const boxX = (e) => 20 + e * 125
  return (
    <>
      {[0, 1, 2, 3].map((e) => {
        const on = ROUTES[word].includes(e) && part > 0.45
        const load = ROUTES.slice(0, word).filter((r) => r.includes(e)).length + (on ? 1 : 0)
        return (
          <g key={e} className={`expert ${on ? 'on' : ''}`}>
            <rect className="box" x={boxX(e)} y="30" width="105" height="118" />
            {[0, 1, 2].map((l) => [0, 1, 2].map((k) => (
              <circle key={`${l}${k}`} cx={boxX(e) + 24 + l * 28} cy={56 + k * 21} r="6" />
            )))}
            <text x={boxX(e) + 52} y="138" textAnchor="middle">Expert {e + 1}</text>
            <rect className="meter" x={boxX(e)} y="158" width="105" height="8" />
            <rect className="meter on" x={boxX(e)} y="158" width={105 * (load / 7)} height="8" />
          </g>
        )
      })}
      <rect className="router" x="180" y="244" width="160" height="38" />
      <text className="router-text" x="260" y="269" textAnchor="middle">Router</text>
      <path className="look" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - ease(part, 0, 0.25)} d={`M${mid(word)} 364C${mid(word)} 320 260 330 260 284`} />
      {ROUTES[word].map((e) => (
        <path key={e} className="look" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - ease(part, 0.22, 0.5)} d={`M260 242C260 205 ${boxX(e) + 52} 215 ${boxX(e) + 52} 170`} />
      ))}
      <Words row={word} />
    </>
  )
}

export default function AttentionScene() {
  return (
    <Stage
      label="A sentence passing through four versions of the model: dense attention, sliding-window attention, a mixture of experts, and learned sparse attention."
      steps={STEPS}
      length={24}
    >
      {(t) => {
        const step = Math.floor(t / 6)
        const local = t - step * 6
        return (
          <svg className="scene-svg gpt" viewBox="0 0 520 406" opacity={span(local, 0, 0.25)}>
            {step === 2 ? <Experts t={local} /> : <Attention kind={['dense', 'window', '', 'learned'][step]} t={local} />}
          </svg>
        )
      }}
    </Stage>
  )
}
