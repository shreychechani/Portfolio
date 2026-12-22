import Stage from './Stage'
import { span } from './time'

// Follows the demo run described in the ravel-security-room README
const ROOMS = [
  {
    name: '#security-intake',
    from: 0,
    talk: [
      [0.4, 'sec-scanner', <>3 findings: <b>SQL injection</b> in search(), <b>eval</b> in eval_expr(), <b>unsafe YAML</b> in parse()</>],
      [2.4, 'sec-triager', <><em>@ravel</em> can outside input reach these?</>],
      [4.4, 'ravel', <><i className="tag real">Reachable</i> SQL injection<span className="code">GET /api/search → search_view() → search()</span></>],
      [6.4, 'ravel', <><i className="tag">Unreachable</i> the other two: 0 callers, no route leads there</>],
      [8.2, 'sec-triager', <>Two dismissed. Opening a room for the real one.</>],
    ],
  },
  {
    name: '#fix-sqli-search',
    from: 10,
    talk: [
      [10.6, 'sec-fixer', <>Fixed on a branch, tests pass.<span className="code diff del">- f&quot;… WHERE name LIKE &apos;%&#123;term&#125;%&apos;&quot;</span><span className="code diff add">+ &quot;… WHERE name LIKE ?&quot;, (f&quot;%&#123;term&#125;%&quot;,)</span></>],
      [13.6, 'ravel', <><i className="tag good">Fix verified</i> Scanned the branch: 0 reachable findings</>],
      [16, 'Security owner', <>looks good</>, true],
      [17.2, null, <>Not merged. Only the word “approved” counts.</>],
      [19, 'Security owner', <><em>@sec-fixer</em> approved</>, true],
      [20.4, 'sec-fixer', <>Merged.</>],
    ],
  },
  {
    name: '#security-ledger',
    from: 22.5,
    talk: [
      [23, 'sec-triager', <><i className="tag">Dismissed</i> eval in eval_expr(): unreachable</>],
      [23.7, 'sec-triager', <><i className="tag">Dismissed</i> unsafe YAML in parse(): unreachable</>],
      [24.4, 'sec-triager', <><i className="tag good">Fixed</i> SQL injection in search(): verified by ravel, approved by the security owner</>],
    ],
  },
]

const STEPS = [
  { at: 0, name: 'Triage', note: 'Three findings land in chat. Ravel’s call graph shows which one is real.' },
  { at: 10, name: 'Fix', note: 'An agent fixes it on a branch, and Ravel scans again to prove it is gone.' },
  { at: 15.6, name: 'Approve', note: 'Nothing merges until the security owner types the exact word.' },
  { at: 22.5, name: 'Record', note: 'Every decision goes into a ledger, with the reason.' },
]

export default function SecurityRoomScene() {
  return (
    <Stage
      label="A team chat where AI agents dismiss two unreachable findings with proof, fix a SQL injection, verify it, wait for a human to type approved, then log every decision."
      steps={STEPS}
      length={28}
    >
      {(t) => {
        const room = ROOMS.findLast((r) => t >= r.from)
        const next = room.talk.find(([at, who]) => who && t < at && t > at - 1.1)
        return (
          <div className="win chat">
            <div className="chat-rooms">
              {ROOMS.map((r) => <span key={r.name} className={r === room ? 'on' : ''}>{r.name}</span>)}
            </div>
            <div className="chat-log">
              {room.talk.filter(([at]) => t >= at).map(([at, who, text, human]) => (
                <div key={at} className={`msg ${human ? 'human' : ''} ${who ? '' : 'system'}`} style={{ opacity: span(t, at, at + 0.25), transform: `translateY(${(1 - span(t, at, at + 0.25)) * 10}px)` }}>
                  {who && <strong>{who}</strong>}
                  <div>{text}</div>
                </div>
              ))}
            </div>
            <p className="chat-typing">
              {next && <>{next[1]} is typing<span>{'.'.repeat(1 + (Math.floor(t * 4) % 3))}</span></>}
            </p>
          </div>
        )
      }}
    </Stage>
  )
}
