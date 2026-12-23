import { FEATURED, MORE, RAVEL } from '../data'
import ReachGraph from './ReachGraph'
import RavelScene from '../scenes/Ravel'
import SecurityRoomScene from '../scenes/SecurityRoom'
import ScoutScene from '../scenes/Scout'
import AttentionScene from '../scenes/Attention'
import DeltaScene from '../scenes/Delta'
import { CaptionScene, LandScene, MeetCutScene, RouteScene } from '../scenes/earlier'

const SCENES = {
  'security-room': SecurityRoomScene,
  scout: ScoutScene,
  gpt2: AttentionScene,
  delta: DeltaScene,
  meetcut: MeetCutScene,
  land: LandScene,
  route: RouteScene,
  caption: CaptionScene,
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

        <article id="ravel" className="ravel">
          <div className="ravel-top">
            <div className="feature-text">
              <h3>Ravel</h3>
              <p className="lead">Finds which security warnings an attacker can actually reach.</p>
              <p>
                Scanners read one file at a time, so they bury real bugs in noise. Ravel maps how a whole
                Python codebase connects, then asks whether outside input can get to each finding. It runs
                entirely on your machine. My college major project, built with Abhas Sachan and Ayush Sharma.
              </p>
              <p className="for-you"><strong>In your business:</strong> fewer false alarms, so people fix what matters first.</p>
              <p className="tech">Python, tree-sitter, NetworkX, FastAPI, Next.js</p>
              <Links
                title="Ravel"
                links={[
                  { label: 'Code on GitHub', href: RAVEL.github },
                  { label: 'Read the benchmark', href: RAVEL.benchmark },
                ]}
              />
            </div>
            <ReachGraph />
          </div>
          <RavelScene />
          <div className="ravel-proof">
            <div className="proof-row">
              <p><strong>11.7%</strong> of raw scanner warnings were real bugs</p>
              <Dots total={60} real={7} />
            </div>
            <div className="proof-row">
              <p><strong>100%</strong> of what Ravel kept was real, and it dropped no real warning</p>
              <Dots total={7} real={7} />
            </div>
            <p className="note">
              Measured on two repos that we labelled ourselves, so treat it as an early signal. Ravel only
              filters, so it can’t find a bug the scanners missed. The call graph underneath scores 98.3%
              precision on the public PyCG benchmark.
            </p>
          </div>
        </article>

        {FEATURED.map((p) => {
          const Scene = SCENES[p.id]
          return (
            <article key={p.id} id={p.id} className="feature">
              <div className="feature-text">
                <h3>{p.title}</h3>
                <p className="lead">{p.lead}</p>
                <p>{p.body}</p>
                {p.forYou && <p className="for-you"><strong>In your business:</strong> {p.forYou}</p>}
                {p.status && <p className="status">{p.status}</p>}
                <p className="tech">{p.tech}</p>
                <Links links={p.links} title={p.title} />
              </div>
              <Scene />
            </article>
          )
        })}

        <h3 className="more-title">Earlier projects</h3>
        <div className="more">
          {MORE.map((p) => {
            const Scene = SCENES[p.id]
            return (
              <article key={p.id} id={p.id}>
                <Scene />
                <h4>{p.title}</h4>
                <p>{p.text}</p>
                <p className="tech">{p.tech}</p>
                <Links links={p.links} title={p.title} />
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
