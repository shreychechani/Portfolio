import { PROMISES, PROOF } from '../data'

export default function Proof() {
  return (
    <section id="proof" className="proof-section plaster" aria-labelledby="proof-title">
      <div className="wrap">
        <h2 id="proof-title">Check my work</h2>
        <p className="lead">You don’t know me yet, so here’s the evidence.</p>
        <ul className="claims">
          {PROOF.map((p) => (
            <li key={p.href}>
              <p>{p.claim}</p>
              <a href={p.href} target="_blank" rel="noreferrer">{p.label}</a>
            </li>
          ))}
        </ul>
        <h3 className="promises-title">Before you trust me with your work</h3>
        <div className="promises">
          {PROMISES.map((h) => <div key={h.title}><h4>{h.title}</h4><p>{h.text}</p></div>)}
        </div>
      </div>
    </section>
  )
}
