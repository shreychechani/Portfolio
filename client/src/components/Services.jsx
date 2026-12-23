import { useState } from 'react'
import { SERVICES } from '../data'
import CostDemo from '../scenes/CostDemo'
import { AgentScene, CheckScene } from '../scenes/services'
import desktop from '../assets/krunchkin-desktop.webp'
import phone from '../assets/krunchkin-phone.webp'

function SiteShots() {
  return (
    <div className="shots">
      <img src={desktop} width="1264" height="770" loading="lazy" alt="Krunchkin home page on a computer: a headline about gifts, two buttons and a photo of Jaipur-style gift boxes" />
      <img src={phone} width="485" height="840" loading="lazy" alt="The same page on a phone" />
    </div>
  )
}

const DEMOS = { cost: CostDemo, agent: AgentScene, check: CheckScene, site: SiteShots }

export default function Services({ onPick }) {
  const [open, setOpen] = useState([SERVICES[0].id])
  const toggle = (id) => setOpen(open.includes(id) ? open.filter((o) => o !== id) : [...open, id])

  return (
    <section id="services" className="services" aria-labelledby="services-title">
      <div className="wrap">
        <h2 id="services-title">What’s the problem?</h2>
        <p className="lead">Pick the one that sounds like you.</p>
        <div className="service-list">
          {SERVICES.map((s) => {
            const Demo = DEMOS[s.demo]
            const shown = open.includes(s.id)
            return (
              <article key={s.id} className={`service ${shown ? 'open' : ''}`}>
                <h3>
                  <button type="button" aria-expanded={shown} aria-controls={`service-${s.id}`} onClick={() => toggle(s.id)}>
                    <span>{s.problem}</span>
                    <small>{s.price}</small>
                    <svg width="28" height="28" viewBox="0 0 28 28" stroke="currentColor" strokeWidth="4" aria-hidden="true">
                      <path d="M2 14h24" /><path className="up" d="M14 2v24" />
                    </svg>
                  </button>
                </h3>
                <div id={`service-${s.id}`} className="service-fold" inert={!shown}>
                  <div>
                    <div className="service-body">
                      <div className="feature-text">
                        <h4>{s.name}</h4>
                        <p>{s.text}</p>
                        <p><strong>{s.price}.</strong> {s.time}.</p>
                        <p className="proof">{s.proof} {s.link && <a href={s.link.href} {...(s.link.href[0] === '/' && { target: '_blank', rel: 'noreferrer' })}>{s.link.label}</a>}</p>
                        <div className="actions">
                          <a className="btn btn-solid" href="#contact" onClick={() => onPick(s.name)}>Start a project</a>
                        </div>
                      </div>
                      <Demo />
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
