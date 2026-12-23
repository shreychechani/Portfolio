import { HONEST, PROOF } from '../data'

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
        <div className="honest">
          {HONEST.map((h) => <div key={h.title}><h3>{h.title}</h3><p>{h.text}</p></div>)}
        </div>
      </div>
    </section>
  )
}
