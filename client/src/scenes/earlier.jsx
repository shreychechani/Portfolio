import Stage from './Stage'
import { AT, EDGES, HOSPITAL, NODES, ORDER, ROUTE, START, key } from './roads'
import { ease, lerp, span, typed } from './time'

/* MeetCut */
const TALK = ['We ship the demo on Friday.', 'Priya will test the upload.', 'Let’s move the review to Monday.']
const NOTES = [['Summary', 'Demo ships Friday'], ['Action item', 'Priya tests the upload'], ['Decision', 'Review moves to Monday']]

export function MeetCutScene() {
  return (
    <Stage
      small
      label="A recording becoming a transcript, then a summary, an action item and a decision, then a PDF sent by email."
      steps={[
        { at: 0, name: 'Record', note: 'A bot joins the call, or you upload a file.' },
        { at: 3, name: 'Transcribe', note: 'Whisper turns the speech into text.' },
        { at: 8, name: 'Summarise', note: 'Llama 3.3 pulls out what matters.' },
        { at: 12, name: 'Send', note: 'Everyone gets it by email as a PDF.' },
      ]}
      length={15.5}
    >
      {(t) => (
        <div className="mc">
          <svg viewBox="0 0 400 56" className="mc-wave">
            {Array.from({ length: 66 }, (_, n) => {
              const live = t < 3 ? n / 66 < t / 3 : true
              const beat = t < 3 ? Math.sin(t * 9 + n) * 5 : 0
              const h = Math.max(4, Math.abs(Math.sin(n * 0.9) * Math.sin(n * 0.23 + 1)) * 46 + (live ? beat : 0))
              const read = t > 3 && n / 66 < span(t, 3, 7.6)
              return <rect key={n} className={read ? 'on' : ''} opacity={live ? 1 : 0.2} x={n * 6.1} y={28 - h / 2} width="3.6" height={h} />
            })}
          </svg>
          {t < 12 ? TALK.map((line, n) => {
            const change = ease(t, 8.2 + n * 0.9, 8.9 + n * 0.9)
            return (
              <div key={line} className="win mc-line">
                <span style={{ opacity: 1 - change }}>{typed(line, t, 3.1 + n * 1.5, 22)}</span>
                <span style={{ opacity: change }}><i className="tag good">{NOTES[n][0]}</i> {NOTES[n][1]}</span>
              </div>
            )
          }) : (
            <div className="mc-send">
              <div className="paper" style={{ left: `${lerp(16, 72, ease(t, 12.7, 14))}%`, transform: `translate(-50%,-50%) scale(${lerp(1, 0.55, ease(t, 13, 14))})` }}>
                <b />{[90, 72, 96, 60, 84].map((w, n) => <i key={n} className="ln" style={{ width: `${w}%` }} />)}
              </div>
              <svg viewBox="0 0 100 74" className="mc-mail"><path d="M2 2h96v70H2z" /><path d="M2 2l48 38L98 2" /></svg>
            </div>
          )}
        </div>
      )}
    </Stage>
  )
}

