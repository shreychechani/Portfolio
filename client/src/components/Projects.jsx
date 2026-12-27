import { MORE, PROJECTS } from '../data'
import Attention from '../toys/Attention'
import Caption from '../toys/Caption'
import Deed from '../toys/Deed'
import Gate from '../toys/Gate'
import Meeting from '../toys/Meeting'
import Radar from '../toys/Radar'
import Route from '../toys/Route'
import Sieve from '../toys/Sieve'
import Warnings from '../toys/Warnings'
import '../toys/toys.css'

const TOYS = {
  ravel: Warnings, scout: Sieve, 'security-room': Gate, delta: Radar, gpt2: Attention,
  meetcut: Meeting, land: Deed, route: Route, caption: Caption,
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
          {p.status && <p className="for-you"><strong>{p.status}</strong></p>}
          <Links links={p.links} title={p.title} />
        </div>
        <dl className="facts">
          {p.facts.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}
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
        <p className="lead">Each one has a small working toy of its main idea. Tap, drag and try to break them.</p>
      </div>

      {list.map((p) => <Room key={p.id} project={p} hiring={hiring} />)}

      {only ? (
        <p className="wrap projects-more"><a className="btn" href="/#delta">See the other six projects</a></p>
      ) : (
        <div className="bench">
          <div className="wrap">
            <h3>Earlier projects</h3>
            <div className="bench-grid">
              {MORE.map((p) => {
                const Toy = TOYS[p.id]
                return (
                  <article key={p.id} id={p.id} className={`bit bit-${p.id}`}>
                    <Toy />
                    <div className="bit-text">
                      <h4>{p.title}</h4>
                      <p>{p.text}</p>
                      <p className="tech">{p.tech}</p>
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
