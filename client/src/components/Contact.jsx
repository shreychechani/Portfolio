import { useState } from 'react'
import { LINKS } from '../data'

export default function Contact() {
  const [status, setStatus] = useState('Copy address')

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(LINKS.email)
      setStatus('Copied')
    } catch {
      setStatus('Select the address to copy it')
    }
    setTimeout(() => setStatus('Copy address'), 2500)
  }

  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <h2 id="contact-title">Have something that needs proving?</h2>
        <p className="lead">I’m open to internships, collaborations and interesting problems.</p>
        <p className="contact-email"><a href={`mailto:${LINKS.email}`}>{LINKS.email}</a></p>
        <div className="actions">
          <button className="btn" type="button" onClick={copy} aria-live="polite">{status}</button>
          <a className="btn" href={LINKS.resume} download>Download résumé</a>
        </div>
        <footer>
          <p className="links">
            <a href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={LINKS.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={LINKS.x} target="_blank" rel="noreferrer">X</a>
          </p>
          <p>Shrey Chechani, Jaipur, India</p>
          <a href="#top">Back to top</a>
        </footer>
      </div>
    </section>
  )
}
