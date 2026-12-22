import ReachGraph from './ReachGraph'
import { LINKS } from '../data'

export default function Hero() {
  return (
    <section className="hero wrap" aria-labelledby="hero-title">
      <div className="hero-text">
        <h1 id="hero-title">I build AI that has to prove it works.</h1>
        <p>
          I’m Shrey, a final-year computer science student in Jaipur. I work on LLM
          evaluation, code security and AI agents, most recently as an AI engineering
          intern at Veloce AI and EY.
        </p>
        <div className="actions">
          <a className="btn btn-solid" href={`mailto:${LINKS.email}`}>Email me</a>
          <a className="btn" href={LINKS.resume} download>Download résumé</a>
        </div>
      </div>
      <ReachGraph />
    </section>
  )
}
