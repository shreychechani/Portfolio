import { useRef } from 'react'
import photo from '../assets/shrey.webp'
import { INTRO, LINKS } from '../data'
import Headline from './Headline'

// Night sky behind the hero in the dark theme: left and top in %, size in px
const STARS = [
  [4, 1, 2], [13, 9, 3], [22, 1, 2], [31, 8.7, 2], [38, 1.2, 3], [46, 9, 2], [55, 1, 2], [61, 8.6, 3], [69, 1.3, 2], [75, 9, 2],
  [81, 1, 3], [97, 9, 2], [2, 22, 2], [98.5, 20, 3], [1.5, 38, 3], [98, 43, 2], [1, 58, 2], [98.5, 63, 3], [2, 78, 3], [97.5, 82, 2],
  [54, 24, 2], [52.5, 47, 3], [46, 70, 2], [28, 95, 3], [62, 96, 2], [85, 94, 3], [9, 97, 2],
]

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
    <section className="band hero-band" aria-labelledby="hero-title">
    <div className="sky" aria-hidden="true">
      <div className="beam" id="lamp-beam" />
      {STARS.map(([x, y, size], i) => (
        <i key={i} style={{ left: `${x}%`, top: `${y}%`, width: size, height: size, '--i': i }} />
      ))}
      <b />
    </div>
    <div className="hero wrap">
      <div className="hero-text">
        <Headline id="hero-title" />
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
          <a href={LINKS.resume} download>Résumé</a>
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