/* Land registry */
export function LandScene() {
  const PLOTS = Array.from({ length: 20 }, (_, n) => n)
  return (
    <Stage
      small
      label="A plot of land is registered, then its title and the payment swap hands in one transaction, and each event joins the chain."
      steps={[
        { at: 0, name: 'Register', note: 'The government records a plot, with its location and document hash.' },
        { at: 4, name: 'Swap', note: 'Title and payment change hands in one transaction, or not at all.' },
        { at: 9, name: 'Verify', note: 'Anyone can check the full history of owners.' },
      ]}
      length={13}
    >
      {(t) => {
        const swap = ease(t, 5.2, 7.4)
        const sold = t > 7.4
        const blocks = [['Registered', 1.8], ['Sold', 7.6], ['Verified', 10.2]]
        return (
          <svg className="scene-svg land" viewBox="0 0 400 290">
            <g>
              {PLOTS.map((n) => {
                const chosen = n === 7
                return (
                  <rect key={n} className={`plot ${chosen && t > 1 ? (sold ? 'sold' : 'chosen') : ''}`} x={10 + (n % 5) * 34} y={12 + Math.floor(n / 5) * 34} width="31" height="31" />
                )
              })}
              <path className="pin" opacity={span(t, 0.8, 1.1)} d={`M93.5 ${52 - (1 - ease(t, 0.8, 1.2)) * 20}l-9 -13a11 11 0 1 1 18 0z`} />
            </g>
            <g className="party">
              <circle cx="228" cy="54" r="22" className={!sold ? 'on' : ''} /><text x="228" y="98" textAnchor="middle">Seller</text>
              <circle cx="364" cy="54" r="22" className={sold ? 'on' : ''} /><text x="364" y="98" textAnchor="middle">Buyer</text>
            </g>
            {t > 4.2 && t < 9 && (
              <g>
                <path className="lane" d="M252 38H340M340 70H252" />
                <g transform={`translate(${lerp(256, 322, swap)} 26)`}><path className="deed" d="M0 0h18v24H0z" /><path className="deed-ln" d="M4 7h10M4 12h10M4 17h6" /></g>
                <circle className="coin" cx={lerp(331, 265, swap)} cy="70" r="10" />
              </g>
            )}
            {t >= 9 && <path className="tick" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - ease(t, 9.4, 10.1)} d="M280 54l12 13 24 -28" />}
            {blocks.map(([name, at], n) => (
              <g key={name} opacity={0.18 + 0.82 * span(t, at, at + 0.4)}>
                {n > 0 && <path className="chain" d={`M${n * 134 - 16} 218h26`} />}
                <rect className="block" x={10 + n * 134} y={lerp(170, 184, ease(t, at, at + 0.4))} width="108" height="72" />
                <text className="block-text" x={64 + n * 134} y="226" textAnchor="middle">{name}</text>
              </g>
            ))}
          </svg>
        )
      }}
    </Stage>
  )
}

/* Emergency Route Finder: a real Dijkstra search, see roads.js */
export function RouteScene() {
  return (
    <Stage
      small
      label="A search spreading across a street map from an accident until it finds the quickest road to a hospital, then an ambulance driving it."
      steps={[
        { at: 0, name: 'Search', note: 'Dijkstra’s algorithm spreads out along the quickest roads first.' },
        { at: 5.5, name: 'Route', note: 'Thick roads are congested, so the best way is not always the straightest.' },
        { at: 8, name: 'Drive', note: 'The ambulance takes the quickest road to the hospital.' },
      ]}
      length={12.5}
    >
      {(t) => {
        const found = Math.floor(span(t, 0.5, 5.2) * ORDER.length)
        const reached = new Set(ORDER.slice(0, found))
        const drive = ease(t, 8.2, 11.4) * (ROUTE.length - 1)
        const leg = Math.min(ROUTE.length - 2, Math.floor(drive))
        const [a, b] = [NODES[ROUTE[leg]], NODES[ROUTE[leg + 1]]]
        const [x, y] = [lerp(a.x, b.x, drive - leg), lerp(a.y, b.y, drive - leg)]
        const end = NODES[HOSPITAL]
        const start = NODES[START]
        return (
          <svg className="scene-svg roads" viewBox="0 0 400 290">
            {EDGES.map((e) => (
              <path key={key(e.a, e.b)} className={`road ${reached.has(e.a) && reached.has(e.b) ? 'seen' : ''}`} strokeWidth={2 + e.jam * 5} d={`M${NODES[e.a].x} ${NODES[e.a].y}L${NODES[e.b].x} ${NODES[e.b].y}`} />
            ))}
            {NODES.map((n, i) => <circle key={i} className={reached.has(i) ? 'seen' : ''} cx={n.x} cy={n.y} r={i === ORDER[found - 1] && t < 5.2 ? 8 : 4} />)}
            <path className="best" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - ease(t, 5.6, 7.4)} d={ROUTE.map((n, i) => `${i ? 'L' : 'M'}${NODES[n].x} ${NODES[n].y}`).join('')} />
            <circle className="accident" cx={start.x} cy={start.y} r={9 + Math.sin(t * 5) * 1.5} />
            <g transform={`translate(${end.x - 14} ${end.y - 14})`}><rect className="hospital" width="28" height="28" /><path className="cross" d="M14 6v16M6 14h16" /></g>
            {t > 8 && <g transform={`translate(${x - 15} ${y - 9})`}><rect className="van" width="30" height="18" /><path className="van-cross" d="M15 4v10M10 9h10" /></g>}
            <text x="12" y="282">{t < 5.6 ? 'Searching a sample map' : `${Math.round(AT[HOSPITAL] * span(t, 5.6, 7.4))} minutes by road`}</text>
          </svg>
        )
      }}
    </Stage>
  )
}

