import Header from './components/Header'
import Headline from './components/Headline'
import Sky from './components/Sky'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Education from './components/Education'
import Contact from './components/Contact'
import photo from './assets/shrey.webp'
import { HIRE, LINKS } from './data'

const NAV = [
  ['Projects', '#projects'],
  ['Experience', '#experience'],
  ['Skills', '#skills'],
  ['Education', '#education'],
  ['Contact', '#contact'],
]

const WORDS = {
  title: 'Let’s talk.',
  lead: 'Tell me about the role and the team. I reply within a day.',
  other: { label: 'I also take freelance projects', href: '/' },
}

export default function Hire() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header nav={NAV} />
      <main id="main">
        <section className="band hero-band" aria-labelledby="hero-title">
          <Sky />
          <div className="hero hire wrap">
            <div className="hero-text">
              <Headline id="hero-title" lines={HIRE.title} />
              <p>{HIRE.intro}</p>
              <div className="actions">
                <a className="btn btn-solid" href={LINKS.resume} download>Download résumé</a>
                <a className="btn" href="#projects">See my projects</a>
              </div>
              <p className="links">
                <a href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                <a href={LINKS.github} target="_blank" rel="noreferrer">GitHub</a>
                <a href={LINKS.x} target="_blank" rel="noreferrer">X</a>
              </p>
            </div>
            <div className="hire-side">
              <img src={photo} alt="Shrey Chechani" width="640" height="800" />
              <dl>{HIRE.facts.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
            </div>
          </div>
        </section>
        <Projects only={HIRE.projects} hiring />
        <Experience />
        <Skills />
        <Education />
        <Contact need="A role for you" words={WORDS} />
      </main>
    </>
  )
}
