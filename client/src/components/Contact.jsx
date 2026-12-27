import { useState } from 'react'
import { LINKS, UPDATED } from '../data'

const CLIENT = {
  title: 'What should we fix first?',
  lead: 'Tell me what the problem is, how often it happens and when you need it solved. I reply within a day, and the first look is free.',
  other: { label: 'Hiring for a job? See my page for recruiters', href: '/hire/' },
}

export default function Contact({ need, words = CLIENT }) {
  const [status, setStatus] = useState('Copy address')
  const subject = encodeURIComponent(need || 'A project for you')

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
        <h2 id="contact-title">{words.title}</h2>
        <p className="lead">{words.lead}</p>
        <p className="contact-email"><a href={`mailto:${LINKS.email}?subject=${subject}`}>{LINKS.email}</a></p>
        <div className="actions">
          <a
            className="btn btn-solid" target="_blank" rel="noreferrer"
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${LINKS.email}&su=${subject}`}
          >
            Write in Gmail
          </a>
          <button className="btn" type="button" onClick={copy} aria-live="polite">{status}</button>
        </div>
        <footer>
          <p className="links">
            <a href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={LINKS.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={LINKS.x} target="_blank" rel="noreferrer">X</a>
            <a href={LINKS.resume} download>Résumé</a>
            <a href={words.other.href}>{words.other.label}</a>
          </p>
          <p>Shrey Chechani, Jaipur, India. Updated {UPDATED}.</p>
          <a href="#top">Back to top</a>
        </footer>
      </div>
    </section>
  )
}
