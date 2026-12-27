import { MORE, PROJECTS } from '../data'
import CityMap from '../toys/CityMap'
import CodeMap from '../toys/CodeMap'
import Departures from '../toys/Departures'
import Desk from '../toys/Desk'
import Stamp from '../toys/Stamp'
import Tape from '../toys/Tape'
import Tokens from '../toys/Tokens'
import '../toys/toys.css'

const TOYS = { ravel: CodeMap, scout: Desk, 'security-room': Stamp, delta: Departures, gpt2: Tokens, route: CityMap, meetcut: Tape }

function Links({ links, title }) {
  return (
    <p className="links">
      {links.map((l) => (
        <a key={l.href} href={l.href} target="_blank" rel="noreferrer" aria-label={`${l.label}, ${title}`}>{l.label}</a>
      ))}
    </p>
  )
}

function Room({ project: p, hiring }) {
  const Toy = TOYS[p.id]
  return (
    <article id={p.id} className={`room room-${p.id}`}>
      <div className="wrap room-grid">
        <h3>{p.title}</h3>
        <div className="room-text">
          <p className="lead">{p.lead}</p>
          <p>{p.body}</p>
          {!hiring && p.forYou && <p className="for-you"><strong>In your business:</strong> {p.forYou}</p>}
          <Links links={p.links} title={p.title} />
        </div>
        <dl className="facts">
          {(hiring ? [...p.facts, ['Built with', p.tools]] : p.facts).map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}
        </dl>
        {p.id !== 'ravel' && <Toy />}
      </div>
      {p.id === 'ravel' && <Toy />}
      {(p.note || (hiring && p.how)) && (
        <div className="wrap">
          {hiring && p.how && <div className="how">{p.how.map(([name, text]) => <div key={name}><h4>{name}</h4><p>{text}</p></div>)}</div>}
          {p.note && <p className="toy-note room-note">{p.note}</p>}
        </div>
      )}
    </article>
  )
}

export default function Projects({ only, hiring }) {
  const list = only ? only.map((id) => PROJECTS.find((p) => p.id === id)) : PROJECTS
  return (
    <section id="projects" className="projects" aria-labelledby="projects-title">
      <div className="wrap projects-top">
        <h2 id="projects-title">Projects you can play with</h2>
        <p className="lead">They’re all running right now. Watch for a moment, then try them yourself.</p>
      </div>

      {list.map((p) => <Room key={p.id} project={p} hiring={hiring} />)}

      {only ? (
        <p className="wrap projects-more"><a className="btn" href="/#delta">See the other four projects</a></p>
      ) : (
        <div className="bench">
          <div className="wrap">
            <h3>Two more</h3>
            <div className="bench-grid">
              {MORE.map((p) => {
                const Toy = TOYS[p.id]
                return (
                  <article key={p.id} id={p.id} className={`bit bit-${p.id}`}>
                    <Toy />
                    <div className="bit-text">
                      <h4>{p.title}</h4>
                      <p>{p.text}</p>
                      <Links links={p.links} title={p.title} />
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
