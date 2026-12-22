import photo from '../assets/shrey.webp'
import { CERTIFICATES, EDUCATION } from '../data'

export default function About() {
  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <div className="wrap about-grid">
        <img className="portrait" src={photo} alt="Shrey Chechani" width="580" height="725" loading="lazy" />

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