/* Image captioning */
const CAPTION = ['a', 'boat', 'sails', 'on', 'the', 'water', 'at', 'sunset']
const FOCUS = [[160, 128], [160, 128], [160, 104], [160, 172], [90, 184], [240, 184], [262, 76], [262, 76]]

export function CaptionScene() {
  return (
    <Stage
      small
      label="A picture of a boat is scanned in squares, turned into a strip of numbers, and described one word at a time."
      steps={[
        { at: 0, name: 'See', note: 'InceptionV3, a vision network, looks at the picture patch by patch.' },
        { at: 4, name: 'Encode', note: 'What it sees becomes a list of numbers.' },
        { at: 6.5, name: 'Write', note: 'An LSTM picks one word at a time, using the picture and the words so far.' },
      ]}
      length={13.5}
    >
      {(t) => {
        const cell = Math.floor(span(t, 0.4, 3.8) * 40)
        const word = Math.floor((t - 6.8) / 0.6)
        const focus = FOCUS[Math.min(7, word)]
        return (
          <div className="cap">
            <svg className="scene-svg" viewBox="0 0 320 220">
              <path fill="#ffb27a" d="M0 0h320v140H0z" /><path fill="#ff8a5c" d="M0 80h320v60H0z" />
              <circle cx="262" cy="92" r="30" fill="#fff0c2" />
              <path fill="#2b5c8f" d="M0 140h320v80H0z" /><path fill="#fff0c2" opacity=".55" d="M236 146h52v5h-52zM244 158h36v5h-36zM250 170h24v5h-24z" />
              <g transform={`translate(0 ${Math.sin(t * 2) * 2})`}>
                <path fill="#fff" d="M156 48v88h-52z" /><path fill="#dfe8f2" d="M164 62v74h44z" /><path fill="#4a2b20" d="M158 44h4v98h-4z" /><path fill="#7a3b26" d="M96 142h128l-20 26h-88z" />
              </g>
              {t < 4 && Array.from({ length: Math.min(40, cell + 1) }, (_, n) => (
                <rect key={n} className={`patch ${n === cell ? 'now' : ''}`} x={(n % 8) * 40 + 1} y={Math.floor(n / 8) * 44 + 1} width="38" height="42" />
              ))}
              {word >= 0 && <circle className="focus" cx={focus[0]} cy={focus[1]} r="42" />}
            </svg>
            <svg className="cap-code" viewBox="0 0 320 30">
              {Array.from({ length: 40 }, (_, n) => {
                const on = span(t, 4 + n * 0.045, 4.4 + n * 0.045)
                const h = (6 + ((n * 37) % 24)) * on
                return <rect key={n} x={n * 8} y={30 - h} width="6" height={h} />
              })}
            </svg>
            <p className="cap-text">{CAPTION.slice(0, Math.max(0, word + 1)).join(' ')}{t > 6.5 && t < 11.8 && <b className="caret" />}</p>
          </div>
        )
      }}
    </Stage>
  )
}
