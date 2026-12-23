import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import Process from './components/Process'
import Proof from './components/Proof'
import Work from './components/Work'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Education from './components/Education'
import Faq from './components/Faq'
import Contact from './components/Contact'

export default function App() {
  // Which service the visitor picked, so the contact form starts with it
  const [need, setNeed] = useState('')

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Services onPick={setNeed} />
        <Proof />
        <Process />
        <Work />
        <Experience />
        <Skills />
        <Education />
        <Faq />
        <Contact need={need} setNeed={setNeed} />
      </main>
    </>
  )
}
