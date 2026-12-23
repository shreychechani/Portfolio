import { useRef, useState } from 'react'
import { LINKS, SERVICES, UPDATED } from '../data'

const OTHER = ['Something else', 'A job or internship']

export default function Contact({ need, setNeed }) {
  const [name, setName] = useState('')
  const [problem, setProblem] = useState('')
  const [when, setWhen] = useState('')
  const [error, setError] = useState('')
  const [copied, setCopied] = useState('')
  const box = useRef(null)

  const topic = need || SERVICES[0].name
  const who = name.trim()
  const details = [`What I need: ${topic}`, when.trim() && `When: ${when.trim()}`].filter(Boolean).join('\n')
  const message = ['Hi Shrey,', problem.trim(), details, who].filter(Boolean).join('\n\n')

  const ready = () => {
    if (problem.trim()) { setError(''); return true }
    setError('Add a line about the problem first.')
    box.current.focus()
    return false
  }
  const send = (e) => {
    e.preventDefault()
    if (!ready()) return
    const subject = who ? `${topic}, from ${who}` : topic
    window.location.href = `mailto:${LINKS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message.replaceAll('\n', '\r\n'))}`
  }
  const copy = async (what, text) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(what)
    } catch {
      setCopied('failed')
    }
    setTimeout(() => setCopied(''), 2500)
  }

  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <h2 id="contact-title">What should we fix first?</h2>
        <div className="contact-grid">
          <form onSubmit={send} noValidate>
            <label>
              I need
              <select value={topic} onChange={(e) => setNeed(e.target.value)}>
                {[...SERVICES.map((s) => s.name), ...OTHER].map((o) => <option key={o}>{o}</option>)}
              </select>
            </label>
            <label>
              The problem
              <textarea
                ref={box} rows="4" value={problem} onChange={(e) => setProblem(e.target.value)}
                aria-invalid={Boolean(error)} aria-describedby="brief-error"
                placeholder="We get 80 enquiries a day and copy each one into a sheet by hand."
              />
            </label>
            <p id="brief-error" className="brief-error" role="alert">{error}</p>
            <div className="brief-pair">
              <label>Your name<input type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} /></label>
              <label>When you need it<input type="text" value={when} onChange={(e) => setWhen(e.target.value)} placeholder="By the end of February" /></label>
            </div>
            <div className="actions">
              <button className="btn btn-solid" type="submit">Open in my email app</button>
              <button className="btn" type="button" onClick={() => ready() && copy('message', message)}>
                {copied === 'message' ? 'Copied' : 'Copy message'}
              </button>
            </div>
          </form>
          <div className="contact-side">
            <p className="lead">Or write to me directly. I reply within a day.</p>
            <p className="contact-email"><a href={`mailto:${LINKS.email}`}>{LINKS.email}</a></p>
            <p className="links">
              <button type="button" onClick={() => copy('address', LINKS.email)}>{copied === 'address' ? 'Copied' : 'Copy address'}</button>
              <a href={LINKS.resume} download>Download résumé</a>
            </p>
            <p role="status">{copied === 'failed' ? 'Copying is blocked in this browser. Select the address to copy it.' : ''}</p>
          </div>
        </div>
        <footer>
          <p className="links">
            <a href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={LINKS.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={LINKS.x} target="_blank" rel="noreferrer">X</a>
          </p>
          <p>Shrey Chechani, Jaipur, India. Updated {UPDATED}.</p>
          <a href="#top">Back to top</a>
        </footer>
      </div>
    </section>
  )
}
