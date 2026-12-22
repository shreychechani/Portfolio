import { FEATURED, MORE, RAVEL } from '../data'
import Panel from './Panel'
import { AttentionVisual, DeltaVisual, RoomVisual, ScoutVisual } from './visuals'

const VISUALS = {
  'security-room': RoomVisual,
  scout: ScoutVisual,
  gpt2: AttentionVisual,
  delta: DeltaVisual,
}

function Dots({ total, real }) {
  return (
    <span className="dots" aria-hidden="true">
      {Array.from({ length: total }, (_, n) => <i key={n} className={n < real ? 'real' : ''} />)}
    </span>
  )
}

function Links({ links, title }) {
  return (
    <p className="links">
      {links.map((l) => (
        <a key={l.href} href={l.href} target="_blank" rel="noreferrer" aria-label={`${l.label}, ${title}`}>{l.label}</a>
      ))}
    </p>
  )
}

export default function Work() {
  return (
    <section id="projects" className="work plaster" aria-labelledby="projects-title">
      <div className="wrap">
        <h2 id="projects-title">Projects</h2>

        <article className="ravel">
          <div className="ravel-text">
            <h3>Ravel</h3>
            <p className="lead">
              The graph at the top of this page is Ravel. It finds which security warnings an attacker can actually reach.
            </p>
            <p>
              Scanners read one file at a time, so they bury real bugs in noise. Ravel maps how a whole
              Python codebase connects, then asks whether outside input can get to each finding. It runs
              entirely on your machine. My college major project, built with Abhas Sachan and Ayush Sharma.
            </p>
            <p className="tech">Python, tree-sitter, NetworkX, FastAPI, Next.js</p>
            <Links
              title="Ravel"
              links={[
                { label: 'Code on GitHub', href: RAVEL.github },
                { label: 'Read the benchmark', href: RAVEL.benchmark },
              ]}
            />
          </div>
          <div className="ravel-proof">
            <div className="proof-row">
              <p><strong>11.7%</strong> of raw scanner warnings were real bugs</p>
              <Dots total={60} real={7} />
            </div>
            <div className="proof-row">
              <p><strong>100%</strong> of what Ravel kept was real, with none missed</p>
              <Dots total={7} real={7} />
            </div>
            <p className="note">
              Measured on two labelled repos, so it is a small benchmark. The call graph underneath scores
              98.3% precision on the public PyCG benchmark.
            </p>
          </div>
        </article>

        {FEATURED.map((p) => {
          const Visual = VISUALS[p.id]
          return (
            <article key={p.id} className="feature">
              <div className="feature-text">
                <h3>{p.title}</h3>
                <p className="lead">{p.lead}</p>
                <p>{p.body}</p>
                {p.status && <p className="status">{p.status}</p>}
                <p className="tech">{p.tech}</p>
                <Links links={p.links} title={p.title} />
              </div>
              <Panel><Visual /></Panel>
            </article>
          )
        })}

        <h3 className="more-title">Earlier projects</h3>
        <ul className="more">
          {MORE.map((p) => (
            <li key={p.title}>
              <h4>{p.title}</h4>
              <div>
                <p>{p.text}</p>
                <p className="tech">{p.tech}</p>
              </div>
              <Links links={p.links} title={p.title} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
