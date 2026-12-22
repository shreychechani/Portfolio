import Stage from './Stage'
import { ease, lerp, span } from './time'

const WORK = ['ravel/', 'notes.md', '3 papers you liked']
const TOPICS = ['call graphs', 'LLM evaluation', 'sparse attention']
// Papers fly forward one by one; three match and are kept
const PAPERS = [false, true, false, false, true, false, false, true, false]
const FLIGHT = 0.62

const STEPS = [
  { at: 0, name: 'Learn', note: 'Point it at your repo, notes or a few papers, and it works out what you care about.' },
  { at: 4.5, name: 'Match', note: 'New papers are compared with your work. Most are let go.' },
  { at: 11.5, name: 'Verify', note: 'Each claim is tied to the exact sentence it came from.' },
  { at: 16.5, name: 'Digest', note: 'You get three papers at most, and often fewer.' },
]

function Lines({ widths, lit }) {
  return widths.map((w, n) => <i key={n} className={`ln ${lit === n ? 'lit' : ''}`} style={{ width: `${w}%` }} />)
}

export default function DeltaScene() {
  return (
    <Stage
      label="Planned flow of Delta Radar: it learns your topics, lets most new papers go, links a claim to its source sentence, and sends a digest of three."
      steps={STEPS}
      length={21}
    >
      {(t) => {
        if (t < 4.5) {
          return (
            <div className="dl-learn">
              <div>
                {WORK.map((w, n) => <div key={w} className="win dl-file code" style={{ opacity: span(t, 0.2 + n * 0.3, 0.5 + n * 0.3) }}>{w}</div>)}
              </div>
              <svg viewBox="0 0 100 180" preserveAspectRatio="none" style={{ clipPath: `inset(0 ${100 - 100 * ease(t, 1.2, 2.8)}% 0 0)` }}>
                {[0, 1, 2].map((a) => [0, 1, 2].map((b) => (
                  <path key={`${a}${b}`} d={`M0 ${30 + a * 60}C50 ${30 + a * 60} 50 ${30 + b * 60} 100 ${30 + b * 60}`} />
                )))}
              </svg>
              <div>
                {TOPICS.map((w, n) => <div key={w} className="dl-topic" style={{ opacity: span(t, 2.4 + n * 0.25, 2.7 + n * 0.25) }}>{w}</div>)}
              </div>
            </div>
          )
        }
        if (t < 11.5) {
          const local = t - 4.5
          return (
            <div className="dl-stack">
              {PAPERS.map((keep, n) => {
                const front = local / FLIGHT - 1 - n
                if (front < -6 || (!keep && front > 1.2)) return null
                const slot = PAPERS.slice(0, n).filter(Boolean).length
                const wait = Math.max(0, -front)
                const go = ease(front, 0.25, 1.1)
                const x = keep ? lerp(-14, 32, go) : lerp(-14, -62, go)
                const y = keep ? lerp(0, -31 + slot * 31, go) : lerp(0, 18, go)
                const depth = -wait * 85
                return (
                  <div
                    key={n}
                    className={`paper ${keep && front > 0 ? 'keep' : ''}`}
                    style={{
                      transform: `translate(-50%,-50%) translate3d(${x * 5.4}px,${y * 3.7 - wait * 13}px,${depth}px) rotateY(${lerp(-16, keep ? 0 : -50, go)}deg) scale(${lerp(1, keep ? 0.44 : 0.8, go)})`,
                      opacity: keep ? 1 - wait * 0.13 : (1 - wait * 0.13) * (1 - ease(front, 0.5, 1.1)),
                      zIndex: 20 - n,
                    }}
                  >
                    <b />
                    <Lines widths={[90, 100, 84, 96, 60, 92, 78]} />
                    <span className={`tag ${keep ? 'real' : ''}`} style={{ opacity: span(front, 0, 0.15) }}>{keep ? 'Match' : 'Skip'}</span>
                  </div>
                )
              })}
              <p className="dl-count" style={{ opacity: span(t, 10.3, 10.7) }}><strong>3 of 9</strong>new papers kept</p>
            </div>
          )
        }
        if (t < 16.5) {
          const local = t - 11.5
          const scan = Math.min(5, Math.floor(local / 0.3))
          return (
            <div className="dl-verify">
              <div className="dl-claim"><p>Claim</p><Lines widths={[96, 70]} /></div>
              <svg viewBox="0 0 100 200" preserveAspectRatio="none" style={{ clipPath: `inset(0 ${100 - 100 * ease(local, 1.9, 3)}% 0 0)` }}>
                <path d="M0 100C60 100 40 133 100 133" />
              </svg>
              <div className="paper open"><b /><Lines widths={[92, 100, 86, 97, 74, 100, 88, 64]} lit={scan} /></div>
              <p className="dl-ok" style={{ opacity: span(local, 3.1, 3.4) }}><i className="tag good">Found</i> The paper says this.</p>
            </div>
          )
        }
        return (
          <div className="win dl-digest">
            <p className="win-head">This week’s digest</p>
            {TOPICS.map((topic, n) => (
              <div key={topic} style={{ opacity: span(t, 16.9 + n * 0.5, 17.2 + n * 0.5) }}>
                <span className="dl-topic">{topic}</span>
                <Lines widths={[[92, 68], [84, 76], [96, 54]][n]} />
                <span className="dl-src">Linked to its source sentence</span>
              </div>
            ))}
          </div>
        )
      }}
    </Stage>
  )
}
