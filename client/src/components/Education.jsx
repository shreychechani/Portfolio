import { CERTIFICATES, EDUCATION } from '../data'

export default function Education() {
  return (
    <section id="education" className="education" aria-labelledby="education-title">
      <div className="wrap education-grid">
        <div>
          <h2 id="education-title">Education</h2>
          <ul className="plain">
            {EDUCATION.map((e) => (
              <li key={e.title}><strong>{e.title}</strong><span>{e.place}</span><span>{e.note}</span></li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Certificates</h2>
          <ul className="plain">
            {CERTIFICATES.map((c) => (
              <li key={c.title}>
                <a href={c.href} target="_blank" rel="noreferrer">{c.title}</a><span>{c.issuer}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
