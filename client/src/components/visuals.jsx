// One small drawing per featured project, each showing what the project does.

export function RoomVisual() {
  const rows = [
    ['Dismissed', 'No route can reach it', 'out'],
    ['Dismissed', 'No route can reach it', 'out'],
    ['Fixed on a branch', 'Scanned again: gone', 'fixed'],
  ]
  return (
    <div className="room" role="img" aria-label="Three findings: two dismissed because no route reaches them, one fixed, re-scanned and approved by a human.">
      {rows.map(([verdict, why, kind], n) => (
        <div key={n} className={`room-row ${kind}`} style={{ '--n': n }}>
          <span className="dot" />
          <strong>{verdict}</strong>
          <span>{why}</span>
        </div>
      ))}
      <div className="room-gate">Approved by a human, then merged</div>
    </div>
  )
}

export function ScoutVisual() {
  const cols = 34
  const total = cols * 10
  const kept = new Set([47, 121, 178, 236, 301])
  return (
    <div className="scout">
      <svg viewBox="0 0 340 100" role="img" aria-label="About 3,400 roles narrowed to between 3 and 5. Each mark stands for 10 roles.">
        {Array.from({ length: total }, (_, n) => (
          <rect
            key={n}
            style={{ '--n': n % cols }}
            className={kept.has(n) ? 'kept' : 'mark'}
            x={(n % cols) * 10 + (kept.has(n) ? 0.5 : 3)}
            y={Math.floor(n / cols) * 10 + (kept.has(n) ? 0.5 : 3)}
            width={kept.has(n) ? 9 : 4}
            height={kept.has(n) ? 9 : 4}
          />
        ))}
      </svg>
      <p><span>About 3,400 open roles in</span><strong>3 to 5 drafts out</strong></p>
    </div>
  )
}

const SIZE = 14
const PATTERNS = [
  ['Dense', () => true],
  ['Sliding window', (r, c) => r - c < 4],
  // Illustrative picks: each token keeps itself, its neighbour and a few others
  ['Learned', (r, c) => r - c < 2 || (r * r * 5 + c * c * 3 + r * c) % 7 === 0],
]

export function AttentionVisual() {
  return (
    <div className="attention" role="img" aria-label="Three attention patterns: dense looks at every earlier token, sliding window only at recent ones, learned at a chosen few.">
      {PATTERNS.map(([name, on]) => (
        <div key={name}>
          <svg viewBox={`0 0 ${SIZE * 10} ${SIZE * 10}`} aria-hidden="true">
            {Array.from({ length: SIZE * SIZE }, (_, n) => {
              const r = Math.floor(n / SIZE)
              const c = n % SIZE
              if (c > r) return null
              return <rect key={n} style={{ '--n': r }} className={on(r, c) ? 'cell on' : 'cell'} x={c * 10 + 0.75} y={r * 10 + 0.75} width="8.5" height="8.5" />
            })}
          </svg>
          <span>{name}</span>
        </div>
      ))}
    </div>
  )
}

export function DeltaVisual() {
  const lines = [92, 100, 84, 97, 58]
  return (
    <svg className="delta" viewBox="0 0 360 190" role="img" aria-label="A claim in the digest linked by a thread to the exact sentence in the paper.">
      <rect className="sheet" x="206" y="8" width="146" height="174" />
      {lines.map((w, n) => <rect key={n} className="text" x="222" y={28 + n * 18} width={w * 1.1} height="6" />)}
      <rect className="source" x="218" y="117" width="122" height="14" />
      <rect className="text" x="222" y="121" width="114" height="6" />
      <rect className="text" x="222" y="146" width="90" height="6" />
      <rect className="claim" x="8" y="42" width="136" height="54" />
      <rect className="claim-text" x="22" y="58" width="104" height="6" />
      <rect className="claim-text" x="22" y="74" width="72" height="6" />
      <path className="link" pathLength="1" d="M144 69C186 69 176 124 218 124" />
    </svg>
  )
}
