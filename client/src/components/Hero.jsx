import { useRef } from 'react'
import photo from '../assets/shrey.webp'
import { HEADLINE, INTRO, LINKS } from '../data'
import Headline from './Headline'
import Sky from './Sky'

export default function Hero() {
  const frame = useRef(null)
  const tilt = (e) => {
    const box = frame.current.getBoundingClientRect()
    frame.current.style.setProperty('--rx', `${(0.5 - (e.clientY - box.top) / box.height) * 14}deg`)
    frame.current.style.setProperty('--ry', `${((e.clientX - box.left) / box.width - 0.5) * 18}deg`)
  }
  const rest = () => {
    frame.current.style.setProperty('--rx', '0deg')
    frame.current.style.setProperty('--ry', '0deg')
  }

  return (
    <section className="band hero-band" aria-labelledby="hero-title">
    <Sky />
    <div className="hero wrap">
      <div className="hero-text">
        <Headline id="hero-title" lines={HEADLINE} />
        <p>{INTRO}</p>
        <div className="actions">
          <a className="btn btn-solid" href="#contact">Start a project</a>
          <a className="btn" href="#services">See what I do</a>
        </div>
        <p className="hero-trust">
          I interned at EY and Veloce AI. You can <a href="#proof">check my work</a> before you write to me.
        </p>
        <p className="links">
          <a href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={LINKS.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={LINKS.x} target="_blank" rel="noreferrer">X</a>
          <a href="/hire/">Hiring? See my page for recruiters</a>
        </p>
      </div>

      <div id="about" className="about">
        <div className="about-top">
          <div ref={frame} className="portrait" onPointerDown={tilt} onPointerMove={tilt} onPointerLeave={rest} onPointerCancel={rest}>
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
          I like finding out what slows someone down at work, then building the thing that fixes it.
        </p>
        <p>
          So far that has meant AI for tax law questions at EY, a platform at Veloce AI that moves work
          onto cheaper models, and tools that sort job posts and security warnings. I test what I build,
          so you can see how well it works before you rely on it.
        </p>
      </div>
    </div>
    </section>
  )
}
