import { useRef } from 'react'
import photo from '../assets/shrey.webp'
import { LINKS } from '../data'

export default function Hero() {
  const frame = useRef(null)
  const tilt = (e) => {
    if (e.pointerType !== 'mouse') return
    const box = frame.current.getBoundingClientRect()
    frame.current.style.setProperty('--rx', `${(0.5 - (e.clientY - box.top) / box.height) * 14}deg`)
    frame.current.style.setProperty('--ry', `${((e.clientX - box.left) / box.width - 0.5) * 18}deg`)
  }
  const rest = () => {
    frame.current.style.setProperty('--rx', '0deg')
    frame.current.style.setProperty('--ry', '0deg')
  }

  return (
    <section className="hero wrap" aria-labelledby="hero-title">
      <div className="hero-text">
        <h1 id="hero-title">I build AI that has to prove it works.</h1>
        <p>LLM evaluation, code security and AI agents, each with a number you can check.</p>
        <div className="actions">
          <a className="btn btn-solid" href={`mailto:${LINKS.email}`}>Email me</a>
          <a className="btn" href={LINKS.resume} download>Download résumé</a>
        </div>
        <p className="links">
          <a href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={LINKS.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={LINKS.x} target="_blank" rel="noreferrer">X</a>
        </p>
      </div>

      <div id="about" className="about">
        <div className="about-top">
          <div ref={frame} className="portrait" onPointerMove={tilt} onPointerLeave={rest}>
            <img src={photo} alt="Shrey Chechani" width="640" height="800" />
          </div>
          <div>
            <h2>About me</h2>
            <ul>
              <li>Final-year computer science at JK Lakshmipat University</li>
              <li>Before: AI engineering intern at Veloce AI and EY</li>
              <li>Based in Jaipur, India</li>
            </ul>
          </div>
        </div>
        <p className="lead">
          I got into computer science by wondering how software works underneath. These days I mostly
          wonder how you can tell whether it works at all.
        </p>
        <p>
          So I like projects with a number at the end: a benchmark, a baseline, a test that can fail.
          I’ve built evaluation pipelines for tax law, moved LLM pipelines onto cheaper models, and I’m
          writing small language models from scratch to understand them properly.
        </p>
      </div>
    </section>
  )
}
