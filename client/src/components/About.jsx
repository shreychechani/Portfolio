import photo from '../assets/shrey.webp'
import { CERTIFICATES, EDUCATION, SKILLS } from '../data'

// A cusped arch, like the windows of Jaipur's old city
const ARCH = 'M44 510V236A56 56 0 0 1 62 158A54 54 0 0 1 116 100C152 94 186 72 200 34C214 72 248 94 284 100A54 54 0 0 1 338 158A56 56 0 0 1 356 236V510Z'

export default function About() {
  return (
    <section id="about" className="about plaster" aria-labelledby="about-title">
      <div className="wrap about-grid">
        <svg className="arch" viewBox="0 0 400 510" role="img" aria-label="Portrait of Shrey Chechani">
          <defs><clipPath id="arch"><path d={ARCH} /></clipPath></defs>
          <rect className="arch-wall" width="400" height="510" />
          <image href={photo} x="-8" y="30" width="408" height="510" preserveAspectRatio="xMidYMid slice" clipPath="url(#arch)" />
          <path className="arch-line" d={ARCH} />
        </svg>

        <div className="about-text">
          <h2 id="about-title">About</h2>
          <p className="lead">
            I got into computer science by wondering how software works underneath. These days I mostly
            wonder how you can tell whether it works at all.
          </p>
          <p>
            That is why I like projects with a number at the end: a benchmark, a baseline, a test that can
            fail. I’ve built evaluation pipelines for tax law, moved LLM pipelines onto cheaper models, and
            I’m writing small language models from scratch to understand them properly.
          </p>
        </div>

        <div className="about-block skills">
          <h3>What I work with</h3>
          <dl>
            {SKILLS.map((s) => (
              <div key={s.group}><dt>{s.group}</dt><dd>{s.items}</dd></div>
            ))}
          </dl>
        </div>

        <div className="about-block">
          <h3>Education</h3>
          <ul className="plain">
            {EDUCATION.map((e) => (
              <li key={e.title}><strong>{e.title}</strong><span>{e.place}</span><span>{e.note}</span></li>
            ))}
          </ul>
        </div>

        <div className="about-block">
          <h3>Certificates</h3>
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
