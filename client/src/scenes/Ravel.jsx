import Stage from './Stage'
import { ease, span, typed } from './time'

// The real output for Ravel's bundled demo app, eval/fixtures/vuln_shop
const WARNINGS = [
  { rule: 'B404', what: 'imports subprocess', where: 'scripts/backup.py:2' },
  { rule: 'B105', what: 'hardcoded password', where: 'scripts/backup.py:4' },
  { rule: 'B602', what: 'shell=True', where: 'scripts/backup.py:8' },
  { rule: 'B403', what: 'imports pickle', where: 'shop/app.py:2' },
  { rule: 'B404', what: 'imports subprocess', where: 'shop/app.py:3' },
  { rule: 'B602', what: 'shell=True', where: 'shop/app.py:32', real: 1 },
  { rule: 'B301', what: 'unsafe pickle', where: 'shop/app.py:37', real: 2 },
  { rule: 'B608', what: 'SQL injection', where: 'shop/db.py:7', real: 0 },
]

const PATHS = [
  ['GET /search', 'search()', 'find_product()'],
  ['POST /ping', 'ping()', 'run_ping()'],
  ['POST /cart', 'load_cart()'],
]

const CODE = [
  ['def find_product(term):', false],
  ['    conn = sqlite3.connect("shop.db")', false],
  ['    query = "SELECT * FROM products', true],
  ['             WHERE name = \'%s\'" % term', true],
  ['    return conn.execute(query)', false],
]

const STEPS = [
  { at: 0, name: 'Scan', note: 'The scanner reads one file at a time and reports 8 warnings in a small shop app.' },
  { at: 4, name: 'Trace', note: 'Ravel starts at every public route and follows the function calls.' },
  { at: 9.5, name: 'Rank', note: 'Three warnings can be reached. Five move down, but they stay in the report.' },
  { at: 13, name: 'Prove', note: 'Each real one comes with its path, down to the exact line.' },
]

export default function RavelScene() {
  return (
    <Stage
      label="Ravel scanning a demo shop app: 8 scanner warnings, call paths traced from three public routes, 3 warnings ranked first, and the exact line of a SQL injection shown."
      steps={STEPS}
      length={19}
    >
      {(t) => {
        const ranked = ease(t, 9.7, 11)
        const command = '$ ravel scan vuln_shop'
        return (
          <div className="rv">
            <div className="win rv-list">
              <p className="code rv-cmd">{typed(command, t, 0.2, 24)}<b className="caret" /></p>
              <div className="rv-rows">
                {WARNINGS.map((w, n) => {
                  const real = w.real !== undefined
                  const order = real ? w.real : 3 + WARNINGS.slice(0, n).filter((x) => x.real === undefined).length
                  const row = n + (order - n) * ranked
                  const hit = real && t > 6 + w.real * 1.1
                  return (
                    <div
                      key={n}
                      className={`rv-row ${hit ? 'hit' : ''}`}
                      style={{
                        top: `${row * 12.5}%`,
                        opacity: span(t, 1.4 + n * 0.22, 1.6 + n * 0.22) * (real ? 1 : 1 - 0.55 * ranked),
                      }}
                    >
                      <i className="dot" />
                      <strong>{w.what}</strong>
                      <span className="code"><span className="dir">{w.where.split('/')[0]}/</span>{w.where.split('/')[1]}</span>
                    </div>
                  )
                })}
              </div>
            </div>
            <div className="rv-right">
              <div className="rv-paths">
                {PATHS.map((path, r) => {
                  const start = 4.2 + r * 1.1
                  const focus = t > 13 ? (r === 0 ? 1 : 0.35) : 1
                  return (
                    <div key={path[0]} className="rv-path" style={{ opacity: focus * (0.25 + 0.75 * span(t, start - 0.2, start)) }}>
                      {path.map((node, n) => {
                        const at = start + n * 0.75
                        const last = n === path.length - 1
                        return (
                          <span key={node} className="rv-hop">
                            {n > 0 && <i className="wire"><i style={{ transform: `scaleX(${ease(t, at - 0.6, at)})` }} /></i>}
                            <b className={`node ${n === 0 ? 'route' : ''} ${t >= at ? 'on' : ''} ${last && t >= at ? 'end' : ''}`}>{node}</b>
                          </span>
                        )
                      })}
                    </div>
                  )
                })}
              </div>
              <div className="win rv-code" style={{ opacity: 0.35 + 0.65 * ease(t, 13, 13.6) }}>
                <p className="win-head">shop/db.py</p>
                <pre className="code">
                  {CODE.map(([line, bad], n) => (
                    <span key={n} className={bad && t > 14.4 ? 'bad' : ''}>{typed(line, t, 13.2 + n * 0.15, 90) || ' '}</span>
                  ))}
                </pre>
                <p className="rv-verdict" style={{ opacity: span(t, 15.4, 15.8) }}>Text from the search box goes straight into the query.</p>
              </div>
            </div>
          </div>
        )
      }}
    </Stage>
  )
}
