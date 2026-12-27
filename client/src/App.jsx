import { useEffect, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import Process from './components/Process'
import Proof from './components/Proof'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Education from './components/Education'
import Faq from './components/Faq'
import Contact from './components/Contact'

export default function App() {
  // Which service the visitor picked, so the email subject can name it
  const [need, setNeed] = useState('')

  // The page is drawn after the browser looks for #delta in the address, so go there now
  useEffect(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Services onPick={setNeed} />
        <Proof />
        <Process />
        <Projects />
        <Experience />
        <Skills />
        <Education />
        <Faq />
        <Contact need={need} />
      </main>
    </>
  )
}
